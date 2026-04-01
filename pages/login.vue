<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
    <Card class="w-full max-w-md p-6">
      <div class="text-center mb-8">
        <h1 class="text-3xl font-bold text-gray-900 dark:text-white mb-2">Notes App</h1>
        <p class="text-gray-600 dark:text-gray-400">Sign in to manage your notes</p>
      </div>

      <div v-if="error" class="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-md">
        {{ error }}
      </div>

      <Button 
        @click="handleSignIn" 
        class="w-full flex items-center justify-center gap-2"
        :disabled="isLoading"
      >
        <svg v-if="!isLoading" class="w-5 h-5" viewBox="0 0 24 24">
          <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
          <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
          <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
          <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
        </svg>
        <span v-if="isLoading">Signing in...</span>
        <span v-else>Sign in with Google</span>
      </Button>

      <p class="mt-6 text-center text-xs text-gray-500">
        By signing in, you agree to our Terms of Service and Privacy Policy
      </p>
    </Card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'

definePageMeta({
  layout: false
})

const router = useRouter()
const { signInWithGoogle, user } = useAuth()
const isLoading = ref(false)
const error = ref<string | null>(null)

const handleSignIn = async () => {
  try {
    isLoading.value = true
    error.value = null
    await signInWithGoogle()
    
    // Wait for user to be set
    if (user.value) {
      router.push('/dashboard')
    }
  } catch (err: any) {
    error.value = err.message || 'Failed to sign in'
  } finally {
    isLoading.value = false
  }
}
</script>
