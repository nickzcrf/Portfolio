import {
  animate, motion, useMotionTemplate, useMotionValue, useReducedMotion, type MotionValue,
} from 'framer-motion'
import { useCallback, useEffect, useMemo, useRef } from 'react'

/**
 * O nome do hero: peso e largura da fonte variável reagem à proximidade do ponteiro.
 * Ao carregar, uma passada de luz cruza o nome uma única vez.
 */
const BASE = 560, LO = 330, HI = 820, WDTH = 88
const SPRING = { type: 'spring' as const, stiffness: 240, damping: 26 }

interface Handle { el: HTMLSpanElement | null; w: MotionValue<number>; x: MotionValue<number> }

function Char({ ch, index, register }: { ch: string; index: number; register: (i: number, h: Handle) => void }) {
  const ref = useRef<HTMLSpanElement>(null)
  const w = useMotionValue(BASE)
  const x = useMotionValue(WDTH)
  const settings = useMotionTemplate`"wght" ${w}, "wdth" ${x}`
  useEffect(() => { register(index, { el: ref.current, w, x }) }, [index, register, w, x])
  return (
    <motion.span ref={ref} className="inline-block" style={{ fontVariationSettings: settings }}>
      {ch}
    </motion.span>
  )
}

export function NameType({ name }: { name: string }) {
  const reduce = useReducedMotion()
  const heading = useRef<HTMLHeadingElement>(null)
  const handles = useRef<Handle[]>([])
  const register = useCallback((i: number, h: Handle) => { handles.current[i] = h }, [])

  const words = useMemo(() => {
    let i = 0
    return name.split(/\s+/).map((w) => [...w].map((ch) => ({ ch, i: i++ })))
  }, [name])

  const focus = useCallback((px: number | null, py: number) => {
    const el = heading.current
    if (!el) return
    const radius = parseFloat(getComputedStyle(el).fontSize) * 1.5
    handles.current.forEach((h) => {
      if (!h?.el) return
      let tw = BASE, tx = WDTH
      if (px !== null) {
        const r = h.el.getBoundingClientRect()
        const d = Math.hypot(r.left + r.width / 2 - px, r.top + r.height / 2 - py)
        const f = Math.exp(-((d / radius) ** 2))
        tw = LO + (HI - LO) * f
        tx = 80 + 20 * f
      }
      animate(h.w, tw, SPRING)
      animate(h.x, tx, SPRING)
    })
  }, [])

  useEffect(() => {
    if (reduce || !heading.current) return
    const r = heading.current.getBoundingClientRect()
    const controls = animate(0, 1, {
      duration: 1.5,
      ease: 'easeOut',
      onUpdate: (k) => focus(r.left - 40 + (r.width + 80) * k, r.top + r.height * 0.35),
      onComplete: () => focus(null, 0),
    })
    return () => controls.stop()
  }, [reduce, focus])

  return (
    <h1
      ref={heading}
      aria-label={name}
      onPointerMove={reduce ? undefined : (e) => focus(e.clientX, e.clientY)}
      onPointerLeave={reduce ? undefined : () => focus(null, 0)}
      className="flex cursor-default select-none flex-col items-start font-display text-[clamp(3.6rem,14.5vw,12.5rem)] font-semibold leading-[.88] tracking-[-0.045em] [touch-action:pan-y]"
    >
      {words.map((chars, wi) => (
        <span key={wi} aria-hidden className="block whitespace-nowrap">
          {chars.map((c) => <Char key={c.i} ch={c.ch} index={c.i} register={register} />)}
        </span>
      ))}
    </h1>
  )
}
