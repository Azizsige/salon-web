import { publicBookingInputSchema } from '../../../../../../shared/schemas/booking'
import type { ApiResponse } from '../../../../../../shared/types/api'
import type { PublicBookingCreated } from '../../../../../../shared/types/booking'
import { extractApiError } from '../../../composables/useApiAction'

function getLocalTodayIso(): string {
  const now = new Date()
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
}

export function usePublicBooking() {
  const selectedServiceId = useState<string>('salon-booking-selected-service', () => '')
  const todayIso = computed(() => getLocalTodayIso())

  const form = reactive({
    serviceId: '',
    requestedDate: getLocalTodayIso(),
    requestedTime: '10:00',
    customerName: '',
    customerWhatsapp: '',
    notes: '',
    website: '',
    turnstileToken: '',
  })

  const submitting = ref(false)
  const errorMessage = ref('')
  const fieldErrors = ref<Record<string, string[] | undefined>>({})
  const createdBooking = ref<PublicBookingCreated | null>(null)

  watch(selectedServiceId, (next) => {
    if (next) {
      form.serviceId = next
      createdBooking.value = null
    }
  }, { immediate: true })

  function selectServiceAndScroll(serviceId: string) {
    selectedServiceId.value = serviceId
    if (import.meta.client) {
      document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  function resetForm(defaultServiceId = '') {
    createdBooking.value = null
    errorMessage.value = ''
    fieldErrors.value = {}
    Object.assign(form, {
      serviceId: defaultServiceId || form.serviceId,
      requestedDate: getLocalTodayIso(),
      requestedTime: '10:00',
      customerName: '',
      customerWhatsapp: '',
      notes: '',
      website: '',
      turnstileToken: '',
    })
  }

  async function submit() {
    errorMessage.value = ''
    fieldErrors.value = {}
    const parsed = publicBookingInputSchema.safeParse(form)
    if (!parsed.success) {
      fieldErrors.value = parsed.error.flatten().fieldErrors
      errorMessage.value = 'Periksa kembali kolom yang masih belum sesuai.'
      return false
    }

    submitting.value = true
    try {
      const res = await $fetch<ApiResponse<PublicBookingCreated>>('/api/public/bookings', {
        method: 'POST',
        body: parsed.data,
      })
      createdBooking.value = res.data
      return true
    } catch (err: unknown) {
      const apiErr = extractApiError(err, 'Permintaan booking belum dapat dikirim. Coba beberapa saat lagi.')
      errorMessage.value = apiErr.message
      fieldErrors.value = apiErr.fieldErrors ?? {}
      return false
    } finally {
      submitting.value = false
    }
  }

  return { form, todayIso, submitting, errorMessage, fieldErrors, createdBooking, selectServiceAndScroll, resetForm, submit }
}
