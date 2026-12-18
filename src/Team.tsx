import { useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import ariel from './assets/ariel-marini.webp'
import eliana from './assets/eliana-fiorentini.webp'
import fiamma from './assets/fiamma-bauco.webp'
import rodrigo from './assets/rodrigo-garcia.webp'
import cyntia from './assets/cyntia-villegas.webp'
import valentina from './assets/valentina-allapiz.webp'
import './team.css'

type TeamMember = {
  name: string
  role: string
  photo: string
}

const members: TeamMember[] = [
  { name: 'Dr. Ariel Marini', role: 'Abogado', photo: ariel },
  { name: 'Dra. Fiamma Bauco', role: 'Abogada', photo: fiamma },
  { name: 'Dr. Rodrigo Garcia', role: 'Abogado', photo: rodrigo },
  { name: 'Dra. Eliana Fiorentini', role: 'Abogada', photo: eliana },
  { name: 'Cyntia Villegas', role: 'Secretaria', photo: cyntia },
  { name: 'Valentina Allapiz', role: 'Estudiante de Derecho', photo: valentina },
]

export function TeamCard({ name, role, photo }: TeamMember) {
  return (
    <figure className="team-card">
      <img src={photo} alt="" width={840} height={1120} loading="lazy" draggable={false} />
      <figcaption>
        <strong>{name}</strong>
        <span>{role}</span>
      </figcaption>
    </figure>
  )
}

// Repartir el espacio sobrante entre los dos extremos para insinuar la siguiente tarjeta.
function alignPortraits(viewport: number, slide: number) {
  return (viewport - Math.floor(viewport / slide) * slide) / 2
}

export function Team() {
  const [viewport, carousel] = useEmblaCarousel({
    align: alignPortraits,
    loop: true,
    breakpoints: { '(prefers-reduced-motion: reduce)': { duration: 0 } },
  })
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    if (!carousel) return
    const update = () => setCurrent(carousel.selectedScrollSnap())
    update()
    carousel.on('select', update)
    return () => {
      carousel.off('select', update)
    }
  }, [carousel])

  return (
    <section
      className="team"
      id="equipo"
      aria-labelledby="team-heading"
      aria-roledescription="carrusel"
      onKeyDown={(event) => {
        if (!carousel || event.altKey || event.ctrlKey || event.metaKey) return
        if (event.key === 'ArrowLeft') carousel.scrollPrev(true)
        else if (event.key === 'ArrowRight') carousel.scrollNext(true)
        else return
        event.preventDefault()
      }}
    >
      <h2 id="team-heading">
        Nuestro equipo<span>.</span>
      </h2>
      <div className="team-viewport" ref={viewport} id="team-portraits">
        <ul className="team-track">
          {members.map((member) => (
            <li key={member.name}>
              <TeamCard {...member} />
            </li>
          ))}
        </ul>
      </div>
      <div className="team-controls">
        <button
          type="button"
          aria-label="Integrante anterior"
          aria-controls="team-portraits"
          onClick={(event) => carousel?.scrollPrev(event.detail === 0)}
        >
          <ArrowLeft aria-hidden="true" size={21} />
        </button>
        <span className="sr-only" aria-live="polite" aria-atomic="true">
          {current + 1} de {members.length}. {members[current].name}, {members[current].role}
        </span>
        <button
          type="button"
          aria-label="Siguiente integrante"
          aria-controls="team-portraits"
          onClick={(event) => carousel?.scrollNext(event.detail === 0)}
        >
          <ArrowRight aria-hidden="true" size={21} />
        </button>
      </div>
    </section>
  )
}
