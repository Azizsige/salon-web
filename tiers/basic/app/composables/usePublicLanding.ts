import type { PublicLandingPayload } from '../../../../shared/types/publicLanding'

export function usePublicLanding() {
  return useFetch<PublicLandingPayload>('/api/public/landing', {
    key: 'public-landing',
  })
}
