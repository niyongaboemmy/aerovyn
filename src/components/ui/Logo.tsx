interface LogoProps {
  /** Height of the icon mark in px */
  size?: number;
  showWordmark?: boolean;
  className?: string;
  /** Colour of the chevron. Defaults to white for the dark site theme. */
  markColor?: string;
}

export const LOGO_GOLD = "#D4AF37";
export const LOGO_NAVY = "#0B1B34";

export function Logo({ size = 36, showWordmark = true, className, markColor = "#FFFFFF" }: LogoProps) {
  return (
    <div className={`flex items-center gap-2.5 ${className ?? ""}`}>
      <svg
        width={size}
        height={size}
        viewBox="95 62 330 330"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <circle cx="260" cy="99" r="27" fill={LOGO_GOLD} />
        <polygon points="122,385 260,155 398,385 330,385 260,272 192,385" fill={markColor} />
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
