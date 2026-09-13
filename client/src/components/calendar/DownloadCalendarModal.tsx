import { useState } from 'react'
import { toast } from 'sonner'
import { api } from '../../lib/api'
import Modal from '../ui/Modal'

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

const selectClass =
  'w-full rounded-lg border border-border-base bg-bg-subtle px-3 py-2 text-sm text-on-surface transition-colors focus:border-primary focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary/20'

interface DownloadCalendarModalProps {
  year: number
  onClose: () => void
}

const DownloadCalendarModal = ({ year, onClose }: DownloadCalendarModalProps) => {
  const [type, setType] = useState<'month' | 'year'>('month')
  const [selectedYear, setSelectedYear] = useState(year)
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1)
  const [isDownloading, setIsDownloading] = useState(false)

  const currentYear = new Date().getFullYear()
  const yearOptions = Array.from({ length: 6 }, (_, index) => currentYear - 2 + index)

  const handleDownload = async () => {
    setIsDownloading(true)
    try {
      const url =
        type === 'month'
          ? `/calendar/download/month?year=${selectedYear}&month=${selectedMonth}`
          : `/calendar/download/year?year=${selectedYear}`
      const response = await api.get<Blob>(url, { responseType: 'blob' })
      const fileName =
        type === 'month'
          ? `${MONTH_NAMES[selectedMonth - 1]}_${selectedYear}_Calendar.pdf`
          : `Calendar_${selectedYear}.pdf`

      const blobUrl = URL.createObjectURL(response.data)
      const link = document.createElement('a')
      link.href = blobUrl
      link.download = fileName
      document.body.appendChild(link)
      link.click()
      link.remove()
      URL.revokeObjectURL(blobUrl)

      toast.success('Calendar downloaded')
      onClose()
    } catch {
      toast.error('Could not download the calendar.')
    } finally {
      setIsDownloading(false)
    }
  }

  return (
    <Modal title="Download Calendar" onClose={onClose}>
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <span className="text-caption text-on-surface-variant">Download Type</span>
          <div className="flex gap-4">
            <label className="flex items-center gap-2 text-sm text-on-surface">
              <input
                type="radio"
                name="calendar-download-type"
                checked={type === 'month'}
                onChange={() => setType('month')}
              />
              Month-wise
            </label>
            <label className="flex items-center gap-2 text-sm text-on-surface">
              <input
                type="radio"
                name="calendar-download-type"
                checked={type === 'year'}
                onChange={() => setType('year')}
              />
              Year-wise
            </label>
          </div>
        </div>

        <div className={`grid gap-3 ${type === 'month' ? 'grid-cols-2' : 'grid-cols-1'}`}>
          <label className="block">
            <span className="mb-1 block text-caption text-on-surface-variant">Select Year</span>
            <select
              className={selectClass}
              value={selectedYear}
              onChange={(event) => setSelectedYear(Number(event.target.value))}
            >
              {yearOptions.map((yearOption) => (
                <option key={yearOption} value={yearOption}>
                  {yearOption}
                </option>
              ))}
            </select>
          </label>
          {type === 'month' && (
            <label className="block">
              <span className="mb-1 block text-caption text-on-surface-variant">Select Month</span>
              <select
                className={selectClass}
                value={selectedMonth}
                onChange={(event) => setSelectedMonth(Number(event.target.value))}
              >
                {MONTH_NAMES.map((month, index) => (
                  <option key={month} value={index + 1}>
                    {month}
                  </option>
                ))}
              </select>
            </label>
          )}
        </div>

        <div className="flex justify-end gap-2 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-4 py-2 text-body-semibold text-on-surface-variant hover:bg-surface-container"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleDownload}
            disabled={isDownloading}
            className="rounded-lg bg-primary px-4 py-2 text-body-semibold text-on-primary hover:bg-primary-container disabled:opacity-60"
          >
            {isDownloading ? 'Downloading...' : 'Download'}
          </button>
        </div>
      </div>
    </Modal>
  )
}

export default DownloadCalendarModal
