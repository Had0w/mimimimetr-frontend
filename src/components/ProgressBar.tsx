interface ProgressBarProps {
  value: number
  answered: number
  total: number
}

export default function ProgressBar({ value, answered, total }: ProgressBarProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm font-semibold text-ink/60">
        <span>Прогресс</span>
        <span>
          {answered} / {total}
        </span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-white shadow-inner">
        <div
          className="h-full rounded-full bg-gradient-to-r from-coral to-peach transition-all duration-500"
          style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
        />
      </div>
    </div>
  )
}
