import { useCallback, useEffect, useRef, useState } from 'react'

const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a']

/**
 * Easter egg: digite "debug", use o código Konami ou clique 5x na marca (veja Rail).
 * Liga a classe body.debug (contornos em tudo) e o painel HudDebug.
 */
export function useDebugMode() {
  const [on, setOn] = useState(false)
  const toggle = useCallback(() => setOn((v) => !v), [])
  const konami = useRef(0)
  const typed = useRef('')

  useEffect(() => {
    document.body.classList.toggle('debug', on)
  }, [on])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest('input,textarea')) return
      konami.current = e.key === KONAMI[konami.current] ? konami.current + 1 : e.key === KONAMI[0] ? 1 : 0
      if (konami.current === KONAMI.length) { konami.current = 0; toggle() }
      if (e.key.length === 1) {
        typed.current = (typed.current + e.key.toLowerCase()).slice(-5)
        if (typed.current === 'debug') { typed.current = ''; toggle() }
      }
    }
    addEventListener('keydown', onKey)
    console.info("%cdica", 'background:#2D3CFF;color:#fff;padding:2px 6px;border-radius:3px', "digite 'debug' na página.")
    return () => removeEventListener('keydown', onKey)
  }, [toggle])

  return { on, toggle }
}
