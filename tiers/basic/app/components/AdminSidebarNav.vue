<script setup lang="ts">
const props = defineProps<{ collapsed?: boolean }>()
const emit = defineEmits<{ navigate: [] }>()
const { groups, isEntryActive } = useAdminNavigation()
</script>

<template>
  <nav aria-label="Navigasi utama panel admin" class="flex flex-col gap-6">
    <section v-for="group in groups" :key="group.id" class="space-y-1">
      <p v-if="!props.collapsed" class="mb-2 px-3 text-[11px] font-semibold tracking-[0.08em] text-[#57534E]">
        {{ group.label }}
      </p>

      <ul class="space-y-1">
        <li v-for="item in group.items" :key="item.key">
          <UTooltip
            :text="item.locked ? `${item.label} (Paket Standard)` : item.label"
            :disabled="!props.collapsed"
            :content="{ side: 'right' }"
          >
            <NuxtLink
              :to="item.to"
              :aria-current="isEntryActive(item) ? 'page' : undefined"
              :aria-label="props.collapsed ? item.label : undefined"
              class="group relative flex min-h-11 items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors"
              :class="[
                props.collapsed ? 'justify-center px-2' : 'justify-between',
                isEntryActive(item)
                  ? 'bg-[#FDF2F8] font-semibold text-[#9D174D]'
                  : 'font-medium text-[#1C1917] hover:bg-[#FAF8F4]',
              ]"
              @click="emit('navigate')"
            >
              <span v-if="isEntryActive(item)" aria-hidden="true" class="absolute inset-y-2 left-0 w-1 rounded-r-full bg-[#BE185D]" />

              <span class="flex min-w-0 items-center gap-3">
                <UIcon
                  :name="item.icon"
                  aria-hidden="true"
                  class="h-[18px] w-[18px] shrink-0"
                  :class="isEntryActive(item) ? 'text-[#BE185D]' : 'text-[#57534E] group-hover:text-[#1C1917]'"
                />
                <span v-if="!props.collapsed" class="truncate">{{ item.label }}</span>
              </span>

              <span
                v-if="item.badge && !props.collapsed"
                class="shrink-0 rounded-md border border-[#FDE68A] bg-[#FEF3C7] px-2 py-0.5 text-[10px] font-semibold text-[#92400E]"
              >
                {{ item.badge }}
              </span>
            </NuxtLink>
          </UTooltip>
        </li>
      </ul>
    </section>
  </nav>
</template>
