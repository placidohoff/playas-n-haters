/**
 * Vector placeholder art for announcement slides, keyed by slide anchor.
 * Colors come from the theme tokens, so the art follows light/dark mode.
 * Replace with real artwork when it's available.
 */

const GOLD = "#d4a640";
const GOLD_LIGHT = "#f1d27a";

const tag = { fontFamily: "var(--font-marker), sans-serif" } as const;

function Backdrop({ id }: { id: string }) {
  return (
    <>
      <defs>
        <radialGradient id={`${id}-glow`} cx="50%" cy="55%" r="65%">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.35" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={GOLD_LIGHT} />
          <stop offset="100%" stopColor={GOLD} />
        </linearGradient>
      </defs>
      {/* No solid fill: the art floats on whatever section background is behind it */}
      <rect width="800" height="450" fill={`url(#${id}-glow)`} />
    </>
  );
}

function Sparkle({ x, y, s = 1, color = GOLD }: { x: number; y: number; s?: number; color?: string }) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${s})`}
      d="M0 -14 C2 -4 4 -2 14 0 C4 2 2 4 0 14 C-2 4 -4 2 -14 0 C-4 -2 -2 -4 0 -14Z"
      fill={color}
    />
  );
}

function Tournament() {
  const rays = Array.from({ length: 24 }, (_, i) => i * 15);
  return (
    <>
      <Backdrop id="tk" />
      <g transform="translate(400 250)" opacity="0.18">
        {rays.map((a) => (
          <path key={a} d="M0 0 L-18 -420 L18 -420Z" fill="var(--fg)" transform={`rotate(${a})`} />
        ))}
      </g>
      {/* crown */}
      <g transform="translate(400 120)">
        <path
          d="M-80 40 L-90 -30 L-45 5 L0 -45 L45 5 L90 -30 L80 40Z"
          fill="url(#tk-gold)"
          stroke="var(--fg)"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <rect x="-82" y="38" width="164" height="18" rx="4" fill="url(#tk-gold)" stroke="var(--fg)" strokeWidth="4" />
        <circle cx="-90" cy="-34" r="8" fill="var(--accent)" stroke="var(--fg)" strokeWidth="3" />
        <circle cx="0" cy="-50" r="9" fill="var(--accent)" stroke="var(--fg)" strokeWidth="3" />
        <circle cx="90" cy="-34" r="8" fill="var(--accent)" stroke="var(--fg)" strokeWidth="3" />
      </g>
      <text
        x="400"
        y="330"
        textAnchor="middle"
        fontSize="170"
        style={tag}
        fill="var(--fg)"
        opacity="0.9"
        transform="translate(6 6)"
      >
        $10K
      </text>
      <text
        x="400"
        y="330"
        textAnchor="middle"
        fontSize="170"
        style={tag}
        fill="url(#tk-gold)"
        stroke="var(--fg)"
        strokeWidth="3"
      >
        $10K
      </text>
      <text x="400" y="395" textAnchor="middle" fontSize="30" fontWeight="800" letterSpacing="12" fill="var(--fg)">
        TOURNAMENT
      </text>
      <Sparkle x={180} y={130} s={1.6} />
      <Sparkle x={630} y={110} s={1.2} />
      <Sparkle x={650} y={330} s={1.8} />
      <Sparkle x={150} y={340} s={1} />
    </>
  );
}

function Pack({ x, rot, label, color }: { x: number; rot: number; label: string; color: string }) {
  return (
    <g transform={`translate(${x} 235) rotate(${rot})`}>
      <path
        d="M-85 -150 L-70 -165 L-55 -150 L-40 -165 L-25 -150 L-10 -165 L5 -150 L20 -165 L35 -150 L50 -165 L65 -150 L85 -165 L85 165 L65 150 L50 165 L35 150 L20 165 L5 150 L-10 165 L-25 150 L-40 165 L-55 150 L-70 165 L-85 150Z"
        fill={color}
        stroke="var(--fg)"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <path d="M-85 -60 L85 -110 L85 -70 L-85 -20Z" fill="#ffffff" opacity="0.18" />
      <rect x="-62" y="-20" width="124" height="90" rx="10" fill="var(--canvas)" stroke="var(--fg)" strokeWidth="4" />
      <text x="0" y="40" textAnchor="middle" fontSize="40" style={tag} fill="var(--fg)">
        {label}
      </text>
      <text x="0" y="120" textAnchor="middle" fontSize="16" fontWeight="800" letterSpacing="4" fill="#ffffff">
        BOOSTER
      </text>
    </g>
  );
}

function Boosters() {
  return (
    <>
      <Backdrop id="bp" />
      <g opacity="0.15" stroke="var(--fg)" strokeWidth="3">
        {Array.from({ length: 14 }, (_, i) => (
          <line key={i} x1={-100 + i * 70} y1="450" x2={100 + i * 70} y2="0" />
        ))}
      </g>
      <Pack x={300} rot={-10} label="PILL" color="var(--accent)" />
      <Pack x={500} rot={9} label="CASH" color="var(--slate)" />
      <g transform="translate(640 95) rotate(12)">
        <circle r="52" fill={GOLD} stroke="var(--fg)" strokeWidth="5" />
        <text y="13" textAnchor="middle" fontSize="36" style={tag} fill="var(--fg)">
          NEW
        </text>
      </g>
      <Sparkle x={160} y={110} s={1.5} />
      <Sparkle x={700} y={360} s={1.3} />
      <Sparkle x={130} y={370} s={1} color="var(--accent)" />
    </>
  );
}

function CardBack({ rot, dx }: { rot: number; dx: number }) {
  return (
    <g transform={`translate(${400 + dx} 400) rotate(${rot}) translate(0 -180)`}>
      <rect
        x="-80"
        y="-115"
        width="160"
        height="230"
        rx="14"
        fill="var(--surface)"
        stroke="var(--fg)"
        strokeWidth="5"
      />
      <rect x="-66" y="-101" width="132" height="202" rx="8" fill="var(--slate)" opacity="0.85" />
      <rect
        x="-66"
        y="-101"
        width="132"
        height="202"
        rx="8"
        fill="none"
        stroke={GOLD}
        strokeWidth="3"
        strokeDasharray="10 6"
      />
      <text
        x="0"
        y="28"
        textAnchor="middle"
        fontSize="80"
        style={tag}
        fill={GOLD_LIGHT}
        stroke="var(--fg)"
        strokeWidth="2"
      >
        ?
      </text>
    </g>
  );
}

function SampleCards() {
  return (
    <>
      <Backdrop id="sc" />
      <g opacity="0.12" fill="var(--fg)">
        {Array.from({ length: 60 }, (_, i) => (
          <circle key={i} cx={(i % 12) * 70 + 15} cy={Math.floor(i / 12) * 95 + 30} r="5" />
        ))}
      </g>
      {/* fan sits left of center, leaving room for the caption on the right */}
      <g transform="translate(-120 0)">
        <CardBack rot={-24} dx={-40} />
        <CardBack rot={-8} dx={-12} />
        <CardBack rot={8} dx={12} />
        {/* front card, face up */}
        <g transform="translate(440 400) rotate(24) translate(0 -180)">
          <rect
            x="-80"
            y="-115"
            width="160"
            height="230"
            rx="14"
            fill="var(--surface)"
            stroke="var(--fg)"
            strokeWidth="5"
          />
          <rect x="-66" y="-101" width="132" height="110" rx="6" fill="var(--accent)" opacity="0.85" />
          <path
            d="M-40 -20 L-46 -70 L-20 -48 L0 -80 L20 -48 L46 -70 L40 -20Z"
            fill={GOLD}
            stroke="var(--fg)"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <rect x="-66" y="22" width="132" height="12" rx="3" fill="var(--fg)" opacity="0.8" />
          <rect x="-66" y="44" width="100" height="8" rx="3" fill="var(--fg)" opacity="0.35" />
          <rect x="-66" y="60" width="118" height="8" rx="3" fill="var(--fg)" opacity="0.35" />
          <rect x="-66" y="76" width="80" height="8" rx="3" fill="var(--fg)" opacity="0.35" />
        </g>
      </g>
      <text x="560" y="200" fontSize="46" style={tag} fill="var(--fg)" transform="rotate(-8 560 200)">
        SNEAK
      </text>
      <text x="575" y="252" fontSize="46" style={tag} fill="var(--accent)" transform="rotate(-8 575 252)">
        PEEK
      </text>
      <Sparkle x={640} y={120} s={1.4} />
      <Sparkle x={160} y={120} s={1.1} />
    </>
  );
}

function PressRelease() {
  return (
    <>
      <Backdrop id="pr" />
      {/* newspaper */}
      <g transform="translate(300 225) rotate(-6)">
        <rect
          x="-190"
          y="-150"
          width="380"
          height="300"
          rx="6"
          fill="var(--canvas)"
          stroke="var(--fg)"
          strokeWidth="5"
        />
        <text x="0" y="-95" textAnchor="middle" fontSize="44" style={tag} fill="var(--fg)">
          THE DAILY HATE
        </text>
        <line x1="-170" y1="-78" x2="170" y2="-78" stroke="var(--fg)" strokeWidth="4" />
        <line x1="-170" y1="-70" x2="170" y2="-70" stroke="var(--fg)" strokeWidth="1.5" />
        <rect x="-170" y="-55" width="160" height="110" fill="var(--slate)" opacity="0.6" />
        <path d="M-150 35 L-110 -5 L-80 20 L-55 -15 L-30 35Z" fill="var(--fg)" opacity="0.4" />
        {[-50, -30, -10, 10, 30, 50].map((y) => (
          <rect key={y} x="10" y={y} width={y === 50 ? 110 : 160} height="8" rx="3" fill="var(--fg)" opacity="0.3" />
        ))}
        {[75, 95, 115].map((y) => (
          <rect key={y} x="-170" y={y} width={y === 115 ? 220 : 340} height="8" rx="3" fill="var(--fg)" opacity="0.3" />
        ))}
      </g>
      {/* microphone */}
      <g transform="translate(590 230) rotate(18)">
        <path d="M-30 70 L30 70 L18 200 L-18 200Z" fill="var(--fg)" />
        <rect x="-50" y="40" width="100" height="40" rx="8" fill="var(--accent)" stroke="var(--fg)" strokeWidth="5" />
        <text x="0" y="69" textAnchor="middle" fontSize="20" fontWeight="900" fill="var(--on-accent)">
          P&amp;H
        </text>
        <circle cy="-20" r="72" fill="var(--surface)" stroke="var(--fg)" strokeWidth="5" />
        <g stroke="var(--fg)" strokeWidth="2.5" opacity="0.5">
          {[-60, -40, -20, 0, 20, 40, 60].map((v) => (
            <g key={v}>
              <line x1={v} y1="-88" x2={v} y2="48" />
              <line x1="-68" y1={v - 20} x2="68" y2={v - 20} />
            </g>
          ))}
        </g>
      </g>
      <g fill="none" stroke={GOLD} strokeWidth="6" strokeLinecap="round">
        <path d="M690 120 Q720 150 700 190" />
        <path d="M715 95 Q765 150 735 215" />
      </g>
      <Sparkle x={110} y={60} s={1.2} />
      <Sparkle x={720} y={390} s={1.5} />
    </>
  );
}

const art: Record<string, () => React.JSX.Element> = {
  TenKTournament: Tournament,
  BoosterPacks: Boosters,
  SampleCards: SampleCards,
  PressRelease: PressRelease,
};

export default function AnnouncementArt({ anchor, className }: { anchor: string; className?: string }) {
  const Art = art[anchor];
  return (
    <svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" aria-hidden className={className}>
      {Art ? <Art /> : <Backdrop id={`fallback-${anchor}`} />}
    </svg>
  );
}
