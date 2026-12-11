import { motion } from 'framer-motion'

type LatLng = [number, number]

export interface Route {
  lines: { label: string; style: 'solid' | 'dashed' | 'dotted'; points: LatLng[] }[]
  // Approximate city centres for labels (public, not taken from location history)
  cities: { name: string; at: LatLng; anchor?: 'start' | 'end' }[]
}

const W = 600
const PAD = 80

const STYLES = {
  solid: { stroke: '#E1E0CC', opacity: 1, width: 3, dash: undefined },
  dashed: { stroke: '#E1E0CC', opacity: 0.45, width: 2, dash: '8 6' },
  dotted: { stroke: '#E1E0CC', opacity: 0.5, width: 2, dash: '2 6' },
} as const

function makeProjector(points: LatLng[]) {
  const midLat = (Math.min(...points.map((p) => p[0])) + Math.max(...points.map((p) => p[0]))) / 2
  const cos = Math.cos((midLat * Math.PI) / 180)
  const xs = points.map(([, lon]) => lon * cos)
  const ys = points.map(([lat]) => lat)
  const [minX, maxX, minY, maxY] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)]
  const scale = (W - PAD * 2) / Math.max(maxX - minX, (maxY - minY) * 0.8)
  const H = Math.max(420, (maxY - minY) * scale + PAD * 2)
  const offX = (W - (maxX - minX) * scale) / 2
  const offY = (H - (maxY - minY) * scale) / 2
  const project = ([lat, lon]: LatLng) => [offX + (lon * cos - minX) * scale, offY + (maxY - lat) * scale] as const
  return { project, H }
}

export default function RouteMap({ route }: { route: Route }) {
  const { project, H } = makeProjector([...route.lines.flatMap((l) => l.points), ...route.cities.map((c) => c.at)])
  const toPath = (pts: LatLng[]) =>
    pts
      .map((p, i) => {
        const [x, y] = project(p)
        return `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`
      })
      .join(' ')

  // draw solid (outbound) last so it sits on top
  const ordered = route.lines.map((l, i) => ({ ...l, i })).sort((a, b) => (a.style === 'solid' ? 1 : 0) - (b.style === 'solid' ? 1 : 0))

  return (
    <figure className="my-14 rounded-2xl border border-[#E1E0CC]/15 bg-[#0c0c0b] p-4 sm:p-8">
      <svg viewBox={`0 0 ${W} ${H.toFixed(0)}`} className="w-full h-auto" role="img" aria-label="Route map">
        {Array.from({ length: 9 }).map((_, i) => (
          <line key={`h${i}`} x1="0" x2={W} y1={(H / 8) * i} y2={(H / 8) * i} stroke="#E1E0CC" strokeOpacity="0.04" />
        ))}
        {Array.from({ length: 7 }).map((_, i) => (
          <line key={`v${i}`} y1="0" y2={H} x1={(W / 6) * i} x2={(W / 6) * i} stroke="#E1E0CC" strokeOpacity="0.04" />
        ))}

        {ordered.map((line) => {
          const s = STYLES[line.style]
          return (
            <motion.path
              key={line.label}
              d={toPath(line.points)}
              fill="none"
              stroke={s.stroke}
              strokeOpacity={s.opacity}
              strokeWidth={s.width}
              strokeDasharray={s.dash}
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 2.4, delay: line.i * 0.6, ease: [0.65, 0, 0.35, 1] }}
            />
          )
        })}

        {route.cities.map((c) => {
          const [x, y] = project(c.at)
          const end = c.anchor === 'end'
          return (
            <g key={c.name}>
              <circle cx={x} cy={y} r="5" fill="#000" stroke="#E1E0CC" strokeWidth="2" />
              <text
                x={end ? x - 12 : x + 12}
                y={y + 4}
                textAnchor={end ? 'end' : 'start'}
                fill="#E1E0CC"
                fontSize="15"
                letterSpacing="2"
                style={{ textTransform: 'uppercase', fontFamily: 'Almarai, sans-serif' }}
              >
                {c.name}
              </text>
            </g>
          )
        })}
      </svg>
      <figcaption className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#E1E0CC]/50">
        {route.lines.map((line) => (
          <span key={line.label} className="flex items-center gap-2">
            <span
              className={`inline-block w-6 ${
                line.style === 'solid'
                  ? 'h-[3px] bg-[#E1E0CC]'
                  : `border-t-2 ${line.style === 'dashed' ? 'border-dashed' : 'border-dotted'} border-[#E1E0CC]/50`
              }`}
            />
            {line.label}
          </span>
        ))}
      </figcaption>
    </figure>
  )
}
