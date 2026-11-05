import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { z } from 'zod'
import AuthButton from '../components/auth/AuthButton'
import AuthLayout from '../components/auth/AuthLayout'
import FormAlert from '../components/auth/FormAlert'
import FormField from '../components/auth/FormField'
import PasswordToggle from '../components/auth/PasswordToggle'
import { useAuth } from '../context/AuthContext'
import { getApiErrorMessage } from '../lib/api'
import { Lock, Mail, TriangleAlert } from 'lucide-react'

const loginSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Enter a valid email address'),
  password: z.string().min(1, 'Password is required'),
})

type LoginFormValues = z.infer<typeof loginSchema>

/** Only follow same-app paths, so a crafted link can't redirect off-site. */
const getRedirectTarget = (from: unknown) =>
  typeof from === 'string' && from.startsWith('/') && !from.startsWith('//') && !from.startsWith('/login')
    ? from
    : '/dashboard'

const LoginPage = () => {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [formError, setFormError] = useState<string | null>(null)
  const [showPassword, setShowPassword] = useState(false)
  const [capsLock, setCapsLock] = useState(false)
  // Stays true after a successful login while the dashboard loads, so the
  // button keeps showing progress instead of snapping back to "Login".
  const [redirecting, setRedirecting] = useState(false)
  const {
    register,
    handleSubmit,
    setFocus,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({ resolver: zodResolver(loginSchema) })

  const isLoading = isSubmitting || redirecting

  const onSubmit = async (values: LoginFormValues) => {
    setFormError(null)
    try {
      await login(values)
      setRedirecting(true)
      navigate(getRedirectTarget((location.state as { from?: unknown } | null)?.from), { replace: true })
    } catch (error) {
      setFormError(getApiErrorMessage(error, 'Invalid email or password.'))
      setFocus('password')
    }
  }

  const passwordField = register('password')

  return (
    <AuthLayout title="Welcome back" subtitle="Sign in to your account to continue.">
      <form className="w-full space-y-7" onSubmit={handleSubmit(onSubmit)} noValidate>
        <FormAlert message={formError} />
        <FormField
          id="email"
          label="Email"
          type="email"
          autoComplete="email"
          autoFocus
          icon={<Mail size={18} aria-hidden="true" />}
          placeholder="name@company.com"
          error={errors.email?.message}
          {...register('email')}
        />
        <FormField
          id="password"
          label="Password"
          type={showPassword ? 'text' : 'password'}
          autoComplete="current-password"
          placeholder="••••••••"
          icon={<Lock size={18} aria-hidden="true" />}
          error={errors.password?.message}
          rightElement={<PasswordToggle visible={showPassword} onToggle={() => setShowPassword((value) => !value)} />}
          {...passwordField}
          onKeyUp={(event) => setCapsLock(event.getModifierState('CapsLock'))}
          onBlur={(event) => {
            setCapsLock(false)
            void passwordField.onBlur(event)
          }}
        />
        <div className="-mt-1 flex justify-end">
          <Link to="/forgot-password" className="text-xs font-medium text-primary transition-colors hover:text-primary-container hover:underline">
            Forgot Password?
          </Link>
        </div>
        {capsLock && (
          <p role="status" className="flex items-center gap-1.5 text-xs text-warning-text">
            <TriangleAlert size={14} aria-hidden="true" />
            Caps Lock is on
          </p>
        )}
        <AuthButton
          loading={isLoading}
          loadingText={redirecting ? 'Opening dashboard...' : 'Signing in...'}
          className="mt-6"
        >
          Login
        </AuthButton>
      </form>

      <div className="mt-7 border-t border-border-base pt-6 text-center text-sm text-on-surface-variant">
        Don&apos;t have an account?{' '}
        <Link to="/signup" className="font-semibold text-primary transition-colors hover:text-primary-container">
          Sign Up
        </Link>
      </div>
    </AuthLayout>
  )
}

export default LoginPage
