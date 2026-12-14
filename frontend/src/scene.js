import { heroPoints, pageIcons, processArt, markPoints, journeyStops } from './art.js'
import { dotRenderer } from './dots.js'
import { particleFlow } from './flow.js'
import { heroStyle, steps } from './content.js'
export const $ = (selector) => document.querySelector(selector)
export const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
let frame, renderer, sceneObserver
function startScene(page) {
  cancelAnimationFrame(frame)
  sceneObserver?.disconnect()
  const hero = $('.hero')
  const canvas = hero.querySelector('canvas')
  const { sin, cos, PI, random } = Math
  const { points, pitch } = heroPoints(page, innerWidth <= 760)
  const count = points.length
  const names = [page === 'home' ? 'DT' : pageIcons[page][0], 'Knot', 'Globe', 'Bloom', 'Helix', 'Ripple']
  const night = heroStyle[page][3] === 'night'
  const palette = night
    ? [
        [110, 188, 255, 245],
        [144, 212, 255, 251],
        [54, 142, 253, 241],
        [228, 246, 255, 254],
        [255, 255, 255, 234],
      ]
    : [
        [30, 74, 252, 249],
        [23, 111, 255, 246],
        [32, 48, 214, 249],
        [11, 24, 49, 244],
        [46, 64, 89, 236],
      ]
  const dots = Array.from({ length: count }, (_, i) => {
    const t = i * 2.39996323,
      a = (i / count) * 2 * PI,
      z = (2 * i) / count - 1,
      r = Math.sqrt(1 - z * z)
    const radius = 2 + cos(3 * t) + 0.76 * cos(a),
      ring = 2.35 + 1.05 * cos(a)
    const [u, v, ink, f] = points[i]
    const shade = sin(u * 0.84 + v * 0.99) + f * 1.7
    const tone = ink ? (shade > 1.42 ? 4 : 3) : shade > 1.45 ? 1 : shade < 0.2 ? 2 : 0
    return {
      ink: tone,
      color: palette[tone],
      u: random() * 2 - 1,
      v: random() * 2 - 1,
      f,
      phase: random() * PI * 2,
      speed: 1.35 + random() * 2.4,
      range: random() ** 9,
      scatter: random(),
      lag: random(),
      dx: 0,
      dy: 0,
      x: u,
      y: v,
      z: 0,
      fromX: u,
      fromY: v,
      fromZ: 0,
      shapes: [
        [u, v, 0],
        [radius * cos(2 * t), radius * sin(2 * t), sin(3 * t) + 0.76 * sin(a)],
        [3.25 * r * cos(t), 3.25 * r * sin(t), 3.25 * z],
        [ring * cos(t), ring * sin(t), 1.6 * sin(5 * t) + sin(a)],
        [3 * z, 2 * cos(5 * z) + cos(t), 2 * sin(5 * z) + sin(t)],
        [3 * cos(t), 3 * z, 1.3 * sin(6 * cos(t) + 4 * z) + sin(t)],
      ],
    }
  }).sort((a, b) => a.ink - b.ink)
  const flow = page === 'home' && !reduced ? particleFlow(hero, canvas, dots) : null
  renderer = dotRenderer(canvas, dots)
  const coords = renderer.coords
  let shape = 0,
    begin = performance.now(),
    intro = true,
    prev = begin,
    angle = 0,
    tilt = 0
  let pointerX = -999,
    pointerY = -999,
    w,
    h,
    k,
    cx,
    cy,
    scale
  function label() {
    $('.rail strong').textContent = '0' + (shape + 1) + ' / ' + names[shape]
    document
      .querySelectorAll('.shape-scale i')
      .forEach((dot, i) => dot.classList.toggle('current', i === shape))
  }
  function change(direction) {
    for (const d of dots) {
      d.fromX = d.x
      d.fromY = d.y
      d.fromZ = d.z
    }
    shape = (shape + names.length + direction) % names.length
    begin = performance.now()
    intro = false
    label()
    if (reduced) draw(begin)
  }
  $('.next').onclick = () => change(1)
  $('.prev').onclick = () => change(-1)
  label()
  let trailX = -999,
    trailY = -999
  function resetPointer() {
    pointerX = pointerY = trailX = trailY = -999
  }
  document.documentElement.onpointerleave = resetPointer
  window.onpointerup = (e) => {
    if (e.pointerType !== 'mouse') resetPointer()
  }
  window.onpointercancel = resetPointer
  window.onpointermove = (e) => {
    if (pointerX === -999) {
      trailX = e.clientX
      trailY = e.clientY
    }
    pointerX = e.clientX
    pointerY = e.clientY
  }
  function resize() {
    flow?.measure()
    w = hero.clientWidth
    h = hero.clientHeight
    const mobile = getComputedStyle(hero).display === 'block'
    cy = mobile ? ($('.copy').offsetTop + 62) * 0.5 : h * 0.5
    hero.style.setProperty('--icon-y', cy + 'px')
    k = mobile ? Math.min(w * 0.082, cy * 0.119) : Math.min(w * 0.055, h * 0.085)
    cx = mobile ? Math.min(w * 0.73, w * 0.94 - k * 3.5) : w * 0.735
    scale = Math.min(2, Math.max(devicePixelRatio, 1400 / w))
    canvas.width = w * scale
    canvas.height = h * scale
    renderer.resize(w, h, scale)
    if (reduced) draw(begin)
  }

  function draw(now) {
    if (!reduced) frame = requestAnimationFrame(draw)
    const y = Math.max(0, scrollY)
    if (flow && y > flow.end) return

    const dt = Math.max(0, Math.min(60, now - prev))
    prev = now
    const s = flow ? flow.begin(y, now * 0.001) : 0
    const t = reduced ? 0 : now * 0.00032
    const ease = reduced ? 1 : 1 - Math.exp(-dt / 180)
    angle += ((shape ? 0.38 + sin(t) * 0.32 : 0) - angle) * ease
    tilt += ((shape ? 0.45 + cos(t) * 0.23 : 0) - tilt) * ease
    const ca = cos(angle + s * 0.14),
      sa = sin(angle + s * 0.14),
      cb = cos(tilt),
      sb = sin(tilt)
    const progress = reduced
      ? 1
      : Math.max(0, Math.min(1, (now - begin - (intro && flow ? 480 : 0)) / (intro && flow ? 1470 : 850)))
    const follow = 1 - Math.exp(-dt / 96)
    trailX += (pointerX - trailX) * follow
    trailY += (pointerY - trailY) * follow
    const radius = k * 1.9,
      limit = radius * radius
    const flowX = Math.tanh((pointerX - trailX) / radius)
    const flowY = Math.tanh((pointerY - trailY) / radius)
    const release = 1 - Math.exp(-dt / 235)
    const base = k * pitch
    const mouseY = pointerY + scrollY
    const seconds = now * 0.001
    const amplitude = reduced ? 0 : k * (shape === 0 ? 1 : 0.32) * (1 - s)
    let cursor = 0
    for (const d of dots) {
      if (flow && s >= 0.98) {
        flow.project(d, coords, cursor)
        cursor += 3
        continue
      }
      const p = d.shapes[shape]
      const l = progress === 1 ? 1 : Math.min(1, progress * (1 + d.f * 0.36))
      const m = l * l * (3 - 2 * l)
      d.x = d.fromX + (p[0] - d.fromX) * m
      d.y = d.fromY + (p[1] - d.fromY) * m
      d.z = d.fromZ + (p[2] - d.fromZ) * m
      const vx = d.x * ca - d.y * sa,
        vy = d.y * ca + d.x * sa,
        depth = vy * sb + d.z * cb
      const zoom = k * (1 + depth * 0.046)
      const spread = (intro ? (1 - m) * 0.83 : m * (1 - m) * 0.38) * Math.max(0, 1 - s * 5)
      const px = cx + vx * zoom + d.u * w * spread
      const py = cy + (vy * cb - d.z * sb) * zoom + d.v * h * spread
      const dx = px - pointerX,
        dy = py - mouseY,
        dist = dx * dx + dy * dy
      // A circular field with a feathered edge. Each dot follows its own
      // path and settles at a different distance to avoid a visible ring.
      const beat = seconds * d.speed + d.phase
      if (!reduced && s < 0.25 && dist < limit) {
        const len = Math.sqrt(dist) + 0.001
        const nx = dx / len,
          ny = dy / len
        const wave = 0.064 * sin(4 * nx + ny + seconds * 1.32) + 0.052 * cos(3 * ny - nx - seconds * 0.89)
        const edge = 0.65 + wave + 0.36 * (d.lag - 0.5)
        const weight = Math.max(0, Math.min(1, (edge - len / radius) / 0.33 + 0.5))
        const mix = weight * weight * (3 - 2 * weight)
        const driftAngle = d.u * 0.95 + 0.31 * sin(beat * 0.85) + wave * 3
        const c = cos(driftAngle),
          sine = sin(driftAngle)
        const reach = radius * (0.49 + 0.92 * d.scatter + 0.1 * sin(beat * 0.76) + wave)
        const tx = (nx * c - ny * sine) * reach + radius * (flowX * 0.4 + 0.1 * sin(beat * 1.37))
        const ty = (ny * c + nx * sine) * reach + radius * (flowY * 0.4 + 0.1 * cos(beat * 1.16))
        const response = 1 - Math.exp(-dt / (60 + 95 * d.f + 125 * (1 - mix)))
        d.dx += ((tx - dx) * mix - d.dx) * response
        d.dy += ((ty - dy) * mix - d.dy) * response
      } else {
        const decay = 1 - release * (0.76 + 0.5 * d.lag)
        d.dx *= decay
        d.dy *= decay
      }
      // Each particle moves around its own anchor. The slower envelope
      // occasionally takes a few of them out past the silhouette and back.
      const flight = Math.max(0, sin(beat * 0.41 + d.u * 4))
      const reach = d.range * flight * flight * flight
      const drift = amplitude * (0.021 + 0.017 * d.f + 0.81 * reach)
      const buzz = amplitude * 0.008
      const flutterX = sin(beat + d.v * 2) + 0.42 * sin(beat * 2.32 + d.phase)
      const flutterY = cos(beat * 1.19 + d.phase) + 0.32 * sin(beat * 2.87 + d.u)
      coords[cursor++] = px + d.dx + drift * flutterX + buzz * cos(beat * 5.9)
      coords[cursor++] = py + d.dy + drift * flutterY + buzz * sin(beat * 6.7)
      const displaced = Math.min(1, ((d.dx * d.dx + d.dy * d.dy) / limit) * 3)
      coords[cursor++] = Math.max(
        0.68,
        base * (0.74 + 0.54 * d.f + depth * 0.06 - 0.22 * reach) * (1 - 0.24 * displaced),
      )
      if (s > 0) flow.project(d, coords, cursor - 3)
    }
    renderer.paint()
  }
  window.onresize = resize
  resize()
  if (!reduced) {
    // Suspend particle rendering while the illustration is off screen.
    const surface = flow?.track || hero
    sceneObserver = new IntersectionObserver(([entry]) => {
      if (entry.target !== surface || !canvas.isConnected) return
      cancelAnimationFrame(frame)
      if (entry.isIntersecting) frame = requestAnimationFrame(draw)
    })
    sceneObserver.observe(surface)
  }
  return flow
}

