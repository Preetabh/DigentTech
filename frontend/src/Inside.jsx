import React, { useState } from 'react'
import {
  services,
  capabilities,
  serviceExamples,
  disciplines,
  concepts,
  partnerships,
  teams,
  stories,
  pages,
  projectRows,
} from './content'
import sections from './sections.json'
import { serviceMarks } from './art'
import { Label, Graphic, Mark, Team, StudioPhoto, Preview } from './shared'
import { Lab } from './Demos'
import Contact from './Contact'
import { reduced } from './scene'

function Services() {
  return (
    <div className="directory">
      <div>
        <Label icon="network">Studio services</Label>
        <h2 className="interior-title">
          Our <em>services.</em>
        </h2>
        <p>
          Choose the part of your project that needs attention. Each service includes a practical example and
          the work you can take away.
        </p>
        <a className="cta" href="#contact/planner">
          Plan a project ↗
        </a>
      </div>
      <div>
        {services.map(([name, text], i) => (
          <details name="discipline" key={name} open={i === 0}>
            <summary>
              <span aria-hidden="true">
                <Mark icon={serviceMarks[i]} compact />
              </span>
              {name}
            </summary>
            <div>
              <p>
                {text} {serviceExamples[i]}
              </p>
              {capabilities[i].map((s) => (
                <mark key={s}>{s}</mark>
              ))}
              <a className="service-link" href={'#contact/' + disciplines[i]}>
                Discuss {name.toLowerCase()} ↗
              </a>
            </div>
          </details>
        ))}
      </div>
    </div>
  )
}
function Products({ onTry }) {
  const [list, set] = useState(false)
  return (
    <div className="catalog">
      <Label icon="services">Concept gallery</Label>
      <h2 className="interior-title">
        Choose a <em>demo.</em>
      </h2>
      <p className="gallery-note">
        Choose “Try demo” for a quick test. Open a project to see how the design handles a change of plan.
      </p>
      <div className="view-choice">
        <span>04 concepts</span>
        <div>
          <button aria-pressed={!list} onClick={() => set(false)}>
            Gallery
          </button>
          <button aria-pressed={list} onClick={() => set(true)}>
            List
          </button>
        </div>
      </div>
      <div className={'shelf' + (list ? ' list' : '')}>
        {concepts.map(([id, name, field, desc, tone]) => (
          <div className="shelf-item" key={id}>
            <a href={'#' + id} style={{ '--tone': tone }}>
              <Preview id={id} />
              <div>
                <p>{desc}</p>
                <strong>{name}</strong> <span>{field} ↗</span>
              </div>
            </a>
            <button
              data-try={id}
              onClick={() => onTry(id)}
              aria-label={'Try ' + name + ' demo'}
              aria-haspopup="dialog"
            >
              Try demo ↗
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
function Clients({ part }) {
  const [active, set] = useState(Math.max(0, teams.indexOf(part)))
  const [, question, body, outcome, id] = partnerships[active]
  const c = concepts.find((item) => item[0] === id)
  return (
    <div className="partners">
      <Label icon="network">Clients</Label>
      <h2 className="interior-title">Who’s on your team?</h2>
      <div className="switches">
        {partnerships.map(([name], i) => (
          <button key={name} aria-pressed={active === i} onClick={() => set(i)}>
            {name}
          </button>
        ))}
      </div>
      <div className="match" aria-live="polite">
        <div>
          <h2>{question}</h2>
          <p>{body}</p>
          <small>What you get</small>
          <p>{outcome}</p>
          <a className="cta" href={'#' + id}>
            Explore {c[1]} ↗
          </a>
        </div>
        <div className="example-screen" style={{ '--tone': c[4] }}>
          <Preview id={id} />
        </div>
      </div>
    </div>
  )
}
function About() {
  return (
    <>
      <Team />
      <section className="manifest">
        <StudioPhoto name="studio" alt="Hands arranging paper phone screens and a hand-drawn user flow" />
        <div>
          <Label icon="spark">How we work</Label>
          <h2>
            From sketch to <em>working software.</em>
          </h2>
          <p>
            We start a design review by asking someone to try a task. If they pause at a button, the designer
            and developer see the same moment. Together we can change the wording, the layout or the way the
            software responds.
          </p>
          <a href="#services">Explore our services ↗</a>
        </div>
      </section>
    </>
  )
}
function Careers() {
  return (
    <div className="poster">
      <StudioPhoto name="chair" alt="Blue chair at a sunlit desk" />
      <Label icon="careers">Careers / Portfolio guide</Label>
      <h2 className="interior-title">
        Inside your
        <br />
        portfolio.
      </h2>
      <p>
        Include a link, your role and one decision you’d make differently today. A working prototype, a code
        sample or a few annotated screens are all welcome.
      </p>
      <a className="cta" href="#contact/portfolio">
        Introduce yourself ↗
      </a>
    </div>
  )
}
function Cloud() {
  return (
    <div className="blueprint">
      <div>
        <Label icon="privacy">Cloud security</Label>
        <h2 className="interior-title">
          When an
          <br />
          alert arrives.
        </h2>
        <p>
          A store is online, but new orders have stopped. We help your team decide who checks the problem, who
          can approve a change and how to tell when checkout works again.
        </p>
        <a className="cta" href="#contact/operations">
          Discuss your infrastructure ↗
        </a>
      </div>
      <div className="diagram">
        <Graphic id="cloud" />
        {[
          ['Access', 'Review roles and permissions'],
          ['Monitoring', 'Trace outages and route alerts'],
          ['Recovery', 'Rehearse a restore'],
        ].map(([n, t], i) => (
          <div key={n}>
            <span>0{i + 1}</span>
            <strong>{n}</strong>
            <p>{t}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
function Guide({ id }) {
  const terms = id === 'terms'
  const [rows, faq] = sections[id]
  function jump(i) {
    const el = document.querySelectorAll('.indexRows .entry,.answers')[i]
    el.tabIndex = -1
    el.focus({ preventScroll: true })
    el.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth' })
  }
  return (
    <div className="legal">
      <div>
        <Label icon={terms ? 'checklist' : 'cloud'}>Site information</Label>
        <h2 className="interior-title">
          {terms ? 'Site terms' : 'Privacy'}
          <em>.</em>
        </h2>
        <p>
          {terms
            ? 'Explore the concepts with sample data. A project starts with a separate agreement on scope, fees and timing.'
            : 'Your form entries stay on this page while you edit. Opening a draft hands them over to your email app.'}
        </p>
        <a href={terms ? '#privacy' : '#terms'}>{terms ? 'Privacy' : 'Site terms'} ↗</a>
      </div>
      <div className="reference-links">
        {[...rows.rows.map((r) => r[0]), faq.title].map((t, i) => (
          <button key={t} onClick={() => jump(i)}>
            <span>0{i + 1}</span>
            {t}
            <b aria-hidden="true">↓</b>
          </button>
        ))}
      </div>
    </div>
  )
}
function Title({ text }) {
  const [prefix, accent] = text.split('<em>')
  return (
    <h2>
      {prefix}
      {accent && <em>{accent.replace('</em>', '')}</em>}
    </h2>
  )
}
function Review({ label, title, rows }) {
  const [count, set] = useState(0)
  return (
    <section className="review">
      <div>
        <Label icon="checklist">{label}</Label>
        <Title text={title} />
        <output>
          {count} of {rows.length} reviewed
        </output>
        <progress aria-label="Review progress" value={count} max={rows.length} />
      </div>
      <div>
        {rows.map(([name, text]) => (
          <label key={name}>
            <input type="checkbox" onChange={(e) => set(count + (e.target.checked ? 1 : -1))} />
            <span>
              <strong>{name}</strong>
              {text}
            </span>
          </label>
        ))}
      </div>
    </section>
  )
}
function Routes({ label, items }) {
  return (
    <section role="navigation" className="routes" aria-label={label}>
      <Label icon="about">{label}</Label>
      <div>
        {items.map(([id, text]) => (
          <a key={id} href={'#' + id}>
            <strong>{pages[id.split('/')[0]][0]}</strong>
            <p>{text}</p>
            <span aria-hidden="true">↗</span>
          </a>
        ))}
      </div>
    </section>
  )
}
function Rows({ label, title, kind = '', rows }) {
  return (
    <section className={'indexRows ' + kind}>
      <div>
        <Label icon={kind === 'workflow' ? 'route' : kind === 'paper' ? 'terms' : 'echo'}>{label}</Label>
        <Title text={title} />
      </div>
      <div>
        {rows.map(([name, text], i) => (
          <div key={name} className="entry">
            <span>0{i + 1}</span>
            <div>
              <h3>{name}</h3>
              <p>{text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
export function Sections({ id }) {
  return sections[id].map(({ type, ...data }) => {
    const { label, title, rows, text, art, next, link } = data
    switch (type) {
      case 'questions':
        return (
          <section key={title} className="answers">
            <div>
              <Label icon="questions">Questions</Label>
              <h2>
                {title}
                <em>.</em>
              </h2>
            </div>
            <div>
              {rows.map(([q, a], i) => (
                <details
                  key={q}
                  name="question"
                  open={i === 0}
                  onToggle={(e) => {
                    const el = e.currentTarget
                    if (el.open && el.contains(document.activeElement) && el.getBoundingClientRect().top < 80)
                      el.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth' })
                  }}
                >
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </section>
        )
      case 'rows':
        return <Rows key={title} {...data} />
      case 'routes':
        return <Routes key={label} {...data} />
      case 'checklist':
        return <Review key={label} {...data} />
      case 'feature':
        return (
          <section key={title} className="spot">
            <div>
              <Label icon={1}>{label}</Label>
              <h2>{title}</h2>
              <p>{text}</p>
              <a href={'#' + next}>{link} ↗</a>
            </div>
            <div className="visual">
              <Preview id={art} />
            </div>
          </section>
        )
      case 'comparison':
        return (
          <section key={type} className="comparison">
            <Label icon="compare">Concept finder</Label>
            <h2>
              Find a demo <em>by task.</em>
            </h2>
            {concepts.map(([key, name, field, , tone], i) => (
              <a key={key} href={'#' + key + '/demo'} style={{ '--tone': tone }}>
                <Graphic id={key} />
                <span>
                  {
                    [
                      'Looking up answers',
                      'Coordinating leave',
                      'Finding open appointments',
                      'Checking release status',
                    ][i]
                  }
                </span>
                <b>{field}</b>
                <strong>{name} ↗</strong>
              </a>
            ))}
          </section>
        )
      case 'starts':
        return (
          <section key={type} className="starts">
            <Label icon={3}>Starting points</Label>
            <h2>
              Where to <em>start.</em>
            </h2>
            <div>
              {projectRows.map(([name, text], i) => (
                <a key={i} href={'#services/' + disciplines[i]}>
                  <small>0{i + 1}</small>
                  <h3>{name}</h3>
                  <p>{text}</p>
                  <strong>{['Map the idea', 'Review the design', 'Connect your tools'][i]} ↗</strong>
                </a>
              ))}
            </div>
          </section>
        )
      case 'tracks':
        return (
          <section key={type} className="tracks">
            <Label icon="route">Portfolio directions</Label>
            <h2>
              What to <em>include.</em>
            </h2>
            <div>
              {[
                [
                  'Product design',
                  'Show the sketch next to the final screen. Point out one place where a user hesitated and what you changed after watching them.',
                ],
                [
                  'Engineering',
                  'Show a small change you made to a working system. Include the bug or constraint that prompted it and the test that caught the problem.',
                ],
                [
                  'Applied AI',
                  'Pair a good answer with one the system got wrong. Explain how you spotted the difference and what the user could do next.',
                ],
              ].map(([name, text], i) => (
                <div key={name}>
                  <Mark icon={serviceMarks[i + 1]} compact />
                  <h3>{name}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </section>
        )
      default:
        return null
    }
  })
}
function Detail({ id }) {
  const index = concepts.findIndex((c) => c[0] === id)
  return (
    <section className={'detailView ' + ['reply', 'roster', 'appointments', 'board'][index]}>
      <Label icon="services">
        {['Inside a reply', 'Example week', 'Example schedule', 'Example sprint'][index]}
      </Label>
      {id === 'echo' && (
        <>
          <h2>
            What the agent <em>checks.</em>
          </h2>
          <div className="pair">
            <div>
              <small>Customer message</small>
              <h3>“I’m signed in. Where do I start?”</h3>
              <p>
                The customer already has an account. Sending them a sign-up link would bring them back to the
                same screen.
              </p>
            </div>
            <div>
              <small>Suggested response</small>
              <h3>Open Settings and select Getting started.</h3>
              <p>
                The agent checks the menu label against the setup guide, adds a direct link and sends the
                answer.
              </p>
            </div>
          </div>
        </>
      )}
      {id === 'pulse' && (
        <>
          <h2>
            Spot a <em>coverage gap.</em>
          </h2>
          <p>
            Sam and Alex both cover support. On Wednesday, Alex is away and Sam has a pending request. The
            manager can arrange a substitute before approving the change.
          </p>
          <div className="rota">
            {'Team Mon Tue Wed Thu Fri Sam In In Ask In In Alex In Off Off In In Jo Off In In In Off'
              .split(' ')
              .map((v, i) => (
                <span key={i} data-state={v}>
                  {v}
                </span>
              ))}
          </div>
          <p>In = available · Off = away · Ask = pending</p>
        </>
      )}
      {id === 'care' && (
        <>
          <h2>
            One morning at <em>reception.</em>
          </h2>
          <div className="pair">
            {[
              ['09:30', 'First visit', 'Hold the slot while the caller checks their availability.'],
              ['10:00', 'Follow-up', 'Keep the visit type visible when comparing open slots.'],
              ['10:45', 'Check-in', 'Repeat the time to the caller before confirming the selection.'],
            ].map(([time, n, t]) => (
              <div key={n}>
                <time>{time}</time>
                <h3>{n}</h3>
                <p>{t}</p>
              </div>
            ))}
          </div>
        </>
      )}
      {id === 'orbit' && (
        <>
          <h2>
            Which task <em>comes next?</em>
          </h2>
          <p>
            The team has approved the layout. Testing is waiting for the last screen, so the release owner can
            see what needs attention before scheduling a launch.
          </p>
          <div className="pair">
            {[
              ['Ready', 'Review release notes', 'Project lead'],
              ['In progress', 'Finish the settings page', 'Engineer'],
              ['Waiting', 'Test the new account flow', 'QA reviewer'],
            ].map(([n, t, role]) => (
              <div key={n}>
                <small>{n}</small>
                <h3>{t}</h3>
                <p>{role}</p>
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  )
}
function Concept({ id }) {
  const [tag, title, context, result, rows, q, a] = stories[id]
  const i = concepts.findIndex((c) => c[0] === id)
  const next = concepts[(i + 1) % concepts.length]
  return (
    <>
      <Lab id={id} />
      {i % 2 === 1 && <Detail id={id} />}
      <section className="scenario" style={{ '--tone': concepts[i][4] }}>
        <div>
          <Label icon={0}>{tag} / Example</Label>
          <h2>{title}</h2>
          <p>{context}</p>
          <p>{result}</p>
        </div>
        <Preview id={id} />
      </section>
      <Rows
        label="Concept workflow"
        title={
          [
            'From question to <em>reply.</em>',
            'Checking <em>leave requests.</em>',
            'Booking a <em>visit.</em>',
            'Before you <em>release.</em>',
          ][i]
        }
        rows={rows}
        kind="workflow"
      />
      {i % 2 === 0 && <Detail id={id} />}
      <section className="demo-note">
        <div>
          <Label icon="questions">{concepts[i][1]} demo</Label>
          <h2>{q}</h2>
        </div>
        <div>
          <p>{a}</p>
          <a href={'#' + id + '/demo'}>Back to the demo ↑</a>
        </div>
      </section>
      <Routes
        label="Explore next"
        items={[
          [next[0], next[3]],
          ['contact/concept/' + id, 'Start with an editable brief based on ' + concepts[i][1] + '.'],
        ]}
      />
    </>
  )
}
const pageComponents = {
  services: Services,
  products: Products,
  clients: Clients,
  about: About,
  careers: Careers,
  cloud: Cloud,
  terms: Guide,
  privacy: Guide,
  contact: Contact,
}
export default function Inside(props) {
  const { id, portfolio } = props
  if (stories[id]) return <Concept id={id} />
  const Component = pageComponents[id]
  return (
    <>
      <Component {...props} />
      <Sections id={portfolio ? 'portfolio' : id} />
    </>
  )
}
