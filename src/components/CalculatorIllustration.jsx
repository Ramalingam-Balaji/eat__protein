// Illustration for the protein calculator section: the three steps of using
// the calculator (choose profile -> enter details -> get BMI & protein) next
// to a phone showing the calculator, a weighing scale, a measuring tape and
// protein foods. Drawn in the site's theme colours so it stays crisp at any size.

const C = {
  primary: "#006B63",
  primaryDeep: "#004B45",
  accent: "#FF6A00",
  accentSoft: "#FFF1E5",
  sparkle: "#7CC242",
  sparkleSoft: "#F1F9E8",
  surface: "#FFF7E6",
  surfaceAlt: "#EEF7F6",
  border: "#E6DEC8",
  ink: "#1F373A",
  muted: "#4B6366",
};

function Step({ y, number, title, text, color }) {
  return (
    <g>
      <rect
        x="22"
        y={y}
        width="168"
        height="60"
        rx="14"
        fill="#fff"
        stroke={C.border}
      />
      <circle cx="48" cy={y + 30} r="15" fill={color} />
      <text
        x="48"
        y={y + 35}
        textAnchor="middle"
        fontSize="14"
        fontWeight="800"
        fill="#fff"
      >
        {number}
      </text>
      <text x="72" y={y + 26} fontSize="13" fontWeight="800" fill={C.ink}>
        {title}
      </text>
      <text x="72" y={y + 43} fontSize="10.5" fontWeight="600" fill={C.muted}>
        {text}
      </text>
    </g>
  );
}