let releaseWordmark
function startWordmark(flow) {
  releaseWordmark?.()
  releaseWordmark = null
  if (reduced) return
  const mark = $('.wordmark')
  const stops = flow ? journeyStops() : []
  function start() {
    document.fonts.ready.then(() => {
      if (mark.isConnected) releaseWordmark = animateWordmark(mark, stops)
    })
  }
  if (flow) return start()
  // Inner pages only need the particle renderer near the footer.
  const nearby = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return
      nearby.disconnect()
      start()
    },
    { rootMargin: '450px' },
  )
  nearby.observe(mark.closest('footer'))
  releaseWordmark = () => nearby.disconnect()
}
function animateWordmark(mark, stops) {
  const canvas = document.createElement('canvas')
  const width = 1200,
    height = 250
  const mask = document.createElement('canvas')
  mask.width = width
  mask.height = height
  const brush = mask.getContext('2d')
  brush.font = '700 189px "Space Grotesk", Arial, sans-serif'
  brush.letterSpacing = '-9px'
  brush.textAlign = 'center'
  const word = mark.textContent
  const metrics = brush.measureText(word)
  const baseline = 140 + (metrics.actualBoundingBoxAscent - metrics.actualBoundingBoxDescent) / 2
  brush.fillText(word, width / 2, baseline, width * 0.97)
  const pixels = brush.getImageData(0, 0, width, height).data
  const particles = []
  let seed = 738
  const random = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296
  // Keep the gradient anchored to each dot as it moves through the air.
  for (let row = 0; row < height; row += 2.55) {
    for (let col = 0; col < width; col += 2.55) {
      const x = col + random() * 2.4,
        y = row + random() * 2.4
      if (!(pixels[4 * (Math.floor(y) * width + Math.floor(x)) + 3] > 110)) continue
      const shade = Math.floor(24 * Math.min(1, (x / width) * 0.94 + random() * 0.1))
      const t = shade / 24
      particles.push({
        x,
        y,
        dx: 0,
        dy: 0,
        phase: random() * 6.283,
        speed: 1.6 + random() * 2.4,
        range: random(),
        size: 1.75 + random() * 1.18,
        shade,
        color: [218 - 157 * t, 237 - 134 * t, 255, 248].map(Math.round),
      })
    }
  }

  const renderer = dotRenderer(canvas, particles)
  const coords = renderer.coords
  const { sin, cos, PI } = Math
  const smooth = (n) => (n <= 0 ? 0 : n >= 1 ? 1 : n * n * (3 - 2 * n))
  const footer = mark.closest('footer')
  const tints = new Uint8Array(particles.length * 4)
  const darkInks = [
    [202, 229, 255],
    [67, 139, 255],
  ]
  const lightInks = [
    [37, 78, 246],
    [12, 29, 69],
  ]
  const hoverInks = [
    [246, 252, 255],
    [169, 226, 255],
  ]
  let w,
    h,
    frame,
    previous,
    px = -1000,
    py = -1000,
    arrival = 0
  function measure() {
    w = document.documentElement.clientWidth
    h = innerHeight
    const scale = Math.min(2.5, Math.max(1.5, devicePixelRatio), 2400 / w)
    canvas.width = Math.round(w * scale)
    canvas.height = Math.round(h * scale)
    renderer.resize(w, h, scale)
  }
  // Each shape assembles in its own space. Keep links and the surrounding copy clear.
  function paintStop(stop, now, offset) {
    const { el, slot, pin, service } = stop
    const box = slot.getBoundingClientRect()
    if (!box.width || box.bottom < 0 || box.top >= h || box.left < 0 || box.right > w) return offset
    const enter = smooth((h - box.top) / Math.min(h * 0.3, box.width * 1.4 + 70))
    if (pin) {
      const next = Number(pin.dataset.index || 0)
      if (next !== stop.key) {
        stop.previous = stop.points
        stop.key = next
        stop.points = markPoints(next)
        stop.since = now
      }
    }
    const points = (stop.points ??= markPoints(stop.key))
    const morph = stop.previous ? smooth((now - stop.since) / 620) : 1
    const count = Math.min(particles.length - offset, pin ? 6400 : Math.min(1800, Math.round(box.width * 13)))
    const inks = service && el.matches(':hover,:focus-within') ? hoverInks : stop.dark ? darkInks : lightInks
    const diameter = Math.max(1.18, box.width * (pin ? 0.0067 : 0.018))
    for (let i = 0; i < count; i++) {
      const p = particles[i]
      const index = Math.floor((i * points.length) / count)
      const point = points[index]
      const phase = now * 0.001 * p.speed + p.phase
      let u = point[0],
        v = point[1]
      let ink = inks[Number(point[2])]
      if (morph < 1) {
        const prior = stop.previous[index]
        const f = smooth((morph - 0.2 * p.range) / 0.8)
        const burst = sin(f * PI) * 26
        u = prior[0] + (u - prior[0]) * f + burst * cos(phase)
        v = prior[1] + (v - prior[1]) * f + burst * sin(phase)
        if (f < 0.5) ink = inks[Number(prior[2])]
      }
      const settle = smooth((enter - 0.35 * p.range) / 0.65)
      const drift = (0.002 + 0.004 * p.range) * box.width
      const spread = (1 - settle) * (pin ? 0.19 : 0.34) * box.width
      const j = (offset + i) * 3,
        k = (offset + i) * 4
      coords[j] = box.left + (box.width * u) / 480 + cos(phase) * drift + spread * sin(p.phase)
      coords[j + 1] = box.top + (box.height * v) / 480 + sin(phase) * drift + spread * (1.12 + cos(p.phase))
      coords[j + 2] = diameter * p.size * 0.45 * (0.4 + 0.6 * settle)
      tints[k] = ink[0]
      tints[k + 1] = ink[1]
      tints[k + 2] = ink[2]
      tints[k + 3] = 245
    }
    return offset + count
  }
  function draw(now) {
    frame = null
    const dt = Math.min(50, now - (previous || now - 16))
    previous = now
    const t = now * 0.001
    const rect = mark.getBoundingClientRect()
    const scale = rect.width / width
    const visible = h - rect.top
    const finish = smooth(visible / (rect.height * 0.9))
    arrival += Math.sign(finish - arrival) * Math.min(Math.abs(finish - arrival), dt / 460)
    let count = 0
    if (visible > 0) {
      count = particles.length
      const blend = 1 - Math.exp(-dt / 65),
        settle = Math.exp(-dt / 162)
      for (let i = 0; i < count; i++) {
        const p = particles[i]
        const j = i * 3,
          k = i * 4
        const phase = t * p.speed + p.phase
        const join = smooth((arrival - 0.24 * p.range - (0.18 * p.x) / width) / 0.58)
        const dx = p.x - px,
          dy = p.y - py,
          dist2 = dx * dx + dy * dy
        if (dist2 < 18000) {
          const d = Math.sqrt(dist2) + 0.001
          const spread = Math.max(0, 1 - d / (90 + 40 * p.range))
          const strength = spread * spread * (54 + 78 * p.range)
          p.dx += ((dx / d + 0.42 * cos(phase)) * strength - p.dx) * blend
          p.dy += ((dy / d + 0.42 * sin(phase)) * strength - p.dy) * blend
        } else {
          p.dx *= settle
          p.dy *= settle
        }
        const drift = 0.62 + (p.range > 0.965 ? 6 * Math.max(0, sin(phase * 0.5)) : 0)
        const cloud = (1 - join) * (1 + p.range)
        coords[j] = rect.left + (p.x + p.dx + cos(phase) * drift + cloud * 62 * sin(p.phase)) * scale
        coords[j + 1] =
          rect.bottom + (p.y - height + p.dy + sin(phase) * drift + cloud * (36 + 34 * cos(p.phase))) * scale
        coords[j + 2] = p.size * scale * (0.46 + 0.54 * join)
        tints.set(p.color, k)
      }
    } else {
      arrival = 0
      for (const stop of stops) count = paintStop(stop, now, count)
    }
    canvas.hidden = !count
    if (count) {
      renderer.paint(count, tints)
      frame = requestAnimationFrame(draw)
    }
  }
  function wake() {
    if (frame == null) frame = requestAnimationFrame(draw)
  }
  function track(e) {
    const rect = mark.getBoundingClientRect()
    px = ((e.clientX - rect.left) * width) / rect.width
    py = height + ((e.clientY - rect.bottom) * width) / rect.width
  }
  function reset() {
    px = py = -1000
  }
  mark.onpointermove = mark.onpointerdown = track
  mark.onpointerleave = mark.onpointercancel = reset
  mark.onpointerup = (e) => {
    if (e.pointerType !== 'mouse') reset()
  }
  canvas.className = 'dot-journey'
  canvas.hidden = true
  canvas.setAttribute('aria-hidden', 'true')
  document.body.append(canvas)
  mark.classList.add('particles')
  function resize() {
    measure()
    wake()
  }
  resize()
  const observer = new ResizeObserver(resize)
  observer.observe($('main'))
  observer.observe(footer)
  addEventListener('resize', resize)
  addEventListener('scroll', wake, { passive: true, capture: true })
  return () => {
    observer.disconnect()
    removeEventListener('resize', resize)
    removeEventListener('scroll', wake, true)
    cancelAnimationFrame(frame)
    renderer.dispose()
    canvas.remove()
  }
}

