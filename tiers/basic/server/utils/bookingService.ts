export interface BookingSpikeResult {
  tier: 'basic' | 'standard'
  mode: string
}

export function createBooking(): BookingSpikeResult {
  return {
    tier: 'basic',
    mode: 'free-time-request',
  }
}
