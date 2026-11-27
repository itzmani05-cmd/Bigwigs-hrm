import '@univerjs/preset-sheets-core/lib/index.css'
import { UniverSheetsCorePreset } from '@univerjs/preset-sheets-core'
import sheetsCoreEnUS from '@univerjs/preset-sheets-core/locales/en-US'
import { createUniver, LocaleType, mergeLocales } from '@univerjs/presets'
import { Download, FilePlus2, Upload } from 'lucide-react'
import { createElement, useCallback, useEffect, useRef } from 'react'
import { toast } from 'sonner'

type UniverAPI = ReturnType<typeof createUniver>['univerAPI']
type CellValue = string | number | boolean | null
type Cell = { v?: CellValue; f?: string }
type CellMap = Record<string, Record<string, Cell>>

const buttonClass =
  'flex h-6 items-center gap-1 whitespace-nowrap rounded border border-border-base bg-surface-container-lowest px-2 text-xs font-semibold text-on-surface transition-colors hover:border-primary hover:bg-primary-fixed hover:text-primary'

type Snapshot = {
  name?: string
  sheetOrder: string[]
  sheets: Record<string, { name: string; cellData?: CellMap }>
}

type FileHandle = {
  name: string
  createWritable: () => Promise<{ write: (data: Blob) => Promise<void>; close: () => Promise<void> }>
}

const XLSX_MIME = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'

const buildXlsx = async (snapshot: Snapshot) => {
  const { Workbook } = await import('exceljs')
  const workbook = new Workbook()
  for (const id of snapshot.sheetOrder) {
    const sheet = snapshot.sheets[id]
    const worksheet = workbook.addWorksheet(sheet.name || 'Sheet')
    for (const [r, cols] of Object.entries(sheet.cellData ?? {})) {
      for (const [c, cell] of Object.entries(cols)) {
        const target = worksheet.getCell(Number(r) + 1, Number(c) + 1)
        if (cell.f) target.value = { formula: cell.f.replace(/^=/, ''), result: cell.v ?? undefined } as never
        else if (cell.v !== undefined && cell.v !== null) target.value = cell.v
      }
    }
  }
  return new Blob([await workbook.xlsx.writeBuffer()], { type: XLSX_MIME })
}

interface SpreadsheetEditorProps {
  /** A saved workbook snapshot to open. Without one the sheet starts blank. */
  initialData?: unknown
  /** Called (after a short pause) with the workbook snapshot whenever the sheet changes. */
  onChange?: (snapshot: unknown) => void
  /** Open the sheet for reading only. */
  readOnly?: boolean
  className?: string
}

/**
 * Excel-style editor. It does not store anything itself: the page that uses it decides where
 * the sheet lives. Pass `initialData` to open a saved sheet and `onChange` to be told about
 * edits (the project sheet saves them to the server; the standalone page keeps nothing).
 * After the user downloads (in browsers that support it), the chosen file stays linked and
 * is rewritten on every change. Remount the editor (change its `key`) to load different data.
 */
