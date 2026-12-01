import { Moon, Sun } from 'lucide-react'
import { useI18n } from '../i18n'

export function ThemeButton({ onToggle, className = '' }: { onToggle: () => void; className?: string }) {
  const { t } = useI18n()
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={t.toggleTheme}
      className={`grid h-10 w-10 flex-none place-items-center rounded text-ink-2 transition hover:bg-surface hover:text-ink active:scale-90 ${className}`}
    >
      <Sun size={18} className="theme-sun" aria-hidden />
      <Moon size={18} className="theme-moon" aria-hidden />
    </button>
  )
}
