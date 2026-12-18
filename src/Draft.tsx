import type { ReactNode } from 'react'

/** Marcar únicamente el texto cuya redacción o alcance debe confirmar el cliente. */
export function Draft({ id, children }: { id: string; children: ReactNode }) {
  return (
    <mark data-draft={id} className="draft" title="Texto propuesto, pendiente de validación con Jurise">
      <span className="sr-only">Texto por confirmar. </span>
      {children}
    </mark>
  )
}
