export const itemClass = (active: boolean) =>
  `rail-item group relative flex h-11 shrink-0 items-center gap-3 rounded-[12px] px-3 text-sm transition-colors duration-150 ease-in-out md:mx-auto md:h-[var(--rail-item)] md:w-[var(--rail-item)] md:justify-center md:px-0 ${
    active
      ? 'bg-sidebar-active font-semibold text-sidebar-accent'
      : 'font-medium text-sidebar-text hover:bg-sidebar-hover hover:text-sidebar-text-strong'
  }`
