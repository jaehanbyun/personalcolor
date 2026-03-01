interface Props {
  topColor: string;
  bottomColor: string;
  skinColor: string;
}

export default function ClothingIllustration({ topColor, bottomColor, skinColor }: Props) {
  return (
    <svg
      viewBox="0 0 200 420"
      className="clothing-svg"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Hair */}
      <ellipse cx="100" cy="42" rx="38" ry="20" fill="#2c2c2c" />

      {/* Head */}
      <ellipse cx="100" cy="55" rx="30" ry="35" fill={skinColor} />

      {/* Neck */}
      <rect x="88" y="85" width="24" height="20" rx="4" fill={skinColor} />

      {/* Top clothing (t-shirt body) */}
      <path
        d="M55 105 L60 95 L88 100 L88 105 L112 105 L112 100 L140 95 L145 105 L155 105 L155 115 L145 125 L140 200 L60 200 L55 125 L45 115 L45 105 Z"
        fill={topColor}
        stroke="#333"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />

      {/* Left sleeve */}
      <path
        d="M55 105 L45 105 L35 130 L45 135 L55 125 Z"
        fill={topColor}
        stroke="#333"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />

      {/* Right sleeve */}
      <path
        d="M145 105 L155 105 L165 130 L155 135 L145 125 Z"
        fill={topColor}
        stroke="#333"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />

      {/* Left arm (skin below sleeve) */}
      <path
        d="M35 130 L30 175 L38 177 L45 135 Z"
        fill={skinColor}
        stroke="#333"
        strokeWidth="1"
      />

      {/* Right arm (skin below sleeve) */}
      <path
        d="M165 130 L170 175 L162 177 L155 135 Z"
        fill={skinColor}
        stroke="#333"
        strokeWidth="1"
      />

      {/* Belt area */}
      <rect x="60" y="197" width="80" height="8" rx="2" fill="#555" />

      {/* Bottom clothing (pants) */}
      <path
        d="M60 205 L62 340 L88 340 L95 260 L105 260 L112 340 L138 340 L140 205 Z"
        fill={bottomColor}
        stroke="#333"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />

      {/* Left shoe */}
      <path
        d="M60 337 L88 337 L90 350 L85 355 L55 355 L52 350 Z"
        fill="#333"
        stroke="#222"
        strokeWidth="1"
      />

      {/* Right shoe */}
      <path
        d="M112 337 L138 337 L140 350 L145 355 L115 355 L110 350 Z"
        fill="#333"
        stroke="#222"
        strokeWidth="1"
      />

      {/* T-shirt collar detail */}
      <path
        d="M88 100 L95 108 L100 110 L105 108 L112 100"
        fill="none"
        stroke="#333"
        strokeWidth="1.2"
      />

      {/* Face features (minimal) */}
      <circle cx="90" cy="52" r="2.5" fill="#333" />
      <circle cx="110" cy="52" r="2.5" fill="#333" />
      <path d="M95 68 Q100 73 105 68" fill="none" stroke="#333" strokeWidth="1.2" />
    </svg>
  );
}
