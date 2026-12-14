const pageIcons = {
  services: ['Layers', 'M22 69L120 20 218 69 120 118Z M22 158L120 208 218 158', 'M22 114L120 163 218 114'],
  products: [
    'Cube',
    'M120 17L215 69V172L120 224 25 172V69Z M25 69L120 121 215 69',
    'M120 121V218 M73 44L168 96V135',
  ],
  clients: [
    'Team',
    'M120 102a37 37 0 1 0 0-74 37 37 0 1 0 0 74 M52 206v-13a68 61 0 0 1 136 0v13',
    'M49 55a31 31 0 1 0 0 61 M191 55a31 31 0 1 1 0 61 M16 179q0-30 28-36 M224 179q0-30-28-36',
  ],
  about: [
    'Compass',
    'M120 221a101 101 0 1 1 0-202 101 101 0 1 1 0 202',
    'M65 175L98 98 175 65 142 142Z M98 98L142 142',
  ],
  careers: [
    'Briefcase',
    'M40 61H200Q220 61 220 81V187Q220 207 200 207H40Q20 207 20 187V81Q20 61 40 61Z M80 61V30H160V61',
    'M20 108Q120 156 220 108 M120 119V155',
  ],
  contact: ['Send', 'M20 106L218 22 142 219 102 141Z', 'M102 141L218 22 M49 158L21 186 M79 184L49 214'],
  cloud: ['Shield', 'M120 17L205 49V104Q205 181 120 223Q35 181 35 104V49Z', 'M79 115L108 143 162 85'],
  privacy: [
    'Lock',
    'M54 102H186Q205 102 205 122V196Q205 216 186 216H54Q35 216 35 196V122Q35 102 54 102Z',
    'M65 99V75a55 55 0 0 1 110 0V99 M120 151V175 M120 138a10 10 0 1 0 .01 0',
  ],
  terms: ['Document', 'M139 20H41V220H199V80Z M139 20V80H199', 'M78 116H160 M78 151H160 M78 186H119'],
  echo: [
    'Chat',
    'M58 28H182Q220 28 220 66V137Q220 175 182 175H119L56 217V175Q20 175 20 137V66Q20 28 58 28Z',
    'M61 94V113 M100 73V135 M140 62V145 M179 90V116',
  ],
  pulse: [
    'Calendar',
    'M42 47H198Q218 47 218 67V191Q218 211 198 211H42Q22 211 22 191V67Q22 47 42 47Z M22 91H218',
    'M72 24V63 M168 24V63 M82 149L110 176 160 123',
  ],
  care: [
    'Health',
    'M120 217L40 139C-25 69 65-12 120 62C175-12 265 69 200 139Z',
    'M63 117H95L109 91 130 150 146 117H177',
  ],
  orbit: [
    'Milestones',
    'M29 26V210H217 M77 66H152 M110 113H201 M71 160H119',
    'M183 66H203 M76 113H77 M150 160H199',
  ],
}
function pageGraphic(id) {
  const [, primary, accent] = pageIcons[id]
  return (
    '<svg viewBox="0 0 240 240" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"><path d="' +
    primary +
    '"/><path stroke="#468bff" d="' +
    accent +
    '"/></svg>'
  )
}
// Rasterize the SVG as a sampling mask. Stable noise keeps the particle edges soft.
function heroPoints(id, mobile) {
  const holder = document.createElement('div')
  holder.innerHTML = id === 'home' ? document.querySelector('nav svg').outerHTML : pageGraphic(id)
  const svg = holder.firstElementChild
  const logo = id === 'home'
  const mask = document.createElement('canvas')
  mask.width = mask.height = 600
  const brush = mask.getContext('2d')
  const unit = logo ? 60 : 34
  brush.translate(300, 300)
  brush.scale(80 / unit, 80 / unit)
  brush.translate(-svg.viewBox.baseVal.width / 2, -svg.viewBox.baseVal.height / 2)
  brush.lineCap = brush.lineJoin = 'round'
  brush.lineWidth = 18
  svg.querySelectorAll('path').forEach((el, i) => {
    brush.fillStyle = brush.strokeStyle = i ? '#000' : '#fff'
    const path = new Path2D(el.getAttribute('d'))
    if (logo) brush.fill(path)
    else brush.stroke(path)
  })
  const data = brush.getImageData(0, 0, 600, 600).data
  // Keep a little air between dots without a visible grid.
  const pitch = mobile ? 0.052 : 0.032
  const separation = mobile ? 3.35 : 1.76
  const stride = Math.ceil(600 / separation)
  const buckets = new Int32Array(stride * stride).fill(-1)
  const samples = mobile ? 21100 : 74200
  const points = []
  let seed = 1337
  const noise = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296
  const minGap = (separation / 80) ** 2
  function nearby(x, y, col, row) {
    for (let j = row - 1; j <= row + 1; j++) {
      for (let i = col - 1; i <= col + 1; i++) {
        const point = points[buckets[j * stride + i]]
        if (point && (point[0] - x) ** 2 + (point[1] - y) ** 2 < minGap) return true
      }
    }
    return false
  }
  for (let n = 0; n < samples; n++) {
    const a = noise() * 600,
      b = noise() * 600
    const pos = (Math.floor(b) * 600 + Math.floor(a)) * 4
    if (data[pos + 3] < 128) continue
    const drift = () => (noise() + noise() + noise() - 1.5) * pitch * 2.05
    const x = (a - 300) / 80 + drift(),
      y = (b - 300) / 80 + drift()
    const col = Math.floor((x * 80 + 300) / separation),
      row = Math.floor((y * 80 + 300) / separation)
    if (nearby(x, y, col, row)) continue
    buckets[row * stride + col] = points.length
    points.push([x, y, data[pos] < 128 ? 1 : 0, noise()])
  }
  return { points, pitch }
}

