import React from "react";

interface LogoProps {
  className?: string;
  height?: number;
  width?: number;
}

export const IEDCRITLogo: React.FC<LogoProps> = ({ className = "", height = 48, width = 120 }) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 220 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Top Orange Dot (#FF6B2C) centered above 'I' */}
      <circle cx="16" cy="8" r="5.5" className="fill-brand-orange" />

      {/* "IEDC" — bold uppercase, line 1 */}
      <text
        x="6"
        y="46"
        className="fill-current"
        style={{
          fontFamily: "'Montserrat', 'Poppins', 'Arial Black', system-ui, sans-serif",
          fontSize: "46px",
          fontWeight: 900,
          letterSpacing: "-1.5px",
        }}
      >
        IEDC
      </text>

      {/* "RIT" — bold uppercase, line 2 */}
      <text
        x="6"
        y="92"
        className="fill-current"
        style={{
          fontFamily: "'Montserrat', 'Poppins', 'Arial Black', system-ui, sans-serif",
          fontSize: "46px",
          fontWeight: 900,
          letterSpacing: "1px",
        }}
      >
        RIT
      </text>

      {/* Cyan ascending staircase — 3 equal blocks arranged diagonally, corners slightly rounded (rx="4") */}
      {/* Step 1 — bottom-left */}
      <rect x="125" y="81" width="20" height="11" rx="4" className="fill-brand-cyan" />
      {/* Step 2 — middle */}
      <rect x="145" y="70" width="20" height="11" rx="4" className="fill-brand-cyan" />
      {/* Step 3 — top-right */}
      <rect x="165" y="59" width="20" height="11" rx="4" className="fill-brand-cyan" />

      {/* Bottom Orange Dot (#FF6B2C) near lower-right of staircase, slightly detached */}
      <circle cx="195" cy="86" r="5.5" className="fill-brand-orange" />
    </svg>
  );
};

export const KSUMLogo: React.FC<LogoProps> = ({ className = "" }) => {
  return (
    <svg
      viewBox="0 0 320 80"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Abstract KSUM leaf/arrow emblem */}
      <path
        d="M 10 40 L 30 15 L 50 40 L 30 65 Z"
        className="fill-emerald-500"
      />
      <path
        d="M 28 40 L 48 15 L 68 40 L 48 65 Z"
        className="fill-orange-500 opacity-80"
      />
      
      {/* Text "KSUM" & Kerala Startup Mission */}
      <text
        x="85"
        y="42"
        className="font-extrabold fill-current"
        style={{
          fontFamily: "var(--font-sans), sans-serif",
          fontSize: "26px",
          letterSpacing: "1.5px",
        }}
      >
        KSUM
      </text>
      <text
        x="85"
        y="60"
        className="fill-current opacity-70 font-medium"
        style={{
          fontFamily: "var(--font-sans), sans-serif",
          fontSize: "11px",
          letterSpacing: "0.5px",
        }}
      >
        KERALA STARTUP MISSION
      </text>
    </svg>
  );
};

export const IEDCKeralaLogo: React.FC<LogoProps> = ({ className = "" }) => {
  return (
    <svg
      viewBox="0 0 220 80"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Creative IEDC connection nodes */}
      <circle cx="25" cy="25" r="8" className="stroke-brand-cyan stroke-[3]" />
      <circle cx="55" cy="45" r="8" className="stroke-brand-violet stroke-[3]" />
      <circle cx="25" cy="55" r="8" className="stroke-brand-blue stroke-[3]" />
      
      <line x1="25" y1="33" x2="25" y2="47" className="stroke-current opacity-40 stroke-[2]" />
      <line x1="33" y1="25" x2="47" y2="39" className="stroke-current opacity-40 stroke-[2]" />
      <line x1="33" y1="55" x2="47" y2="49" className="stroke-current opacity-40 stroke-[2]" />

      <text
        x="80"
        y="38"
        className="font-black fill-current"
        style={{
          fontFamily: "var(--font-sans), sans-serif",
          fontSize: "24px",
        }}
      >
        IEDC
      </text>
      <text
        x="80"
        y="56"
        className="fill-brand-cyan font-bold"
        style={{
          fontFamily: "var(--font-sans), sans-serif",
          fontSize: "12px",
          letterSpacing: "2px",
        }}
      >
        KERALA
      </text>
    </svg>
  );
};

export const RITLogo: React.FC<LogoProps> = ({ className = "" }) => {
  return (
    <svg
      viewBox="0 0 260 80"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* College Shield Representation */}
      <path
        d="M 15 15 L 45 15 C 45 15, 45 50, 30 65 C 15 50, 15 15, 15 15 Z"
        className="stroke-brand-blue stroke-[3] fill-brand-blue/10"
      />
      {/* Inner star representing lighting beacon */}
      <path
        d="M 30 25 L 33 32 L 40 33 L 35 38 L 36 45 L 30 41 L 24 45 L 25 38 L 20 33 L 27 32 Z"
        className="fill-brand-orange"
      />

      <text
        x="65"
        y="38"
        className="font-extrabold fill-current"
        style={{
          fontFamily: "var(--font-sans), sans-serif",
          fontSize: "24px",
          letterSpacing: "1px",
        }}
      >
        RIT
      </text>
      <text
        x="65"
        y="56"
        className="fill-current opacity-70 font-semibold"
        style={{
          fontFamily: "var(--font-sans), sans-serif",
          fontSize: "11px",
          letterSpacing: "0.5px",
        }}
      >
        GOVT. ENGINEERING COLLEGE, KOTTAYAM
      </text>
    </svg>
  );
};
