/**
 * Vector placeholder art for banner slides (announcements, about, news) and store
 * products, keyed by slide anchor / product id.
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

/* ---------- About section ---------- */

/** A face-up card in a fan: colored art panel with an icon, plus a name strip. */
function FaceCard({
  rot,
  dx,
  color,
  name,
  children,
}: {
  rot: number;
  dx: number;
  color: string;
  name: string;
  children: React.ReactNode;
}) {
  return (
    <g transform={`translate(${400 + dx} 440) rotate(${rot}) translate(0 -205)`}>
      <rect x="-80" y="-115" width="160" height="230" rx="14" fill="var(--surface)" stroke="var(--fg)" strokeWidth="5" />
      <rect x="-66" y="-101" width="132" height="120" rx="6" fill={color} opacity="0.9" />
      <g transform="translate(0 -41)">{children}</g>
      <rect x="-66" y="30" width="132" height="26" rx="4" fill={INK} />
      <text x="0" y="50" textAnchor="middle" fontSize="18" style={tag} fill={GOLD_LIGHT}>
        {name}
      </text>
      <rect x="-66" y="66" width="110" height="8" rx="3" fill="var(--fg)" opacity="0.35" />
      <rect x="-66" y="82" width="124" height="8" rx="3" fill="var(--fg)" opacity="0.35" />
    </g>
  );
}

function ChainIcon() {
  const links = Array.from({ length: 9 }, (_, i) => {
    const t = (i / 8) * Math.PI;
    return { x: -44 * Math.cos(t), y: -34 + 40 * Math.sin(t), a: (t * 180) / Math.PI - 90 };
  });
  return (
    <g>
      {links.map((l, i) => (
        <ellipse
          key={i}
          cx={l.x}
          cy={l.y}
          rx="9"
          ry="5.5"
          fill="none"
          stroke={GOLD_LIGHT}
          strokeWidth="4"
          transform={`rotate(${l.a} ${l.x} ${l.y})`}
        />
      ))}
      <circle cy="22" r="20" fill={GOLD} stroke={INK} strokeWidth="3" />
      <text y="30" textAnchor="middle" fontSize="24" fontWeight="900" fill={INK}>
        $
      </text>
    </g>
  );
}

function CarIcon() {
  return (
    <g transform="translate(0 6)">
      <path
        d="M-56 12 L-56 -4 L-34 -9 L-20 -30 L24 -30 L40 -9 L56 -5 L56 12Z"
        fill={GOLD_LIGHT}
        stroke={INK}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path d="M-14 -24 L-2 -24 L-2 -10 L-26 -10Z M6 -24 L20 -24 L31 -10 L6 -10Z" fill={INK} opacity="0.75" />
      <circle cx="-30" cy="14" r="12" fill={INK} />
      <circle cx="30" cy="14" r="12" fill={INK} />
      <circle cx="-30" cy="14" r="5" fill={GOLD} />
      <circle cx="30" cy="14" r="5" fill={GOLD} />
    </g>
  );
}

/** Head-and-shoulders silhouette, centered on the shoulders' base. */
function Bust({ color, s = 1 }: { color: string; s?: number }) {
  return (
    <g transform={`scale(${s})`}>
      <path d="M-70 60 Q-70 -6 0 -6 Q70 -6 70 60Z" fill={color} stroke="var(--fg)" strokeWidth="5" strokeLinejoin="round" />
      <circle cy="-48" r="36" fill={color} stroke="var(--fg)" strokeWidth="5" />
    </g>
  );
}

function TheGame() {
  return (
    <>
      <Backdrop id="ov" />
      <g opacity="0.12" stroke="var(--fg)" strokeWidth="3" fill="none">
        {[90, 150, 210, 270].map((r) => (
          <circle key={r} cx="400" cy="240" r={r} />
        ))}
      </g>
      <FaceCard rot={-20} dx={-70} color="var(--slate)" name="ICE">
        <ChainIcon />
      </FaceCard>
      <FaceCard rot={20} dx={70} color="var(--accent)" name="HOMEY">
        <g transform="translate(0 4)">
          <Bust color={GOLD_LIGHT} s={0.62} />
        </g>
      </FaceCard>
      <FaceCard rot={0} dx={0} color={GOLD} name="WHIP">
        <CarIcon />
      </FaceCard>
      <Sparkle x={170} y={110} s={1.5} />
      <Sparkle x={640} y={100} s={1.2} />
      <Sparkle x={660} y={360} s={1.1} color="var(--accent)" />
      <Sparkle x={140} y={350} s={1} />
    </>
  );
}

