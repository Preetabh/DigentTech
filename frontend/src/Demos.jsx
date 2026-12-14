import React, { useState, useRef, useLayoutEffect } from 'react'
import { concepts, helpTopics, visits, demoTasks } from './content'
import { Label, Graphic } from './shared'
function Echo() {
  const [index, set] = useState(-1)
  const [, question, answer, source] = helpTopics[index] || []
  return (
    <div className="conversation">
      <div className="exchange" aria-live="polite">
        {question ? (
          <>
            <div>{question}</div>
            <p>{answer}</p>
            <small>{source}</small>
          </>
        ) : (
          <p>Select a topic to see a customer question and suggested reply.</p>
        )}
      </div>
      <div className="choices">
        {helpTopics.map(([name], i) => (
          <button key={i} onClick={() => set(i)} aria-pressed={index === i}>
            {name}
          </button>
        ))}
      </div>
    </div>
  )
}
function Pulse() {
  const [month, setMonth] = useState(() => new Date())
  const [selected, select] = useState(null)
  const year = month.getFullYear(),
    m = month.getMonth()
  const label = month.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })
  const offset = (new Date(year, m, 1).getDay() + 6) % 7
  const count = new Date(year, m + 1, 0).getDate()
  const away = (day) => [3, 4, 9, 16, 23, 24].includes(day)
  function step(n) {
    setMonth(new Date(year, m + n, 1))
    select(null)
  }
  return (
    <div className="picker">
      <div className="month">
        <button onClick={() => step(-1)} aria-label="Previous month">
          ←
        </button>
        <strong>{label}</strong>
        <button onClick={() => step(1)} aria-label="Next month">
          →
        </button>
      </div>
      <div className="calendar-days">
        {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((day) => (
          <span key={day}>{day}</span>
        ))}
        {Array.from({ length: offset }, (_, i) => (
          <span key={i} />
        ))}
        {Array.from({ length: count }, (_, i) => i + 1).map((day) => (
          <button
            key={day}
            className={away(day) ? 'away' : ''}
            onClick={() => select(day)}
            aria-label={day + ' ' + label + (away(day) ? ', team away' : '')}
            aria-pressed={selected === day}
          >
            {day}
          </button>
        ))}
      </div>
      <div className="calendar-key">
        <span>Selected</span>
        <span>Team away</span>
      </div>
      <p aria-live="polite">
        {selected
          ? selected +
            ' ' +
            label +
            ' · ' +
            (away(selected)
              ? 'Alex is away. Arrange cover before requesting leave.'
              : 'The team has cover for this day.')
          : 'Select a date to check coverage.'}
      </p>
    </div>
  )
}
function Care() {
  const [type, setType] = useState(0),
    [time, setTime] = useState(''),
    [confirmed, confirm] = useState(false)
  const [name, , times] = visits[type]
  function select(value) {
    setTime(value)
    confirm(false)
  }
  return (
    <div className="slots">
      <label>
        Visit type
        <select
          value={type}
          onChange={(e) => {
            setType(Number(e.target.value))
            select('')
          }}
        >
          {visits.map(([v, d], i) => (
            <option key={v} value={i}>
              {v} · {d}
            </option>
          ))}
        </select>
      </label>
      <div className="choices">
        {times.map((t) => (
          <button key={t} aria-pressed={time === t} onClick={() => select(t)}>
            {t}
          </button>
        ))}
      </div>
      <p aria-live="polite">
        {confirmed
          ? 'Demo confirmed · ' + name + ' at ' + time + '. No appointment was booked.'
          : time
            ? name + ' · ' + time
            : 'Choose an available time.'}
      </p>
      <button className="confirm" disabled={!time || confirmed} onClick={() => confirm(true)}>
        {confirmed ? 'Selected ✓' : 'Confirm selection'}
      </button>
    </div>
  )
}
function Orbit() {
  const [values, set] = useState([true, false, false, false])
  const tasks = ['Design approval', 'Development', 'Testing', 'Launch']
  const count = values.filter(Boolean).length
  return (
    <div className="tasks">
      <div className="release-count" aria-live="polite">
        {count} of 4 complete ·{' '}
        {count === 4 ? 'Ready for review' : 'Next up — ' + tasks[values.indexOf(false)]}
      </div>
      <progress aria-label="Completed tasks" value={count} max={4} />
      {tasks.map((t, i) => (
        <label key={t}>
          <input
            type="checkbox"
            checked={values[i]}
            onChange={() => set(values.map((v, j) => (j === i ? !v : v)))}
          />
          <span>{t}</span>
          <b>{['Design', 'Engineering', 'QA', 'Project lead'][i]}</b>
        </label>
      ))}
    </div>
  )
}
function Demo({ id }) {
  const [reset, set] = useState(0)
  const [Component, title] = {
    echo: [Echo, 'Echo assistant'],
    pulse: [Pulse, 'Team calendar'],
    care: [Care, 'Visit planner'],
    orbit: [Orbit, 'Release checklist'],
  }[id]
  return (
    <div className="sample">
      <div className="demo-title">
        <strong>{title}</strong>
        <button className="reset" onClick={() => set((n) => n + 1)}>
          ↺ Reset
        </button>
      </div>
      <Component key={reset} />
    </div>
  )
}
export function Playground({ id, close }) {
  const ref = useRef(null)
  const [, name, field, , tone] = concepts.find((c) => c[0] === id)
  useLayoutEffect(() => {
    const el = ref.current
    el.showModal()
    return () => el.close()
  }, [])
  return (
    <dialog
      ref={ref}
      id="playground"
      aria-labelledby="play-title"
      style={{ '--tone': tone }}
      onCancel={close}
      onClick={(e) => {
        if (e.target !== ref.current) return
        const box = ref.current.getBoundingClientRect()
        if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom)
          close()
      }}
    >
      <div className="play-head">
        <span id="play-title">
          <Graphic id={id} /> {name} <span>/ {field}</span>
        </span>
        <button autoFocus aria-label="Close demo" className="dismiss" onClick={close}>
          ×
        </button>
      </div>
      <div className="sandbox">
        <Demo id={id} />
      </div>
      <div className="play-foot">
        <span>Sample data only</span>
        <a href={'#' + id}>Explore {name} ↗</a>
      </div>
    </dialog>
  )
}
export function Lab({ id }) {
  const [, name, field, , tone] = concepts.find((c) => c[0] === id)
  return (
    <div className="lab" style={{ '--tone': tone }}>
      <div>
        <a href="#products/gallery">← All concepts</a>
        <h2 className="interior-title">{name}</h2>
        <Label icon={id}>{field} / Interactive demo</Label>
        <p>{demoTasks[id]}</p>
        <div className="demo-links" role="group" aria-label="Switch demo">
          {concepts.map(([key, label, , , color]) =>
            id === key ? (
              <span key={key} aria-current="page">
                {label}
              </span>
            ) : (
              <a key={key} href={'#' + key + '/demo'} style={{ '--tone': color }}>
                {label}
              </a>
            ),
          )}
        </div>
      </div>
      <div className="sandbox">
        <Demo id={id} />
        <small>Sample data · changes reset when you leave</small>
      </div>
    </div>
  )
}
