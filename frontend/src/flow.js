const $ = (s) => document.querySelector(s)
function sampleScreen(svg, dots) {
  const mask = document.createElement('canvas')
  mask.width = 1200
  mask.height = 880
  const ctx = mask.getContext('2d', { willReadFrequently: true })
  ctx.scale(2, 2)
  ctx.lineCap = ctx.lineJoin = 'round'
  for (const el of svg.children) {
    const path = new Path2D(el.getAttribute('d'))
    if (el.hasAttribute('fill')) {
      ctx.fillStyle = el.getAttribute('fill')
      ctx.fill(path)
    } else {
      ctx.lineWidth = Number(el.getAttribute('stroke-width'))
      ctx.strokeStyle = el.getAttribute('stroke')
      ctx.stroke(path)
    }
  }
  const pixels = ctx.getImageData(0, 0, 1200, 880).data
  const pools = [[], []]
  for (let i = 1; i <= 220000; i++) {
    const x = ((i * 0.7548776662) % 1) * 1200,
      y = ((i * 0.569840291) % 1) * 880
    const k = (Math.floor(y) * 1200 + Math.floor(x)) * 4
    if (pixels[k + 3] < 128 || pixels[k] > 150) continue
    pools[pixels[k + 2] < 170 ? 1 : 0].push({ x: x / 2, y: y / 2 })
  }
  for (let ink = 0; ink < 2; ink++) {
    const group = dots.filter((d) => Number(d.ink >= 3) === ink)
    const pts = pools[ink].slice(0, group.length)
    // Map narrow strips of the logo and browser onto one continuous ribbon.
    // Points in the same strip travel together when scrolling in either direction.
    const strands = Math.round((Math.sqrt(dots.length) * 0.62 * group.length) / dots.length)
    const columns = Math.floor(group.length / strands)
    const fraction = group.length / dots.length
    group.sort((a, b) => a.x - b.x)
    pts.sort((a, b) => a.x - b.x)
    const byHeight = (a, b) => a.y - b.y
    for (let c = 0; c < columns; c++) {
      const start = Math.floor((c * group.length) / columns)
      const end = Math.floor(((c + 1) * group.length) / columns)
      const strip = group.slice(start, end).sort(byHeight)
      const targets = pts.slice(start, end).sort(byHeight)
      strip.forEach((d, i) => {
        const { x, y } = targets[i] ?? pts[(start + i) % pts.length]
        d.targetX = x / 600
        d.targetY = y / 600
        d.along = (c + 0.5 + 0.22 * d.u) / columns
        d.across = (ink ? 1 - fraction : 0) + (fraction * (i + 0.5)) / strip.length - 0.5
        d.taper = Math.sin(Math.PI * d.along)
        d.tail = (1 - d.taper) ** 3
        d.delay = 0.085 * d.along + 0.012 * d.scatter
      })
    }
  }
}
// Keep the hero's point buffer alive until the last component has settled.
export function particleFlow(hero, canvas, dots) {
  const screen = $('.craft-screen')
  const track = canvas.parentElement
  sampleScreen(screen.firstElementChild, dots)
  screen.classList.add('assembled')
  let w, h, end, scroll, time, phone, x, y, unit, size, origin
  let progress = 0,
    phase
  const smooth = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t))
  function measure() {
    w = hero.clientWidth
    h = hero.clientHeight
    phone = getComputedStyle(hero).display === 'block'
    const rect = screen.getBoundingClientRect()
    x = rect.left
    y = rect.top + scrollY
    unit = rect.width
    end = Math.max(h, Math.ceil(y + rect.height + 6))
    size = Math.max(1.05, (unit * 0.48) / Math.sqrt(dots.length))
    track.style.height = end + 'px'
    canvas.style.height = h + 'px'
  }
  function begin(top, seconds) {
    scroll = top
    // Ease wheel steps without changing the page's native scroll position.
    const target = scroll / h
    const follow = time === undefined ? 1 : 1 - Math.exp((time - seconds) / 0.085)
    progress += (target - progress) * follow
    if (Math.abs(target - progress) < 0.0005) progress = target
    time = seconds
    phase = (0.43 - progress) * 6.8 + 0.32 * Math.sin(seconds * 1.35)
    const center = scroll + h * 0.5 - unit * 0.36
    // Hold the illustration still until its section catches up with it.
    const blend = Math.max(0, 0.1 * h - Math.abs(center - y))
    origin = phone ? y : Math.min(center, y) - (blend * blend) / (0.4 * h)
    return Math.min(1, progress)
  }
  function project(d, coords, j) {
    const s = progress
    const a = smooth((s - (phone ? 0.51 : 0.43) - d.delay) / 0.31)
    const top = Math.min(scroll, end - h)
    const flutter = Math.sin(time * d.speed + d.phase)
    const tx = x + unit * d.targetX + size * 0.36 * flutter
    const ty = origin + unit * d.targetY + size * 0.34 * Math.cos(time * 1.6 + d.phase)
    const targetSize = size * (0.75 + 0.48 * d.f)
    if (a === 1) {
      coords[j] = tx
      coords[j + 1] = ty - top
      coords[j + 2] = targetSize
      return
    }
    // Turn one flowing sheet of dots through the crest of a wave.
    const { along: u, across: v, tail } = d
    const along = u + 0.037 * tail * d.u
    const angle = 6.85 * along + phase - 2.55 * v
    const depth = Math.cos(angle)
    const waveX = x + unit * (0.5 + (along - 0.5) * (0.91 - 0.19 * v * v) + 0.11 * v * depth)
    const waveY =
      origin +
      unit *
        (0.36 +
          0.162 * Math.sin(angle) +
          (0.18 + 0.074 * d.taper) * v +
          0.05 * (0.5 - u) +
          tail * d.v * 0.028)
    const waveSize = size * (0.8 + 0.38 * d.f) * (0.92 - 0.18 * depth) * (1 - 0.7 * tail)
    let px = waveX,
      py = waveY,
      radius = waveSize
    if (phone) {
      // Keep the illustration clear of the copy between the two sections.
      if (s < 0.25) {
        const out = smooth(s / 0.25)
        px = coords[j] + d.u * out * w * 0.065
        py = coords[j + 1] + d.v * out * h * 0.04
        radius = coords[j + 2] * (1 - out)
      } else {
        radius *= smooth((s - 0.25 - d.delay) / 0.15)
      }
    } else {
      const join = smooth((s - 0.015 - d.delay) / 0.295)
      px += (coords[j] - waveX) * (1 - join)
      py += (coords[j + 1] + scroll * 0.84 - waveY) * (1 - join)
      radius += (coords[j + 2] - radius) * (1 - join)
      radius *= 1 - 0.85 * join * (1 - join)
    }
    coords[j] = px + (tx - px) * a
    coords[j + 1] = py + (ty - py) * a - top
    coords[j + 2] = (radius + (targetSize - radius) * a) * (1 - 0.85 * a * (1 - a))
  }
  return {
    measure,
    begin,
    project,
    track,
    get end() {
      return end
    },
  }
}
