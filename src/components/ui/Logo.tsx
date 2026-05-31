interface LogoProps {
  /** Height of the icon mark in px */
  size?: number;
  showWordmark?: boolean;
  className?: string;
}

export function Logo({ size = 36, showWordmark = true, className }: LogoProps) {
  return (
    <div className={`flex items-center gap-2.5 ${className ?? ""}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <filter id="logo-hub-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="logo-rotor-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="1.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <radialGradient id="logo-hub-grad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00F5C4" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#00F5C4" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Outer / inner scan rings */}
        <circle cx="50" cy="50" r="46" stroke="#00F5C4" strokeWidth="0.5" opacity="0.18" />
        <circle cx="50" cy="50" r="36" stroke="#00F5C4" strokeWidth="0.35" opacity="0.09" />

        {/* Drone arms — hub edge (r=7 at 45°) → rotor ring surface (r=12 from rotor centre) */}
        <line x1="54.95" y1="45.05" x2="64.14" y2="35.86" stroke="#00F5C4" strokeWidth="3" strokeLinecap="round" />
        <line x1="54.95" y1="54.95" x2="64.14" y2="64.14" stroke="#00F5C4" strokeWidth="3" strokeLinecap="round" />
        <line x1="45.05" y1="54.95" x2="35.86" y2="64.14" stroke="#00F5C4" strokeWidth="3" strokeLinecap="round" />
        <line x1="45.05" y1="45.05" x2="35.86" y2="35.86" stroke="#00F5C4" strokeWidth="3" strokeLinecap="round" />

        {/* Rotor outer rings */}
        <circle cx="72.63" cy="27.37" r="12" stroke="#00F5C4" strokeWidth="1.8" filter="url(#logo-rotor-glow)" />
        <circle cx="72.63" cy="72.63" r="12" stroke="#00F5C4" strokeWidth="1.8" filter="url(#logo-rotor-glow)" />
        <circle cx="27.37" cy="72.63" r="12" stroke="#00F5C4" strokeWidth="1.8" filter="url(#logo-rotor-glow)" />
        <circle cx="27.37" cy="27.37" r="12" stroke="#00F5C4" strokeWidth="1.8" filter="url(#logo-rotor-glow)" />

        {/* Rotor precision inner rings */}
        <circle cx="72.63" cy="27.37" r="5.5" stroke="#00F5C4" strokeWidth="0.8" opacity="0.55" />
        <circle cx="72.63" cy="72.63" r="5.5" stroke="#00F5C4" strokeWidth="0.8" opacity="0.55" />
        <circle cx="27.37" cy="72.63" r="5.5" stroke="#00F5C4" strokeWidth="0.8" opacity="0.55" />
        <circle cx="27.37" cy="27.37" r="5.5" stroke="#00F5C4" strokeWidth="0.8" opacity="0.55" />

        {/* Rotor axis ticks (propeller cross) */}
        <line x1="72.63" y1="20.37" x2="72.63" y2="34.37" stroke="#00F5C4" strokeWidth="0.6" opacity="0.3" />
        <line x1="65.63" y1="27.37" x2="79.63" y2="27.37" stroke="#00F5C4" strokeWidth="0.6" opacity="0.3" />
        <line x1="72.63" y1="65.63" x2="72.63" y2="79.63" stroke="#00F5C4" strokeWidth="0.6" opacity="0.3" />
        <line x1="65.63" y1="72.63" x2="79.63" y2="72.63" stroke="#00F5C4" strokeWidth="0.6" opacity="0.3" />
        <line x1="27.37" y1="65.63" x2="27.37" y2="79.63" stroke="#00F5C4" strokeWidth="0.6" opacity="0.3" />
        <line x1="20.37" y1="72.63" x2="34.37" y2="72.63" stroke="#00F5C4" strokeWidth="0.6" opacity="0.3" />
        <line x1="27.37" y1="20.37" x2="27.37" y2="34.37" stroke="#00F5C4" strokeWidth="0.6" opacity="0.3" />
        <line x1="20.37" y1="27.37" x2="34.37" y2="27.37" stroke="#00F5C4" strokeWidth="0.6" opacity="0.3" />

        {/* Centre hub */}
        <circle cx="50" cy="50" r="12" fill="url(#logo-hub-grad)" />
        <circle cx="50" cy="50" r="5.5" stroke="#00F5C4" strokeWidth="1.6" />
        <circle cx="50" cy="50" r="2.5" fill="#00F5C4" filter="url(#logo-hub-glow)" />
      </svg>

      {showWordmark && (
        <span
          className="select-none text-xl font-bold tracking-widest text-white"
          style={{ fontFamily: "var(--font-orbitron)" }}
        >
          <span style={{ color: "#00F5C4" }}>AERO</span>VYN
        </span>
      )}
    </div>
  );
}
