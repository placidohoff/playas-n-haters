/**
 * Vector placeholder art for announcement slides, keyed by slide anchor.
 * Colors come from the theme tokens, so the art follows light/dark mode.
 * Replace with real artwork when it's available.
 */

const GOLD = "#d4a640";
const GOLD_LIGHT = "#f1d27a";
/** Fixed dark ink for printed-on-pack details, so they read the same in both themes */
const INK = "#1f1e22";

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

/** Serrated heat-seal edge: teeth along y0 pointing away from the pack body (dir = -1 up, 1 down). */
function crimpEdge(y0: number, dir: number) {
  const pts: string[] = [];
  for (let x = -90, i = 0; x <= 90; x += 7.5, i++) pts.push(`${x} ${i % 2 ? y0 + dir * 7 : y0}`);
  return pts.join(" L");
}

function PillArt() {
  return (
    <g transform="rotate(-35)">
      <path d="M-46 -17 A17 17 0 0 0 -46 17 L0 17 L0 -17Z" fill="#d9443a" stroke="var(--fg)" strokeWidth="4" />
      <path d="M46 -17 A17 17 0 0 1 46 17 L0 17 L0 -17Z" fill="#3d6fd1" stroke="var(--fg)" strokeWidth="4" />
      <rect x="-40" y="-11" width="30" height="5" rx="2.5" fill="#ffffff" opacity="0.5" />
      <rect x="8" y="-11" width="30" height="5" rx="2.5" fill="#ffffff" opacity="0.5" />
    </g>
  );
}

function CashArt() {
  return (
    <g>
      {[14, 7, 0].map((d) => (
        <g key={d} transform={`translate(${d - 7} ${d - 10}) rotate(-8)`}>
          <rect x="-40" y="-20" width="80" height="40" rx="4" fill="#6aa86a" stroke="var(--fg)" strokeWidth="3" />
          <rect x="-33" y="-13" width="66" height="26" rx="3" fill="none" stroke="#2f5e33" strokeWidth="2" />
          <circle r="10" fill="#c8e2c0" stroke="#2f5e33" strokeWidth="2" />
          <text y="6" textAnchor="middle" fontSize="16" fontWeight="900" fill="#2f5e33">
            $
          </text>
        </g>
      ))}
    </g>
  );
}

/** A trading-card booster pack: crimped foil wrapper, logo, art window, series name. */
function Pack({
  id,
  x,
  rot,
  series,
  color,
  art,
}: {
  id: string;
  x: number;
  rot: number;
  series: string;
  color: string;
  art: React.ReactNode;
}) {
  const ridges = Array.from({ length: 23 }, (_, i) => -84 + i * 7.6);
  return (
    <g transform={`translate(${x} 228) rotate(${rot})`}>
      <defs>
        <linearGradient id={`${id}-foil`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="38%" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="46%" stopColor="#ffffff" stopOpacity="0.45" />
          <stop offset="54%" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="70%" stopColor="#ffffff" stopOpacity="0.18" />
          <stop offset="76%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${id}-shade`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#000000" stopOpacity="0.28" />
          <stop offset="18%" stopColor="#000000" stopOpacity="0" />
          <stop offset="82%" stopColor="#000000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.28" />
        </linearGradient>
      </defs>

      {/* crimped seals, top and bottom */}
      <path
        d={`M${crimpEdge(-158, -1)} L90 -132 L-90 -132Z`}
        fill={color}
        stroke="var(--fg)"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d={`M${crimpEdge(158, 1)} L90 132 L-90 132Z`}
        fill={color}
        stroke="var(--fg)"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <g stroke="#000000" strokeOpacity="0.25" strokeWidth="2">
        {ridges.map((rx) => (
          <g key={rx}>
            <line x1={rx} y1="-156" x2={rx} y2="-134" />
            <line x1={rx} y1="134" x2={rx} y2="156" />
          </g>
        ))}
      </g>

      {/* pillowed body: sides bow out slightly like a sealed wrapper */}
      <path
        d="M-88 -132 Q-97 0 -88 132 L88 132 Q97 0 88 -132Z"
        fill={color}
        stroke="var(--fg)"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <path d="M-88 -132 Q-97 0 -88 132 L88 132 Q97 0 88 -132Z" fill={`url(#${id}-shade)`} />
      <path d="M-88 -132 Q-97 0 -88 132 L88 132 Q97 0 88 -132Z" fill={`url(#${id}-foil)`} />

      {/* tear notch */}
      <path d="M-91 -124 L-80 -119 L-91 -114Z" fill="var(--fg)" />

      {/* logo */}
      <text x="0" y="-100" textAnchor="middle" fontSize="21" style={tag} fill="#ffffff" stroke={INK} strokeWidth="1">
        PLAYAS&amp;HATERS
      </text>
      <text x="0" y="-80" textAnchor="middle" fontSize="10" fontWeight="800" letterSpacing="3" fill="#ffffff">
        TRADING CARD GAME
      </text>

      {/* art window */}
      <circle cy="-8" r="56" fill="var(--canvas)" stroke="var(--fg)" strokeWidth="4" />
      <circle cy="-8" r="48" fill="none" stroke={GOLD} strokeWidth="3" strokeDasharray="6 5" />
      <g transform="translate(0 -8)">{art}</g>

      {/* series banner */}
      <path d="M-84 62 L84 62 L76 78 L84 94 L-84 94 L-76 78Z" fill={INK} />
      <text x="0" y="86" textAnchor="middle" fontSize="19" style={tag} fill={GOLD_LIGHT}>
        {series}
      </text>
      <text x="0" y="118" textAnchor="middle" fontSize="11" fontWeight="800" letterSpacing="2" fill="#ffffff">
        BOOSTER · 10 CARDS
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
      <Pack id="bp-pill" x={295} rot={-9} series="MANOSPHERE" color="var(--accent)" art={<PillArt />} />
      <Pack id="bp-cash" x={515} rot={8} series="STIMULUS" color="var(--slate)" art={<CashArt />} />
      <g transform="translate(640 92) rotate(12)">
        <circle r="46" fill={GOLD} stroke="var(--fg)" strokeWidth="5" />
        <text y="12" textAnchor="middle" fontSize="32" style={tag} fill="var(--fg)">
          NEW
        </text>
      </g>
      <Sparkle x={160} y={110} s={1.5} />
      <Sparkle x={690} y={370} s={1.3} />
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
