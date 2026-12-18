// A block-printed sprig, mirrored on the two ends of the name board.
export function Sprig({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 42 100" fill="none" aria-hidden="true">
      <path
        d="M11 95Q42 54 17 7M26 65Q10 69 6 78Q18 80 26 65ZM28 51Q39 40 38 32Q27 36 28 51ZM26 37Q14 25 8 27Q11 38 26 37ZM23 24Q30 12 26 4Q19 14 23 24Z"
        stroke="currentColor"
        strokeWidth="2"
        fill="currentColor"
        strokeLinejoin="round"
      />
      <circle cx="10" cy="51" r="3" fill="currentColor" />
      <circle cx="35" cy="65" r="2.7" fill="currentColor" />
    </svg>
  )
}

function Wheel({ x }) {
  return (
    <g transform={`translate(${x} 126)`}>
      <circle r="22" fill="#f3e2b0" stroke="#253e36" strokeWidth="5" />
      <g className="spokes" stroke="#385149" strokeWidth="1.4">
        {[0, 30, 60, 90, 120, 150].map((a) => (
          <path key={a} transform={`rotate(${a})`} d="M-20 0H20" />
        ))}
      </g>
      <circle r="4" fill="#c25c31" stroke="#293d32" strokeWidth="2" />
    </g>
  )
}

export function Pushcart({ className = '', compact = false }) {
  return (
    <svg
      className={className}
      viewBox="0 0 206 155"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <g className="cart-body">
        <path d="M26 92 18 35M152 88l-3-51" stroke="#373b2e" strokeWidth="5" />
        <path
          d="m18 34 15-20 115 1 17 20-147-1Z"
          fill="#f4d993"
          stroke="#273c35"
          strokeWidth="2.6"
        />
        {[0, 1, 2, 3].map((i) => (
          <path key={i} d={`M${32 + i * 29} 15h14l${i * 2 - 5} 20h-17Z`} fill="#a6412b" />
        ))}
        <path
          d="M18 34h147v8q-7 8-14 0-7 8-14 0-7 8-14 0-7 8-14 0-7 8-14 0-7 8-14 0-7 8-14 0-7 8-14 0-7 8-14 0-9 6-21-1Z"
          fill="#e9bb62"
          stroke="#393e2e"
          strokeWidth="2"
        />
        <path d="m21 35 140 1" stroke="#a64b30" strokeWidth="2" />
        {!compact && (
          <g strokeWidth="1.3" stroke="#65472e">
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
              <g
                key={i}
                transform={`translate(${34 + (i % 4) * 10 + (i > 3 ? 5 : 0)} ${i > 3 ? 79 : 85})`}
              >
                <circle r="5.4" fill="#cf6240" />
                <path d="m-2-4 2 2 2-3" stroke="#485a37" />
              </g>
            ))}
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <ellipse
                key={i}
                cx={83 + (i % 3) * 11 + (i > 2 ? 4 : 0)}
                cy={i > 2 ? 79 : 85}
                rx="6"
                ry="5.5"
                fill="#dfa62e"
              />
            ))}
            <path
              d="M113 88q-11-20-2-19l7 11q-5-19 1-20l5 19q2-23 8-18l-1 19q14-19 16-11l-11 20Z"
              fill="#5f854a"
            />
          </g>
        )}
        <path d="m19 88 136-1 30-15 13 1" stroke="#303a31" strokeWidth="5" />
        <path d="m20 90 135-2-6 22-121 3Z" fill="#226453" stroke="#2e3d33" strokeWidth="3" />
        <path d="m29 96 115-2m-111 13 111-3" stroke="#e6bc61" strokeWidth="2" />
        <path d="m34 114 10 11 87-1 12-14" stroke="#473e31" strokeWidth="4" />
        {compact && (
          <g className="cart-bell">
            <path
              d="M155 50q1-10 8-7l4 7 4 3-15 2Z"
              fill="#eabb51"
              stroke="#453b2a"
              strokeWidth="2"
            />
            <circle cx="162" cy="56" r="2" fill="#8e4c2d" />
          </g>
        )}
        {compact && (
          <path
            className="bell-echo"
            d="M173 39q8 4 8 13m-5-19q13 6 14 20"
            fill="none"
            stroke="#a24729"
            strokeWidth="4"
            opacity="0"
          />
        )}
      </g>
      <Wheel x={47} />
      <Wheel x={131} />
    </svg>
  )
}
