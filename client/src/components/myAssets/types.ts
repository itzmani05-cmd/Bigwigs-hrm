export const MY_ASSETS_TABS = ['My Assets', 'Requests', 'History'] as const
export type MyAssetsTab = (typeof MY_ASSETS_TABS)[number]

export type ActionModalMode = 'new' | 'issue' | 'replacement' | 'return'
