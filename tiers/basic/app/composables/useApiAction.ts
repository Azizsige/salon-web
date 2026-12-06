import type { ApiResponse } from '../../../../shared/types/api'

export interface ApiActionError {
  statusCode: number
  message: string
  fieldErrors?: Record<string, string[] | undefined>
}

export function extractApiError(err: unknown, fallback = 'Permintaan gagal diproses.'): ApiActionError {
  const e = err as {
    statusCode?: number
    status?: number
    statusMessage?: string
    data?: {
      statusCode?: number
      statusMessage?: string
      message?: string
      errors?: Record<string, string[] | undefined>
      data?: {
        message?: string
        errors?: Record<string, string[] | undefined>
        fieldErrors?: Record<string, string[] | undefined>
      }
    }
  }

  const statusCode = e?.data?.statusCode ?? e?.statusCode ?? e?.status ?? 500
  const message = e?.data?.data?.message
    || e?.data?.message
    || e?.data?.statusMessage
    || e?.statusMessage
    || fallback
  const fieldErrors = e?.data?.data?.errors ?? e?.data?.errors ?? e?.data?.data?.fieldErrors

  return { statusCode, message, fieldErrors }
}

export function useApiAction() {
  const toast = useToast()

  async function runAction<T>(
    action: () => Promise<ApiResponse<T>>,
  ): Promise<{ data: T | null, message: string | null, error: ApiActionError | null }> {
    try {
      const response = await action()
      if (response?.message) {
        toast.add({
          title: response.message,
          color: 'success',
          icon: 'i-heroicons-check-circle',
        })
      }
      return { data: response.data, message: response.message, error: null }
    } catch (err: unknown) {
      const parsed = extractApiError(err)
      if (parsed.statusCode === 401) {
        await navigateTo('/admin/login', { replace: true })
      }
      toast.add({
        title: parsed.message,
        color: 'error',
        icon: 'i-heroicons-exclamation-circle',
      })
      return { data: null, message: null, error: parsed }
    }
  }

  return { runAction }
}