/** Starter deck: a thick stack of card backs, centered on the origin (170×240). */
function Deck({ color = "var(--slate)", label = "STARTER DECK" }: { color?: string; label?: string }) {
  return (
    <g>
      {[24, 18, 12, 6].map((d) => (
        <rect
          key={d}
          x={-85 + d}
          y={-120 + d}
          width="170"
          height="240"
          rx="14"
          fill="var(--surface)"
          stroke="var(--fg)"
          strokeWidth="4"
        />
      ))}
      <rect x="-85" y="-120" width="170" height="240" rx="14" fill="var(--surface)" stroke="var(--fg)" strokeWidth="5" />
      <rect x="-71" y="-106" width="142" height="212" rx="8" fill={color} opacity="0.85" />
      <rect
        x="-71"
        y="-106"
        width="142"
        height="212"
        rx="8"
        fill="none"
        stroke={GOLD}
        strokeWidth="3"
        strokeDasharray="10 6"
      />
      <text x="0" y="30" textAnchor="middle" fontSize="96" style={tag} fill={GOLD_LIGHT} stroke="var(--fg)" strokeWidth="2">
        50
      </text>
      <rect x="-60" y="56" width="120" height="28" rx="4" fill={INK} />
      <text x="0" y="76" textAnchor="middle" fontSize="15" fontWeight="900" letterSpacing="2" fill="#ffffff">
        {label}
      </text>
    </g>
  );
}

function BuildDeck() {
  return (
    <>
      <Backdrop id="dc" />
      <g opacity="0.12" fill="var(--fg)">
        {Array.from({ length: 60 }, (_, i) => (
          <circle key={i} cx={(i % 12) * 70 + 15} cy={Math.floor(i / 12) * 95 + 30} r="5" />
        ))}
      </g>
      {/* starter deck: a thick stack of card backs */}
      <g transform="translate(250 235) rotate(-6)">
        <Deck />
      </g>
      {/* plus */}
      <g transform="translate(412 228)">
        <circle r="30" fill={GOLD} stroke="var(--fg)" strokeWidth="5" />
        <path d="M-14 0 H14 M0 -14 V14" stroke="var(--fg)" strokeWidth="7" strokeLinecap="round" />
      </g>
      {/* booster to customize with, a little smaller than the deck */}
      <g transform="translate(570 228) scale(0.82) translate(-570 -228)">
        <Pack id="dc-pack" x={570} rot={8} series="CUSTOMIZE" color="var(--accent)" art={<CashArt />} />
      </g>
      <Sparkle x={130} y={90} s={1.3} />
      <Sparkle x={700} y={80} s={1.2} color="var(--accent)" />
      <Sparkle x={700} y={380} s={1.4} />
    </>
  );
}

function Teams() {
  return (
    <>
      <Backdrop id="tm" />
      <g opacity="0.15" stroke="var(--fg)" strokeWidth="3">
        {Array.from({ length: 14 }, (_, i) => (
          <line key={i} x1={-100 + i * 70} y1="450" x2={100 + i * 70} y2="0" />
        ))}
      </g>
      {/* the crew, shoulder to shoulder */}
      {/* kept above y≈380 so the edge fade doesn't swallow the table */}
      <g transform="translate(305 278)">
        <Bust color="var(--slate)" s={1.1} />
      </g>
      <g transform="translate(495 278)">
        <Bust color="var(--accent)" s={1.1} />
      </g>
      {/* table edge with a few cards laid down */}
      <path
        d="M70 450 L70 356 Q400 300 730 356 L730 450Z"
        fill="var(--surface)"
        stroke="var(--fg)"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      {[-105, -35, 35, 105].map((dx, i) => (
        <rect
          key={dx}
          x={400 + dx - 22}
          y="326"
          width="44"
          height="62"
          rx="6"
          fill={i % 2 ? "var(--accent)" : "var(--slate)"}
          stroke="var(--fg)"
          strokeWidth="3"
          transform={`rotate(${dx / 7} ${400 + dx} 357)`}
        />
      ))}
      <text x="400" y="118" textAnchor="middle" fontSize="92" style={tag} fill="var(--fg)" transform="translate(5 5)">
        2 VS 2
      </text>
      <text x="400" y="118" textAnchor="middle" fontSize="92" style={tag} fill="url(#tm-gold)" stroke="var(--fg)" strokeWidth="3">
        2 VS 2
      </text>
      <Sparkle x={150} y={120} s={1.4} />
      <Sparkle x={660} y={150} s={1.2} color="var(--accent)" />
      <Sparkle x={170} y={300} s={1} />
    </>
  );
}

