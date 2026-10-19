import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { toast } from 'sonner'
import { z } from 'zod'
import AuthButton from '../components/auth/AuthButton'
import AuthLayout from '../components/auth/AuthLayout'
import FormAlert from '../components/auth/FormAlert'
import FormField from '../components/auth/FormField'
import PasswordStrengthMeter from '../components/auth/PasswordStrengthMeter'
import PasswordToggle from '../components/auth/PasswordToggle'
import { api, getApiErrorMessage } from '../lib/api'
import { newPasswordSchema } from '../lib/passwordRules'

const resetPasswordSchema = z
  .object({
    password: newPasswordSchema,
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
  const [formError, setFormError] = useState<string | null>(null)
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordFormValues>({ resolver: zodResolver(resetPasswordSchema) })

  const password = useWatch({ control, name: 'password' }) ?? ''

  const onSubmit = async (values: ResetPasswordFormValues) => {
    setFormError(null)
    try {
      await api.post('/auth/reset-password', { token, password: values.password })
      toast.success('Password updated. Log in with your new password.')
      navigate('/login', { replace: true })
    } catch (error) {
      setFormError(getApiErrorMessage(error, 'Could not reset your password.'))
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

  const visibilityToggle = <PasswordToggle visible={showPassword} onToggle={() => setShowPassword((value) => !value)} />

  return (
    <AuthLayout title="Choose a new password" subtitle="Reset links expire 30 minutes after they're sent.">
      <form className="w-full space-y-5" onSubmit={handleSubmit(onSubmit)} noValidate>
        <FormAlert message={formError} />
        <div>
        <FormField
          id="password"
          label="New Password"
          required
          type={showPassword ? 'text' : 'password'}
          placeholder="••••••••"
          autoComplete="new-password"
          autoFocus
          hint="At least 8 characters, with a letter and a number."
          icon={<span className="material-symbols-outlined text-[20px]">lock</span>}
          error={errors.password?.message}
          rightElement={visibilityToggle}
          {...register('password')}
        />
        <PasswordStrengthMeter password={password} />
        </div>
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
        <AuthButton loading={isSubmitting} loadingText="Updating password...">
          Update Password
        </AuthButton>
      </form>
      {footer}
    </AuthLayout>
  )
}

export default ResetPasswordPage
