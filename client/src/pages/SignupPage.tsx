import { zodResolver } from '@hookform/resolvers/zod'
import axios from 'axios'
import { useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { z } from 'zod'
import AuthButton from '../components/auth/AuthButton'
import AuthLayout from '../components/auth/AuthLayout'
import FormAlert from '../components/auth/FormAlert'
import FormField from '../components/auth/FormField'
import PasswordStrengthMeter from '../components/auth/PasswordStrengthMeter'
import PasswordToggle from '../components/auth/PasswordToggle'
import { useAuth } from '../context/AuthContext'
import { getApiErrorMessage } from '../lib/api'
import { newPasswordSchema } from '../lib/passwordRules'

const signupSchema = z
  .object({
    fullName: z.string().trim().min(1, 'Full name is required'),
    email: z.string().trim().min(1, 'Work email is required').email('Enter a valid email address'),
    password: newPasswordSchema,
    confirmPassword: z.string().min(1, 'Please confirm your password'),
    agree: z.boolean().refine((value) => value === true, {
      message: 'You must agree to the Terms of Service and Privacy Policy',
    }),
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  })

type SignupFormValues = z.infer<typeof signupSchema>

const SignupPage = () => {
  const { register: registerAccount } = useAuth()
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  const [formError, setFormError] = useState<string | null>(null)
  // Stays true after a successful signup while the dashboard loads, so the
  // button keeps showing progress instead of snapping back to "Sign Up".
  const [redirecting, setRedirecting] = useState(false)
  const {
    register,
    handleSubmit,
    setError,
    control,
    formState: { errors, isSubmitting },
  } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: { agree: false },
  })

  const isLoading = isSubmitting || redirecting
  const password = useWatch({ control, name: 'password' }) ?? ''

  const onSubmit = async (values: SignupFormValues) => {
    setFormError(null)
    try {
      await registerAccount({
        fullName: values.fullName,
        email: values.email,
        password: values.password,
      })
      setRedirecting(true)
      navigate('/dashboard', { replace: true })
    } catch (error) {
      const status = axios.isAxiosError(error) ? error.response?.status : undefined
      const message = getApiErrorMessage(error, 'Could not create your account.')
      if (status === 409) {
        setError('email', { message: 'An account with this email already exists. Try logging in instead.' })
      } else if (status === 403) {
        setError('email', { message })
      } else {
        setFormError(message)
      }
    }
  }

  return (
    <AuthLayout title="Create your account" subtitle="Join BIGWIGS WORKOS and streamline your enterprise.">
      <form className="w-full space-y-5" onSubmit={handleSubmit(onSubmit)} noValidate>
        <FormAlert message={formError} />
        <FormField
          id="fullName"
          label="Full Name"
          required
          type="text"
          autoComplete="name"
          autoFocus
          placeholder="Jane Doe"
          icon={<span className="material-symbols-outlined text-[20px]">person</span>}
          error={errors.fullName?.message}
          {...register('fullName')}
        />
        <FormField
          id="email"
          label="Work Email"
          required
          type="email"
          autoComplete="email"
          placeholder="jane@company.com"
          icon={<span className="material-symbols-outlined text-[20px]">mail</span>}
          error={errors.email?.message}
          {...register('email')}
        />
        <div>
          <FormField
            id="password"
            label="Password"
            required
            type={showPassword ? 'text' : 'password'}
            autoComplete="new-password"
            placeholder="••••••••"
            icon={<span className="material-symbols-outlined text-[20px]">lock</span>}
            error={errors.password?.message}
            hint="At least 8 characters, with a letter and a number."
            rightElement={<PasswordToggle visible={showPassword} onToggle={() => setShowPassword((value) => !value)} />}
            {...register('password')}
          />
          <PasswordStrengthMeter password={password} />
        </div>
        <FormField
          id="confirmPassword"
          label="Confirm Password"
          required
          type={showPassword ? 'text' : 'password'}
          autoComplete="new-password"
          placeholder="••••••••"
          icon={<span className="material-symbols-outlined text-[20px]">lock</span>}
          error={errors.confirmPassword?.message}
          {...register('confirmPassword')}
        />

        <div className="flex items-start">
          <div className="flex h-5 items-center">
            <input
              type="checkbox"
              id="agree"
              className="h-4 w-4 rounded-sm border-border-base bg-surface text-primary focus:ring-primary"
              aria-invalid={errors.agree ? true : undefined}
              {...register('agree')}
            />
          </div>
          <label htmlFor="agree" className="ml-2 text-sm text-on-surface-variant">
            I agree to the{' '}
            <Link
              to="/terms"
              target="_blank"
              className="font-semibold text-primary transition-colors hover:text-primary-container"
            >
              Terms of Service
            </Link>{' '}
            and{' '}
            <Link
              to="/privacy"
              target="_blank"
              className="font-semibold text-primary transition-colors hover:text-primary-container"
            >
              Privacy Policy
            </Link>
            .
          </label>
        </div>
        {errors.agree && (
          <p role="alert" className="-mt-3 text-xs text-danger-text">
            {errors.agree.message}
          </p>
        )}

        <div className="pt-2">
          <AuthButton loading={isLoading} loadingText={redirecting ? 'Opening dashboard...' : 'Creating account...'}>
            Sign Up
          </AuthButton>
        </div>
      </form>

      <div className="mt-6 text-center">
        <p className="text-sm text-on-surface-variant">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-primary transition-colors hover:text-primary-container">
            Log in here
          </Link>
        </p>
      </div>
    </AuthLayout>
  )
}

export default SignupPage
