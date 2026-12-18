import { useEffect, useState, type MouseEvent } from 'react'
import * as Accordion from '@radix-ui/react-accordion'
import * as Tabs from '@radix-ui/react-tabs'
import { ArrowUp, ArrowUpRight, ArrowRight, GraduationCap, Plus } from 'lucide-react'
import { Header, Hero, Logo } from './Masthead'
import { areas, campusTopic, generalTopic, mapUrl, officeAddress, instagramUrl, principles, proposals } from './content'
import { Draft } from './Draft'
import { Consultation } from './Consultation'
import { Team } from './Team'
import { Workflow } from './Workflow'
import { WhatsAppButton } from './WhatsAppButton'
import { GoogleReviews } from './GoogleReviews'

type ConsultProps = { onConsult: (event: MouseEvent<HTMLButtonElement>, topic?: string) => void }

function Practice({ onConsult }: ConsultProps) {
  return (
    <section id="areas" aria-labelledby="practice-heading" className="wrap practice">
      <div className="section-head">
        <h2 id="practice-heading">En qué podemos ayudarte</h2>
        <button className="text-link" onClick={(event) => onConsult(event, generalTopic)}>
          ¿No sabés por dónde empezar? <ArrowUpRight aria-hidden="true" size={19} />
        </button>
      </div>
      <Tabs.Root defaultValue={areas[0].id}>
        <Tabs.List className="subjects" aria-label="Áreas de práctica">
          {areas.map(({ id, name, icon: Icon }) => (
            <Tabs.Trigger value={id} key={id}>
              <Icon aria-hidden="true" size={33} strokeWidth={1.4} />
              {name}
            </Tabs.Trigger>
          ))}
        </Tabs.List>
        {areas.map(({ id, name, description, example }) => (
          <Tabs.Content value={id} key={id} className="subject-content">
            <div className="subject-info">
              <h3>{name}</h3>
              <p>{description}</p>
              <button className="text-link" onClick={(event) => onConsult(event, name)}>
                Hacer una consulta <ArrowUpRight aria-hidden="true" size={18} />
              </button>
            </div>
            <div className="example">
              <p className="sample-label">
                Ejemplo de consulta <span>Texto por confirmar</span>
              </p>
              <blockquote>
                <Draft id={id}>“{example}”</Draft>
              </blockquote>
            </div>
          </Tabs.Content>
        ))}
      </Tabs.Root>
    </section>
  )
}

