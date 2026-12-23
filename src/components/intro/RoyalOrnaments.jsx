const SPOKES = Array.from({ length: 12 }, (_, i) => i * 30);
const SUB_SPOKES = Array.from({ length: 24 }, (_, i) => i * 15);

export function MandalaHalo({ className = "" }) {
  return (
    <svg
      className={`mandala-halo ${className}`}
      viewBox="0 0 240 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="mandalaGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9e7532" />
          <stop offset="35%" stopColor="#d9b76c" />
          <stop offset="65%" stopColor="#f4e0a8" />
          <stop offset="100%" stopColor="#a77d36" />
        </linearGradient>
      </defs>

      <circle
        cx="120"
        cy="120"
        r="112"
        stroke="url(#mandalaGold)"
        strokeWidth="0.9"
        strokeDasharray="2 4"
        opacity="0.7"
      />
      <circle
        cx="120"
        cy="120"
        r="102"
        stroke="url(#mandalaGold)"
        strokeWidth="1.2"
        opacity="0.85"
      />
      <circle
        cx="120"
        cy="120"
        r="95"
        stroke="url(#mandalaGold)"
        strokeWidth="0.7"
        opacity="0.65"
      />

      {SPOKES.map((angle) => (
        <g key={`outer-${angle}`} transform={`rotate(${angle} 120 120)`}>
          <path
            d="M120 8 C127 22 128 34 120 44 C112 34 113 22 120 8 Z"
            stroke="url(#mandalaGold)"
            strokeWidth="1"
            fill="rgba(201, 164, 92, 0.12)"
          />
          <path
            d="M120 18 C123 26 123 32 120 37 C117 32 117 26 120 18 Z"
            fill="url(#mandalaGold)"
            opacity="0.45"
          />
          <circle cx="120" cy="49" r="2.2" fill="url(#mandalaGold)" />
        </g>
      ))}

      {SPOKES.map((angle) => (
        <g key={`mid-${angle}`} transform={`rotate(${angle + 15} 120 120)`}>
          <path
            d="M120 26 Q126 38 120 50 Q114 38 120 26 Z"
            stroke="url(#mandalaGold)"
            strokeWidth="0.85"
            fill="rgba(232, 209, 155, 0.08)"
          />
          <circle cx="120" cy="20" r="1.8" fill="url(#mandalaGold)" opacity="0.8" />
        </g>
      ))}

      <circle
        cx="120"
        cy="120"
        r="68"
        stroke="url(#mandalaGold)"
        strokeWidth="1"
        opacity="0.75"
      />

      {SUB_SPOKES.map((angle) => (
        <g key={`inner-${angle}`} transform={`rotate(${angle} 120 120)`}>
          <line
            x1="120"
            y1="56"
            x2="120"
            y2="65"
            stroke="url(#mandalaGold)"
            strokeWidth="0.85"
            opacity="0.75"
          />
        </g>
      ))}
    </svg>
  );
}

export function PalaceArchFrame({ className = "" }) {
  return (
    <svg
      className={`palace-arch-svg ${className}`}
      viewBox="0 0 600 760"
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="archFrameGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9c722f" />
          <stop offset="28%" stopColor="#e6c882" />
          <stop offset="52%" stopColor="#f8e8be" />
          <stop offset="76%" stopColor="#c49a4c" />
          <stop offset="100%" stopColor="#8d6524" />
        </linearGradient>
        <radialGradient id="archIvoryFill" cx="50%" cy="32%" r="74%">
          <stop offset="0%" stopColor="#fffaf0" />
          <stop offset="48%" stopColor="#f6e9d1" />
          <stop offset="82%" stopColor="#e7d0a6" />
          <stop offset="100%" stopColor="#d6b680" />
        </radialGradient>
        <linearGradient id="archEdgeVignette" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="rgba(74, 16, 29, 0.08)" />
          <stop offset="45%" stopColor="rgba(74, 16, 29, 0)" />
          <stop offset="100%" stopColor="rgba(74, 16, 29, 0.14)" />
        </linearGradient>
      </defs>

      {/* Filled outer arch silhouette for pixel-perfect scalloped alignment */}
      <path
        d="M36 748 V265
           C36 226 52 198 84 184
           C92 152 114 130 148 122
           C164 88 194 68 232 62
           C252 38 278 24 300 10
           C322 24 348 38 368 62
           C406 68 436 88 452 122
           C486 130 508 152 516 184
           C548 198 564 226 564 265
           V748 Z"
        fill="url(#archIvoryFill)"
      />
      <path
        d="M36 748 V265
           C36 226 52 198 84 184
           C92 152 114 130 148 122
           C164 88 194 68 232 62
           C252 38 278 24 300 10
           C322 24 348 38 368 62
           C406 68 436 88 452 122
           C486 130 508 152 516 184
           C548 198 564 226 564 265
           V748 Z"
        fill="url(#archEdgeVignette)"
      />

      {/* Outer scalloped Rajasthani Mehrab arch */}
      <path
        d="M36 748 V265
           C36 226 52 198 84 184
           C92 152 114 130 148 122
           C164 88 194 68 232 62
           C252 38 278 24 300 10
           C322 24 348 38 368 62
           C406 68 436 88 452 122
           C486 130 508 152 516 184
           C548 198 564 226 564 265
           V748 Z"
        stroke="url(#archFrameGold)"
        strokeWidth="4.2"
      />

      {/* Inner fine double line arch */}
      <path
        d="M50 734 V268
           C50 234 64 210 92 197
           C100 166 121 146 154 137
           C170 105 198 86 235 80
           C255 57 279 44 300 30
           C321 44 345 57 365 80
           C402 86 430 105 446 137
           C479 146 500 166 508 197
           C536 210 550 234 550 268
           V734 Z"
        stroke="url(#archFrameGold)"
        strokeWidth="1.2"
        opacity="0.88"
      />

      {/* Delicate beaded inner contour */}
      <path
        d="M62 722 V272
           C62 242 75 220 100 208
           C108 180 128 161 160 152
           C175 122 203 103 238 97
           C257 76 280 62 300 50
           C320 62 343 76 362 97
           C397 103 425 122 440 152
           C472 161 492 180 500 208
           C525 220 538 242 538 272
           V722 Z"
        stroke="url(#archFrameGold)"
        strokeWidth="0.9"
        strokeDasharray="3 5"
        opacity="0.65"
      />
    </svg>
  );
}

