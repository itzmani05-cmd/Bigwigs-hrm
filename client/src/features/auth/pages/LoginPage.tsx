import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { z } from 'zod'
import AuthButton from '@/features/auth/components/AuthButton'
import AuthLayout from '@/features/auth/components/AuthLayout'
import FormAlert from '@/features/auth/components/FormAlert'
import FormField from '@/features/auth/components/FormField'
import PasswordToggle from '@/features/auth/components/PasswordToggle'
import { useAuth } from '@/shared/context/AuthContext'
import { getApiErrorMessage } from '@/shared/api/client'
import { Lock, LogIn, Mail, TriangleAlert } from 'lucide-react'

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
    <AuthLayout
      title={
        <>
          Sign in to BIGWIGS <span className="auth-keyword">WorkOS</span>
        </>
      }
      subtitle="Use your company account to continue"
    >
      <form className="auth-form flex w-full flex-col" onSubmit={handleSubmit(onSubmit)} noValidate>
        <FormAlert message={formError} />
        <FormField
          id="email"
          label="Email"
          type="email"
          autoComplete="email"
          autoFocus
          icon={<Mail size={18} aria-hidden="true" />}
          placeholder="name@bigwigstech.com"
          error={errors.email?.message}
          {...register('email')}
        />
        <FormField
          id="password"
          label="Password"
          type={showPassword ? 'text' : 'password'}
          autoComplete="current-password"
          placeholder="Enter your password"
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
        <div className="flex items-center justify-between gap-3">
          {capsLock ? (
            <p role="status" className="auth-small flex items-center gap-1.5 text-warning-text">
              <TriangleAlert size={14} aria-hidden="true" />
              Caps Lock is on
            </p>
          ) : (
            <span />
          )}
          <Link to="/forgot-password" className="auth-link auth-small">
            Forgot Password?
          </Link>
        </div>
        <AuthButton
          loading={isLoading}
          loadingText={redirecting ? 'Opening dashboard...' : 'Signing in...'}
          arrow={false}
        >
          <LogIn size={20} aria-hidden="true" />
          Login
        </AuthButton>
      </form>
    </AuthLayout>
  )
}

export default LoginPage
