import { pictureUrl } from '../api/client'
import type { Cat } from '../api/types'

interface CatCardProps {
  cat: Cat
  hotkey: string
  onPick: (catId: number) => void
  disabled?: boolean
}

export default function CatCard({ cat, hotkey, onPick, disabled }: CatCardProps) {
  return (
    <button
      type="button"
      onClick={() => onPick(cat.id)}
      disabled={disabled}
      className="group relative flex flex-col overflow-hidden rounded-[28px] bg-white text-left shadow-card outline-none transition
        duration-300 hover:-translate-y-1 hover:shadow-soft focus-visible:ring-4 focus-visible:ring-coral/30
        disabled:cursor-wait disabled:opacity-70"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-peach/20">
        <img
          src={pictureUrl(cat.picture)}
          alt={cat.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
        />
        <span className="absolute left-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-ink/80 text-sm font-bold text-cream backdrop-blur">
          {hotkey}
        </span>
      </div>
      <div className="flex items-center justify-between gap-3 px-5 py-4">
        <span className="text-lg font-bold">{cat.name}</span>
        <span className="rounded-full bg-mint/25 px-3 py-1 text-xs font-semibold text-ink/60">
          ❤ {cat.popularity}
        </span>
      </div>
      <span className="pointer-events-none absolute inset-x-5 bottom-[68px] rounded-2xl bg-coral py-2 text-center text-sm font-bold text-white opacity-0 transition group-hover:opacity-100">
        Выбрать этого
      </span>
    </button>
  )
}
