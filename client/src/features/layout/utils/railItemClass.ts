export const itemClass = (active: boolean) =>
  `rail-item group relative flex min-h-10 shrink-0 items-center gap-3 rounded-[8px] px-3 py-1.5 text-sm transition-colors duration-150 ease-in-out ${
    active
      ? 'bg-sidebar-active font-semibold text-sidebar-accent'
      : 'font-medium text-sidebar-text hover:bg-sidebar-hover hover:text-sidebar-text-strong'
  }`
