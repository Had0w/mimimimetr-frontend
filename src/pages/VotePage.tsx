import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api/client'
import type { Cat, Pair } from '../api/types'
import CatCard from '../components/CatCard'
import ProgressBar from '../components/ProgressBar'
import TopList from '../components/TopList'

function Skeleton() {
  return (
    <div className="animate-pulse space-y-8">
      <div className="h-3 w-2/3 rounded-full bg-white/70" />
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="aspect-[4/5] rounded-[28px] bg-white/80" />
        <div className="aspect-[4/5] rounded-[28px] bg-white/80" />
      </div>
    </div>
  )
}

export default function VotePage() {
  const [pair, setPair] = useState<Pair | null>(null)
  const [top, setTop] = useState<Cat[] | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  const loadTop = useCallback(async () => {
    try {
      setTop(await api.top())
    } catch {
      setTop([])
    }
  }, [])

  const loadPair = useCallback(async () => {
    setError(null)
    try {
      const next = await api.pair()
      setPair(next)
      if (next.finished) {
        await loadTop()
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Не удалось загрузить пару')
    }
  }, [loadTop])

  useEffect(() => {
    void loadPair()
  }, [loadPair])

  const vote = useCallback(
    async (catId: number) => {
      setBusy(true)
      setError(null)
      try {
        const next = await api.vote(catId)
        setPair(next)
        if (next.finished) {
          await loadTop()
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Не удалось проголосовать')
      } finally {
        setBusy(false)
      }
    },
    [loadTop],
  )

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (!pair || pair.finished || busy || !pair.cat1 || !pair.cat2) return
      if (event.key === '1' || event.key === 'ArrowLeft') {
        event.preventDefault()
        void vote(pair.cat1.id)
      }
      if (event.key === '2' || event.key === 'ArrowRight') {
        event.preventDefault()
        void vote(pair.cat2.id)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [pair, busy, vote])

  async function restart() {
    setBusy(true)
    setError(null)
    setTop(null)
    try {
      await api.restart()
      setPair(await api.pair())
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Не удалось начать заново')
    } finally {
      setBusy(false)
    }
  }

  if (!pair && !error) {
    return <Skeleton />
  }

  if (error && !pair) {
    return (
      <div className="mx-auto max-w-md rounded-3xl bg-white p-8 text-center shadow-soft">
        <p className="text-lg font-bold">Что-то пошло не так</p>
        <p className="mt-2 text-sm text-ink/60">{error}</p>
        <button type="button" className="btn-primary mt-6" onClick={() => void loadPair()}>
          Попробовать снова
        </button>
      </div>
    )
  }

  if (pair?.finished) {
    return (
      <div className="mx-auto max-w-3xl space-y-8">
        <header className="text-center">
          <p className="text-5xl">🏆</p>
          <h1 className="mt-3 text-3xl font-black sm:text-4xl">Топ-10 мимими</h1>
          <p className="mt-2 text-ink/60">
            Ты прошёл все пары! Вот кого чаще всего выбирали все игроки.
          </p>
        </header>

        {top ? <TopList cats={top} /> : <Skeleton />}

        <div className="flex flex-wrap justify-center gap-3">
          <button type="button" className="btn-primary" onClick={() => void restart()} disabled={busy}>
            {busy ? 'Готовим пары…' : 'Играть заново'}
          </button>
          <Link to="/top" className="btn-ghost">
            Открыть рейтинг
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <header className="space-y-5">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black sm:text-3xl">Кто милее?</h1>
            <p className="mt-1 text-sm text-ink/50">Выбери котика или нажми 1 / 2 на клавиатуре.</p>
          </div>
          <span className="hidden rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink/50 shadow-soft sm:block">
            Пара {pair?.answered != null ? Math.floor(pair.answered / 2) + 1 : 1}
          </span>
        </div>
        {pair && <ProgressBar value={pair.progress} answered={pair.answered} total={pair.total} />}
      </header>

      {error && (
        <p className="rounded-2xl bg-coral/10 px-4 py-3 text-sm font-medium text-coral">{error}</p>
      )}

      <div className="relative grid gap-5 sm:grid-cols-2">
        {pair?.cat1 && (
          <CatCard cat={pair.cat1} hotkey="1" onPick={(id) => void vote(id)} disabled={busy} />
        )}
        {pair?.cat2 && (
          <CatCard cat={pair.cat2} hotkey="2" onPick={(id) => void vote(id)} disabled={busy} />
        )}
        <span className="pointer-events-none absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink px-3 py-1.5 text-xs font-black uppercase tracking-wider text-cream shadow-soft sm:block">
          или
        </span>
      </div>
    </div>
  )
}
