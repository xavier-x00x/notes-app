export default defineNuxtRouteMiddleware(async (to) => {
  const { $auth } = useNuxtApp()
  
  // Skip on server-side
  if (import.meta.server) {
    return
  }

  const { user, loading } = useAuth()
  
  // Wait for auth state to be determined
  while (loading.value) {
    await new Promise(resolve => setTimeout(resolve, 100))
  }

  // Check if route requires authentication
  if (to.meta.requiresAuth && !user.value) {
    return navigateTo('/login')
  }

  // Redirect to dashboard if already logged in and trying to access login
  if (to.path === '/login' && user.value) {
    return navigateTo('/dashboard')
  }
})
