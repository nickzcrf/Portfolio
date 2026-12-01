/** Destaca trechos [entre colchetes] como placeholder. */
export function Ph({ children }: { children: string }) {
  const parts = children.split(/(\[[^\]]+\])/g)
  return (
    <>
      {parts.map((p, i) =>
        /^\[[^\]]+\]$/.test(p) ? <span key={i} className="ph">{p}</span> : p,
      )}
    </>
  )
}
