import { cardParts } from "@/lib/rules";

const INK = "#1f1e22";
const FRAME = "#2f3f9e";
const FRAME_DARK = "#1c2770";

/** Numbered marker placed on the card, matching the legend. */
function Marker({ n, x, y }: { n: number; x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="15" fill="var(--accent)" stroke="#ffffff" strokeWidth="3" />
      <text y="5.5" textAnchor="middle" fontSize="16" fontWeight="900" fill="#ffffff">
        {n}
      </text>
    </g>
  );
}

/** Chrome rim, the artwork on the example card. */
function Rim() {
  const spokes = Array.from({ length: 5 }, (_, i) => i * 72);
  return (
    <g>
      <circle r="78" fill="#2a2a2e" />
      <circle r="66" fill="#c9ccd3" stroke="#8a8f99" strokeWidth="4" />
      {spokes.map((a) => (
        <path
          key={a}
          transform={`rotate(${a})`}
          d="M-9 -14 L-14 -60 Q0 -66 14 -60 L9 -14Z"
          fill="#eef0f4"
          stroke="#8a8f99"
          strokeWidth="2.5"
        />
      ))}
      <circle r="18" fill="#eef0f4" stroke="#8a8f99" strokeWidth="3" />
      <circle r="6" fill="#8a8f99" />
      <path d="M-50 -40 Q-30 -62 0 -66" fill="none" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" opacity="0.7" />
    </g>
  );
}

/**
 * Teaching diagram of a card, modeled on the printed cards: name, type gem,
 * artwork, effect, flavor text and credits, each with a numbered marker. The
 * legend is real text beside the card (below it on phones), so it stays
 * readable at any width instead of shrinking with the drawing.
 */
export default function CardDiagram() {
  return (
    <div className="grid items-center gap-8 md:grid-cols-[minmax(0,22rem)_1fr] md:gap-12">
      <svg
        viewBox="0 0 320 450"
        role="img"
        aria-label="Example card, Twenties, with numbered parts: 1 card name, 2 type gem, 3 artwork, 4 effect, 5 flavor text, 6 credits"
        className="mx-auto w-full max-w-xs drop-shadow-xl md:max-w-none"
      >
        {/* card body + blue frame */}
        <rect x="10" y="10" width="300" height="430" rx="16" fill={INK} />
        <rect x="20" y="20" width="280" height="410" rx="10" fill={FRAME} />
        <rect x="20" y="20" width="280" height="410" rx="10" fill="url(#cd-sheen)" />
        <defs>
          <linearGradient id="cd-sheen" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.18" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        {/* 1 name */}
        <text x="32" y="50" fontSize="22" fontWeight="800" fill="#ffffff" style={{ fontFamily: "Georgia, serif" }}>
          Twenties
        </text>
        {/* 2 type gem */}
        <circle cx="282" cy="43" r="10" fill={"#d4a640"} stroke="#ffffff" strokeWidth="2.5" />
        <circle cx="279" cy="40" r="3" fill="#ffffff" opacity="0.7" />

        {/* 3 artwork */}
        <rect x="32" y="62" width="256" height="200" fill="#5b6276" stroke={FRAME_DARK} strokeWidth="4" />
        <rect x="32" y="62" width="256" height="200" fill="url(#cd-art)" />
        <defs>
          <radialGradient id="cd-art" cx="50%" cy="45%" r="70%">
            <stop offset="0%" stopColor="#9aa3b8" />
            <stop offset="100%" stopColor="#3b4052" />
          </radialGradient>
        </defs>
        <g transform="translate(160 162)">
          <Rim />
        </g>

        {/* 4 effect + 5 flavor text box */}
        <rect x="32" y="272" width="256" height="122" fill="#f6f4ee" stroke={FRAME_DARK} strokeWidth="4" />
        <circle cx="46" cy="290" r="6" fill="#d4a640" />
        <text x="58" y="295" fontSize="16" fontWeight="800" fill={INK} style={{ fontFamily: "Georgia, serif" }}>
          Owner gains 3 points.
        </text>
        <text x="46" y="372" fontSize="14" fontStyle="italic" fill="#4a4852" style={{ fontFamily: "Georgia, serif" }}>
          Never ride on teenage rims.
        </text>

        {/* 6 credits */}
        <text x="34" y="417" fontSize="11" fontWeight="700" fill="#ffffff">
          Illus. Lorem Ipsum
        </text>
        <text x="286" y="417" textAnchor="end" fontSize="11" fontWeight="700" fill="#ffffff">
          © Playas &amp; Haters
        </text>

        {/* markers */}
        <Marker n={1} x={168} y={42} />
        <Marker n={2} x={250} y={43} />
        <Marker n={3} x={260} y={92} />
        <Marker n={4} x={262} y={290} />
        <Marker n={5} x={262} y={367} />
        <Marker n={6} x={160} y={413} />
      </svg>

      <ol className="flex flex-col gap-4">
        {cardParts.map((p) => (
          <li key={p.n} className="flex gap-4">
            <span
              aria-hidden
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent text-base font-black text-on-accent"
            >
              {p.n}
            </span>
            <div>
              <p className="font-bold text-fg">{p.name}</p>
              <p className="text-sm leading-relaxed text-muted">{p.detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
