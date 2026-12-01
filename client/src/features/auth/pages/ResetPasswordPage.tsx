import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { toast } from 'sonner'
import { z } from 'zod'
import AuthButton from '@/features/auth/components/AuthButton'
import AuthLayout from '@/features/auth/components/AuthLayout'
import FormAlert from '@/features/auth/components/FormAlert'
import FormField from '@/features/auth/components/FormField'
import PasswordStrengthMeter from '@/features/auth/components/PasswordStrengthMeter'
import PasswordToggle from '@/features/auth/components/PasswordToggle'
import { api, getApiErrorMessage } from '@/shared/api/client'
import { newPasswordSchema } from '@/features/auth/utils/passwordRules'
import { ArrowLeft, Lock } from 'lucide-react'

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
        <ArrowLeft size={18} strokeWidth={1.75} />
        Back to Login
      </Link>
    </div>
  )

  if (!token) {
    return (
      <AuthLayout
        title="Reset link is incomplete"
        subtitle="Open the link from your email again, or request a new one."
      >
        <Link
          to="/forgot-password"
          className="ui-btn-cta ui-btn-arrow flex w-full items-center justify-center gap-2 rounded-control bg-primary px-4 py-2 text-sm font-semibold text-on-primary hover:bg-primary-container"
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
            icon={<Lock size={20} strokeWidth={1.75} />}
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
          icon={<Lock size={20} strokeWidth={1.75} />}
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
