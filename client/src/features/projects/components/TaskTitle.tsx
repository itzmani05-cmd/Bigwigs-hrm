type Props = {
  title: string | undefined
  renaming: boolean
  setRenaming: (renaming: boolean) => void
  canUpdate: boolean
  onRename: (title: string) => void
}

/** The modal heading; click it to rename the task. */
const TaskTitle = ({ title, renaming, setRenaming, canUpdate, onRename }: Props) =>
  title !== undefined && renaming ? (
    <input
      autoFocus
      defaultValue={title}
      onBlur={(event) => {
        const value = event.target.value.trim()
        if (value && value !== title) onRename(value)
        setRenaming(false)
      }}
      onKeyDown={(event) => {
        const value = event.currentTarget.value.trim()
        if (event.key === 'Enter' && value) {
          onRename(value)
          setRenaming(false)
        }
        if (event.key === 'Escape') setRenaming(false)
      }}
      className="w-full rounded-control border border-border-base bg-surface-container-lowest px-2 py-1 text-base font-bold text-on-surface focus:border-primary focus:outline-none"
    />
  ) : (
    <span
      className={canUpdate ? 'cursor-pointer hover:text-primary' : undefined}
      onClick={() => canUpdate && setRenaming(true)}
    >
      {title ?? 'Task'}
    </span>
  )

export default TaskTitle