export function CornerFiligree({ className = "" }) {
  return (
    <svg
      className={`corner-filigree ${className}`}
      viewBox="0 0 88 88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M8 80 V26 C8 14 16 8 28 8 H80"
        stroke="currentColor"
        strokeWidth="1.6"
        opacity="0.9"
      />
      <path
        d="M16 70 V29 C16 20 22 16 31 16 H70"
        stroke="currentColor"
        strokeWidth="0.9"
        opacity="0.65"
      />
      <path
        d="M24 24 C24 38 30 44 40 44 C30 44 24 50 24 62 C24 50 18 44 8 44 C18 44 24 38 24 24 Z"
        fill="currentColor"
        opacity="0.35"
      />
      <circle cx="24" cy="24" r="3.2" fill="currentColor" />
      <circle cx="48" cy="12" r="1.8" fill="currentColor" opacity="0.8" />
      <circle cx="12" cy="48" r="1.8" fill="currentColor" opacity="0.8" />
    </svg>
  );
}

export function RoyalDivider({ className = "" }) {
  return (
    <div className={`royal-divider ${className}`} aria-hidden="true">
      <span className="royal-divider__line royal-divider__line--left" />
      <svg
        className="royal-divider__emblem"
        viewBox="0 0 64 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M32 2 L38 10 L32 18 L26 10 Z"
          stroke="currentColor"
          strokeWidth="1.2"
          fill="currentColor"
          fillOpacity="0.22"
        />
        <circle cx="32" cy="10" r="2.2" fill="currentColor" />
        <path
          d="M18 10 C12 5 6 7 4 10 C6 13 12 15 18 10 Z"
          stroke="currentColor"
          strokeWidth="1"
          fill="none"
        />
        <path
          d="M46 10 C52 5 58 7 60 10 C58 13 52 15 46 10 Z"
          stroke="currentColor"
          strokeWidth="1"
          fill="none"
        />
        <circle cx="21" cy="10" r="1.4" fill="currentColor" />
        <circle cx="43" cy="10" r="1.4" fill="currentColor" />
      </svg>
      <span className="royal-divider__line royal-divider__line--right" />
    </div>
  );
}

export function ArchApexFinial() {
  return (
    <svg
      className="arch-apex-finial"
      viewBox="0 0 80 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M40 4 C45 14 48 22 40 30 C32 22 35 14 40 4 Z"
        fill="currentColor"
        opacity="0.92"
      />
      <path
        d="M40 30 C31 24 23 23 16 27 C23 32 32 33 40 30 Z"
        fill="currentColor"
        opacity="0.72"
      />
      <path
        d="M40 30 C49 24 57 23 64 27 C57 32 48 33 40 30 Z"
        fill="currentColor"
        opacity="0.72"
      />
      <circle cx="40" cy="36" r="2.6" fill="currentColor" />
      <circle cx="11" cy="30" r="1.8" fill="currentColor" opacity="0.8" />
      <circle cx="69" cy="30" r="1.8" fill="currentColor" opacity="0.8" />
    </svg>
  );
}
