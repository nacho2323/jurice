import { useEffect, useRef, useState, type MouseEventHandler } from 'react'
import { ArrowDown, ArrowUpRight, Menu, X } from 'lucide-react'
import { navigation } from './content'
import logo from './assets/jurise.svg'
import group from './assets/equipo-jurise.webp'
import groupSmall from './assets/equipo-jurise-840.webp'

export function Logo() {
  return (
    <a className="logo" href="#inicio" aria-label="Jurise Abogados, inicio">
      <img src={logo} width={138} height={55} alt="Jurise Abogados" />
    </a>
  )
}

export function Header() {
  const [compact, setCompact] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const [expanded, setExpanded] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)

  useEffect(() => {
    const sections = document.querySelectorAll('main section[id]')
    let anchorY = Math.max(0, window.scrollY)
    let shrinking = anchorY > 56
    let frame = 0
    function update() {
      const y = Math.max(0, window.scrollY)
      setScrolled(y > 8)
      // Acumular los movimientos pequeños del trackpad y evitar saltos al invertir el scroll.
      if (y <= 32 || (shrinking && anchorY - y >= 18)) {
        shrinking = false
        anchorY = y
      } else if (!shrinking && y > 56 && y - anchorY >= 12) {
        shrinking = true
        anchorY = y
      }
      anchorY = shrinking ? Math.max(anchorY, y) : Math.min(anchorY, y)
      setCompact(shrinking)
      let current = ''
      for (const section of sections) {
        if (section.getBoundingClientRect().top < 150) current = section.id
      }
      if (y + window.innerHeight >= document.documentElement.scrollHeight - 2) {
        // En pantallas altas, tanto Campus como Contacto llegan al final de la página.
        const campusTop = document.getElementById('campus')?.getBoundingClientRect().top ?? 0
        current = location.hash === '#campus' && campusTop >= 0 ? 'campus' : 'contacto'
      }
      setActive(current)
      frame = 0
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('hashchange', onScroll)
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('hashchange', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  useEffect(() => {
    if (!expanded) return
    function dismiss(event: Event) {
      if (!header.current?.contains(event.target as Node)) setExpanded(false)
    }
    const desktop = matchMedia('(min-width: 961px)')
    const close = () => setExpanded(false)
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('focusin', dismiss)
    desktop.addEventListener('change', close)
    return () => {
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('focusin', dismiss)
      desktop.removeEventListener('change', close)
    }
  }, [expanded])

  return (
    <header
      className="header"
      data-compact={compact}
      data-scrolled={scrolled || expanded}
      ref={header}
      onKeyDown={(event) => {
        if (expanded && event.key === 'Escape') {
          setExpanded(false)
          menuButton.current?.focus()
        }
      }}
      onClick={(event) => {
        if ((event.target as Element).closest('a')) setExpanded(false)
      }}
    >
      <div className="wrap header-inner">
        <Logo />
        <nav aria-label="Navegación principal" id="main-nav" data-expanded={expanded}>
          {navigation.map(({ id, label }) => (
            <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined}>
              {label}
            </a>
          ))}
        </nav>
        <a
          className="contact-link"
          href="#contacto"
          aria-current={active === 'contacto' ? 'location' : undefined}
        >
          Hacer una consulta <ArrowUpRight size={18} aria-hidden="true" />
        </a>
        <button
          className="menu-toggle"
          ref={menuButton}
          type="button"
          aria-expanded={expanded}
          aria-label={expanded ? 'Cerrar menú' : 'Abrir menú'}
          aria-controls="main-nav"
          onClick={() => {
            setExpanded(!expanded)
            if (!expanded)
              requestAnimationFrame(() => {
                header.current?.querySelector<HTMLAnchorElement>('nav a')?.focus({ preventScroll: true })
              })
          }}
        >
          {expanded ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
    </header>
  )
}

export function Hero({ onConsult }: { onConsult: MouseEventHandler<HTMLButtonElement> }) {
  return (
    <section className="hero" id="inicio" aria-labelledby="lema">
      <img
        className="hero-photo"
        src={group}
        srcSet={`${groupSmall} 840w, ${group} 1434w`}
        sizes="(max-width: 740px) 100vw, (max-width: 960px) 55vw, 53vw"
        width={1434}
        height={1911}
        alt="Equipo de Jurise Abogados en el estudio"
        fetchPriority="high"
      />
      <div className="wrap hero-inner">
        <h1 id="lema">
          Derecho para
          <br /> la vida real,
          <br /> <em>sin vueltas.</em>
        </h1>
        <p>Un equipo de abogados en Mendoza para acompañarte con claridad y cercanía en cada paso.</p>
        <div className="hero-actions">
          <button className="button button-gold" onClick={onConsult}>
            Hacer una consulta <ArrowUpRight aria-hidden="true" size={21} />
          </button>
          <a className="text-link" href="#areas">
            Ver áreas <ArrowDown aria-hidden="true" size={18} />
          </a>
        </div>
      </div>
    </section>
  )
}



