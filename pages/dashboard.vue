<template>
  <div class="space-y-8 animate-in fade-in duration-500">
      <!-- Search and Filters -->
      <div class="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between bg-white/50 dark:bg-slate-900/50 p-4 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 shadow-sm backdrop-blur-md">
        <div class="relative flex-1 w-full max-w-lg group">
          <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <SearchIcon class="h-5 w-5 text-slate-400 group-focus-within:text-primary transition-colors" />
          </div>
          <Input
            v-model="searchQuery"
            placeholder="Search your notes..."
            class="pl-12 h-12 w-full bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 rounded-2xl focus-visible:ring-primary/30 shadow-inner text-base"
          />
        </div>
        
        <div class="flex gap-3 w-full md:w-auto">
          <Button
            variant="outline"
            class="h-12 rounded-2xl border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all flex-1 md:flex-none font-medium text-slate-600 dark:text-slate-300"
            :class="{ 'bg-yellow-50 border-yellow-200 text-yellow-700 dark:bg-yellow-900/20 dark:border-yellow-900/50 dark:text-yellow-500 hover:bg-yellow-100 dark:hover:bg-yellow-900/40': showPinnedOnly }"
            @click="showPinnedOnly = !showPinnedOnly"
          >
            <PinIcon class="h-4 w-4 mr-2" :class="{'fill-current': showPinnedOnly}" />
            Pinned
          </Button>
          
          <Button @click="showEditor = true" class="h-12 rounded-2xl shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all flex-1 md:flex-none bg-gradient-to-r from-primary to-indigo-600 hover:from-primary/90 hover:to-indigo-500 border-0 text-white font-medium px-6">
            <PlusIcon class="h-5 w-5 mr-2" />
            New Note
          </Button>
        </div>
      </div>

      <!-- Tags Filter -->
      <div v-if="allTags(notes).length > 0" class="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide px-2">
        <span class="text-sm font-medium text-slate-400 flex-shrink-0 mr-2 uppercase tracking-wider">Filter by tag:</span>
        <Button
          v-for="tag in allTags(notes)"
          :key="tag"
          variant="outline"
          size="sm"
          class="rounded-full transition-all flex-shrink-0 border-slate-200 dark:border-slate-800 h-8"
          :class="{ 'bg-primary text-primary-foreground border-primary shadow-md hover:bg-primary/90': selectedTag === tag, 'hover:border-primary/50 text-slate-600 dark:text-slate-300 bg-white/50 dark:bg-slate-900/50': selectedTag !== tag }"
          @click="selectedTag = selectedTag === tag ? null : tag"
        >
          {{ tag }}
        </Button>
        <Button
          v-if="selectedTag"
          variant="ghost"
          size="sm"
          class="rounded-full flex-shrink-0 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 h-8"
          @click="clearFilters"
        >
          Clear filters
        </Button>
      </div>

      <!-- Notes Grid -->
      <div v-if="loading" class="flex flex-col items-center justify-center py-24 animate-in fade-in">
        <div class="relative w-16 h-16">
          <div class="absolute inset-0 rounded-full border-4 border-slate-100 dark:border-slate-800"></div>
          <div class="absolute inset-0 rounded-full border-4 border-primary border-t-transparent animate-spin shadow-lg"></div>
        </div>
        <p class="mt-6 text-slate-500 font-medium animate-pulse">Loading your thoughts...</p>
      </div>

      <div v-else-if="filteredNotes(notes).length === 0" class="flex flex-col items-center justify-center py-24 px-4 text-center animate-in zoom-in-95 duration-500">
        <div class="w-24 h-24 mb-6 rounded-3xl bg-white dark:bg-slate-800 flex items-center justify-center shadow-lg border border-slate-100 dark:border-slate-700 relative overflow-hidden">
          <div class="absolute inset-0 bg-gradient-to-br from-primary/5 to-indigo-500/5"></div>
          <FileIcon class="h-10 w-10 text-slate-400 dark:text-slate-500 relative z-10" />
        </div>
        <h3 class="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-2">
          {{ searchQuery || selectedTag ? 'No mathing notes found' : 'Capture your first thought' }}
        </h3>
        <p class="text-slate-500 max-w-md mx-auto mb-8 text-base">
          {{ searchQuery || selectedTag ? 'Try adjusting your search terms or clearing your filters.' : 'Your notes are securely saved to the cloud and synced across all your devices.' }}
        </p>
        <Button @click="showEditor = true" size="lg" class="rounded-2xl shadow-lg shadow-primary/20 bg-gradient-to-r from-primary to-indigo-600 text-white font-medium px-8 hover:-translate-y-0.5 transition-transform duration-200">
          <PlusIcon class="h-5 w-5 mr-2" />
          Create Note
        </Button>
      </div>

      <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 auto-rows-max">
        <NoteCard
          v-for="(note, index) in filteredNotes(notes)"
          :key="note.id"
          :note="note"
          @edit="editNote"
          @delete="deleteNote"
          class="animate-in fade-in slide-in-from-bottom-4 duration-500 fill-mode-both"
          :style="{ 'animation-delay': `${index * 50 > 500 ? 500 : index * 50}ms` }"
        />
      </div>

      <!-- Note Editor Modal -->
      <NoteEditor
        v-if="showEditor"
        :is-edit="isEditing"
        :note="editingNote"
        @close="closeEditor"
        @saved="onNoteSaved"
      />
    </div>
</template>

<script setup lang="ts">
import { Search, Plus, Pin, File } from 'lucide-vue-next'
import type { Note } from '~/composables/useNotes'

definePageMeta({
  meta: { requiresAuth: true },
  layout: 'dashboard'
})

const { user } = useAuth()
const { notes, loading, subscribeToNotes, deleteNote: deleteNoteFromDb } = useNotes()
const { 
  searchQuery, 
  selectedTag, 
  showPinnedOnly, 
  filteredNotes, 
  allTags, 
  clearFilters 
} = useSearchAndFilter()

const showEditor = ref(false)
const isEditing = ref(false)
const editingNote = ref<Note | null>(null)

// Subscribe to notes when user is authenticated
watch(
  () => user.value,
  (currentUser) => {
    if (currentUser) {
      subscribeToNotes(currentUser.uid)
    }
  },
  { immediate: true }
)

const editNote = (note: Note) => {
  editingNote.value = note
  isEditing.value = true
  showEditor.value = true
}

const closeEditor = () => {
  showEditor.value = false
  isEditing.value = false
  editingNote.value = null
}

const onNoteSaved = () => {
  closeEditor()
}

const deleteNote = async (note: Note) => {
  if (confirm(`Are you sure you want to delete "${note.title}"?`)) {
    if (note.id) {
      await deleteNoteFromDb(note.id)
    }
  }
}

const SearchIcon = Search
const PlusIcon = Plus
const PinIcon = Pin
const FileIcon = File
</script>
