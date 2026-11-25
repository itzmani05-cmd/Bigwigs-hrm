// No project logo/image is stored in the data model, so each project gets a
// deterministic colored initial badge in place of one (same idea as the
// initials avatars used for employees elsewhere in the app).
const PROJECT_LOGO_COLORS = [
  'bg-primary text-on-primary',
  'bg-secondary text-on-secondary',
  'bg-tertiary text-on-tertiary',
  'bg-primary-container text-on-primary-container',
  'bg-secondary-container text-on-secondary-container',
  'bg-tertiary-container text-on-tertiary-container',
]

export const projectLogoColor = (id: string) => {
  let hash = 0
  for (let i = 0; i < id.length; i += 1) hash = (hash * 31 + id.charCodeAt(i)) >>> 0
  return PROJECT_LOGO_COLORS[hash % PROJECT_LOGO_COLORS.length]
}
