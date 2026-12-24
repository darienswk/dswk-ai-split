const OUTLINE = '#4a2f27'

// One seated character, drawn around x = 0
function Character({ fur, limbs, ears, patches, children }) {
  return (
    <>
      <g fill={limbs} stroke={OUTLINE} strokeWidth="3">
        <ellipse cx="-22" cy="202" rx="19" ry="12" />
        <ellipse cx="22" cy="202" rx="19" ry="12" />
      </g>
      <ellipse cx="0" cy="170" rx="40" ry="36" fill={fur} stroke={OUTLINE} strokeWidth="3" />
      <g fill={limbs} stroke={OUTLINE} strokeWidth="3">
        <ellipse cx="-36" cy="164" rx="11" ry="18" transform="rotate(25 -36 164)" />
        <ellipse cx="36" cy="164" rx="11" ry="18" transform="rotate(-25 36 164)" />
      </g>
      <g fill={ears} stroke={OUTLINE} strokeWidth="3">
        <circle cx="-41" cy="58" r="16" />
        <circle cx="41" cy="58" r="16" />
      </g>
      <ellipse cx="0" cy="98" rx="59" ry="50" fill={fur} stroke={OUTLINE} strokeWidth="3" />
      {patches && (
        <g fill={patches}>
          <ellipse cx="-24" cy="98" rx="12" ry="15" transform="rotate(25 -24 98)" />
          <ellipse cx="24" cy="98" rx="12" ry="15" transform="rotate(-25 24 98)" />
        </g>
      )}
      <g fill={patches ? '#fff' : OUTLINE}>
        <circle cx="-22" cy="98" r="4.5" />
        <circle cx="22" cy="98" r="4.5" />
      </g>
      <g fill="#ff9fb2" opacity="0.85">
        <ellipse cx="-40" cy="116" rx="9" ry="6" />
        <ellipse cx="40" cy="116" rx="9" ry="6" />
      </g>
      <ellipse cx="0" cy="108" rx="5" ry="3.5" fill={OUTLINE} />
      <path
        d="M-9 114q4.5 7 9 0q4.5 7 9 0"
        fill="none"
        stroke={OUTLINE}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {children}
    </>
  )
}

export default function Couple() {
  return (
    <svg className="couple" viewBox="0 0 320 220" role="img" aria-label="A bear and a panda in love">
      <path
        className="heart"
        d="M160 44c-7-13-25-9-25 5c0 12 16 20 25 28c9-8 25-16 25-28c0-14-18-18-25-5z"
        fill="#ff8fa8"
      />

      <g transform="translate(88 0)">
        <g className="sway">
          <Character fur="#b98058" limbs="#a46c47" ears="#a46c47">
            {/* Bow tie */}
            <path
              d="M0 151l-17-9v18zM0 151l17-9v18z"
              fill="#ff8fa8"
              stroke={OUTLINE}
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <circle cx="0" cy="151" r="4.5" fill="#ff8fa8" stroke={OUTLINE} strokeWidth="2.5" />
          </Character>
        </g>
      </g>

      <g transform="translate(232 0)">
        <g className="sway late">
          {/* Veil */}
          <path d="M0 44C64 40 84 112 78 196C50 208-50 208-78 196C-84 112-64 40 0 44z" fill="#ffb3c2" opacity="0.4" />
          <Character fur="#fffaf3" limbs="#54403b" ears="#54403b" patches="#54403b">
            {/* Flower crown */}
            {[
              [-24, 54, '#ffc2cf'],
              [0, 48, '#ff8fa8'],
              [24, 54, '#ffc2cf'],
            ].map(([x, y, color]) => (
              <g key={x} transform={`translate(${x} ${y})`}>
                {[0, 72, 144, 216, 288].map((angle) => (
                  <circle key={angle} cx="0" cy="-6" r="5" fill={color} transform={`rotate(${angle})`} />
                ))}
                <circle r="4" fill="#ffe08a" />
              </g>
            ))}
          </Character>
        </g>
      </g>
    </svg>
  )
}
