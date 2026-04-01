<template>
  <div class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" @click.self="$emit('close')">
    <Card class="w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
      <div class="p-4 border-b flex items-center justify-between">
        <div class="flex items-center gap-2">
          <h2 class="text-xl font-semibold">{{ isEdit ? 'Edit Note' : 'New Note' }}</h2>
          <span v-if="isSaving" class="text-xs text-green-600 flex items-center gap-1">
            <CheckIcon class="h-3 w-3" />
            Saved
          </span>
          <span v-else-if="hasUnsavedChanges" class="text-xs text-gray-500">
            Unsaved changes
          </span>
        </div>
        <Button variant="ghost" size="icon" @click="$emit('close')">
          <XIcon class="h-4 w-4" />
        </Button>
      </div>
      
      <div class="p-4 flex-1 overflow-y-auto">
        <div class="space-y-4">
          <div>
            <Input
              v-model="localNote.title"
              placeholder="Note title"
              class="text-lg font-semibold"
              @input="handleInput"
            />
          </div>
          
          <div>
            <textarea
              v-model="localNote.content"
              placeholder="Write your note here..."
              class="w-full min-h-[300px] resize-none rounded-md border border-input bg-transparent px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              @input="handleInput"
            />
          </div>
          
          <div>
            <label class="text-sm font-medium mb-2 block">Tags (comma separated)</label>
            <Input
              v-model="tagsInput"
              placeholder="work, personal, ideas"
              @blur="updateTags"
              @keyup.enter="updateTags"
              @input="handleInput"
            />
          </div>
        </div>
      </div>
      
      <div class="p-4 border-t flex justify-between items-center">
        <Button variant="destructive" @click="deleteCurrentNote" :disabled="!isEdit || isDeleting">
          {{ isDeleting ? 'Deleting...' : 'Delete Note' }}
        </Button>
        <div class="flex gap-2">
          <Button variant="outline" @click="$emit('close')">Close</Button>
          <Button @click="saveNote" :disabled="isSaving || !hasUnsavedChanges">
            {{ isSaving ? 'Saving...' : 'Save Note' }}
          </Button>
        </div>
      </div>
    </Card>
  </div>
</template>

<script setup lang="ts">
import { X, Check } from 'lucide-vue-next'
import type { Note } from '~/composables/useNotes'

interface Props {
  note?: Note | null
  isEdit?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  isEdit: false,
})

const emit = defineEmits<{
  close: []
  saved: []
}>()

const { user } = useAuth()
const { addNote, updateNote, deleteNote: deleteNoteFromDb } = useNotes()

const localNote = ref<Note>({
  userId: user.value?.uid || '',
  title: '',
  content: '',
  tags: [],
  isPinned: false,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
})

const originalNote = ref<Note | null>(null)
const tagsInput = ref('')
const isSaving = ref(false)
const isDeleting = ref(false)
const hasUnsavedChanges = ref(false)
const autoSaveTimer = ref<NodeJS.Timeout | null>(null)

watch(() => props.note, (note) => {
  if (note) {
    localNote.value = { ...note }
    originalNote.value = { ...note }
    tagsInput.value = note.tags.join(', ')
  } else {
    // Reset for new note
    localNote.value = {
      userId: user.value?.uid || '',
      title: '',
      content: '',
      tags: [],
      isPinned: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    originalNote.value = null
    tagsInput.value = ''
  }
  hasUnsavedChanges.value = false
}, { immediate: true })

const updateTags = () => {
  localNote.value.tags = tagsInput.value
    .split(',')
    .map(tag => tag.trim())
    .filter(tag => tag.length > 0)
  handleInput()
}

const handleInput = () => {
  hasUnsavedChanges.value = true
  
  // Clear existing timer
  if (autoSaveTimer.value) {
    clearTimeout(autoSaveTimer.value)
  }
  
  // Auto-save after 2 seconds of inactivity
  autoSaveTimer.value = setTimeout(() => {
    if (hasUnsavedChanges.value) {
      saveNote(true)
    }
  }, 2000)
}

const saveNote = async (isAutoSave = false) => {
  if (!localNote.value.title.trim() || !user.value) return
  
  try {
    isSaving.value = true
    
    if (props.isEdit && localNote.value.id) {
      await updateNote(localNote.value.id, localNote.value)
    } else {
      await addNote({
        ...localNote.value,
        userId: user.value.uid,
      })
    }
    
    originalNote.value = { ...localNote.value }
    hasUnsavedChanges.value = false
    
    if (!isAutoSave) {
      emit('saved')
      emit('close')
    }
  } catch (error) {
    console.error('Error saving note:', error)
  } finally {
    isSaving.value = false
  }
}

const deleteCurrentNote = async () => {
  if (!localNote.value.id) return
  
  if (confirm('Are you sure you want to delete this note?')) {
    try {
      isDeleting.value = true
      await deleteNoteFromDb(localNote.value.id)
      emit('saved')
      emit('close')
    } catch (error) {
      console.error('Error deleting note:', error)
    } finally {
      isDeleting.value = false
    }
  }
}

// Cleanup on unmount
onUnmounted(() => {
  if (autoSaveTimer.value) {
    clearTimeout(autoSaveTimer.value)
  }
})

const XIcon = X
const CheckIcon = Check
</script>