/* ---------- News section ---------- */

/** Laptop with a playing card on screen, centered on the screen's middle. */
function Laptop({ id }: { id: string }) {
  return (
    <g>
      <rect x="-170" y="-115" width="340" height="215" rx="14" fill={INK} stroke="var(--fg)" strokeWidth="5" />
      <rect x="-154" y="-99" width="308" height="183" rx="6" fill="var(--slate)" opacity="0.9" />
      {/* the online table: two cards facing off */}
      <g transform="translate(-58 -8) rotate(-8)">
        <rect x="-40" y="-58" width="80" height="116" rx="8" fill="var(--surface)" stroke={INK} strokeWidth="3" />
        <rect x="-32" y="-50" width="64" height="58" rx="4" fill="var(--accent)" />
        <g transform="translate(0 -21) scale(0.55)">
          <CarIcon />
        </g>
        <rect x="-32" y="16" width="64" height="12" rx="3" fill={INK} />
      </g>
      <g transform="translate(58 -8) rotate(8)">
        <rect x="-40" y="-58" width="80" height="116" rx="8" fill="var(--surface)" stroke={INK} strokeWidth="3" />
        <rect x="-32" y="-50" width="64" height="58" rx="4" fill={GOLD} />
        <g transform="translate(0 -24) scale(0.5)">
          <ChainIcon />
        </g>
        <rect x="-32" y="16" width="64" height="12" rx="3" fill={INK} />
      </g>
      <text x="0" y="4" textAnchor="middle" fontSize="30" style={tag} fill={`url(#${id}-gold)`} stroke={INK} strokeWidth="1.5">
        VS
      </text>
      <path d="M-210 100 L210 100 L190 124 L-190 124Z" fill="var(--surface)" stroke="var(--fg)" strokeWidth="5" strokeLinejoin="round" />
      <rect x="-30" y="100" width="60" height="8" rx="3" fill="var(--fg)" opacity="0.4" />
    </g>
  );
}

function Crowdfund() {
  return (
    <>
      <Backdrop id="ks" />
      <g transform="translate(400 250)" opacity="0.14">
        {Array.from({ length: 24 }, (_, i) => (
          <path key={i} d="M0 0 L-18 -420 L18 -420Z" fill="var(--fg)" transform={`rotate(${i * 15})`} />
        ))}
      </g>
      <g transform="translate(400 170)">
        <Laptop id="ks" />
      </g>
      {/* the backers, crowding in front of the screen; kept above the bottom fade */}
      {[
        { x: 215, c: "var(--accent)", s: 0.7 },
        { x: 585, c: "var(--slate)", s: 0.7 },
        { x: 300, c: GOLD_LIGHT, s: 0.8 },
        { x: 500, c: "var(--accent)", s: 0.8 },
        { x: 400, c: "var(--slate)", s: 0.9 },
      ].map((b) => (
        <g key={b.x} transform={`translate(${b.x} ${b.s === 0.9 ? 372 : b.s === 0.8 ? 362 : 352})`}>
          <Bust color={b.c} s={b.s} />
        </g>
      ))}
      {/* "back it" stamp */}
      <g transform="translate(640 80) rotate(14)">
        <circle r="54" fill={GOLD} stroke="var(--fg)" strokeWidth="5" />
        <circle r="44" fill="none" stroke={INK} strokeWidth="2" strokeDasharray="6 5" />
        <text y="-4" textAnchor="middle" fontSize="26" style={tag} fill={INK}>
          BACK
        </text>
        <text y="24" textAnchor="middle" fontSize="26" style={tag} fill={INK}>
          IT!
        </text>
      </g>
      <Sparkle x={150} y={80} s={1.5} />
      <Sparkle x={130} y={260} s={1} color="var(--accent)" />
      <Sparkle x={690} y={250} s={1.2} />
    </>
  );
}

