import React, { useRef, useState } from 'react'
import { concepts, disciplines, services, steps } from './content'
import { Arrow, Label, Team, Preview, Mark } from './shared'
import { bookingArt, serviceMarks } from './art'
import { reduced } from './scene'

function Approach() {
  return (
    <section className="craft">
      <div className="craft-copy">
        <Label icon="spark">Our approach</Label>
        <h2>
          Small details.
          <br />
          <em>One product.</em>
        </h2>
        <p>
          Booking a slot takes one tap. Behind it, a calendar checks availability, a button saves your choice
          and a confirmation tells you it’s done.
        </p>
        <p>We design and build each of those details.</p>
      </div>
      <div className="craft-screen" dangerouslySetInnerHTML={{ __html: bookingArt() }} />
    </section>
  )
}
function ServiceCards() {
  const [active, setActive] = useState(0)
  const grid = useRef(null)
  function step(n) {
    grid.current.scrollTo({
      left: (active + n) * grid.current.clientWidth,
      behavior: reduced ? 'instant' : 'smooth',
    })
  }
  return (
    <section className="home-grid">
      <Label icon="services">Services</Label>
      <div className="section-head">
        <h2>
          Six disciplines.
          <br />
          <em>One team.</em>
        </h2>
        <div>
          <p>Choose a service to see a project example and what you can take away.</p>
          <a href="#services">All services ↗</a>
        </div>
      </div>
      <div
        className="grid"
        ref={grid}
        onScroll={(e) =>
          setActive(
            Math.max(
              0,
              Math.min(
                services.length - 1,
                Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth),
              ),
            ),
          )
        }
      >
        {services.map(([name, text], i) => (
          <article key={name}>
            <small>0{i + 1}</small>
            <b aria-hidden="true">
              <Mark icon={serviceMarks[i]} />
            </b>
            <h3>
              <a href={'#services/' + disciplines[i]}>{name}</a>
            </h3>
            <p>{text}</p>
            <span className="corner" aria-hidden="true">
              ↗
            </span>
          </article>
        ))}
      </div>
      <div className="card-paging" style={{ '--progress': (active + 1) / services.length }}>
        <span aria-live="polite">
          0{active + 1} / 0{services.length}
        </span>
        <div className="card-track">
          <i />
        </div>
        <button className="round" aria-label="Previous service" disabled={!active} onClick={() => step(-1)}>
          <Arrow angle={180} />
        </button>
        <button
          className="round"
          aria-label="Next service"
          disabled={active === services.length - 1}
          onClick={() => step(1)}
        >
          <Arrow />
        </button>
      </div>
    </section>
  )
}
function Process() {
  const ref = useRef(null)
  function jump(i) {
    const section = ref.current
    const distance = section.offsetHeight - section.firstElementChild.offsetHeight
    window.scrollTo({
      top: section.offsetTop + ((i + 0.5) / steps.length) * distance,
      behavior: reduced ? 'instant' : 'smooth',
    })
  }
  return (
    <section ref={ref} className="story">
      <div className="pin">
        <figure className="process-art" aria-hidden="true">
          <svg />
        </figure>
        <small>Our process</small>
        <h2 />
        <p />
        <div className="step-controls" role="group" aria-label="Process stages">
          {steps.map(([name], i) => (
            <button type="button" key={name} data-step={i} onClick={() => jump(i)} aria-label={name}>
              <b />
              <span>{name}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
function Portfolio({ onTry }) {
  return (
    <section className="portfolio">
      <Label icon="products">Product concepts</Label>
      <h2>
        Inside the <em>studio.</em>
      </h2>
      <div className="deck">
        {concepts.map(([id, name, field, text, tone], i) => (
          <div key={id} className="case" style={{ '--tone': tone, '--order': i }}>
            <div className="case-copy">
              <Label icon={id}>
                0{i + 1} / {field}
              </Label>
              <h3>{name}</h3>
              <p>{text}</p>
              <div className="case-links">
                <button
                  data-try={id}
                  onClick={() => onTry(id)}
                  aria-label={'Try ' + name + ' demo'}
                  aria-haspopup="dialog"
                >
                  Try demo <span>↗</span>
                </button>
                <a href={'#' + id}>View concept</a>
              </div>
            </div>
            <Preview id={id} />
          </div>
        ))}
      </div>
      <a className="catalog-link" href="#products/gallery">
        Browse all four concepts <span>↗</span>
      </a>
    </section>
  )
}
export default function Home({ onTry }) {
  return (
    <>
      <Approach />
      <ServiceCards />
      <Process />
      <Portfolio onTry={onTry} />
      <Team compact />
    </>
  )
}
