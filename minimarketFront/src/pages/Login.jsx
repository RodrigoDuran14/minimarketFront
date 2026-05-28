import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useDispatch, useSelector } from 'react-redux'
import { Navigate } from 'react-router-dom'
import { loginUser } from '../store/slices/authSlice'
import Button from '../components/common/Button'
import Input from '../components/common/Input'

const loginSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'Mínimo 6 caracteres'),
})

const Login = () => {
  const dispatch = useDispatch()
  const { user, isLoading } = useSelector((state) => state.auth)
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(loginSchema),
  })

  if (user) return <Navigate to="/dashboard" replace />

  const onSubmit = (data) => {
    dispatch(loginUser(data))
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-page p-4">
      <div className="w-full max-w-md rounded-lg bg-card p-8 shadow-lg animate-fade-in">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold text-primary">MiniMarket Manager</h1>
          <p className="text-muted">Inicia sesión en tu cuenta</p>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input label="Email" type="email" {...register('email')} error={errors.email?.message} />
          <Input label="Contraseña" type="password" {...register('password')} error={errors.password?.message} />
          <Button type="submit" isLoading={isLoading} className="w-full">
            Ingresar
          </Button>
        </form>
      </div>
    </div>
  )
}

export default Login