function GoingOnline() {
  return (
    <>
      <Backdrop id="go" />
      <g opacity="0.12" fill="var(--fg)">
        {Array.from({ length: 60 }, (_, i) => (
          <circle key={i} cx={(i % 12) * 70 + 15} cy={Math.floor(i / 12) * 95 + 30} r="5" />
        ))}
      </g>
      <g transform="translate(400 205) scale(0.95)">
        <Laptop id="go" />
      </g>
      {/* signal arcs */}
      <g fill="none" stroke={GOLD} strokeWidth="7" strokeLinecap="round">
        <path d="M640 120 Q670 90 700 120" />
        <path d="M620 98 Q670 50 720 98" />
        <circle cx="670" cy="140" r="8" fill={GOLD} stroke="none" />
      </g>
      <Sparkle x={140} y={100} s={1.4} />
      <Sparkle x={680} y={360} s={1.2} color="var(--accent)" />
    </>
  );
}

/* ---------- Products ---------- */

/** "PRE-ORDER" stamp for boosters that haven't shipped yet. */
function PreorderStamp() {
  return (
    <g transform="translate(640 96) rotate(14)">
      <circle r="58" fill={GOLD} stroke="var(--fg)" strokeWidth="5" />
      <circle r="47" fill="none" stroke={INK} strokeWidth="2" strokeDasharray="6 5" />
      <text y="-4" textAnchor="middle" fontSize="24" style={tag} fill={INK}>
        PRE-
      </text>
      <text y="24" textAnchor="middle" fontSize="24" style={tag} fill={INK}>
        ORDER
      </text>
    </g>
  );
}

/** Sleeve: a colored card-sized pouch with an open top edge. */
function Sleeve({ color, rot, dx }: { color: string; rot: number; dx: number }) {
  return (
    <g transform={`translate(${400 + dx} 430) rotate(${rot}) translate(0 -200)`}>
      <rect x="-78" y="-112" width="156" height="224" rx="12" fill={color} stroke="var(--fg)" strokeWidth="5" />
      <rect x="-66" y="-100" width="132" height="200" rx="8" fill="#ffffff" opacity="0.12" />
      <path d="M-78 -86 Q0 -70 78 -86" fill="none" stroke="var(--fg)" strokeWidth="3" opacity="0.5" />
      <path d="M-50 -60 L-20 -90" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" opacity="0.35" />
    </g>
  );
}

/** Retail box in a simple 3/4 view (front, top, right side), centered on the front face. */
function Box({
  w,
  h,
  d = 46,
  color,
  children,
}: {
  w: number;
  h: number;
  d?: number;
  color: string;
  children?: React.ReactNode;
}) {
  const x = -w / 2;
  const y = -h / 2;
  const lift = d * 0.6;
  const top = `M${x} ${y} L${x + d} ${y - lift} L${x + w + d} ${y - lift} L${x + w} ${y}Z`;
  const side = `M${x + w} ${y} L${x + w + d} ${y - lift} L${x + w + d} ${y + h - lift} L${x + w} ${y + h}Z`;
  return (
    <g>
      <path d={top} fill={color} stroke="var(--fg)" strokeWidth="5" strokeLinejoin="round" />
      <path d={top} fill="#ffffff" opacity="0.25" />
      <path d={side} fill={color} stroke="var(--fg)" strokeWidth="5" strokeLinejoin="round" />
      <path d={side} fill="#000000" opacity="0.25" />
      <rect x={x} y={y} width={w} height={h} fill={color} stroke="var(--fg)" strokeWidth="5" strokeLinejoin="round" />
      {children}
    </g>
  );
}

function Stripes() {
  return (
    <g opacity="0.15" stroke="var(--fg)" strokeWidth="3">
      {Array.from({ length: 14 }, (_, i) => (
        <line key={i} x1={-100 + i * 70} y1="450" x2={100 + i * 70} y2="0" />
      ))}
    </g>
  );
}

/** Small face-up card for the Challenge Box's "versus" panel. */
function MiniCard({ x, rot, color, children }: { x: number; rot: number; color: string; children: React.ReactNode }) {
  return (
    <g transform={`translate(${x} 20) rotate(${rot})`}>
      <rect x="-30" y="-42" width="60" height="84" rx="7" fill="#ffffff" stroke={INK} strokeWidth="3" />
      <rect x="-24" y="-36" width="48" height="44" rx="4" fill={color} />
      <g transform="translate(0 -14)">{children}</g>
      <rect x="-24" y="14" width="48" height="9" rx="2" fill={INK} />
      <rect x="-24" y="28" width="36" height="5" rx="2" fill={INK} opacity="0.35" />
    </g>
  );
}

