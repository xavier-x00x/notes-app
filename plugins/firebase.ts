import { initializeApp } from 'firebase/app'
import { getAuth, GoogleAuthProvider } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { setFirebaseInstances } from '~/composables/useAuth'
import { setFirebaseDbInstance } from '~/composables/useNotes'

export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig()
  
  const firebaseConfig = {
    apiKey: config.public.firebaseApiKey,
    authDomain: config.public.firebaseAuthDomain,
    projectId: config.public.firebaseProjectId,
    storageBucket: config.public.firebaseStorageBucket,
    messagingSenderId: config.public.firebaseMessagingSenderId,
    appId: config.public.firebaseAppId,
  }

  // Only initialize on client side
  if (import.meta.client) {
    const app = initializeApp(firebaseConfig)
    const auth = getAuth(app)
    const db = getFirestore(app)
    const googleProvider = new GoogleAuthProvider()

    // Set global instances
    setFirebaseInstances(auth, googleProvider)
    setFirebaseDbInstance(db)
  }
})
