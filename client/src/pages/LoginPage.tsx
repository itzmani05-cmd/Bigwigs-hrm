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

const loginSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Enter a valid email address'),
  password: z.string().min(1, 'Password is required'),
})

type LoginFormValues = z.infer<typeof loginSchema>

const LoginPage = () => {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  // Stays true after a successful login while the dashboard loads, so the
  // button keeps showing progress instead of snapping back to "Login".
  const [redirecting, setRedirecting] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({ resolver: zodResolver(loginSchema) })

  const isLoading = isSubmitting || redirecting

  const onSubmit = async (values: LoginFormValues) => {
    try {
      await login(values)
      setRedirecting(true)
      navigate('/dashboard', { replace: true })
    } catch (error) {
      toastApiError(error, 'Invalid email or password.')
    }
  }

  return (
    <AuthLayout title="Welcome back" subtitle="Enter your details to access your enterprise workspace.">
      <form className="w-full space-y-4" onSubmit={handleSubmit(onSubmit)} noValidate>
        <FormField
          id="email"
          label="Email"
          required
          type="email"
          placeholder="name@company.com"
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
          labelRight={
            <Link to="/forgot-password" className="text-xs text-primary transition-colors hover:text-primary-container">
              Forgot Password?
            </Link>
          }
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
        <button
          type="submit"
          disabled={isLoading}
          aria-busy={isLoading}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition-colors hover:bg-primary-container disabled:cursor-wait disabled:opacity-80"
        >
          {isLoading ? (
            <>
              <Loader2 size={18} className="animate-spin" aria-hidden="true" />
              {redirecting ? 'Opening dashboard...' : 'Signing in...'}
            </>
          ) : (
            <>
              Login
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </>
          )}
        </button>
      </form>

      <div className="mt-8 text-center text-sm text-on-surface-variant">
        Don&apos;t have an account?{' '}
        <Link to="/signup" className="font-semibold text-primary transition-colors hover:text-primary-container">
          Sign Up
        </Link>
      </div>
    </AuthLayout>
  )
}

export default LoginPage
