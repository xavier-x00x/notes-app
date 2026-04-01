import { ref } from 'vue'
import { 
  collection, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  query, 
  where, 
  orderBy, 
  onSnapshot,
  type Firestore
} from 'firebase/firestore'

// Global instance - will be initialized by plugin
let dbInstance: Firestore | null = null

export function setFirebaseDbInstance(db: Firestore) {
  dbInstance = db
}

export interface Note {
  id?: string
  userId: string
  title: string
  content: string
  tags: string[]
  isPinned: boolean
  createdAt: string
  updatedAt: string
}

export function useNotes() {
  const notes = ref<Note[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  const subscribeToNotes = (userId: string) => {
    if (!dbInstance) {
      console.error('Firestore not initialized')
      return
    }

    const notesCollection = collection(dbInstance, 'notes')
    const q = query(
      notesCollection,
      where('userId', '==', userId),
      orderBy('updatedAt', 'desc')
    )

    onSnapshot(q, (snapshot) => {
      notes.value = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      } as Note))
      loading.value = false
    }, (err) => {
      console.error('Error fetching notes:', err)
      error.value = err.message
      loading.value = false
    })
  }

  const addNote = async (note: Omit<Note, 'id'>) => {
    if (!dbInstance) throw new Error('Firestore not initialized')
    
    try {
      loading.value = true
      const notesCollection = collection(dbInstance, 'notes')
      await addDoc(notesCollection, {
        ...note,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      })
      loading.value = false
    } catch (err: any) {
      console.error('Error adding note:', err)
      error.value = err.message
      loading.value = false
      throw err
    }
  }

  const updateNote = async (id: string, updates: Partial<Note>) => {
    if (!dbInstance) throw new Error('Firestore not initialized')
    
    try {
      const noteRef = doc(dbInstance, 'notes', id)
      await updateDoc(noteRef, {
        ...updates,
        updatedAt: new Date().toISOString()
      })
    } catch (err: any) {
      console.error('Error updating note:', err)
      error.value = err.message
      throw err
    }
  }

  const deleteNote = async (id: string) => {
    if (!dbInstance) throw new Error('Firestore not initialized')
    
    try {
      await deleteDoc(doc(dbInstance, 'notes', id))
    } catch (err: any) {
      console.error('Error deleting note:', err)
      error.value = err.message
      throw err
    }
  }

  const togglePin = async (id: string, isPinned: boolean) => {
    await updateNote(id, { isPinned: !isPinned })
  }

  return {
    notes,
    loading,
    error,
    subscribeToNotes,
    addNote,
    updateNote,
    deleteNote,
    togglePin,
  }
}
