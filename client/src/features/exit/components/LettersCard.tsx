import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { FileText } from 'lucide-react'
import { toast } from 'sonner'
import { api, getApiErrorMessage, toastApiError } from '@/shared/api/client'
import { formatDate } from '@/shared/utils/format'
import { Card, CardHeader } from '@/shared/components/ui/Card'
import { ErrorState } from '@/shared/components/ui/States'
import { TableSkeleton } from '@/shared/components/ui/Skeleton'

type LetterType = 'RELIEVING' | 'EXPERIENCE'

interface IssuedLetter {
  type: LetterType
  referenceNo: string
  issuedAt: string
}

const LETTERS: Array<{ type: LetterType; title: string; hint: string }> = [
  { type: 'RELIEVING', title: 'Relieving letter', hint: 'Needs an approved settlement.' },
  { type: 'EXPERIENCE', title: 'Experience certificate', hint: 'Confirms role and dates of employment.' },
]

/** Opens the PDF in a new tab; the API needs the auth header, so it is fetched as a blob. */
const openLetter = async (exitId: string, type: LetterType) => {
  const { data } = await api.get<Blob>(`/exits/${exitId}/letters/${type}/pdf`, { responseType: 'blob' })
  const url = URL.createObjectURL(data)
  window.open(url, '_blank', 'noopener')
  setTimeout(() => URL.revokeObjectURL(url), 60_000)
}

/** Issue and download the relieving letter and experience certificate for one exit. */
const LettersCard = ({ exitId, canIssue }: { exitId: string; canIssue: boolean }) => {
  const queryClient = useQueryClient()
  const queryKey = ['exit', exitId, 'letters']

  const {
    data: issued = [],
    isLoading,
    error,
  } = useQuery({
    queryKey,
    queryFn: async () => (await api.get<IssuedLetter[]>(`/exits/${exitId}/letters`)).data,
  })

  const issue = useMutation({
    mutationFn: async (type: LetterType) => (await api.post<IssuedLetter>(`/exits/${exitId}/letters/${type}`)).data,
    onSuccess: () => {
      toast.success('Letter issued.')
      void queryClient.invalidateQueries({ queryKey })
      // The checklist's "letters issued" item depends on this.
      void queryClient.invalidateQueries({ queryKey: ['exit', exitId], exact: true })
    },
    onError: (err) => toastApiError(err, 'Could not issue the letter.'),
  })

  const download = useMutation({
    mutationFn: (type: LetterType) => openLetter(exitId, type),
    onError: (err) => toastApiError(err, 'Could not open the letter.'),
  })

  if (isLoading) return <TableSkeleton />
  if (error) return <ErrorState message={getApiErrorMessage(error, 'Could not load the letters.')} />

  return (
    <Card>
      <CardHeader title="Exit letters" subtitle="Issued after access is revoked." />
      <ul className="divide-y divide-border-base">
        {LETTERS.map((letter) => {
          const done = issued.find((item) => item.type === letter.type)
          return (
            <li key={letter.type} className="flex flex-wrap items-center gap-3 py-3">
              <FileText size={18} className="shrink-0 text-outline" />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-on-surface">{letter.title}</p>
                <p className="text-caption text-on-surface-variant">
                  {done ? `${done.referenceNo} · issued ${formatDate(done.issuedAt)}` : letter.hint}
                </p>
              </div>
              {done ? (
                <button
                  type="button"
                  disabled={download.isPending}
                  onClick={() => download.mutate(letter.type)}
                  className="rounded-control border border-border-base px-3 py-1.5 text-sm font-semibold text-on-surface hover:bg-surface-container-low disabled:opacity-50"
                >
                  View PDF
                </button>
              ) : (
                canIssue && (
                  <button
                    type="button"
                    disabled={issue.isPending}
                    onClick={() => issue.mutate(letter.type)}
                    className="rounded-control bg-primary px-3 py-1.5 text-sm font-semibold text-on-primary hover:bg-primary-container disabled:opacity-50"
                  >
                    Issue
                  </button>
                )
              )}
            </li>
          )
        })}
      </ul>
    </Card>
  )
}

export default LettersCard
