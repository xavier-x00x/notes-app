import { ref, computed } from 'vue'
import { 
  signInWithPopup, 
  signOut, 
  onAuthStateChanged,
  type User,
  type Auth,
  type GoogleAuthProvider
} from 'firebase/auth'
import type { FirebaseApp } from 'firebase/app'

const user = ref<User | null>(null)
const loading = ref(true)

// Global instances - will be initialized by plugin
let authInstance: Auth | null = null
let googleProviderInstance: GoogleAuthProvider | null = null

export function setFirebaseInstances(auth: Auth, googleProvider: GoogleAuthProvider) {
  authInstance = auth
  googleProviderInstance = googleProvider
  
  // Start listening to auth changes
  onAuthStateChanged(auth, (currentUser) => {
    user.value = currentUser
    loading.value = false
  })
}

export function useAuth() {
  const isAuthenticated = computed(() => !!user.value)

  const signInWithGoogle = async () => {
    if (!authInstance || !googleProviderInstance) {
      throw new Error('Firebase not initialized')
    }
    try {
      await signInWithPopup(authInstance, googleProviderInstance)
    } catch (error) {
      console.error('Google sign in error:', error)
      throw error
    }
  }

  const logout = async () => {
    if (!authInstance) {
      throw new Error('Firebase not initialized')
    }
    try {
      await signOut(authInstance)
    } catch (error) {
      console.error('Logout error:', error)
      throw error
    }
  }

  return {
    user,
    loading,
    isAuthenticated,
    signInWithGoogle,
    logout,
  }
}
