import type { Entry } from './sidebarNav'

/** Rail sizes. Short screens get smaller items so more of them fit before"More" is needed. */
export interface RailSizes {
  item: number
  gap: number
  divider: number
  logo: number
  avatar: number
  showDividers: boolean
}

export const FULL: RailSizes = { item: 44, gap: 6, divider: 13, logo: 40, avatar: 36, showDividers: true }

export const COMPACT: RailSizes = { item: 40, gap: 4, divider: 13, logo: 36, avatar: 32, showDividers: true }

export const TINY: RailSizes = { ...COMPACT, divider: 0, showDividers: false }

export const railSizesFor = (height: number) => (height < 560 ? TINY : height < 720 ? COMPACT : FULL)

/**
 * How many entries fit in`avail` px. Children of the rail (icons, group
 * dividers, the More button) are separated by`gap`; a divider only ever sits
 * *before* an icon, so cutting the list can never leave one trailing.
 * Returns the count of entries to show; the rest go into More.
 */
export const fitCount = (entries: Entry[], avail: number, sizes: RailSizes) => {
  const heightOf = (count: number, withMore: boolean) => {
    const children: number[] = []
    for (let i = 0; i < count; i += 1) {
      if (i > 0 && sizes.showDividers && entries[i].section !== entries[i - 1].section) children.push(sizes.divider)
      children.push(sizes.item)
    }
    if (withMore) children.push(sizes.item)
    return children.reduce((sum, h) => sum + h, 0) + Math.max(children.length - 1, 0) * sizes.gap
  }
  if (heightOf(entries.length, false) <= avail) return entries.length
  let count = entries.length - 1
  while (count > 0 && heightOf(count, true) > avail) count -= 1
  return count
}