const processArt = [
  // Research — search lens with a trend line
  '<circle cx="98" cy="98" r="69"/><path d="M148 148l62 62" stroke-width="30"/><path stroke="#468bff" d="M60 113l26-27 20 17 29-34" stroke-width="15"/>',
  // Design — fountain pen nib
  '<path d="M32 208l28-108 72-32 40 40-32 72zM37 203l48-48" stroke-width="17"/><circle cx="101" cy="139" r="17" stroke-width="13"/><path stroke="#468bff" d="M130 42l25-25 68 68-25 25z" fill="#468bff" stroke-width="9"/>',
  // Build — code brackets
  '<path d="M68 68l-50 52 50 52M172 68l50 52-50 52"/><path d="M142 36L98 204" stroke="#468bff"/>',
  // Launch — rocket
  '<path d="M70 130Q111 27 215 25q-2 103-105 145z" stroke-width="17"/><path d="M89 94l-36 2-31 34h47m76 21-2 36-34 31v-47" stroke-width="14"/><circle cx="155" cy="85" r="17" stroke="#468bff" stroke-width="13"/><path d="M63 177l-34 34m13-49-14 14m50 22-14 14" stroke="#468bff" stroke-width="14"/>',
].map(
  (content) =>
    '<svg viewBox="0 0 240 240" fill="none" stroke="#d6eeff" stroke-width="22" stroke-linejoin="round" stroke-linecap="round">' +
    content +
    '</svg>',
)

// Sample each vector once, keeping its two ink colours separate.
const samples = Object.create(null)
function sampleIcon(svg, index, count = 6300) {
  if (samples[index]) return samples[index]
  const mask = document.createElement('canvas')
  mask.width = mask.height = 480
  const ctx = mask.getContext('2d')
  ctx.scale(2, 2)
  ctx.lineJoin = ctx.lineCap = 'round'
  for (const el of svg.children) {
    const path = new Path2D(el.getAttribute('d') || '')
    if (el.tagName === 'circle')
      path.arc(+el.getAttribute('cx'), +el.getAttribute('cy'), +el.getAttribute('r'), 0, Math.PI * 2)
    ctx.lineWidth = +(el.getAttribute('stroke-width') || svg.getAttribute('stroke-width') || 22)
    ctx.strokeStyle = el.getAttribute('stroke') || '#d6eeff'
    if (el.hasAttribute('fill')) {
      ctx.fillStyle = el.getAttribute('fill')
      ctx.fill(path)
    }
    ctx.stroke(path)
  }
  const pixels = ctx.getImageData(0, 0, 480, 480).data
  const points = []
  for (let n = 1; points.length < count && n < 500000; n++) {
    // Low-discrepancy sampling spreads dots evenly within each mask.
    const x = ((n * 0.7548776662) % 1) * 480,
      y = ((n * 0.569840291) % 1) * 480
    const k = 4 * (Math.floor(y) * 480 + Math.floor(x))
    if (pixels[k + 3] > 128) points.push([x, y, pixels[k] < 150])
  }
  return (samples[index] = points.sort((a, b) => Number(a[2]) - Number(b[2])))
}

const sectionMarks = {
  questions: [
    'M196 172Q218 158 218 122V88Q218 34 166 34H74Q22 34 22 88V122Q22 175 74 175H93L143 214V175H159',
    'M94 86C94 46 163 57 142 95Q133 106 120 111V118M120 142V144',
  ],
  spark: [
    'M105 31Q94 105 20 117Q94 129 105 203Q119 129 191 117Q119 105 105 31Z',
    'M192 24V72M168 48H216M182 166V208M161 187H203',
  ],
  route: [
    'M54 57H161A32 32 0 0 1 161 121H79A32 32 0 0 0 79 185H202',
    'M171 151L205 185 171 219M54 57a16 16 0 1 0-32 0 16 16 0 0 0 32 0',
  ],
  people: [
    'M75 105A39 39 0 1 0 75 27A39 39 0 1 0 75 105M15 202V186A60 53 0 0 1 135 186V202',
    'M149 36A34 34 0 0 1 149 104M166 135Q218 144 218 196',
  ],
  checklist: ['M90 40H45V212H195V40H150M90 24H150V62H90Z', 'M79 131L109 161 162 103'],
  compare: ['M28 75H208L167 33M212 164H32L73 206', 'M167 117L208 75M73 122L32 164'],
  network: [
    'M92 62 47 143M148 62 193 143M83 181H157',
    'M149 47a29 29 0 1 0-58 0 29 29 0 0 0 58 0M85 178a32 32 0 1 0-64 0 32 32 0 0 0 64 0M219 178a32 32 0 1 0-64 0 32 32 0 0 0 64 0',
  ],
}
function markSVG(key) {
  if (typeof key === 'number') return processArt[key]
  if (pageIcons[key]) return pageGraphic(key)
  const [line, accent] = sectionMarks[key]
  return `<svg viewBox="0 0 240 240" stroke-width="18"><path d="${line}"/><path d="${accent}" stroke="#468bff"/></svg>`
}