export default function CalculatorIllustration({ className = "" }) {
  return (
    <svg
      viewBox="0 0 520 340"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-labelledby="calc-illustration-title calc-illustration-desc"
      className={className}
      style={{ fontFamily: "inherit" }}
    >
      <title id="calc-illustration-title">How to use the protein calculator</title>
      <desc id="calc-illustration-desc">
        Step 1: choose your profile. Step 2: enter your age, height and weight.
        Step 3: get your BMI and daily protein need.
      </desc>

      <defs>
        <filter id="calc-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor={C.primary} floodOpacity="0.15" />
        </filter>
      </defs>

      {/* Background (the box behind the image carries the gradient) */}
      <circle cx="455" cy="60" r="70" fill={C.sparkleSoft} />
      <circle cx="60" cy="310" r="60" fill={C.accentSoft} />
      <circle cx="280" cy="170" r="135" fill="#fff" opacity="0.55" />

      {/* Steps */}
      <Step y={44} number="1" title="Choose profile" text="Adult, kid, mother…" color={C.primary} />
      <Step y={140} number="2" title="Enter details" text="Age, height, weight" color={C.primary} />
      <Step y={236} number="3" title="Get your result" text="BMI + daily protein" color={C.accent} />

      {/* Step connectors */}
      <path d="M48 106 V136" stroke={C.primary} strokeWidth="2" strokeDasharray="4 4" />
      <path d="M48 202 V232" stroke={C.accent} strokeWidth="2" strokeDasharray="4 4" />
      <path d="M192 168 H212" stroke={C.primary} strokeWidth="2" strokeDasharray="4 4" />
      <path d="M208 163 L214 168 L208 173" fill="none" stroke={C.primary} strokeWidth="2" strokeLinecap="round" />

      {/* Phone */}
      <g filter="url(#calc-shadow)">
        <rect x="218" y="22" width="134" height="298" rx="24" fill={C.ink} />
        <rect x="225" y="34" width="120" height="274" rx="17" fill="#fff" />
        <rect x="268" y="27" width="34" height="4" rx="2" fill={C.muted} />
      </g>

      {/* Screen: title */}
      <text x="285" y="56" textAnchor="middle" fontSize="10" fontWeight="800" fill={C.primary}>
        Protein Calculator
      </text>

      {/* Screen: profile choices (first one selected) */}
      {[243, 261, 279, 297, 315].map((cx, index) => (
        <g key={cx}>
          <circle
            cx={cx}
            cy="76"
            r="8"
            fill={index === 0 ? C.primary : "#fff"}
            stroke={index === 0 ? C.primary : C.border}
            strokeWidth="1.5"
          />
          <circle cx={cx} cy="73.5" r="2.4" fill={index === 0 ? "#fff" : C.primary} />
          <path
            d={`M${cx - 4} 80.5 Q${cx} 75.5 ${cx + 4} 80.5`}
            fill="none"
            stroke={index === 0 ? "#fff" : C.primary}
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </g>
      ))}

      {/* Screen: height and weight inputs */}
      <rect x="233" y="96" width="50" height="30" rx="8" fill={C.surfaceAlt} />
      <text x="258" y="108" textAnchor="middle" fontSize="7" fontWeight="700" fill={C.muted}>HEIGHT</text>
      <text x="258" y="120" textAnchor="middle" fontSize="9.5" fontWeight="800" fill={C.ink}>170 cm</text>
      <rect x="287" y="96" width="50" height="30" rx="8" fill={C.surfaceAlt} />
      <text x="312" y="108" textAnchor="middle" fontSize="7" fontWeight="700" fill={C.muted}>WEIGHT</text>
      <text x="312" y="120" textAnchor="middle" fontSize="9.5" fontWeight="800" fill={C.ink}>65 kg</text>

      {/* Screen: results */}
      <rect x="233" y="134" width="50" height="62" rx="9" fill="#fff" stroke={C.border} />
      <text x="258" y="149" textAnchor="middle" fontSize="7" fontWeight="700" fill={C.muted}>YOUR BMI</text>
      <text x="258" y="168" textAnchor="middle" fontSize="15" fontWeight="900" fill={C.primary}>22.5</text>
      <rect x="240" y="176" width="36" height="12" rx="6" fill={C.sparkleSoft} />
      <text x="258" y="185" textAnchor="middle" fontSize="6.5" fontWeight="800" fill={C.primary}>NORMAL</text>

      <rect x="287" y="134" width="50" height="62" rx="9" fill="#fff" stroke={C.border} />
      <text x="312" y="149" textAnchor="middle" fontSize="7" fontWeight="700" fill={C.muted}>PROTEIN</text>
      <text x="312" y="168" textAnchor="middle" fontSize="15" fontWeight="900" fill={C.accent}>54g</text>
      <text x="312" y="185" textAnchor="middle" fontSize="6.5" fontWeight="700" fill={C.muted}>per day</text>

      {/* Screen: calculate button */}
      <rect x="233" y="204" width="104" height="24" rx="8" fill={C.accent} />
      <text x="285" y="220" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#fff">
        Calculate →
      </text>

      {/* Screen: how it was calculated */}
      <rect x="233" y="236" width="104" height="44" rx="8" fill={C.surfaceAlt} />
      <circle cx="244" cy="248" r="4.5" fill={C.primary} />
      <rect x="253" y="245.5" width="70" height="5" rx="2.5" fill={C.primary} opacity="0.55" />
      <rect x="241" y="257" width="86" height="4" rx="2" fill={C.muted} opacity="0.3" />
      <rect x="241" y="266" width="64" height="4" rx="2" fill={C.muted} opacity="0.3" />
      <rect x="268" y="292" width="34" height="4" rx="2" fill={C.border} />

      {/* Protein foods: bowl with egg and leaves */}
      <g>
        <ellipse cx="420" cy="122" rx="15" ry="19" fill="#fff" stroke={C.border} strokeWidth="1.5" />
        <circle cx="420" cy="127" r="7" fill="#FFC23D" />
        <path d="M444 116 C458 98 478 102 482 112 C470 124 454 124 444 116 Z" fill={C.sparkle} />
        <path d="M446 115 C458 110 468 109 478 111" fill="none" stroke="#fff" strokeWidth="1.2" />
        <path d="M384 132 H486 A51 40 0 0 1 384 132 Z" fill={C.accent} />
        <path d="M384 132 H486" stroke={C.accentSoft} strokeWidth="3" strokeLinecap="round" />
        <rect x="414" y="168" width="42" height="7" rx="3.5" fill={C.accent} opacity="0.85" />
      </g>

      {/* Weighing scale */}
      <g>
        <rect x="378" y="214" width="112" height="86" rx="18" fill={C.primary} />
        <rect x="386" y="290" width="96" height="10" rx="5" fill={C.primaryDeep} />
        <circle cx="434" cy="252" r="28" fill="#fff" />
        <path d="M410 252 A24 24 0 0 1 458 252" fill="none" stroke={C.surfaceAlt} strokeWidth="6" />
        <path d="M410 252 A24 24 0 0 1 434 228" fill="none" stroke={C.sparkle} strokeWidth="6" />
        <path d="M434 252 L446 236" stroke={C.accent} strokeWidth="3" strokeLinecap="round" />
        <circle cx="434" cy="252" r="4" fill={C.ink} />
        <text x="434" y="272" textAnchor="middle" fontSize="8" fontWeight="800" fill={C.ink}>65 kg</text>
      </g>

      {/* Measuring tape */}
      <g>
        <rect x="496" y="30" width="16" height="280" rx="5" fill="#FFC23D" />
        {Array.from({ length: 14 }, (_, i) => (
          <rect
            key={i}
            x="496"
            y={42 + i * 19.5}
            width={i % 2 === 0 ? 9 : 5}
            height="1.6"
            fill={C.ink}
            opacity="0.7"
          />
        ))}
      </g>
    </svg>
  );
}
