import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'

function navClass({ isActive }: { isActive: boolean }): string {
  return `rounded-full px-4 py-2 text-sm font-semibold transition ${
    isActive ? 'bg-ink text-cream' : 'text-ink/60 hover:bg-white/70 hover:text-ink'
  }`
}

export default function Layout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  async function handleLogout() {
    await logout()
    navigate('/login', { replace: true })
  }

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-20 border-b border-ink/5 bg-cream/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link to="/" className="flex items-center gap-2 text-lg font-black tracking-tight">
            <span className="grid h-9 w-9 place-items-center rounded-2xl bg-coral text-lg text-white shadow-soft">
              🐾
            </span>
            <span>
              Мимими<span className="text-coral">метр</span>
            </span>
          </Link>

          {user && (
            <nav className="hidden items-center gap-1 sm:flex">
              <NavLink to="/" end className={navClass}>
                Голосовать
              </NavLink>
              <NavLink to="/top" className={navClass}>
                Топ-10
              </NavLink>
            </nav>
          )}

          <div className="flex items-center gap-2">
            {user ? (
              <>
                <span className="hidden text-sm font-medium text-ink/60 md:inline">
                  {user.username}
                </span>
                <button type="button" onClick={handleLogout} className="btn-ghost !px-4 !py-2 text-sm">
                  Выйти
                </button>
              </>
            ) : (
              <Link to="/login" className="btn-primary !px-5 !py-2 text-sm">
                Войти
              </Link>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-12">
        <Outlet />
      </main>

      <footer className="border-t border-ink/5 py-6 text-center text-sm text-ink/40">
        Сделано с любовью к котикам · Мимимиметр
      </footer>
    </div>
  )
}
