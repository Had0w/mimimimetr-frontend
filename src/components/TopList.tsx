import { pictureUrl } from '../api/client'
import type { Cat } from '../api/types'

function medalClass(index: number): string {
  if (index === 0) return 'bg-butter text-ink'
  if (index === 1) return 'bg-ink/10 text-ink'
  if (index === 2) return 'bg-peach/50 text-ink'
  return 'bg-cream text-ink/50'
}

export default function TopList({ cats }: { cats: Cat[] }) {
  const max = Math.max(1, ...cats.map((cat) => cat.popularity))

  if (cats.length === 0) {
    return (
      <div className="rounded-3xl bg-white p-10 text-center shadow-soft">
        <p className="text-lg font-semibold">Пока пусто</p>
        <p className="mt-1 text-sm text-ink/50">Проголосуй хотя бы раз, чтобы появился рейтинг.</p>
      </div>
    )
  }

  return (
    <ol className="space-y-3">
      {cats.map((cat, index) => (
        <li
          key={cat.id}
          className="flex items-center gap-4 rounded-3xl bg-white p-3 shadow-soft transition hover:-translate-y-0.5 sm:p-4"
        >
          <span
            className={`grid h-10 w-10 shrink-0 place-items-center rounded-2xl text-base font-black ${medalClass(index)}`}
          >
            {index + 1}
          </span>
          <img
            src={pictureUrl(cat.picture)}
            alt={cat.name}
            loading="lazy"
            className="h-14 w-14 shrink-0 rounded-2xl object-cover"
          />
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <span className="truncate font-bold">{cat.name}</span>
              <span className="shrink-0 text-sm font-semibold text-ink/50">{cat.popularity} ❤</span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-cream">
              <div
                className="h-full rounded-full bg-gradient-to-r from-coral to-peach transition-all duration-500"
                style={{ width: `${(cat.popularity / max) * 100}%` }}
              />
            </div>
          </div>
        </li>
      ))}
    </ol>
  )
}
