<template>
  <div class="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans text-slate-900 dark:text-slate-100 selection:bg-primary/30 transition-colors duration-300">
    <!-- Header -->
    <header class="sticky top-0 z-50 w-full border-b border-slate-200/50 dark:border-slate-800/50 bg-white/70 dark:bg-slate-950/70 backdrop-blur-xl supports-[backdrop-filter]:bg-white/60">
      <div class="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <div class="flex items-center gap-3">
          <div class="w-8 h-8 rounded-xl bg-gradient-to-br from-primary to-indigo-600 flex items-center justify-center shadow-lg shadow-primary/20">
            <svg class="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
          </div>
          <h2 class="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-300">Notes App</h2>
        </div>
        <div class="flex items-center gap-4">
          <div v-if="user" class="flex items-center gap-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-full pl-1 pr-3 py-1 shadow-sm">
            <img 
              v-if="user.photoURL" 
              :src="user.photoURL" 
              :alt="user.displayName || 'User'"
              class="w-7 h-7 rounded-full ring-2 ring-primary/20"
            />
            <div v-else class="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center text-primary font-medium text-xs">
               {{ user.email?.[0]?.toUpperCase() }}
            </div>
            <span class="text-xs font-medium text-slate-700 dark:text-slate-300 hidden sm:inline-block truncate max-w-[120px]">
              {{ user.displayName || user.email }}
            </span>
          </div>
          <Button variant="outline" size="sm" @click="handleLogout" class="rounded-full shadow-sm hover:shadow-md transition-all text-sm font-medium h-9 px-4">
            Logout
          </Button>
        </div>
      </div>
    </header>

    <main class="container mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full max-w-7xl">
      <slot />
    </main>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()
const { user, logout } = useAuth()

const handleLogout = async () => {
  await logout()
  router.push('/login')
}
</script>
