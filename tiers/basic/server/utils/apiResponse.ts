import type { H3Event } from 'h3'
import type { ZodType } from 'zod'
import type { ApiFilterMeta, ApiPaginatedResponse, ApiResponse, ApiStatusCounts, ApiTestimonialSummary } from '../../../../shared/types/api'

export function apiOk<T>(data: T, message: string): ApiResponse<T> {
  return { success: true, message, data }
}

export function apiPaginated<T>(
  data: T[],
  pagination: { page: number, limit: number, total: number },
  filters: ApiFilterMeta,
  message: string,
  counts?: ApiStatusCounts,
  summary?: ApiTestimonialSummary,
): ApiPaginatedResponse<T> {
  const totalPages = Math.max(1, Math.ceil(pagination.total / pagination.limit))
  return {
    success: true,
    message,
    data,
    meta: {
      pagination: {
        page: pagination.page,
        limit: pagination.limit,
        total: pagination.total,
        totalPages,
      },
      filters,
      ...(counts ? { counts } : {}),
      ...(summary ? { summary } : {}),
    },
  }
}

export function throwApiError(
  statusCode: number,
  message: string,
  errors?: Record<string, string[] | undefined>,
): never {
  throw createError({
    statusCode,
    statusMessage: message,
    data: { success: false, message, ...(errors ? { errors } : {}) },
  })
}

export function parseValidatedQuery<T>(event: H3Event, schema: ZodType<T>): T {
  const raw = getQuery(event)
  const parsed = schema.safeParse(raw)
  if (!parsed.success) {
    throwApiError(422, 'Parameter filter atau pagination tidak valid.', parsed.error.flatten().fieldErrors)
  }
  return parsed.data
}
