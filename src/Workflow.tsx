import { useEffect, useRef, useState } from 'react'
import { workflow } from './content'
import { Draft } from './Draft'

export function Workflow() {
  const timeline = useRef<HTMLOListElement>(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const list = timeline.current!
    const steps = Array.from(list.querySelectorAll('li'))
    const markers = Array.from(list.querySelectorAll('h3 span'))
    let frame = 0

    function update() {
      frame = 0
      // La línea se llena a medida que los números cruzan la zona de lectura.
      const readingLine = Math.max(144, window.innerHeight * 0.43)
      const positions = markers.map((marker) => {
        const bounds = marker.getBoundingClientRect()
        return bounds.top + bounds.height / 2
      })
      let current = 0
      for (const [i, top] of positions.entries()) {
        if (top <= readingLine) current = i
        if (i === positions.length - 1) break
        const progress = (readingLine - top) / (positions[i + 1] - top)
        steps[i].style.setProperty('--progress', String(Math.min(1, Math.max(0, progress))))
      }
      setActive(current)
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update)
    }

    const visibility = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        window.addEventListener('scroll', schedule, { passive: true })
        schedule()
      } else {
        window.removeEventListener('scroll', schedule)
      }
    })
    visibility.observe(list)
    const size = new ResizeObserver(schedule)
    size.observe(list)
    window.addEventListener('resize', schedule)
    return () => {
      visibility.disconnect()
      size.disconnect()
      window.removeEventListener('resize', schedule)
      window.removeEventListener('scroll', schedule)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <section id="tecnologia" aria-labelledby="tech-heading" className="workflow">
      <div className="wrap workflow-inner">
        <div className="workflow-intro">
          <h2 id="tech-heading">Inteligencia artificial y procesos automatizados</h2>
          <p className="sample-label">
            Ejemplo de proceso <span>Texto por confirmar</span>
          </p>
          <p className="workflow-note">
            El formulario de esta página prepara el resumen en tu dispositivo. No comparte tus datos con
            una IA ni con el estudio.
          </p>
        </div>
        <ol className="workflow-steps" ref={timeline} aria-label="Etapas del ejemplo">
          {workflow.map(({ id, label, text }, index) => (
            <li key={id} id={'etapa-' + id} aria-current={active === index ? 'step' : undefined}>
              <h3>
                <a href={'#etapa-' + id}>
                  <span aria-hidden="true">{index + 1}</span>
                  {label}
                </a>
              </h3>
              <p>
                <Draft id={id}>{text}</Draft>
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
