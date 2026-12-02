import { enforceAdminApiAuth } from '../utils/adminGuard'

export default defineEventHandler(async (event) => {
  await enforceAdminApiAuth(
    {
      pathname: getRequestURL(event).pathname,
      headers: event.headers,
      context: event.context,
    },
    headers => useAuth().api.getSession({ headers }),
  )
})
