// Sample the artwork once in JS. Asking Chromium for every point on an SVG path
// during a scroll frame forces synchronous SVG layout on low-power devices.
export function cubicRoute(start, segments) {
  const points = [{ x: start[0], y: start[1], length: 0 }]
  let [x0, y0] = start,
    total = 0
  for (const [x1, y1, x2, y2, x3, y3] of segments) {
    for (let step = 1; step <= 24; step++) {
      const t = step / 24,
        u = 1 - t
      const x = u * u * u * x0 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * x3
      const y = u * u * u * y0 + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * y3
      const prev = points.at(-1)
      total += Math.hypot(x - prev.x, y - prev.y)
      points.push({ x, y, length: total })
    }
    x0 = x3
    y0 = y3
  }
  return {
    d: 'M' + start.join(' ') + ' ' + segments.map((s) => 'C' + s.join(' ')).join(' '),
    at(progress) {
      const distance = Math.max(0, Math.min(1, progress)) * total
      let lo = 0,
        hi = points.length - 1
      while (hi - lo > 1) {
        const mid = (lo + hi) >> 1
        if (points[mid].length < distance) lo = mid
        else hi = mid
      }
      const a = points[lo],
        b = points[hi],
        f = (distance - a.length) / (b.length - a.length)
      return { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f }
    },
  }
}
