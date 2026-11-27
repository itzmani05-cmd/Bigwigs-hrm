import { zodResolver } from '@hookform/resolvers/zod'
import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { z } from 'zod'
import AuthButton from '@/features/auth/components/AuthButton'
import AuthLayout from '@/features/auth/components/AuthLayout'
import FormAlert from '@/features/auth/components/FormAlert'
import FormField from '@/features/auth/components/FormField'
import PasswordStrengthMeter from '@/features/auth/components/PasswordStrengthMeter'
import PasswordToggle from '@/features/auth/components/PasswordToggle'
import { useAuth } from '@/shared/context/AuthContext'
import { api, getApiErrorMessage } from '@/shared/api/client'
import { newPasswordSchema } from '@/features/auth/utils/passwordRules'
import { inputClass } from '@/shared/components/ui/formStyles'
import { Lock, Mail, User } from 'lucide-react'
import SuccessCheck from '@/shared/components/anim/SuccessCheck'

const signupSchema = z
  .object({
    fullName: z.string().trim().min(1, 'Full name is required').max(120, 'Name is too long'),
    requestedRoleId: z.string().optional(),
    email: z.string().min(1, 'Email is required').email('Enter a valid email address'),
    password: newPasswordSchema,
    confirmPassword: z.string().min(1, 'Please confirm your password'),
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  })

type SignupFormValues = z.infer<typeof signupSchema>

interface SignupRole {
  id: string
  name: string
}

const SignupPage = () => {
  const { register: registerUser } = useAuth()
  const [formError, setFormError] = useState<string | null>(null)
  const [showPassword, setShowPassword] = useState(false)
  // Set once the account is created: the user now waits for an administrator to approve it.
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null)
  const {
    register,
    handleSubmit,
    control,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<SignupFormValues>({ resolver: zodResolver(signupSchema) })

  const { data: roles } = useQuery({
    queryKey: ['auth', 'signup-roles'],
    queryFn: async () => (await api.get<SignupRole[]>('/auth/signup-roles')).data,
    staleTime: 5 * 60 * 1000,
  })

  const password = useWatch({ control, name: 'password' }) ?? ''

  const onSubmit = async ({ fullName, email, password, requestedRoleId }: SignupFormValues) => {
    setFormError(null)
    // Admins can only approve a role someone asked for, so a role is needed whenever any are offered.
    if (roles && roles.length > 0 && !requestedRoleId) {
      setError('requestedRoleId', { message: 'Select a role' })
      return
    }
    try {
      await registerUser({ fullName: fullName.trim(), email, password, requestedRoleId: requestedRoleId || undefined })
      setSubmittedEmail(email)
    } catch (error) {
      setFormError(getApiErrorMessage(error, 'Could not create your account.'))
    }
  }

  if (submittedEmail) {
    return (
      <AuthLayout compact title="Awaiting approval" subtitle="Your account has been created.">
        <div className="flex flex-col items-center gap-3 text-center">
          <SuccessCheck compact title="Account created" />
          <p className="text-sm text-on-surface">
            An administrator needs to approve your access before you can sign in. We&apos;ll email{' '}
            <span className="font-semibold">{submittedEmail}</span> as soon as it&apos;s approved.
          </p>
          <Link
            to="/login"
            className="mt-2 flex w-full items-center justify-center rounded-control bg-primary px-4 py-2.5 text-sm font-semibold text-on-primary transition-colors hover:bg-primary-container"
          >
            Back to Login
          </Link>
        </div>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout compact title="Create your account" subtitle="Sign up with your work email.">
      <form className="w-full space-y-2" onSubmit={handleSubmit(onSubmit)} noValidate>
        <FormAlert message={formError} />
        <FormField
          id="fullName"
          label="Full Name"
          type="text"
          autoComplete="name"
          autoFocus
          icon={<User size={18} aria-hidden="true" />}
          placeholder="Your full name"
          error={errors.fullName?.message}
          {...register('fullName')}
        />
        <FormField
          id="email"
          label="Email"
          type="email"
          autoComplete="email"
          icon={<Mail size={18} aria-hidden="true" />}
          placeholder="name@company.com"
          error={errors.email?.message}
          {...register('email')}
        />
        {roles && roles.length > 0 && (
          <div>
            <label htmlFor="requestedRoleId" className="mb-1 block text-sm font-medium text-on-surface">
              Role
            </label>
            <select id="requestedRoleId" className={inputClass} defaultValue="" {...register('requestedRoleId')}>
              <option value="">Select a role...</option>
              {roles.map((role) => (
                <option key={role.id} value={role.id}>
                  {role.name}
                </option>
              ))}
            </select>
            {errors.requestedRoleId ? (
              <p role="alert" className="mt-0.5 text-xs text-danger-text">
                {errors.requestedRoleId.message}
              </p>
            ) : (
              <p className="mt-0.5 text-xs text-on-surface-variant">Needs administrator approval.</p>
            )}
          </div>
        )}
        <div>
          <FormField
            id="password"
            label="Password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="new-password"
            placeholder="••••••••"
            icon={<Lock size={18} aria-hidden="true" />}
            error={errors.password?.message}
            rightElement={<PasswordToggle visible={showPassword} onToggle={() => setShowPassword((value) => !value)} />}
            {...register('password')}
          />
          <PasswordStrengthMeter password={password} />
        </div>
        <FormField
          id="confirmPassword"
          label="Confirm Password"
          type={showPassword ? 'text' : 'password'}
          autoComplete="new-password"
          placeholder="••••••••"
          icon={<Lock size={18} aria-hidden="true" />}
          error={errors.confirmPassword?.message}
          {...register('confirmPassword')}
        />
        <AuthButton loading={isSubmitting} loadingText="Creating account..." className="mt-3">
          Sign Up
        </AuthButton>
      </form>
      <p className="mt-3 text-center text-sm text-on-surface">
        Already have an account?{' '}
        <Link
          to="/login"
          className="font-semibold text-primary transition-colors hover:text-surface-tint hover:underline"
        >
          Log in
        </Link>
      </p>
    </AuthLayout>
  )
}

export default SignupPage