function enableEffects() {
  const cases = [...document.querySelectorAll('.case')]
  const builds = [...document.querySelectorAll('.case .preview,.team-strip .team-photo')]

  for (const el of document.querySelectorAll('article,.preview')) {
    if (reduced) break
    el.onpointermove = (e) => {
      if (e.pointerType !== 'mouse') return
      const box = el.getBoundingClientRect()
      el.style.setProperty('--mx', ((e.clientX - box.left) / box.width - 0.5).toFixed(3))
      el.style.setProperty('--my', ((e.clientY - box.top) / box.height - 0.5).toFixed(3))
    }
    el.onpointerleave = () => {
      el.style.removeProperty('--mx')
      el.style.removeProperty('--my')
    }
  }
  const clamp = (n) => Math.min(1, Math.max(0, n))
  updateEffects = () => {
    if (reduced) return
    const vh = innerHeight
    // Grow dot-sized patches of the real interface into a complete screen.
    const panels = builds.map((el) => el.getBoundingClientRect())
    for (let i = 0; i < builds.length; i++) {
      const box = panels[i]
      const progress = clamp((vh - box.top) / Math.min(vh * 0.58, box.height + vh * 0.16))
      const fill = clamp((progress - 0.18) / 0.8)
      builds[i].style.setProperty('--assemble', fill.toFixed(3))
    }
    if (cases.length) {
      const positions = cases.map((c) => c.getBoundingClientRect().top)
      for (let i = 0; i < cases.length; i++) {
        const card = cases[i]
        const entry = clamp((vh - positions[i]) / (vh * 0.68))
        const overlap =
          i === cases.length - 1 ? 0 : clamp(1 - (positions[i + 1] - positions[i]) / card.offsetHeight)
        card.style.setProperty('--entry', entry.toFixed(3))
        card.style.setProperty('--cover', overlap.toFixed(3))
      }
    }
  }
}

