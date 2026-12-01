import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from 'react'

type ToastFn = (message: string) => void
const ToastContext = createContext<ToastFn>(() => {})
export const useToast = () => useContext(ToastContext)

export function ToastProvider({ children }: { children: ReactNode }) {
  const [msg, setMsg] = useState('')
  const [show, setShow] = useState(false)
  const timer = useRef<number>()

  const toast = useCallback<ToastFn>((m) => {
    setMsg(m)
    setShow(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setShow(false), 2400)
  }, [])

  return (
    <ToastContext.Provider value={toast}>
      {children}
      <div
        role="status"
        aria-live="polite"
        className={`pointer-events-none fixed left-1/2 z-[60] max-w-[calc(100%-2rem)] -translate-x-1/2 rounded bg-ink px-4 py-2.5 text-[.9rem] text-bg transition duration-200 ${show ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'}`}
        style={{ bottom: 'calc(1.2rem + env(safe-area-inset-bottom, 0px))' }}
      >
        {msg}
      </div>
    </ToastContext.Provider>
  )
}
