import { useEffect, useState } from 'react'
import { api } from '../api/client'
import type { Cat } from '../api/types'
import TopList from '../components/TopList'

export default function TopPage() {
  const [cats, setCats] = useState<Cat[] | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let active = true
    api
      .top()
      .then((data) => {
        if (active) setCats(data)
      })
      .catch((err) => {
        if (active) setError(err instanceof Error ? err.message : 'Не удалось загрузить рейтинг')
      })
    return () => {
      active = false
    }
  }, [])

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <header className="text-center">
        <p className="text-5xl">🏆</p>
        <h1 className="mt-3 text-3xl font-black sm:text-4xl">Топ-10 котиков</h1>
        <p className="mt-2 text-ink/60">Самые милые по голосам всех игроков.</p>
      </header>

      {error && (
        <p className="rounded-2xl bg-coral/10 px-4 py-3 text-sm font-medium text-coral">{error}</p>
      )}

      {cats ? (
        <TopList cats={cats} />
      ) : (
        !error && (
          <div className="animate-pulse space-y-3">
            {Array.from({ length: 5 }).map((_, index) => (
              <div key={index} className="h-[76px] rounded-3xl bg-white/80" />
            ))}
          </div>
        )
      )}
    </div>
  )
}
