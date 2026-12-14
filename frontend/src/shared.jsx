import React, { memo } from 'react'
import { pageIcons, dottedMark } from './art'
import { concepts, coreMembers } from './content'
import { reduced, contentTop } from './scene'

export function goTo(target, instant = false) {
  if (!target) return
  window.scrollTo({ top: contentTop(target), behavior: instant || reduced ? 'instant' : 'smooth' })
}
export function Arrow({ angle = 0 }) {
  return (
    <svg
      className="arrow"
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path transform={'rotate(' + angle + ' 12 12)'} d="M3 12h17m-7-7 7 7-7 7" />
    </svg>
  )
}
export function Graphic({ id }) {
  const [, a, b] = pageIcons[id]
  return (
    <svg
      viewBox="0 0 240 240"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="18"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={a} />
      <path stroke="#468bff" d={b} />
    </svg>
  )
}
export const Mark = memo(function Mark({ icon, compact = false }) {
  const shape = dottedMark(icon, compact)
  return (
    <svg className="dotted-mark" viewBox="0 0 480 480" aria-hidden="true">
      {Array.from(shape.children, (path, i) => (
        <path key={i} d={path.getAttribute('d')} />
      ))}
    </svg>
  )
})
export function Label({ icon, children }) {
  return (
    <small className="with-mark">
      <Mark icon={icon} />
      {children}
    </small>
  )
}
export function Team({ compact = false }) {
  return (
    <section className={'team ' + (compact ? 'team-strip' : 'team-intro')} aria-label="Core team">
      <Label icon="people">{compact ? 'Core team' : 'Our core team'}</Label>
      {!compact && (
        <h2 id="team-heading">
          Meet the <em>team.</em>
        </h2>
      )}
      <ul>
        {coreMembers.map(({ name, photo }) => (
          <li key={name}>
            <span className="team-photo">
              <img src={photo} alt="" loading="lazy" />
            </span>
            <strong>{name}</strong>
          </li>
        ))}
      </ul>
      {compact && <a href="#about/team">Meet the team ↗</a>}
    </section>
  )
}
export function StudioPhoto({ name, alt }) {
  const wide = name === 'studio'
  return (
    <picture>
      <source media="(max-width:720px)" srcSet={'media/' + name + '-sm.webp'} />
      <img
        src={'media/' + name + '.webp'}
        width={wide ? 1774 : 1122}
        height={wide ? 887 : 1402}
        alt={alt}
        loading="lazy"
        decoding="async"
      />
    </picture>
  )
}
const status = {
  echo: ['Source available', 'Workspace handbook'],
  pulse: ['Cover available', 'Support team'],
  care: ['Time selected', 'Today · 09:30'],
  orbit: ['Testing complete', '3 of 4 milestones'],
}
function Screen({ id }) {
  if (id === 'echo')
    return (
      <div className="chat">
        <div>Where can I find the setup guide?</div>
        <div>
          Open Settings, then choose <b>Getting started.</b>
        </div>
        <div>↗ &nbsp; Workspace handbook</div>
      </div>
    )
  if (id === 'pulse')
    return (
      <div className="calendar">
        <b>Team availability</b>
        <div className="week">
          {['M', 'T', 'W', 'T', 'F', 'S', 'S', ...Array.from({ length: 21 }, (_, i) => i + 1)].map((n, i) => (
            <span key={i}>{n}</span>
          ))}
        </div>
      </div>
    )
  if (id === 'care')
    return (
      <div className="schedule">
        <b>Today’s appointments</b>
        {['First visit', 'Follow-up', 'Check-in'].map((v, i) => (
          <div key={v}>
            <time>{['09:30', '10:00', '10:45'][i]}</time>
            {v}
            <b>✓</b>
          </div>
        ))}
      </div>
    )
  return (
    <div className="plan">
      <b>Release timeline</b>
      {['Design', 'Development', 'Testing', 'Launch'].map((v) => (
        <div key={v}>
          {v}
          <b />
        </div>
      ))}
    </div>
  )
}
export function Preview({ id }) {
  const [, name, , , tone] = concepts.find((c) => c[0] === id)
  return (
    <figure className={'preview mock-' + id} aria-hidden="true" style={{ '--tone': tone }}>
      <div className="window">
        <div className="bar">
          <Graphic id={id} />
          {name}
          <span>•••</span>
        </div>
        <Screen id={id} />
      </div>
      <div className="status-float">
        <i>✓</i>
        <div>
          {status[id][0]}
          <span>{status[id][1]}</span>
        </div>
      </div>
    </figure>
  )
}
