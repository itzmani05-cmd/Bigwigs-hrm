import PageHeader from '@/shared/components/ui/PageHeader'
import SpreadsheetEditor from '@/features/spreadsheet/components/SpreadsheetEditor'

const SpreadsheetPage = () => (
  <div className="flex h-[calc(var(--app-vh)*100-9rem)] min-h-[28rem] flex-col gap-4">
    <PageHeader
      title="Spreadsheet"
      subtitle="Work in an Excel-style sheet. Nothing is saved to the server, so download your file when you are done."
    />
    <SpreadsheetEditor className="flex-1" />
  </div>
)

export default SpreadsheetPage
