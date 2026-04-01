import { ref, computed } from 'vue'
import type { Note } from '~/types'

export function useSearchAndFilter() {
  const searchQuery = ref('')
  const selectedTag = ref<string | null>(null)
  const showPinnedOnly = ref(false)

  const filteredNotes = computed(() => {
    return (notes: Note[]) => {
      return notes.filter(note => {
        // Search filter
        const matchesSearch = searchQuery.value === '' || 
          note.title.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
          note.content.toLowerCase().includes(searchQuery.value.toLowerCase())

        // Tag filter
        const matchesTag = !selectedTag.value || note.tags.includes(selectedTag.value)

        // Pinned filter
        const matchesPinned = !showPinnedOnly.value || note.isPinned

        return matchesSearch && matchesTag && matchesPinned
      })
    }
  })

  const allTags = computed(() => {
    return (notes: Note[]) => {
      const tags = new Set<string>()
      notes.forEach(note => {
        note.tags.forEach(tag => tags.add(tag))
      })
      return Array.from(tags)
    }
  })

  const clearFilters = () => {
    searchQuery.value = ''
    selectedTag.value = null
    showPinnedOnly.value = false
  }

  return {
    searchQuery,
    selectedTag,
    showPinnedOnly,
    filteredNotes,
    allTags,
    clearFilters,
  }
}