let updateEffects = () => {}
let layoutObserver
function setupLayout() {
  layoutObserver?.disconnect()
  const hero = $('.hero')
  const title = hero.querySelector('h1')
  const lines = [...title.querySelectorAll('span')]
  const copy = hero.querySelector('.copy')
  const cards = [...document.querySelectorAll('.case')]
  function fit() {
    if (!hero.isConnected) return
    const style = getComputedStyle(hero)
    const top = parseFloat(style.paddingTop)
    const bottom = parseFloat(style.paddingBottom)
    const height = parseFloat(style.minHeight)
    const target = parseFloat(getComputedStyle(title).fontSize)
    const limit = Math.min(title.clientWidth, innerWidth * 0.9)
    const natural = lines.map((el) => el.offsetWidth)
    const scale = parseFloat(title.style.getPropertyValue('--fit')) || 1
    const available = height - top - bottom - copy.offsetHeight + title.offsetHeight - 3
    const horizontal = (limit * 0.985 * scale) / Math.max(...natural)
    const vertical = (available * scale) / title.offsetHeight
    const next = Math.max(26 / target, Math.min(1, horizontal, vertical))
    if (Math.abs(next - scale) > 0.003) title.style.setProperty('--fit', next.toFixed(4))
    // A tall card must scroll in full before the next one can cover it.
    const stack = cards.length && cards.every((c, i) => c.offsetHeight + 110 + i * 14 <= innerHeight)
    if (cards.length) cards[0].parentElement.classList.toggle('unstack', !stack)
  }
  fit()
  document.fonts.ready.then(fit)
  layoutObserver = new ResizeObserver(fit)
  layoutObserver.observe(hero)
  layoutObserver.observe(copy)
  cards.forEach((card) => layoutObserver.observe(card))

  if (!reduced && $('main').dataset.page === 'home') {
    for (const grid of document.querySelectorAll('.home-grid .grid,.team-strip ul')) {
      Array.from(grid.children).forEach((el, i) => {
        el.style.setProperty('--delay', (i % 3) * 65 + 'ms')
        el.classList.add('cascade')
        observer.observe(el)
      })
    }
  }
}