const SpreadsheetEditor = ({ initialData, onChange, readOnly = false, className = '' }: SpreadsheetEditorProps) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const apiRef = useRef<UniverAPI | null>(null)
  const fileRef = useRef<HTMLInputElement>(null)
  const linkedFileRef = useRef<FileHandle | null>(null)
  const writeQueueRef = useRef<Promise<void>>(Promise.resolve())
  // The header buttons are rendered by Univer, so they call the latest handlers through this ref.
  const actionsRef = useRef({ onNew: () => {}, onOpen: () => {}, onDownload: () => {} })
  const onChangeRef = useRef(onChange)
  onChangeRef.current = onChange
  const persistRef = useRef<() => void>(() => {})

  const syncLinkedFile = (snapshot: Snapshot) => {
    const handle = linkedFileRef.current
    if (!handle) return
    writeQueueRef.current = writeQueueRef.current.then(async () => {
      try {
        const writable = await handle.createWritable()
        await writable.write(await buildXlsx(snapshot))
        await writable.close()
      } catch {
        // File moved, locked (e.g. open in Excel) or permission revoked: stop syncing.
        if (linkedFileRef.current === handle) {
          linkedFileRef.current = null
          toast.error(`Stopped syncing ${handle.name}. Download again to relink it.`)
        }
      }
    })
  }

  useEffect(() => {
    if (!containerRef.current) return
    const { univerAPI } = createUniver({
      locale: LocaleType.EN_US,
      locales: { [LocaleType.EN_US]: mergeLocales(sheetsCoreEnUS) },
      presets: [UniverSheetsCorePreset({ container: containerRef.current })],
    })
    univerAPI.createWorkbook((initialData as Parameters<typeof univerAPI.createWorkbook>[0]) ?? {})
    if (readOnly) univerAPI.getActiveWorkbook()?.setEditable(false)
    apiRef.current = univerAPI

    // Put the actions on the same row as the ribbon tabs (Start, Insert, Formula, ...).
    const HeaderActions = () =>
      createElement(
        'div',
        { className: 'flex items-center gap-2' },
        !readOnly &&
          createElement(
            'button',
            { type: 'button', className: buttonClass, onClick: () => actionsRef.current.onNew() },
            createElement(FilePlus2, { size: 14 }),
            'New',
          ),
        !readOnly &&
          createElement(
            'button',
            { type: 'button', className: buttonClass, onClick: () => actionsRef.current.onOpen() },
            createElement(Upload, { size: 14 }),
            'Open .xlsx',
          ),
        createElement(
          'button',
          { type: 'button', className: buttonClass, onClick: () => actionsRef.current.onDownload() },
          createElement(Download, { size: 14 }),
          'Download .xlsx',
        ),
      )
    const headerPart = univerAPI.registerUIPart(univerAPI.Enum.BuiltInUIPart.HEADER_MENU, HeaderActions)

    // True from an edit until it has been handed to onChange; closing the editor only saves real edits.
    let dirty = false
    // What was last handed out: clicking around fires editor commands too, so only real changes are reported.
    let lastSent = JSON.stringify(univerAPI.getActiveWorkbook()?.save() ?? null)
    const persist = () => {
      dirty = false
      const snapshot = univerAPI.getActiveWorkbook()?.save()
      if (!snapshot) return
      const serialized = JSON.stringify(snapshot)
      if (serialized === lastSent) return
      lastSent = serialized
      syncLinkedFile(snapshot as unknown as Snapshot)
      if (!readOnly) onChangeRef.current?.(snapshot)
    }
    persistRef.current = persist
    let timer: ReturnType<typeof setTimeout> | undefined
    const listener = univerAPI.addEvent(univerAPI.Event.CommandExecuted, () => {
      dirty = true
      clearTimeout(timer)
      timer = setTimeout(persist, 800)
    })

    return () => {
      clearTimeout(timer)
      if (dirty) persist()
      listener.dispose()
      headerPart.dispose()
      apiRef.current = null
      univerAPI.dispose()
    }
    // The editor is opened once per mount; the parent remounts it (new key) to load other data.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const replaceWorkbook = (data: Parameters<UniverAPI['createWorkbook']>[0]) => {
    const api = apiRef.current
    if (!api) return
    const current = api.getActiveWorkbook()
    if (current) api.disposeUnit(current.getId())
    api.createWorkbook(data)
  }

  const handleNew = () => {
    if (!window.confirm('Start a new blank sheet? The current sheet will be cleared.')) return
    replaceWorkbook({})
    persistRef.current()
  }

  const handleImport = useCallback(async (file: File) => {
    try {
      const { Workbook } = await import('exceljs')
      const workbook = new Workbook()
      await workbook.xlsx.load(await file.arrayBuffer())

      const sheets: Record<string, unknown> = {}
      const sheetOrder: string[] = []
      workbook.eachSheet((worksheet, index) => {
        const id = `sheet-${index}`
        const cellData: Record<number, Record<number, Cell>> = {}
        worksheet.eachRow({ includeEmpty: false }, (row, rowNumber) => {
          row.eachCell({ includeEmpty: false }, (cell, colNumber) => {
            const raw = cell.value as unknown
            let entry: Cell
            if (raw && typeof raw === 'object' && 'formula' in raw) {
              const formula = raw as { formula: string; result?: CellValue }
              entry = { f: `=${formula.formula}`, v: formula.result ?? null }
            } else if (raw instanceof Date) {
              entry = { v: raw.toISOString().slice(0, 10) }
            } else if (raw && typeof raw === 'object') {
              entry = { v: cell.text }
            } else {
              entry = { v: raw as CellValue }
            }
            ;(cellData[rowNumber - 1] ??= {})[colNumber - 1] = entry
          })
        })
        sheets[id] = {
          id,
          name: worksheet.name,
          cellData,
          rowCount: Math.max(100, worksheet.rowCount + 20),
          columnCount: Math.max(26, worksheet.columnCount + 5),
        }
        sheetOrder.push(id)
      })

      if (sheetOrder.length === 0) throw new Error('empty')
      replaceWorkbook({ id: `import-${Date.now()}`, name: file.name, sheetOrder, sheets } as never)
      persistRef.current()
      toast.success(`Opened ${file.name}`)
    } catch {
      toast.error('Could not read that file. Please choose a valid .xlsx file.')
    }
  }, [])

  const handleExport = async () => {
    const workbookApi = apiRef.current?.getActiveWorkbook()
    if (!workbookApi) return
    try {
      const snapshot = workbookApi.save() as unknown as Snapshot
      const fileName = `${(snapshot.name || 'spreadsheet').replace(/\.xlsx$/i, '')}.xlsx`
      const blob = await buildXlsx(snapshot)

      const picker = (
        window as unknown as {
          showSaveFilePicker?: (options: unknown) => Promise<FileHandle>
        }
      ).showSaveFilePicker
      if (picker) {
        try {
          const handle = await picker({
            suggestedName: fileName,
            types: [{ description: 'Excel workbook', accept: { [XLSX_MIME]: ['.xlsx'] } }],
          })
          const writable = await handle.createWritable()
          await writable.write(blob)
          await writable.close()
          linkedFileRef.current = handle
          toast.success(`Saved to ${handle.name}. Further changes will update this file automatically.`)
          return
        } catch (error) {
          if ((error as { name?: string }).name === 'AbortError') return
          // Fall through to a normal download.
        }
      }

      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = fileName
      link.click()
      URL.revokeObjectURL(url)
      toast.info('This browser cannot keep the file in sync. Download again to get the latest changes.')
    } catch {
      toast.error('Could not export the sheet.')
    }
  }

  actionsRef.current = {
    onNew: handleNew,
    onOpen: () => fileRef.current?.click(),
    onDownload: () => void handleExport(),
  }

  return (
    <div className={`flex min-h-0 flex-col gap-3 ${className}`}>
      <input
        ref={fileRef}
        type="file"
        accept=".xlsx"
        hidden
        onChange={(event) => {
          const file = event.target.files?.[0]
          event.target.value = ''
          if (file) void handleImport(file)
        }}
      />
      <div
        ref={containerRef}
        className="min-h-0 flex-1 overflow-hidden rounded-surface border border-border-base bg-surface-container-lowest"
      />
    </div>
  )
}

export default SpreadsheetEditor
