import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { z } from 'zod'
import AuthLayout from '../components/auth/AuthLayout'
import FormField from '../components/auth/FormField'
import { api, toastApiError } from '../lib/api'

const forgotPasswordSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Enter a valid email address'),
})

type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>

const ForgotPasswordPage = () => {
  const [succeeded, setSucceeded] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordFormValues>({ resolver: zodResolver(forgotPasswordSchema) })

  const onSubmit = async (values: ForgotPasswordFormValues) => {
    try {
      await api.post('/auth/forgot-password', values)
      setSucceeded(true)
    } catch (error) {
      toastApiError(error)
    }
  }

  return (
    <AuthLayout
      title="Reset your password"
      subtitle="Enter your email address and we'll send you a link to reset your password."
      footer={<p className="text-xs text-on-surface-variant">© {new Date().getFullYear()} BIGWIGS WORKOS. All rights reserved.</p>}
    >
      {succeeded ? (
        <p className="rounded bg-surface-container-low p-4 text-center text-sm text-on-surface">
          If an account exists for that email, a reset link is on its way.
        </p>
      ) : (
        <form className="w-full space-y-6" onSubmit={handleSubmit(onSubmit)} noValidate>
          <FormField
            id="email"
            label="Email Address"
            type="email"
            placeholder="name@company.com"
            icon={<span className="material-symbols-outlined text-[18px]">mail</span>}
            error={errors.email?.message}
            {...register('email')}
          />
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex w-full items-center justify-center rounded border border-transparent bg-primary px-4 py-2 text-sm font-semibold text-on-primary shadow-sm transition-colors hover:bg-surface-tint focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:opacity-60"
          >
            Send Reset Link
          </button>
        </form>
      )}

      <div className="mt-8 text-center">
        <Link
          to="/login"
          className="inline-flex items-center gap-1 text-sm font-semibold text-primary transition-colors hover:text-surface-tint"
        >
          <span className="material-symbols-outlined text-[18px]">arrow_back</span>
          Back to Login
        </Link>
      </div>
    </AuthLayout>
  )
}

export default ForgotPasswordPage
