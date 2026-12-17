export default function SoundStall() {
  return (
    <svg
      className="sound-art"
      viewBox="0 0 360 105"
      aria-hidden="true"
      stroke="#25392f"
      strokeWidth="2.5"
      strokeLinejoin="round"
    >
      <path d="m7 13 56-3 2 85-58 2Z" fill="#c08d52" />
      <path d="m295 11 54 2 4 83-60 1Z" fill="#c08d52" />
      {[35, 322].map((x) => (
        <g key={x}>
          <circle cx={x} cy="35" r="10" fill="#364e42" />
          <circle cx={x} cy="35" r="4" fill="#dbba75" />
          <circle cx={x} cy="70" r="18" fill="#40574a" />
          <circle cx={x} cy="70" r="11" fill="none" stroke="#98a283" />
          <circle cx={x} cy="70" r="6" fill="#d5a24e" />
        </g>
      ))}
      <path d="m79 32 194-2 11 59-215 3Z" fill="#d5c194" />
      <path d="m70 90 216-2-2 8-212 3Z" fill="#796141" />
      {[128, 232].map((x) => (
        <g key={x}>
          <ellipse cx={x} cy="61" rx="34" ry="21" fill="#36453a" />
          <ellipse cx={x} cy="61" rx="27" ry="16" fill="none" stroke="#879782" strokeWidth="1.15" />
          <ellipse cx={x} cy="61" rx="21" ry="12" fill="none" stroke="#879782" strokeWidth="1" />
          <ellipse cx={x} cy="61" rx="9" ry="5.5" fill="#cf754b" />
          <path d={`m${x + 25} 40-3 16-9 7`} stroke="#ebc568" fill="none" />
        </g>
      ))}
      <path d="M171 51v21m8-21v21m8-21v21" stroke="#615c45" />
      <path d="M168 57h6m2 9h6m2-10h6" strokeWidth="4" />
    </svg>
  )
}