function Studio() {
  return (
    <section className="studio" id="estudio" aria-label="El estudio">
      <div className="wrap studio-inner">
        <div className="studio-copy">
          <h2>El cliente es nuestra prioridad.</h2>
          <p>
            En Jurise creemos que el derecho tiene que poder explicarse con claridad. Somos un equipo que
            escucha, orienta y acompaña a las personas en situaciones reales.
          </p>
          <a className="text-link" href="#equipo">
            Conocé al equipo <ArrowRight aria-hidden="true" size={19} />
          </a>
        </div>
        <dl className="principles">
          {principles.map(([name, line]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{line}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

const answers = [
  {
    id: 'comienzo',
    title: '¿No sabés por dónde empezar?',
    text: 'Una primera conversación puede ayudarte a entender qué información reunir y cuáles son los próximos pasos posibles.',
  },
  {
    id: 'primera-consulta',
    title: <Draft id="inicio">{proposals.inicio}</Draft>,
    text: <Draft id="documentacion">{proposals.documentacion}</Draft>,
  },
  {
    id: 'formacion',
    title: <Draft id="campus">{proposals.campus}</Draft>,
    text: <Draft id="formacion">{proposals.formacion}</Draft>,
  },
]

function Contents() {
  return (
    <section id="contenidos" className="wrap contents" aria-labelledby="contents-heading">
      <div>
        <h2 id="contents-heading">Las preguntas también importan.</h2>
        <p>Explicaciones y novedades para acercar el derecho a la vida cotidiana.</p>
      </div>
      <Accordion.Root type="multiple" defaultValue={['comienzo']} className="answers">
        {answers.map(({ id, title, text }) => (
          <Accordion.Item className="answer" value={id} key={id}>
            <Accordion.Header>
              <Accordion.Trigger>
                <span>{title}</span> <Plus size={23} aria-hidden="true" />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="answer-body">
              <p>{text}</p>
            </Accordion.Content>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </section>
  )
}

function Campus({ onConsult }: ConsultProps) {
  return (
    <section id="campus" className="campus" aria-labelledby="campus-heading">
      <div className="wrap campus-inner">
        <GraduationCap size={38} strokeWidth={1.4} aria-hidden="true" />
        <h2 id="campus-heading">{campusTopic}</h2>
        <p>La propuesta educativa de Jurise vive en un proyecto independiente.</p>
        <button className="button button-blue" onClick={(event) => onConsult(event, campusTopic)}>
          Preparar una pregunta <ArrowUpRight size={19} aria-hidden="true" />
        </button>
      </div>
    </section>
  )
}

function Contact({ onConsult }: ConsultProps) {
  return (
    <section className="contact" id="contacto" aria-label="Contacto">
      <div className="wrap contact-inner">
        <div>
          <h2>Hablemos de lo que necesitás.</h2>
          <p>
            Prepará un resumen para tu primera conversación. Podés copiarlo y guardarlo en tus notas. El
            formulario no lo envía al estudio.
          </p>
          <button className="button button-gold" onClick={onConsult}>
            Hacer una consulta <ArrowUpRight size={20} aria-hidden="true" />
          </button>
        </div>
        <div className="location">
          <p className="location-label">Dirección</p>
          <p>{officeAddress}</p>
          <div className="location-map-wrap">
            <iframe
              className="location-map"
              title="Ubicación de Jurise Abogados en Google Maps"
              src="https://www.google.com/maps?q=-32.979835,-68.857878&z=16&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <a
              className="location-map-link"
              href={mapUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Abrir la ubicación de Jurise Abogados en Google Maps"
            />
          </div>
          <GoogleReviews />
          <div className="location-actions">
            <a className="text-link location-directions" href={mapUrl} target="_blank" rel="noreferrer">
              Cómo llegar <ArrowUpRight size={19} aria-hidden="true" />
            </a>
            <a className="text-link social-link" href={instagramUrl} target="_blank" rel="noreferrer">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none" />
              </svg>
              Instagram de Jurise
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export function App() {
  const [open, setOpen] = useState(false)
  const [topic, setTopic] = useState('')

  // React monta los destinos después de que el navegador intenta resolver el enlace.
  useEffect(() => {
    const hash = window.location.hash
    if (!hash) return
    const target = document.getElementById(hash.slice(1))
    const frame = requestAnimationFrame(() => {
      if (window.location.hash === hash) target?.scrollIntoView({ behavior: 'instant' })
    })
    return () => cancelAnimationFrame(frame)
  }, [])

  function startConsultation(event: MouseEvent<HTMLButtonElement>, subject = '') {
    // En Safari un clic en un botón no siempre mueve el foco al disparador.
    event.currentTarget.focus({ preventScroll: true })
    setTopic(subject)
    setOpen(true)
  }

  return (
    <>
      <a href="#contenido" className="skip-link">
        Saltar al contenido
      </a>
      <Header />
      <main id="contenido">
        <Hero onConsult={startConsultation} />
        <Practice onConsult={startConsultation} />
        <Studio />
        <Team />
        <Workflow />
        <Contents />
        <Campus onConsult={startConsultation} />
        <Contact onConsult={startConsultation} />
      </main>
      <footer>
        <div className="wrap footer-inner">
          <Logo />
          <small>© {new Date().getFullYear()} Jurise Abogados</small>
          <a href="#inicio" className="text-link">
            Volver arriba <ArrowUp size={18} aria-hidden="true" />
          </a>
        </div>
      </footer>
      <WhatsAppButton />
      <Consultation open={open} onOpenChange={setOpen} initialTopic={topic} />
    </>
  )
}



