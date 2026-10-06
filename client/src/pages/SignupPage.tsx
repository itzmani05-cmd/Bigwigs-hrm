import { zodResolver } from '@hookform/resolvers/zod'
import { Loader2 } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { z } from 'zod'
import AuthLayout from '../components/auth/AuthLayout'
import FormField from '../components/auth/FormField'
import { useAuth } from '../context/AuthContext'
import { toastApiError } from '../lib/api'

const signupSchema = z.object({
  fullName: z.string().min(1, 'Full name is required'),
  email: z.string().min(1, 'Work email is required').email('Enter a valid email address'),
  password: z.string().min(8, 'Must be at least 8 characters.'),
  agree: z.boolean().refine((value) => value === true, {
    message: 'You must agree to the Terms of Service and Privacy Policy',
  }),
})

type SignupFormValues = z.infer<typeof signupSchema>

const SignupPage = () => {
  const { register: registerAccount } = useAuth()
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  // Stays true after a successful signup while the dashboard loads, so the
  // button keeps showing progress instead of snapping back to "Sign Up".
  const [redirecting, setRedirecting] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: { agree: false },
  })

  const isLoading = isSubmitting || redirecting

  const onSubmit = async (values: SignupFormValues) => {
    try {
      await registerAccount({
        fullName: values.fullName,
        email: values.email,
        password: values.password,
      })
      setRedirecting(true)
      navigate('/dashboard', { replace: true })
    } catch (error) {
      toastApiError(error, 'Could not create your account.')
    }
  }

  return (
    <AuthLayout title="Create your account" subtitle="Join BIGWIGS WORKOS and streamline your enterprise.">
      <form className="w-full space-y-5" onSubmit={handleSubmit(onSubmit)} noValidate>
        <FormField
          id="fullName"
          label="Full Name"
          required
          type="text"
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
          placeholder="jane@company.com"
          icon={<span className="material-symbols-outlined text-[20px]">mail</span>}
          error={errors.email?.message}
          {...register('email')}
        />
        <FormField
          id="password"
          label="Password"
          required
          type={showPassword ? 'text' : 'password'}
          placeholder="••••••••"
          icon={<span className="material-symbols-outlined text-[20px]">lock</span>}
          error={errors.password?.message}
          hint={!errors.password ? 'Must be at least 8 characters long.' : undefined}
          rightElement={
            <button
              type="button"
              onClick={() => setShowPassword((value) => !value)}
              className="cursor-pointer text-outline transition-colors hover:text-on-surface"
              tabIndex={-1}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              <span className="material-symbols-outlined text-[20px]">
                {showPassword ? 'visibility_off' : 'visibility'}
              </span>
            </button>
          }
          {...register('password')}
        />

        <div className="flex items-start">
          <div className="flex h-5 items-center">
            <input
              type="checkbox"
              id="agree"
              className="h-4 w-4 rounded-sm border-border-base bg-surface text-primary focus:ring-primary"
              {...register('agree')}
            />
          </div>
          <label htmlFor="agree" className="ml-2 text-sm text-on-surface-variant">
            I agree to the{' '}
            <a href="#" className="font-semibold text-primary transition-colors hover:text-primary-container">
              Terms of Service
            </a>{' '}
            and{' '}
            <a href="#" className="font-semibold text-primary transition-colors hover:text-primary-container">
              Privacy Policy
            </a>
            .
          </label>
        </div>
        {errors.agree && <p className="-mt-3 text-xs text-danger-text">{errors.agree.message}</p>}

        <div className="pt-2">
          <button
            type="submit"
            disabled={isLoading}
            aria-busy={isLoading}
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-transparent bg-primary px-4 py-2 text-sm font-semibold text-on-primary shadow-sm transition-colors duration-200 hover:bg-surface-tint focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:cursor-wait disabled:opacity-80"
          >
            {isLoading ? (
              <>
                <Loader2 size={18} className="animate-spin" aria-hidden="true" />
                {redirecting ? 'Opening dashboard...' : 'Creating account...'}
              </>
            ) : (
              'Sign Up'
            )}
          </button>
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
