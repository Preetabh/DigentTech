import React, { useState, useEffect, useLayoutEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { pages, concepts, disciplines, heroStyle, pageGroups } from './content'
import { mountScene, $, reduced } from './scene'
import { Arrow, Label, goTo } from './shared'
import Home from './Home'
import Inside from './Inside'
import { Playground } from './Demos'

function Brand() {
  return (
    <>
      <svg viewBox="0 0 376 332" width="32" fill="currentColor" aria-hidden="true">
        <path d="M0 0H210A166 166 0 0 1 210 332H170V157H280V71H0Z" />
        <path d="M0 83H268V145H158V332H76V145H0Z" />
      </svg>
      DIGENTTECH
    </>
  )
}
function Links({ id, policy = false }) {
  const list = (ids) =>
    ids.map((key) => (
      <a key={key} href={'#' + key} aria-current={key === id ? 'page' : undefined}>
        {pages[key][0]}
      </a>
    ))
  if (policy) return <div className="policy">{list(['privacy', 'terms'])}</div>
  return (
    <div className="map">
      {pageGroups.map(([name, ids]) => (
        <div key={name} className="linkset">
          <h3>{name}</h3>
          {list(ids)}
        </div>
      ))}
    </div>
  )
}
function Header({ id }) {
  const [open, setOpen] = useState(false)
  useLayoutEffect(() => {
    if (!open) return
    const header = $('header'),
      main = $('main'),
      footer = $('footer')
    header.classList.remove('offstage')
    $('#menu').scrollTop = 0
    document.body.classList.add('browsing')
    main.inert = footer.inert = true
    function close() {
      setOpen(false)
      $('#toggle').focus({ preventScroll: true })
    }
    function outside(e) {
      if (!header.contains(e.target)) close()
    }
    function key(e) {
      if (e.key === 'Escape') {
        e.preventDefault()
        close()
      }
      if (e.key !== 'Tab') return
      const links = [...header.querySelectorAll('button,a')].filter((l) => l.getClientRects().length)
      const first = links[0],
        last = links.at(-1)
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('keydown', key)
    return () => {
      document.body.classList.remove('browsing')
      main.inert = footer.inert = false
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('keydown', key)
    }
  }, [open])
  return (
    <header
      onClick={(e) => {
        if (e.target.closest('a')) setOpen(false)
      }}
    >
      <nav aria-label="Main navigation">
        <button id="toggle" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          <i />
          {open ? ' Close' : ' Menu'}
        </button>
        <a className="fast left-fast" href="#services" aria-current={id === 'services' ? 'page' : undefined}>
          Services
        </a>
        <a className="brand" href="#home">
          <Brand />
        </a>
        <a
          className="fast right-fast"
          href="#products"
          aria-current={id === 'products' || concepts.some((c) => c[0] === id) ? 'page' : undefined}
        >
          Products
        </a>
        <a href="#contact">
          Let’s talk <span>↗</span>
        </a>
      </nav>
      <div id="menu" hidden={!open}>
        <Links id={id} />
        <Links id={id} policy />
      </div>
    </header>
  )
}
function Footer({ id, portfolio }) {
  return (
    <footer>
      <Label icon="contact">DIGENTTECH</Label>
      <h2>
        <a href={portfolio ? '#contact/portfolio' : '#contact'}>
          Let’s build together <span>↗</span>
        </a>
      </h2>
      <div className="foot-body">
        <p>Design, software and AI for the people who use your product every day.</p>
        <Links id={id} />
      </div>
      <div className="foot-end">
        <span>© {new Date().getFullYear()} DIGENTTECH</span>
        <Links id={id} policy />
        <button className="top" onClick={backToTop}>
          Back to top ↑
        </button>
      </div>
      <div className="wordmark" aria-hidden="true">
        DIGENTTECH
      </div>
    </footer>
  )
}
function Hero({ id, portfolio }) {
  const [label, title, desc, kicker] = portfolio
    ? [
        'Portfolio introduction',
        'Show us|what you made.',
        'Share one project, the part you worked on and a decision you would change today.',
      ]
    : pages[id]
  const [action, to, link, treatment] = portfolio
    ? ['Write introduction', 'careers', 'Portfolio guide', 'light']
    : heroStyle[id]
  const product = concepts.find((c) => c[0] === id)
  const flow = id === 'home' && !reduced
  return (
    <div
      className={'hero ' + treatment + (flow ? ' has-flow' : '')}
      style={{ '--tint': product?.[4] || '#264fff' }}
    >
      {flow ? (
        <div className="particle-track" aria-hidden="true">
          <canvas />
        </div>
      ) : (
        <canvas aria-hidden="true" />
      )}
      <div className="copy">
        <small>{product ? 'Concept / ' + product[2] : kicker || label}</small>
        <h1 aria-label={title.replaceAll('|', ' ')}>
          {title.split('|').map((text, i) => (
            <div key={i}>
              <span style={{ '--line-index': i }}>{text}</span>
            </div>
          ))}
        </h1>
        <p>{desc}</p>
        <div className="actions">
          <button className="cta" onClick={() => goTo($('.home-grid') || $('.hero').nextElementSibling)}>
            {action}
            <span>
              <Arrow angle={90} />
            </span>
          </button>
          <a href={'#' + to}>
            {link} <Arrow angle={-45} />
          </a>
        </div>
      </div>
      <div className="rail">
        <button className="down" onClick={() => goTo($('.hero').nextElementSibling)}>
          <span className="round">
            <Arrow angle={90} />
          </span>{' '}
          Scroll to explore
        </button>
        <div className="row">
          <strong aria-live="polite" />
          <div className="shape-scale" aria-hidden="true">
            {Array.from({ length: 6 }, (_, i) => (
              <i key={i} />
            ))}
          </div>
          <button className="round prev" aria-label="Previous shape">
            <Arrow angle={180} />
          </button>
          <button className="round next" aria-label="Next shape">
            <Arrow />
          </button>
        </div>
      </div>
    </div>
  )
}
function Intro() {
  const [show, setShow] = useState(true)
  useEffect(() => {
    const t = setTimeout(() => setShow(false), 870)
    return () => clearTimeout(t)
  }, [])
  return show ? (
    <div className="shutter" aria-hidden="true">
      <div className="brand">
        <Brand />
      </div>
    </div>
  ) : null
}
function backToTop() {
  window.scrollTo({ top: 0, behavior: reduced ? 'instant' : 'smooth' })
}
function section(id, part) {
  if (!part) return
  if (id === 'services' && disciplines.includes(part)) {
    const item = document.querySelectorAll('.directory details')[disciplines.indexOf(part)]
    item.open = true
    const dir = $('.directory')
    return innerWidth > 850 &&
      item.getBoundingClientRect().bottom - dir.getBoundingClientRect().top <= innerHeight
      ? dir
      : item
  }
  if (id === 'contact') return part === 'planner' ? $('.planner') : $('.mail')
  if (id === 'clients') return $('.partners')
  if (part === 'demo') return $('.lab')
  const selector = {
    'home/process': '.story',
    'products/gallery': '.catalog',
    'about/team': '.team-intro',
    'about/studio': '.manifest',
  }[id + '/' + part]
  return selector ? $(selector) : null
}
function Page({ hash }) {
  const [key, part] = hash.slice(1).split('/')
  const id = Object.hasOwn(pages, key) ? key : 'home'
  const portfolio = id === 'contact' && part === 'portfolio'
  const [demo, setDemo] = useState(null)
  useLayoutEffect(() => {
    document.title =
      (portfolio ? 'Portfolio introduction' : id === 'home' ? 'Digital product studio' : pages[id][0]) +
      ' — DIGENTTECH'
    $('meta[name=description]').content = $('.copy p').textContent
    window.scrollTo({ top: 0, behavior: 'instant' })
    const cleanup = mountScene(id)
    $('main').focus({ preventScroll: true })
    goTo(section(id, part), true)
    function follow(e) {
      const a = e.target.closest('a[href^="#"]')
      if (!a || e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey) return
      if (id === 'contact' && (a.hash === location.hash || (a.hash === '#contact' && !portfolio))) {
        e.preventDefault()
        goTo($('.mail'))
        return
      }
      if (a.hash === location.hash) {
        e.preventDefault()
        const el = section(id, part)
        if (el) goTo(el)
        else backToTop()
      }
    }
    document.addEventListener('click', follow)
    return () => {
      document.removeEventListener('click', follow)
      cleanup()
    }
  }, [hash])
  return (
    <>
      <a
        className="skip"
        href="#content"
        onClick={(e) => {
          e.preventDefault()
          const el = $('.home-grid') || $('.hero').nextElementSibling
          el.tabIndex = -1
          el.focus({ preventScroll: true })
          goTo(el)
        }}
      >
        Skip to content
      </a>
      <Header id={id} />
      <div id="progress" hidden={id !== 'home'} />
      <main tabIndex={-1} id="content" data-page={id}>
        <Hero id={id} portfolio={portfolio} />
        {id === 'home' ? (
          <Home onTry={setDemo} />
        ) : (
          <Inside id={id} part={part} portfolio={portfolio} onTry={setDemo} />
        )}
      </main>
      <Footer id={id} portfolio={portfolio} />
      {demo && <Playground id={demo} close={() => setDemo(null)} />}
      {id === 'home' && !part && !reduced && <Intro />}
    </>
  )
}
function route() {
  if (location.hash === '#home/plan') history.replaceState(null, '', '#contact/planner')
  return location.hash
}
function App() {
  const [hash, setHash] = useState(route)
  useEffect(() => {
    const change = () => setHash(route())
    window.addEventListener('hashchange', change)
    return () => window.removeEventListener('hashchange', change)
  }, [])
  return <Page key={hash} hash={hash} />
}
history.scrollRestoration = 'manual'
createRoot(document.getElementById('root')).render(<App />)
