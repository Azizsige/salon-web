import type { Ref } from 'vue'
import type { PublicSiteSettings } from '../../../../shared/types/publicLanding'

export function useSalonSeo(settings: Ref<PublicSiteSettings | null>) {
  const runtimeConfig = useRuntimeConfig()
  const appConfig = useAppConfig()

  const siteUrl = computed(() => runtimeConfig.public.siteUrl || 'http://localhost:3000')
  const salonName = computed(() => settings.value?.salonName || 'Web Salon')
  const seoTitle = computed(() => settings.value?.seoTitle || salonName.value)
  const description = computed(
    () =>
      settings.value?.seoDescription
      || settings.value?.heroSubtitle
      || settings.value?.aboutText
      || 'Layanan perawatan rambut dan salon lokal.',
  )
  const logoUrl = computed(() => `${siteUrl.value}${appConfig.salonBrand?.logo || '/logo.svg'}`)

  useSeoMeta({
    title: () => seoTitle.value,
    description: () => description.value,
    ogTitle: () => seoTitle.value,
    ogDescription: () => description.value,
    ogType: 'website',
    ogUrl: () => siteUrl.value,
    twitterCard: 'summary_large_image',
  })

  const current = settings.value
  useSchemaOrg([
    defineLocalBusiness({
      '@type': 'HealthAndBeautyBusiness' as const,
      name: salonName.value,
      description: description.value,
      url: siteUrl.value,
      image: logoUrl.value,
      ...(current?.phone ? { telephone: current.phone } : {}),
      ...(current?.address
        ? {
            address: {
              streetAddress: current.address,
              addressCountry: 'ID',
            },
          }
        : {}),
      ...(current?.instagramUrl ? { sameAs: [current.instagramUrl] } : {}),
    }),
  ])
}
