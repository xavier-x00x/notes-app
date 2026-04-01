<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
    <div class="text-center">
      <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
      <p class="text-gray-600">Loading...</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()
const { user, loading } = useAuth()

// Redirect based on auth state
watch(
  () => loading.value,
  (isLoading) => {
    if (!isLoading) {
      if (user.value) {
        router.push('/dashboard')
      } else {
        router.push('/login')
      }
    }
  },
  { immediate: true }
)
</script>
