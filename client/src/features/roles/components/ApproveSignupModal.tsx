import { format } from 'date-fns'
import { useState, type FormEvent } from 'react'
import { buttonClass } from '@/shared/components/ui/Button'
import { inputClass } from '@/shared/components/ui/formStyles'
import { Modal } from '@/shared/components/ui/Modal'

interface ApproveSignupModalProps {
  name: string
  busy: boolean
  onClose: () => void
  onApprove: (profile: { employeeCode: string; joiningDate: string }) => void
}

/** The two things only HR knows, asked while approving a sign-up. */
const ApproveSignupModal = ({ name, busy, onClose, onApprove }: ApproveSignupModalProps) => {
  const [employeeCode, setEmployeeCode] = useState('')
  const [joiningDate, setJoiningDate] = useState(() => format(new Date(), 'yyyy-MM-dd'))
  const code = employeeCode.trim()
  const valid = code.length >= 2 && Boolean(joiningDate)

  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (valid && !busy) onApprove({ employeeCode: code, joiningDate })
  }

  return (
    <Modal title={`Approve ${name}`} onClose={onClose} widthClassName="max-w-md">
      <form onSubmit={submit} className="space-y-4">
        <p className="text-sm text-on-surface-variant">
          Once approved they can sign in. They add their own details the first time they do.
        </p>
        <label className="block text-sm font-medium text-on-surface">
          Employee code
          <input
            autoFocus
            maxLength={50}
            value={employeeCode}
            onChange={(event) => setEmployeeCode(event.target.value)}
            placeholder="e.g. EMP-102"
            className={`${inputClass} mt-1`}
          />
        </label>
        <label className="block text-sm font-medium text-on-surface">
          Joining date
          <input
            type="date"
            value={joiningDate}
            onChange={(event) => setJoiningDate(event.target.value)}
            className={`${inputClass} mt-1`}
          />
        </label>
        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className={buttonClass('ghost')}>
            Close
          </button>
          <button type="submit" disabled={!valid || busy} className={buttonClass()}>
            {busy ? 'Approving…' : 'Approve'}
          </button>
        </div>
      </form>
    </Modal>
  )
}

export default ApproveSignupModal
