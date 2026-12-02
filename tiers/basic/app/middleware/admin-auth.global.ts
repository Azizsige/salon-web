export default defineNuxtRouteMiddleware(async (to) => {
  if (!to.path.startsWith('/admin') || import.meta.server) {
    return
  }

  const { fetchSession } = useAdminAuth()
  const sessionUser = await fetchSession()

  if (to.path === '/admin/login') {
    if (sessionUser) {
      return navigateTo('/admin', { replace: true })
    }
    return
  }

  if (!sessionUser) {
    return navigateTo({
      path: '/admin/login',
      query: { redirect: to.fullPath },
    }, { replace: true })
  }
})
