import { presignUploadSchema } from '../../../../../../shared/schemas/storage'
import { createUploadTarget } from '../../../services/storage'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const parsed = presignUploadSchema.safeParse(body)

  if (!parsed.success) {
    throw createError({
      statusCode: 422,
      statusMessage: 'Input unggah gambar tidak valid.',
      data: parsed.error.flatten(),
    })
  }

  return createUploadTarget(useRuntimeConfig(), parsed.data)
})
