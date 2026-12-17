export function Stack() {
  return (
    <svg className="stack" viewBox="0 0 520 460" aria-hidden>
      <defs>
        <pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="9" cy="9" r="1" fill="#7395cb" />
        </pattern>
        <radialGradient id="fade">
          <stop offset=".48" stopColor="white" />
          <stop offset="1" stopColor="black" />
        </radialGradient>
        <mask id="mask">
          <rect width="520" height="460" fill="url(#fade)" />
        </mask>
        <linearGradient id="glass" x2="1" y2="1">
          <stop stopColor="#fff" />
          <stop offset="1" stopColor="#d7e8ff" />
        </linearGradient>
        <linearGradient id="side">
          <stop stopColor="#cce1ff" />
          <stop offset=".49" stopColor="#eff7ff" />
          <stop offset=".51" stopColor="#9cc0ff" />
          <stop offset="1" stopColor="#dbeaff" />
        </linearGradient>
        <linearGradient id="blue" x2=".8" y2="1">
          <stop stopColor="#88bcff" />
          <stop offset=".9" stopColor="#2766f5" />
        </linearGradient>
        <linearGradient id="edge">
          <stop stopColor="#5294ff" />
          <stop offset=".49" stopColor="#276aff" />
          <stop offset=".51" stopColor="#1247df" />
          <stop offset="1" stopColor="#387aff" />
        </linearGradient>
        <pattern id="grid" width="40" height="22" patternUnits="userSpaceOnUse">
          <path
            d="M0 0L40 22M0 22L40 0"
            stroke="#699bfa"
            strokeWidth=".55"
            opacity=".45"
          />
        </pattern>
        <path
          id="plate"
          d="M-144 -8L-15 -79Q0 -87 15 -79L144 -8Q159 0 144 8L15 79Q0 87 -15 79L-144 8Q-159 0 -144 -8Z"
        />
        <filter id="shadow" x="-50%" y="-100%" width="200%" height="300%">
          <feGaussianBlur stdDeviation="13" />
        </filter>
      </defs>
      <rect
        width="520"
        height="460"
        fill="url(#dots)"
        mask="url(#mask)"
        opacity=".55"
      />
      <g
        transform="translate(260 222)"
        fill="none"
        stroke="#689afa"
        strokeWidth="1"
      >
        <path
          strokeDasharray="4 5"
          d="M-144 -143V140M144 -143V140M0 -204V206M-220 -36L55 -187M-55 -187L220 -36M-225 61L47 211M-47 211L225 61"
          opacity=".65"
        />
        {[1, -1].map((k) => (
          <g key={k} transform={"scale(" + k + " 1)"}>
            <path
              d="M90 -49L191 -105H222M96 56L190 107V142M120 24L208 -24M102 90L154 119V165"
              opacity=".8"
            />
            {[
              [222, -105],
              [190, 142],
              [208, -24],
              [154, 165],
            ].map(([x, y], i) => (
              <circle
                key={i}
                cx={x}
                cy={y}
                r={i % 2 ? 3 : 4}
                fill={i % 2 ? "#397cff" : "white"}
              />
            ))}
          </g>
        ))}
        {[94, 0, -94].map((y) => (
          <g
            key={y}
            transform={"translate(0 " + y + ")"}
            stroke={y ? "#779ff1" : "#2261ed"}
          >
            <use
              href="#plate"
              y="30"
              fill="#2863dc"
              opacity=".23"
              filter="url(#shadow)"
            />
            <path
              d="M-151.5 0V16Q-151 21 -144 25L-15 96Q0 104 15 96L144 25Q151 21 151.5 16V0Z"
              fill={y ? "url(#side)" : "url(#edge)"}
            />
            <use href="#plate" fill={y ? "url(#glass)" : "url(#blue)"} />
            <use href="#plate" fill="url(#grid)" />
            <g
              stroke={y ? "#387bff" : "white"}
              strokeLinecap="round"
              strokeWidth="4"
            >
              <path d="M-131 24l2 1M-120 30l2 1M-109 36l2 1M100 41l30 -16" />
            </g>
            {y === -94 && (
              <g
                transform="matrix(1 .55 -1 .55 0 0)"
                stroke="#2563eb"
                strokeWidth="8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M-24 -20L-46 0L-24 20M24 -20L46 0L24 20M9 -31L-9 31" />
              </g>
            )}
          </g>
        ))}
        <path d="M0 -10V198M-144 -94V94M144 -94V94" strokeDasharray="3 5" />
      </g>
    </svg>
  );
}

export function CoffeeCup() {
  return (
    <svg
      className="coffee-cup"
      viewBox="0 0 360 288"
      aria-hidden="true"
      fill="none"
      stroke="#321e18"
      strokeWidth="5"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <ellipse cx="184" cy="254" rx="126" ry="14" fill="#321e18" />
      <g className="mug">
        <g className="steam">
          {[115, 157, 199].map((x) => (
            <path
              key={x}
              transform={`translate(${x} 0)`}
              d="M4 70C-18 48 24 42 4 19"
            />
          ))}
        </g>
        <path
          d="M229 121C334 66 337 206 224 212L230 185C287 183 300 119 236 149Z"
          fill="#fff9e7"
        />
        <path
          d="M62 111Q68 236 131 247Q167 254 196 244Q245 223 254 111Z"
          fill="#fff9e7"
        />
        <path d="M87 173Q104 226 145 231" stroke="#f0c587" strokeWidth="10" />
        <ellipse cx="158" cy="111" rx="96" ry="28" fill="#fff9e7" />
        <ellipse cx="158" cy="114" rx="81" ry="17" fill="#703922" />
        <path d="M102 114Q122 106 151 107M165 107L170 108" stroke="#ffc987" />
        <g className="eyes" fill="#321e18">
          <ellipse cx="129" cy="175" rx="4" ry="10" />
          <ellipse cx="187" cy="175" rx="4" ry="10" />
        </g>
        <path d="M115 163L140 167M176 167L201 163M146 199Q161 205 174 194" />
        <path
          d="M102 188L111 190M205 190L214 188"
          stroke="#ee784a"
          strokeWidth="7"
        />
      </g>
      <path
        d="M49 40Q49 66 26 68Q48 70 49 95Q53 71 73 68Q51 65 49 40ZM286 24Q284 57 258 59Q285 62 286 91Q289 63 314 59Q289 55 286 24Z"
        fill="#fff9e7"
        strokeWidth="3"
      />
      <path d="M32 156L16 149M39 177L21 183M298 210L314 223M308 194L332 197" />
    </svg>
  );
}
