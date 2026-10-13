import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { z } from 'zod'
import AuthButton from '../components/auth/AuthButton'
import AuthLayout from '../components/auth/AuthLayout'
import FormField from '../components/auth/FormField'
import { api, toastApiError } from '../lib/api'

const RESEND_COOLDOWN_SECONDS = 30

const forgotPasswordSchema = z.object({
  email: z.string().trim().min(1, 'Email is required').email('Enter a valid email address'),
})

type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>

const ForgotPasswordPage = () => {
  const [sentTo, setSentTo] = useState<string | null>(null)
  const [cooldown, setCooldown] = useState(0)
  const [resending, setResending] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordFormValues>({ resolver: zodResolver(forgotPasswordSchema) })

  useEffect(() => {
    if (cooldown <= 0) return
    const timer = setTimeout(() => setCooldown((value) => value - 1), 1000)
    return () => clearTimeout(timer)
  }, [cooldown])

  const sendLink = async (email: string) => {
    await api.post('/auth/forgot-password', { email })
    setSentTo(email)
    setCooldown(RESEND_COOLDOWN_SECONDS)
  }

  const onSubmit = async (values: ForgotPasswordFormValues) => {
    try {
      await sendLink(values.email)
    } catch (error) {
      toastApiError(error)
    }
  }

  const onResend = async () => {
    if (!sentTo) return
    setResending(true)
    try {
      await sendLink(sentTo)
    } catch (error) {
      toastApiError(error)
    } finally {
      setResending(false)
    }
  }

  return (
    <AuthLayout
      title="Reset your password"
      subtitle="Enter your email address and we'll send you a link to reset your password."
      footer={<p className="text-xs text-on-surface-variant">© {new Date().getFullYear()} BIGWIGS WORKOS. All rights reserved.</p>}
    >
      {sentTo ? (
        <div role="status" className="rounded bg-surface-container-low p-4 text-center text-sm text-on-surface">
          <p>
            If an account exists for <strong className="break-all">{sentTo}</strong>, a reset link is on its way. It
            expires in 30 minutes.
          </p>
          <p className="mt-2 text-xs text-on-surface-variant">Don&apos;t see it? Check your spam folder.</p>
          <button
            type="button"
            onClick={onResend}
            disabled={cooldown > 0 || resending}
            className="mt-3 text-sm font-semibold text-primary transition-colors hover:text-surface-tint disabled:cursor-not-allowed disabled:opacity-60"
          >
            {resending ? 'Sending...' : cooldown > 0 ? `Resend link in ${cooldown}s` : 'Resend link'}
          </button>
        </div>
      ) : (
        <form className="w-full space-y-6" onSubmit={handleSubmit(onSubmit)} noValidate>
          <FormField
            id="email"
            label="Email Address"
            required
            type="email"
            autoComplete="email"
            autoFocus
            placeholder="name@company.com"
            icon={<span className="material-symbols-outlined text-[18px]">mail</span>}
            error={errors.email?.message}
            {...register('email')}
          />
          <AuthButton loading={isSubmitting} loadingText="Sending...">
            Send Reset Link
          </AuthButton>
        </form>
      )}

      <div className="mt-8 text-center">
        <Link
          to="/login"
          className="inline-flex items-center gap-1 text-sm font-semibold text-primary transition-colors hover:text-surface-tint"
        >
          <span className="material-symbols-outlined text-[18px]">arrow_back</span>
          Back to Login
        </Link>
      </div>
    </AuthLayout>
  )
}

export default ForgotPasswordPage
