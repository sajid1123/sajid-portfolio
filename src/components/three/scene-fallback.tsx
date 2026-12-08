
export default function SceneFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center">

      <svg
        viewBox="0 0 400 400"
        className="h-full max-h-[420px] w-full max-w-[420px]"
        aria-hidden="true"
      >
        <g transform="translate(200 200)">

          {/* Orbital rings */}
          <ellipse
            rx="155"
            ry="58"
            transform="rotate(-35)"
            fill="none"
            stroke="var(--primary)"
            strokeWidth="1"
            opacity="0.6"
          />

          <ellipse
            rx="155"
            ry="58"
            transform="rotate(40)"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="1"
            opacity="0.5"
          />

          <ellipse
            rx="140"
            ry="75"
            transform="rotate(90)"
            fill="none"
            stroke="var(--primary)"
            strokeWidth="1"
            opacity="0.3"
          />

          {/* Main geometry */}
          <polygon
            points="0,-115 100,-55 100,55 0,115 -100,55 -100,-55"
            fill="var(--primary)"
            fillOpacity="0.08"
            stroke="var(--primary-light)"
            strokeWidth="1.5"
          />

          <path
            d="M0 -115 L0 0 L100 -55
               M0 0 L100 55
               M0 0 L0 115
               M0 0 L-100 55
               M0 0 L-100 -55
               M-100 -55 L100 -55
               M-100 55 L100 55
               M-100 -55 L100 55
               M100 -55 L-100 55"
            fill="none"
            stroke="var(--primary-light)"
            strokeWidth="1"
            opacity="0.6"
          />

          {/* Inner core */}
          <polygon
            points="0,-42 36,-20 36,20 0,42 -36,20 -36,-20"
            fill="var(--primary)"
            fillOpacity="0.35"
            stroke="var(--accent)"
          />

          <circle
            cx="125"
            cy="-87"
            r="4"
            fill="var(--accent)"
          />

          <circle
            cx="-130"
            cy="76"
            r="3"
            fill="var(--primary-light)"
          />

        </g>
      </svg>

    </div>
  );
}
