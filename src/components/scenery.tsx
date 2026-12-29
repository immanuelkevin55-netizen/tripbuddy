/** Generated landscape illustration. Colours come from the destination theme variables; no photographs are used. */
export function Scenery({ theme = 'neutral', className }: { theme?: string; className?: string }) {
  return (
    <svg viewBox="0 0 1200 360" preserveAspectRatio="xMidYMax slice" className={className} aria-hidden>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--sky-a)" /><stop offset="1" stopColor="var(--sky-b)" /></linearGradient>
        <linearGradient id="mist" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#fff" stopOpacity=".7" /></linearGradient>
      </defs>
      <rect width="1200" height="360" fill="url(#sky)" />
      <circle cx={theme === 'beach' ? 930 : 980} cy={theme === 'beach' ? 120 : 92} r={theme === 'beach' ? 54 : 38} fill="#fff" opacity=".75" />
      {theme === 'beach' ? (
        <>
          <path d="M0 230 Q300 205 600 228 T1200 222 V360 H0Z" fill="var(--hill-a)" opacity=".7" />
          <path d="M0 262 Q200 246 420 262 T820 258 T1200 266 V360 H0Z" fill="var(--hill-b)" opacity=".8" />
          <path d="M0 300 Q260 280 520 300 T1200 296 V360 H0Z" fill="var(--hill-c)" />
          <path d="M0 330 Q400 300 760 326 T1200 318 V360 H0Z" fill="#efe2c4" />
        </>
      ) : theme === 'city' ? (
        <>
          <path d="M0 250 H60 V170 H110 V250 H150 V140 H215 V250 H260 V190 H320 V250 H380 V120 H430 V250 H500 V180 H570 V250 H640 V150 H700 V250 H760 V200 H830 V250 H900 V130 H960 V250 H1030 V185 H1100 V250 H1200 V360 H0Z" fill="var(--hill-a)" opacity=".75" />
          <path d="M0 290 H90 V225 H160 V290 H240 V205 H300 V290 H420 V235 H500 V290 H610 V215 H690 V290 H800 V240 H880 V290 H1000 V220 H1070 V290 H1200 V360 H0Z" fill="var(--hill-b)" opacity=".9" />
          <rect y="318" width="1200" height="42" fill="var(--hill-c)" />
        </>
      ) : theme === 'adventure' ? (
        <>
          <path d="M0 250 L150 120 L250 210 L400 70 L560 230 L690 130 L820 240 L960 100 L1090 220 L1200 160 V360 H0Z" fill="var(--hill-a)" opacity=".75" />
          <path d="M0 290 L180 190 L330 280 L520 170 L700 290 L880 200 L1040 290 L1200 230 V360 H0Z" fill="var(--hill-b)" opacity=".9" />
          <path d="M0 330 L240 270 L480 325 L760 265 L1000 325 L1200 290 V360 H0Z" fill="var(--hill-c)" />
        </>
      ) : (
        <>
          <path d="M0 220 Q140 130 300 190 T620 150 T920 190 T1200 140 V360 H0Z" fill="var(--hill-a)" opacity=".7" />
          <rect y="170" width="1200" height="90" fill="url(#mist)" />
          <path d="M0 265 Q200 195 420 250 T800 220 T1200 245 V360 H0Z" fill="var(--hill-b)" opacity=".85" />
          <rect y="225" width="1200" height="70" fill="url(#mist)" opacity=".6" />
          <path d="M0 315 Q260 255 520 305 T960 285 T1200 300 V360 H0Z" fill="var(--hill-c)" />
        </>
      )}
    </svg>
  )
}
