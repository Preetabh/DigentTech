import React, { useState, useRef } from 'react'
import {
  studioEmail,
  topics,
  concepts,
  conceptBriefs,
  goals,
  stages,
  planText,
  emailDraftURI,
  exampleBriefs,
  portfolioExamples,
} from './content'
import { Label, Graphic, goTo } from './shared'
import { reduced } from './scene'

function Choices({ title, name, list, value, change }) {
  return (
    <fieldset>
      <legend>{title}</legend>
      {list.map(([label], i) => (
        <label key={i}>
          <input type="radio" name={name} value={i} checked={value === i} onChange={() => change(i)} />
          <span>{label}</span>
        </label>
      ))}
    </fieldset>
  )
}
function Planner({ initial, apply }) {
  const [g, setG] = useState(initial?.g || 0),
    [s, setS] = useState(initial?.s || 0)
  const goal = goals[g],
    stage = stages[s]
  return (
    <section className="planner">
      <div>
        <Label icon="route">Project planner</Label>
        <h2>
          Where should
          <br />
          we <em>start?</em>
        </h2>
        <Choices title="What do you want to build?" name="goal" list={goals} value={g} change={setG} />
        <Choices title="How far along are you?" name="stage" list={stages} value={s} change={setS} />
      </div>
      <div className="plan-paper">
        <div className="paper-head">
          DIGENTTECH <span>Project outline</span>
        </div>
        <div className="plan-copy" aria-live="polite" aria-atomic="true">
          <h3>{goal[0]}</h3>
          <span>{stage[0]}</span>
          <p>
            {stage[2]} {goal[3]}
          </p>
          <strong>Suggested deliverables</strong>
          <ul>
            <li>{goal[4]}</li>
            <li>{goal[5]}</li>
          </ul>
        </div>
        <a
          className="cta"
          href={'#contact/plan/' + g + '/' + s}
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey) return
            e.preventDefault()
            apply({ g, s })
          }}
        >
          Edit this brief <span>↗</span>
        </a>
      </div>
    </section>
  )
}
function outline(plan) {
  return plan ? planText(goals[plan.g], stages[plan.s]) : ''
}
export default function Contact({ part, portfolio }) {
  const match = location.hash.match(/^#contact\/plan\/([0-3])\/([0-2])$/)
  const [plan, setPlan] = useState(match ? { g: +match[1], s: +match[2] } : null)
  const concept = part === 'concept' ? concepts.find((c) => c[0] === location.hash.split('/')[2]) : null
  const preset = concept ? conceptBriefs[concept[0]] : null
  const [person, setName] = useState(''),
    [email, setEmail] = useState(''),
    [details, setDetails] = useState(preset?.[1] || outline(plan))
  const [selected, setSelected] = useState(
    part === 'development' ? ['website', 'mobile'] : [preset?.[0] || part],
  )
  const [planned, setPlanned] = useState(plan ? [goals[plan.g][1], stages[plan.s][3]] : [])
  const [message, notify] = useState('')
  const [manual, setManual] = useState(false)
  const field = useRef(null)
  const examples = portfolio ? portfolioExamples : exampleBriefs
  const active = (key) => selected.includes(key) || planned.includes(key)
  const subject = portfolio
    ? 'Portfolio introduction'
    : topics
        .filter(([, key]) => active(key))
        .map(([title]) => title)
        .join(', ') || 'Project enquiry'
  const body = [subject, [person.trim(), email.trim()].filter(Boolean).join(' · '), details.trim()]
    .filter(Boolean)
    .join('\n\n')
  const title = portfolio ? 'Portfolio introduction' : 'Project enquiry'
  function toggle(key) {
    setPlanned(planned.filter((v) => v !== key))
    setSelected(active(key) ? selected.filter((v) => v !== key) : [...selected, key])
    notify('')
  }
  function apply(next) {
    const old = outline(plan),
      value = outline(next)
    if (old && details.includes(old)) setDetails(details.replace(old, value))
    else if (!details.includes(value)) setDetails([details, value].filter(Boolean).join('\n\n'))
    setPlan(next)
    setPlanned([goals[next.g][1], stages[next.s][3]])
    history.replaceState(null, '', '#contact/plan/' + next.g + '/' + next.s)
    notify('')
    goTo(document.querySelector('.mail'))
    field.current.focus({ preventScroll: true })
  }
  function add(i) {
    const text = examples[i][1]
    if (!details.includes(text)) setDetails([details, text].filter(Boolean).join('\n\n'))
    if (!portfolio && !active(topics[i][1])) setSelected([...selected, topics[i][1]])
    notify('')
    field.current.focus({ preventScroll: true })
    field.current.scrollIntoView({ block: 'center', behavior: reduced ? 'instant' : 'smooth' })
  }
  function submit(e) {
    e.preventDefault()
    if (!person.trim() || !details.trim()) {
      notify('Please enter your name and a few details.')
      return
    }
    const uri = emailDraftURI({ subject, body })
    if (uri.length > 1900) {
      notify('Copy or download this longer draft and paste it into an email to ' + studioEmail + '.')
      return
    }
    window.location.href = uri
    notify('If your email app didn’t open, copy the draft and email it to ' + studioEmail + '.')
  }
  async function save(file) {
    if (!details.trim()) {
      notify('Add a few details first.')
      field.current.focus()
      return
    }
    if (file) {
      const url = URL.createObjectURL(new Blob([body], { type: 'text/plain;charset=utf-8' }))
      const a = document.createElement('a')
      a.href = url
      a.download = portfolio ? 'DIGENTTECH-portfolio.txt' : 'DIGENTTECH-brief.txt'
      a.click()
      setTimeout(() => URL.revokeObjectURL(url), 1500)
      notify('Your draft is ready as a text file.')
    } else {
      try {
        await navigator.clipboard.writeText(body)
        notify('Draft copied.')
      } catch {
        setManual(true)
        notify('Select the text and copy it manually.')
      }
    }
  }
  const intro = portfolio
    ? 'Introduce yourself and include a link to one project you want to discuss.'
    : plan
      ? 'Your outline is ready to edit. Add who will use the product and what you want them to accomplish.'
      : concept
        ? 'This example is based on ' +
          concept[1] +
          '. Edit the draft to describe your team and how you work today.'
        : 'Choose a topic, add a few details and keep a copy of your brief.'
  return (
    <>
      <div className="mail">
        <div>
          <Label icon="contact">Get in touch</Label>
          <h2 className="interior-title">
            {portfolio ? 'Your' : 'Project'}
            <br />
            <em>{portfolio ? 'work.' : 'brief.'}</em>
          </h2>
          <p>{intro}</p>
          {!portfolio && (
            <a
              className="plan-link"
              href="#contact/planner"
              onClick={(e) => {
                if (e.ctrlKey || e.metaKey) return
                e.preventDefault()
                goTo(document.querySelector('.planner'))
              }}
            >
              Need a starting point? Try the planner ↗
            </a>
          )}
          <Graphic id="contact" />
        </div>
        <div className={'enquiry' + (portfolio ? ' application' : '')}>
          <h2>{title}</h2>
          <div className="subjects" role="group" aria-label="Enquiry topics" hidden={portfolio}>
            {topics.map(([title, key]) => (
              <button
                type="button"
                key={key}
                data-topic={key}
                aria-pressed={active(key)}
                onClick={() => toggle(key)}
              >
                {title}
              </button>
            ))}
          </div>
          <form
            onSubmit={submit}
            onInput={() => {
              notify('')
              setManual(false)
            }}
          >
            <label>
              Name
              <input
                name="person"
                autoComplete="name"
                value={person}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="Your name"
              />
            </label>
            <label>
              Email
              <input
                name="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="you@company.com"
              />
            </label>
            <label>
              {portfolio ? 'Portfolio link and introduction' : 'Project details'}
              <textarea
                name="details"
                ref={field}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                rows="4"
                required
                placeholder={
                  portfolio ? 'Paste your link and describe your role' : 'What would you like to build?'
                }
              />
            </label>
            <details className="receipt">
              <summary>Preview draft</summary>
              <pre>{body}</pre>
            </details>
            <div className="form-tools">
              <button type="submit" className="cta">
                Open email draft ↗
              </button>
              <button type="button" data-export="copy" onClick={() => save(false)}>
                Copy draft
              </button>
              <button type="button" data-export="file" onClick={() => save(true)}>
                Download .txt
              </button>
            </div>
            <p className="feedback" role="status">
              {message}
              {manual && (
                <textarea
                  aria-label="Draft to copy"
                  readOnly
                  value={body}
                  onFocus={(e) => e.target.select()}
                />
              )}
            </p>
            <p>
              Review the draft in your email app and press Send. You can also write to{' '}
              <a className="email-link" href={'mailto:' + studioEmail}>
                {studioEmail}
              </a>
              .
            </p>
          </form>
        </div>
      </div>
      {!portfolio && <Planner initial={plan} apply={apply} />}
      <section className="briefs">
        <Label icon="terms">{portfolio ? 'Introduction' : 'Brief builder'}</Label>
        <h2>
          Start with <em>an example.</em>
        </h2>
        <div className="samples">
          {examples.map(([title, text, hint], i) => (
            <div key={title}>
              <h3>{title}</h3>
              <p>{hint || text}</p>
              <button data-example={i} onClick={() => add(i)}>
                Add to {portfolio ? 'introduction' : 'brief'} ↑
              </button>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
