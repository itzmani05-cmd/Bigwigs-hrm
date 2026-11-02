import SpreadsheetEditor from '../spreadsheet/SpreadsheetEditor'

/** One Excel-style sheet per project, kept in this browser only (never sent to the server). */
const ProjectSheetTab = ({ projectId }: { projectId: string }) => (
  <div className="flex h-[calc(var(--app-vh)*100-20rem)] min-h-[28rem] resize-y flex-col gap-2 overflow-hidden pb-2">
    <SpreadsheetEditor storageKey={`project-sheet:${projectId}`} className="flex-1" />
    <p className="text-sm text-on-surface-variant">
      This sheet is stored only in your browser, not on the server. Download it to share with others.
    </p>
  </div>
)

export default ProjectSheetTab