/** 12-point burst, e.g. behind "VS". */
function Burst({ r, inner, fill }: { r: number; inner: number; fill: string }) {
  const pts = Array.from({ length: 24 }, (_, i) => {
    const a = (i * Math.PI) / 12 - Math.PI / 2;
    const rr = i % 2 ? inner : r;
    return `${(rr * Math.cos(a)).toFixed(1)} ${(rr * Math.sin(a)).toFixed(1)}`;
  });
  return <path d={`M${pts.join(" L")}Z`} fill={fill} stroke={INK} strokeWidth="3" strokeLinejoin="round" />;
}

function ChallengeBoxArt() {
  return (
    <>
      <Backdrop id="cb" />
      <Stripes />

      {/* the box: dark retail box with a split "versus" front */}
      <g transform="translate(300 252)">
        <Box w={340} h={240} color={INK}>
          <text x="0" y="-92" textAnchor="middle" fontSize="18" style={tag} fill="#ffffff">
            PLAYAS&amp;HATERS
          </text>
          <text x="0" y="-48" textAnchor="middle" fontSize="46" style={tag} fill="url(#cb-gold)" stroke="#000000" strokeWidth="1">
            CHALLENGE
          </text>

          {/* versus panel: blue side vs red side, split on a diagonal */}
          <path d="M-150 -32 L14 -32 L-14 76 L-150 76Z" fill="#3d6fd1" />
          <path d="M14 -32 L150 -32 L150 76 L-14 76Z" fill="#d9443a" />
          <rect x="-150" y="-32" width="300" height="108" fill="none" stroke={GOLD} strokeWidth="3" />
          <MiniCard x={-82} rot={-10} color={GOLD}>
            <g transform="scale(0.36)">
              <ChainIcon />
            </g>
          </MiniCard>
          <MiniCard x={82} rot={10} color={GOLD_LIGHT}>
            <g transform="scale(0.38)">
              <CarIcon />
            </g>
          </MiniCard>
          <g transform="translate(0 22)">
            <Burst r={36} inner={24} fill={GOLD} />
            <text y="10" textAnchor="middle" fontSize="28" style={tag} fill={INK}>
              VS
            </text>
          </g>

          <rect x="-150" y="86" width="300" height="24" rx="3" fill={GOLD} />
          <text x="0" y="103" textAnchor="middle" fontSize="13" fontWeight="900" letterSpacing="1.5" fill={INK}>
            2 DECKS + 2 SLEEVE SETS
          </text>
        </Box>
      </g>

      {/* what's inside: two sleeved starter decks, one blue, one red */}
      <g transform="translate(580 278) rotate(-7) scale(0.55)">
        <Deck color="#3d6fd1" />
      </g>
      <g transform="translate(640 288) rotate(8) scale(0.55)">
        <Deck color="#d9443a" />
      </g>

      <Sparkle x={560} y={110} s={1.4} />
      <Sparkle x={150} y={110} s={1.1} color="var(--accent)" />
      <Sparkle x={660} y={170} s={0.9} color="var(--slate)" />
    </>
  );
}

function DisplayBoxArt() {
  const packs = Array.from({ length: 6 }, (_, i) => -150 + i * 60);
  return (
    <>
      <Backdrop id="db" />
      <g opacity="0.12" fill="var(--fg)">
        {Array.from({ length: 60 }, (_, i) => (
          <circle key={i} cx={(i % 12) * 70 + 15} cy={Math.floor(i / 12) * 95 + 30} r="5" />
        ))}
      </g>
      <g transform="translate(385 285)">
        {/* pack tops sticking up out of the open tray */}
        {packs.map((x, i) => (
          <g key={x} transform={`translate(${x} -95)`}>
            <path
              d="M-26 0 L-26 -54 L-20 -62 L-14 -54 L-8 -62 L-2 -54 L4 -62 L10 -54 L16 -62 L22 -54 L26 -62 L26 0Z"
              fill={i % 2 ? "var(--slate)" : "var(--accent)"}
              stroke="var(--fg)"
              strokeWidth="4"
              strokeLinejoin="round"
            />
            <path d="M-22 -36 L22 -36" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="3" />
          </g>
        ))}
        <Box w={380} h={190} color={GOLD}>
          <rect x="-160" y="-50" width="320" height="58" rx="6" fill={INK} />
          <text x="0" y="-8" textAnchor="middle" fontSize="38" style={tag} fill={GOLD_LIGHT}>
            DISPLAY BOX
          </text>
          <text x="0" y="56" textAnchor="middle" fontSize="22" fontWeight="900" letterSpacing="4" fill={INK}>
            24 PACKS
          </text>
        </Box>
      </g>
      <Sparkle x={120} y={100} s={1.4} color="var(--accent)" />
      <Sparkle x={700} y={110} s={1.2} />
    </>
  );
}