// Group the points into a few SVG paths, independent of the scroll position.
const dottedMarks = new Map()
function dottedMark(key, compact = false) {
  const id = key + (compact ? '-small' : '-label')
  if (dottedMarks.has(id)) return dottedMarks.get(id).cloneNode(true)
  const points = markPoints(key)
  const count = compact ? 385 : 740
  const paths = Array(6).fill('')
  for (let i = 0; i < count; i++) {
    const [x, y, accent] = points[Math.floor((i * points.length) / count)]
    const group = (accent ? 3 : 0) + (i % 3)
    const r = (compact ? 8 : 5) + (i % 3)
    const cx = Math.round(x + 2 * Math.sin(i * 43)),
      cy = Math.round(y + 2 * Math.cos(i * 11))
    paths[group] += `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`
  }
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  svg.setAttribute('viewBox', '0 0 480 480')
  svg.setAttribute('aria-hidden', 'true')
  svg.setAttribute('class', 'dotted-mark')
  svg.innerHTML = paths.map((d) => `<path d="${d}"/>`).join('')
  dottedMarks.set(id, svg)
  return svg.cloneNode(true)
}

const serviceMarks = ['about', 1, 2, 'echo', 0, 'cloud']
// Home service marks and process illustrations.
function markPoints(key) {
  const cacheKey = 'stop-' + key
  if (samples[cacheKey]) return samples[cacheKey]
  const div = document.createElement('div')
  div.innerHTML = markSVG(key)
  const points = sampleIcon(div.firstChild, cacheKey, typeof key === 'number' ? 6400 : 1800)
  // Pair nearby angles during morphs instead of throwing points randomly across the shape.
  const angle = (p) => Math.atan2(p[1] - 240, p[0] - 240)
  return points.sort((a, b) => angle(a) - angle(b))
}
function journeyStops() {
  const stops = []
  document.querySelectorAll('.home-grid article b').forEach((slot, i) => {
    const el = slot.closest('article')
    slot.classList.add('service-dots')
    stops.push({ slot, el, key: serviceMarks[i], service: true })
  })
  const el = $('.story')
  stops.push({ el, slot: el.querySelector('.process-art'), pin: el.querySelector('.pin'), dark: true })
  return stops
}

function bookingArt() {
  const grid = []
  for (let i = 0; i < 21; i++) {
    const x = 78 + 39 * (i % 7),
      y = 174 + 48 * Math.floor(i / 7)
    if (i === 10) continue
    grid.push(`M${x} ${y}h16v16h-16z`)
  }
  const screen = `<svg viewBox="0 0 600 440" aria-hidden="true">
    <path stroke="#122143" stroke-width="12" d="M510 357H62Q28 357 28 323V80Q28 46 62 46H510Q544 46 544 80V322Q544 357 510 357Z M29 110H544"/>
    <path fill="#2654fa" d="M63 78a9 9 0 1 0 18 0a9 9 0 1 0-18 0M94 78a9 9 0 1 0 18 0a9 9 0 1 0-18 0M125 78a9 9 0 1 0 18 0a9 9 0 1 0-18 0"/>
    <path stroke="#2654fa" stroke-width="12" d="M81 145H181M372 175H483M372 210H456"/>
    <path fill="#2654fa" d="${grid.join('')}"/>
    <path fill="#122143" d="M372 252H477Q490 252 490 265V280Q490 293 477 293H372Q359 293 359 280V265Q359 252 372 252Z"/>
    <path fill="#2654fa" d="M179 230a24 24 0 1 0 48 0a24 24 0 1 0-48 0"/>
    <path stroke="#ffffff" stroke-width="5" d="M193 230l7 7 14-15"/>
    <path fill="#ffffff" d="M404 348a94 94 0 1 0 188 0a94 94 0 1 0-188 0"/>
    <path fill="#2654fa" d="M421 348a77 77 0 1 0 154 0a77 77 0 1 0-154 0"/>
    <path stroke="#ffffff" stroke-width="17" d="M459 348l28 27 51-58"/>
  </svg>`
  return screen
}
export { pageIcons, processArt, heroPoints, markPoints, journeyStops, serviceMarks, dottedMark, bookingArt }
const $ = (selector) => document.querySelector(selector)
