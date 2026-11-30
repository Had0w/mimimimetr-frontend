import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'

export default function LoginPage() {
  const { user, login } = useAuth()
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  if (user) return <Navigate to="/" replace />

  async function submit(event: FormEvent) {
    event.preventDefault()
    setError(null)
    setBusy(true)
    try {
      await login(username.trim(), password)
      navigate('/', { replace: true })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Не удалось войти')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="mx-auto grid max-w-4xl overflow-hidden rounded-[32px] bg-white shadow-card md:grid-cols-2">
      <div className="relative hidden flex-col justify-between bg-gradient-to-br from-coral to-peach p-8 text-white md:flex">
        <span className="text-4xl">😻</span>
        <div>
          <h1 className="text-3xl font-black leading-tight">Кто милее?</h1>
          <p className="mt-3 text-white/85">
            Голосуй за котиков, открывай новые пары и смотри, кто попадёт в топ-10.
          </p>
        </div>
        <div className="flex gap-2 text-2xl opacity-80">🐱 🐈 🐈‍⬛</div>
      </div>

      <div className="p-8 sm:p-10">
        <h2 className="text-2xl font-black">С возвращением!</h2>
        <p className="mt-1 text-sm text-ink/50">Войди, чтобы продолжить голосование.</p>

        <form onSubmit={submit} className="mt-6 space-y-4">
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold text-ink/70">Логин</span>
            <input
              className="field"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="mimimi"
              autoComplete="username"
              required
            />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold text-ink/70">Пароль</span>
            <input
              className="field"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••"
              autoComplete="current-password"
              required
            />
          </label>

          {error && (
            <p className="rounded-2xl bg-coral/10 px-4 py-3 text-sm font-medium text-coral">{error}</p>
          )}

          <button type="submit" className="btn-primary w-full" disabled={busy}>
            {busy ? 'Входим…' : 'Войти'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-ink/50">
          Нет аккаунта?{' '}
          <Link to="/register" className="font-semibold text-coral hover:underline">
            Зарегистрироваться
          </Link>
        </p>
      </div>
    </div>
  )
}
