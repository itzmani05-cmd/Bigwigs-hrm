import { zodResolver } from '@hookform/resolvers/zod'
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
import { getApiErrorMessage } from '@/shared/api/client'
import { newPasswordSchema } from '@/features/auth/utils/passwordRules'
import { Lock, Mail, User } from 'lucide-react'
import SuccessCheck from '@/shared/components/anim/SuccessCheck'

const signupSchema = z
  .object({
    fullName: z.string().trim().min(1, 'Full name is required').max(120, 'Name is too long'),
    email: z.string().min(1, 'Email is required').email('Enter a valid email address'),
    password: newPasswordSchema,
    confirmPassword: z.string().min(1, 'Please confirm your password'),
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  })

type SignupFormValues = z.infer<typeof signupSchema>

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
    formState: { errors, isSubmitting },
  } = useForm<SignupFormValues>({ resolver: zodResolver(signupSchema) })

  const password = useWatch({ control, name: 'password' }) ?? ''

  const onSubmit = async ({ fullName, email, password }: SignupFormValues) => {
    setFormError(null)
    try {
      // No role is sent: HR or an admin picks it while approving the request.
      await registerUser({ fullName: fullName.trim(), email, password })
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
          <p className="ui-note w-full text-sm">
            An administrator needs to approve your access before you can sign in. We&apos;ll email{' '}
            <span className="font-semibold">{submittedEmail}</span> as soon as it&apos;s approved.
          </p>
          <Link
            to="/login"
            className="ui-btn-cta ui-btn-arrow mt-2 flex w-full items-center justify-center gap-2 rounded-control bg-primary px-4 py-2.5 text-sm font-semibold text-on-primary transition-colors hover:bg-primary-container"
          >
            Back to Login
          </Link>
        </div>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout compact title="Create Your Employee Account" subtitle="Register with your work email to access WorkOS.">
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
