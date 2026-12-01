import type { ReactNode } from 'react'
import { useI18n } from '../i18n'
import type { MockKind } from '../types'

/** Ilustrações abstratas de interface, usadas até você adicionar capturas reais. */
type C = 's' | 'l' | 'a' | 'i'
const R = ({ x, y, w, h, c = 's', rx = 3 }: { x: number; y: number; w: number; h: number; c?: C; rx?: number }) => (
  <rect x={x} y={y} width={w} height={h} rx={rx} className={`m-${c}`} />
)
const Outline = ({ x, y, w, h, rx }: { x: number; y: number; w: number; h: number; rx: number }) => (
  <rect x={x} y={y} width={w} height={h} rx={rx} className="m-g" />
)

function Sidebar({ active }: { active: number }) {
  return (
    <>
      <R x={16} y={16} w={128} h={368} />
      {[0, 1, 2, 3, 4].map((i) => (
        <R key={i} x={30} y={36 + i * 28} w={i === active ? 70 : 90 - i * 6} h={8} c={i === active ? 'a' : 'l'} rx={4} />
      ))}
    </>
  )
}

const DASHBOARD: (() => ReactNode)[] = [
  () => (
    <>
      <Sidebar active={0} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <R x={164 + i * 156} y={16} w={144} h={76} />
          <R x={176 + i * 156} y={30} w={50} h={7} c="l" />
          <R x={176 + i * 156} y={50} w={84} h={16} c={i === 0 ? 'a' : 'i'} rx={4} />
        </g>
      ))}
      <R x={164} y={108} w={456} h={276} />
      {[60, 110, 80, 150, 120, 190, 160, 220, 140, 180].map((h, i) => (
        <R key={i} x={182 + i * 43} y={366 - h} w={28} h={h} c={i === 7 ? 'a' : 'l'} />
      ))}
    </>
  ),
  () => (
    <>
      <Sidebar active={1} />
      <R x={190} y={40} w={130} h={54} />
      <R x={410} y={40} w={130} h={54} />
      <R x={300} y={160} w={150} h={58} c="a" />
      <R x={190} y={290} w={130} h={54} />
      <R x={410} y={290} w={130} h={54} />
      <path d="M255 94 L255 126 L375 126 L375 160 M475 94 L475 126 L375 126 M375 218 L375 254 L255 254 L255 290 M375 254 L475 254 L475 290" className="m-ga" />
    </>
  ),
  () => (
    <>
      <Sidebar active={2} />
      <R x={164} y={16} w={456} h={32} c="l" />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
        <g key={i}>
          <R x={164} y={58 + i * 36} w={456} h={28} />
          <R x={178} y={68 + i * 36} w={90 + ((i * 37) % 70)} h={8} c="l" rx={4} />
          <R x={400} y={68 + i * 36} w={40} h={8} c={i % 3 === 0 ? 'a' : 'l'} rx={4} />
          <R x={500} y={68 + i * 36} w={60} h={8} c="l" rx={4} />
        </g>
      ))}
    </>
  ),
]

const MOBILE: (() => ReactNode)[] = [
  () => (
    <>
      <Outline x={120} y={24} w={170} h={352} rx={26} />
      <R x={136} y={52} w={138} h={20} c="l" rx={6} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <R x={136} y={90 + i * 58} w={138} h={48} rx={8} />
          <R x={146} y={102 + i * 58} w={70} h={7} c="l" />
          <R x={146} y={117 + i * 58} w={40} h={7} c={i === 1 ? 'a' : 'l'} />
        </g>
      ))}
      <Outline x={350} y={56} w={170} h={320} rx={26} />
      <R x={366} y={84} w={138} h={100} rx={10} />
      <R x={376} y={96} w={60} h={8} c="l" />
      <R x={376} y={116} w={100} h={18} c="a" rx={4} />
      <R x={366} y={200} w={138} h={40} rx={8} />
      <R x={366} y={252} w={138} h={40} rx={8} />
      <R x={374} y={320} w={122} h={34} c="i" rx={8} />
    </>
  ),
]

const TERMINAL: (() => ReactNode)[] = [
  () => (
    <>
      <R x={8} y={8} w={624} h={384} rx={6} />
      {[0, 1, 2].map((i) => <circle key={i} cx={28 + i * 16} cy={28} r={4.5} className="m-l" />)}
      {([[0, 120, 'a'], [0, 220, 'l'], [24, 160, 'l'], [24, 90, 'i'], [24, 190, 'l'], [0, 60, 'a'], [0, 280, 'l'], [24, 130, 'l'], [48, 100, 'i'], [48, 210, 'l'], [24, 70, 'l'], [0, 150, 'a'], [0, 240, 'l']] as [number, number, C][]).map(
        ([ind, w, c], i) => <R key={i} x={36 + ind} y={56 + i * 24} w={w} h={8} c={c} rx={4} />,
      )}
    </>
  ),
]

const SETS: Record<MockKind, (() => ReactNode)[]> = { dashboard: DASHBOARD, mobile: MOBILE, terminal: TERMINAL }

export const mockViewCount = (kind: MockKind) => SETS[kind].length

export function Mockup({ kind, view }: { kind: MockKind; view: number }) {
  const { t } = useI18n()
  const set = SETS[kind]
  return (
    <svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" role="img" aria-label={t.mockAria} className="h-full w-full">
      {set[view % set.length]()}
    </svg>
  )
}
