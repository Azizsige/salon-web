import { useSortable } from '@vueuse/integrations/useSortable'
import type { MoveEvent, SortableEvent } from 'sortablejs'

export function useTableSortable(
  containerEl: Readonly<Ref<HTMLElement | null>>,
  canDrag: Readonly<Ref<boolean>>,
  onMove: (oldIndex: number, newIndex: number) => void,
  draggableSelector = 'tr',
) {
  const placeholder = ref<unknown[]>([])

  const { option } = useSortable(containerEl, placeholder, {
    watchElement: true,
    draggable: draggableSelector,
    filter: '[data-static-card]',
    handle: '.row-drag-handle',
    animation: 150,
    ghostClass: 'bg-[#FDF2F8]',
    disabled: !canDrag.value,
    onMove(moveEvt: MoveEvent) {
      return !moveEvt.related?.hasAttribute('data-static-card')
    },
    onUpdate(evt: SortableEvent) {
      const { oldIndex, newIndex, oldDraggableIndex, newDraggableIndex, from, item } = evt
      const fromIdx = oldDraggableIndex ?? oldIndex
      const toIdx = newDraggableIndex ?? newIndex
      if (oldIndex == null || fromIdx == null || toIdx == null || fromIdx === toIdx) return
      // Revert DOM order so Vue remains single source of truth.
      from.removeChild(item)
      from.insertBefore(item, from.children[oldIndex] ?? null)
      onMove(fromIdx, toIdx)
    },
  })

  watch([containerEl, canDrag], () => {
    option('disabled', !canDrag.value)
  }, { flush: 'post' })
}