export function contentTop(section) {
  let top = section.tagName === 'DETAILS' ? -100 : 0
  for (let el = section; el; el = el.offsetParent) top += el.offsetTop
  const panel = section.querySelector('.enquiry,.sandbox')
  if (panel) {
    let y = 0
    for (let el = panel; el; el = el.offsetParent) y += el.offsetTop
    if (y + panel.offsetHeight > top + innerHeight - 8) {
      const room = innerHeight - panel.offsetHeight - 12
      const clearance = Math.max(70, $('header').offsetHeight + 20)
      const context = section.querySelector('.demo-links')
      const lead = context ? context.offsetHeight + clearance + 18 : clearance
      top = Math.max(top, y - Math.max(clearance, Math.min(room, lead)))
    }
  }
  return top
}

const observer = new IntersectionObserver((entries) =>
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add('visible')
      observer.unobserve(e.target)
    }
  }),
)

let previousScroll = 0
function onScroll() {
  if (Math.abs(scrollY - previousScroll) > 1) {
    $('header').classList.toggle(
      'offstage',
      scrollY > previousScroll && $('footer').getBoundingClientRect().top < 76 && $('#menu').hidden,
    )
    previousScroll = scrollY
  }
  if ($('main').dataset.page !== 'home') return
  updateEffects()
  $('header').classList.toggle('compact', scrollY > 65)
  $('#progress').style.transform =
    'scaleX(' + scrollY / (document.documentElement.scrollHeight - innerHeight) + ')'
  const panel = $('.story')
  if (!panel) return
  const t = Math.max(
    0,
    Math.min(0.999, -panel.getBoundingClientRect().top / (panel.offsetHeight - $('.pin').offsetHeight)),
  )
  const i = Math.floor(t * 4)
  const pin = $('.pin')
  const phase = t * 4 - i
  pin.style.setProperty('--fill', phase)
  pin.style.setProperty('--offset', reduced ? '0px' : (phase - 0.5) * -44 + 'px')
  pin.style.setProperty('--drift', reduced ? '0vw' : (phase - 0.5) * -12 + 'vw')
  if ($('.pin h2').textContent !== steps[i][0]) {
    const backwards = i < Number(pin.dataset.index)
    pin.dataset.index = i
    pin.dataset.title = steps[i][0]
    if (reduced) pin.querySelector('.process-art').innerHTML = processArt[i]
    $('.pin h2').textContent = steps[i][0]
    $('.pin p').textContent = steps[i][1]
    $('.pin small').textContent = 'Our process / 0' + (i + 1) + ' of 04'
    pin.querySelectorAll('button').forEach((el, j) => {
      el.classList.toggle('done', j < i)
      el.setAttribute('aria-current', i === j ? 'step' : 'false')
    })
    if (!reduced)
      pin.querySelectorAll('small,h2,p').forEach((el, j) => {
        el.getAnimations().forEach((a) => a.cancel())
        el.animate(
          [
            { opacity: 0, transform: 'translateX(' + (backwards ? -56 : 56) + 'px)' },
            { opacity: 1, transform: 'none' },
          ],
          { duration: 470, delay: j * 55, fill: 'backwards', easing: 'cubic-bezier(.2,.7,.2,1)' },
        )
      })
  }
}

export function mountScene(id) {
  const home = id === 'home'
  previousScroll = 0
  setupLayout()
  enableEffects()
  if (!reduced) {
    const targets = home ? 'section:not(.story,.craft)>:not(.deck),footer h2' : 'footer h2'
    for (const el of document.querySelectorAll(targets)) {
      el.classList.add('reveal')
      observer.observe(el)
    }
  }
  startWordmark(startScene(id))
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll)
  onScroll()
  return () => {
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', onScroll)
    window.onresize = window.onpointerup = window.onpointercancel = window.onpointermove = null
    document.documentElement.onpointerleave = null
    sceneObserver?.disconnect()
    observer.disconnect()
    layoutObserver?.disconnect()
    cancelAnimationFrame(frame)
    renderer?.dispose()
    releaseWordmark?.()
    releaseWordmark = null
    updateEffects = () => {}
  }
}
