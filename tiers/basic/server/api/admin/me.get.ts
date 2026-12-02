export default defineEventHandler((event) => {
  const adminUser = event.context.adminUser
  if (!adminUser) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Sesi admin diperlukan.',
    })
  }

  return {
    user: {
      id: adminUser.id,
      name: adminUser.name,
      email: adminUser.email,
    },
  }
})