function StarterDeckArt() {
  return (
    <>
      <Backdrop id="sd" />
      <g transform="translate(400 250)" opacity="0.14">
        {Array.from({ length: 24 }, (_, i) => (
          <path key={i} d="M0 0 L-18 -420 L18 -420Z" fill="var(--fg)" transform={`rotate(${i * 15})`} />
        ))}
      </g>
      <g transform="translate(400 230) rotate(-5)">
        <Deck />
      </g>
      <Sparkle x={210} y={110} s={1.5} />
      <Sparkle x={610} y={330} s={1.3} color="var(--accent)" />
      <Sparkle x={600} y={100} s={1} />
    </>
  );
}

function SleevesArt() {
  return (
    <>
      <Backdrop id="sl" />
      <g opacity="0.12" stroke="var(--fg)" strokeWidth="3" fill="none">
        {[90, 150, 210, 270].map((r) => (
          <circle key={r} cx="400" cy="240" r={r} />
        ))}
      </g>
      <Sleeve color="#3d6fd1" rot={-28} dx={-120} />
      <Sleeve color="#6aa86a" rot={-14} dx={-60} />
      <Sleeve color="#d9443a" rot={28} dx={120} />
      <Sleeve color="#8a5bd1" rot={14} dx={60} />
      <Sleeve color={GOLD} rot={0} dx={0} />
      <g transform="translate(615 110) rotate(12)">
        <circle r="44" fill={INK} stroke="var(--fg)" strokeWidth="4" />
        <text y="9" textAnchor="middle" fontSize="26" style={tag} fill={GOLD_LIGHT}>
          60 CT
        </text>
      </g>
      <Sparkle x={140} y={90} s={1.3} />
    </>
  );
}

function ManosphereArt() {
  return (
    <>
      <Backdrop id="mb" />
      <Stripes />
      <Pack id="mb-pack" x={400} rot={-6} series="MANOSPHERE" color="var(--accent)" art={<PillArt />} />
      <PreorderStamp />
      <Sparkle x={170} y={110} s={1.5} />
      <Sparkle x={200} y={360} s={1.1} color="var(--slate)" />
    </>
  );
}

function StimulusArt() {
  return (
    <>
      <Backdrop id="sb" />
      <Stripes />
      <Pack id="sb-pack" x={400} rot={6} series="STIMULUS" color="var(--slate)" art={<CashArt />} />
      <PreorderStamp />
      <Sparkle x={170} y={110} s={1.5} />
      <Sparkle x={200} y={360} s={1.1} color="var(--accent)" />
    </>
  );
}

const art: Record<string, () => React.JSX.Element> = {
  // Announcements
  TenKTournament: Tournament,
  BoosterPacks: Boosters,
  SampleCards: SampleCards,
  PressRelease: PressRelease,
  // About
  Overview: TheGame,
  DeckConstruction: BuildDeck,
  TeamRules: Teams,
  // News
  Kickstarter: Crowdfund,
  OnlineVersion: GoingOnline,
  // Products
  ChallengeBox: ChallengeBoxArt,
  DisplayBox: DisplayBoxArt,
  StarterDeck: StarterDeckArt,
  Sleeves: SleevesArt,
  ManosphereBooster: ManosphereArt,
  StimulusBooster: StimulusArt,
};

export default function BannerArt({ anchor, className }: { anchor: string; className?: string }) {
  const Art = art[anchor];
  return (
    <svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" aria-hidden className={className}>
      {Art ? <Art /> : <Backdrop id={`fallback-${anchor}`} />}
    </svg>
  );
}
