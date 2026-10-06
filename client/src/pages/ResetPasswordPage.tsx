import { zodResolver } from '@hookform/resolvers/zod'
import { Loader2 } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { toast } from 'sonner'
import { z } from 'zod'
import AuthLayout from '../components/auth/AuthLayout'
import FormField from '../components/auth/FormField'
import { api, toastApiError } from '../lib/api'

const resetPasswordSchema = z
  .object({
    password: z.string().min(8, 'Must be at least 8 characters.'),
    confirmPassword: z.string().min(1, 'Please confirm your new password'),
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  })

type ResetPasswordFormValues = z.infer<typeof resetPasswordSchema>

const ResetPasswordPage = () => {
  const [searchParams] = useSearchParams()
  const token = searchParams.get('token') ?? ''
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordFormValues>({ resolver: zodResolver(resetPasswordSchema) })

  const onSubmit = async (values: ResetPasswordFormValues) => {
    try {
      await api.post('/auth/reset-password', { token, password: values.password })
      toast.success('Password updated. Log in with your new password.')
      navigate('/login', { replace: true })
    } catch (error) {
      toastApiError(error, 'Could not reset your password.')
    }
  }

  const footer = (
    <div className="mt-8 text-center">
      <Link
        to="/login"
        className="inline-flex items-center gap-1 text-sm font-semibold text-primary transition-colors hover:text-surface-tint"
      >
        <span className="material-symbols-outlined text-[18px]">arrow_back</span>
        Back to Login
      </Link>
    </div>
  )

  if (!token) {
    return (
      <AuthLayout title="Reset link is incomplete" subtitle="Open the link from your email again, or request a new one.">
        <Link
          to="/forgot-password"
          className="flex w-full items-center justify-center rounded bg-primary px-4 py-2 text-sm font-semibold text-on-primary hover:bg-surface-tint"
        >
          Request a new link
        </Link>
        {footer}
      </AuthLayout>
    )
  }

  const visibilityToggle = (
    <button
      type="button"
      onClick={() => setShowPassword((value) => !value)}
      className="cursor-pointer text-outline transition-colors hover:text-on-surface"
      tabIndex={-1}
      aria-label={showPassword ? 'Hide password' : 'Show password'}
    >
      <span className="material-symbols-outlined text-[20px]">{showPassword ? 'visibility_off' : 'visibility'}</span>
    </button>
  )

  return (
    <AuthLayout title="Choose a new password" subtitle="Reset links expire 30 minutes after they're sent.">
      <form className="w-full space-y-5" onSubmit={handleSubmit(onSubmit)} noValidate>
        <FormField
          id="password"
          label="New Password"
          required
          type={showPassword ? 'text' : 'password'}
          placeholder="••••••••"
          autoComplete="new-password"
          icon={<span className="material-symbols-outlined text-[20px]">lock</span>}
          error={errors.password?.message}
          rightElement={visibilityToggle}
          {...register('password')}
        />
        <FormField
          id="confirmPassword"
          label="Confirm New Password"
          required
          type={showPassword ? 'text' : 'password'}
          placeholder="••••••••"
          autoComplete="new-password"
          icon={<span className="material-symbols-outlined text-[20px]">lock</span>}
          error={errors.confirmPassword?.message}
          {...register('confirmPassword')}
        />
        <button
          type="submit"
          disabled={isSubmitting}
          aria-busy={isSubmitting}
          className="flex w-full items-center justify-center gap-2 rounded border border-transparent bg-primary px-4 py-2 text-sm font-semibold text-on-primary shadow-sm transition-colors hover:bg-surface-tint focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:cursor-wait disabled:opacity-80"
        >
          {isSubmitting ? (
            <>
              <Loader2 size={18} className="animate-spin" aria-hidden="true" />
              Updating password...
            </>
          ) : (
            'Update Password'
          )}
        </button>
      </form>
      {footer}
    </AuthLayout>
  )
}

export default ResetPasswordPage
