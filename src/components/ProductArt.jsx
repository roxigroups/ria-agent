const waveBars = (x, y, count, step, extraClass = "") => (
  <g className={`wave ${extraClass}`}>
    {Array.from({ length: count }, (_, idx) => (
      <rect
        key={idx}
        x={x + idx * 9}
        y={y - 20}
        width={5}
        height={40}
        rx={2.5}
        style={{ animationDelay: `${-((idx * step) % 11) / 8}s` }}
      />
    ))}
  </g>
);

const svgText = (x, y, label, className = "tx") => (
  <text x={x} y={y} className={className}>
    {label}
  </text>
);

const PRODUCT_ARTS = {
  marketing: (
    <>
      {[0, 1, 2, 3, 4, 5].map((idx) => (
        <g
          key={idx}
          className="lead"
          style={{
            animationDelay: `${-idx * 1.1}s`,
            "--y": `${-74 + idx * 29}px`,
          }}
        >
          <circle r="9" />
          <path d="M-4 5a4 4 0 0 1 8 0M0-3v.01" />
        </g>
      ))}
      <circle cx="205" cy="110" r="34" className="core" />
      <circle cx="205" cy="110" r="34" className="ping" />
      <path d="M193 103v14h6l12 8V95l-12 8h-6Z" className="ink" />
      <path d="M240 110H300" className="beam" />
      <g className="pop">
        <rect x="298" y="84" width="92" height="52" rx="14" className="card" />
        {svgText(312, 106, "Qualified", "tx b")}
        {svgText(312, 124, "Visit Thursday")}
      </g>
    </>
  ),
  collection: (
    <>
      <rect x="28" y="34" width="168" height="152" rx="16" className="card" />
      {[0, 1, 2, 3].map((row) =>
        [0, 1, 2, 3, 4].map((col) => (
          <rect
            key={`${row}${col}`}
            x={44 + col * 29}
            y={62 + row * 29}
            width="21"
            height="21"
            rx="6"
            className={row === 2 && col === 4 ? "day hit" : "day"}
          />
        )),
      )}
      {svgText(44, 53, "December", "tx b")}
      <path d="M182 130C226 130 220 88 254 88" className="beam" />
      <g className="pop">
        <rect
          x="250"
          y="58"
          width="130"
          height="60"
          rx="16"
          className="card lit"
        />
        {svgText(266, 82, "Promise to pay", "tx b")}
        {svgText(266, 102, "₹18,400, Friday")}
      </g>
      <circle cx="356" cy="150" r="20" className="core ok" />
      <path d="m347 150 6 6 12-13" className="tick" />
    </>
  ),
  ordering: (
    <>
      {waveBars(26, 110, 12, 5)}
      <path d="M140 110H186" className="beam" />
      {[
        ["Engine oil 900 ml", "40"],
        ["Brake shoe 100cc", "10"],
        ["Order confirmed", "✓"],
      ].map(([label, qty], idx) => (
        <g
          key={label}
          className="row"
          style={{ animationDelay: `${idx * 0.9}s` }}
        >
          <rect
            x="190"
            y={46 + idx * 46}
            width="194"
            height="38"
            rx="12"
            className={idx === 2 ? "card lit" : "card"}
          />
          {svgText(206, 70 + idx * 46, label, idx === 2 ? "tx b" : "tx")}
          <text
            x="368"
            y={70 + idx * 46}
            textAnchor="end"
            className="tx b"
          >
            {qty}
          </text>
        </g>
      ))}
    </>
  ),
  distribution: (
    <>
      {[
        [70, 50],
        [60, 150],
        [140, 190],
        [340, 48],
        [366, 140],
        [280, 190],
        [200, 26],
        [130, 92],
        [282, 98],
      ].map(([x, y], idx) => (
        <g key={idx}>
          <path
            d={`M205 112Q${(x + 205) / 2 + 14} ${(y + 112) / 2 - 16} ${x} ${y}`}
            className="beam"
            style={{ animationDelay: `${-idx * 0.4}s` }}
          />
          <circle
            cx={x}
            cy={y}
            r={idx === 4 ? 12 : 8}
            className={idx === 4 ? "dot warn" : "dot"}
          />
        </g>
      ))}
      <circle cx="205" cy="112" r="28" className="core" />
      <circle cx="205" cy="112" r="28" className="ping" />
    </>
  ),
  chitfund: (
    <>
      <g className="spin">
        {Array.from({ length: 12 }, (_, idx) => {
          const angle = (idx / 12) * 6.283;
          return (
            <circle
              key={idx}
              cx={Math.round(205 + 78 * Math.cos(angle))}
              cy={Math.round(110 + 78 * Math.sin(angle))}
              r="11"
              className={idx === 2 ? "dot warn" : idx % 3 ? "dot" : "dot t"}
            />
          );
        })}
        <circle cx="205" cy="110" r="78" className="orbit" />
      </g>
      <circle cx="205" cy="110" r="36" className="core gold" />
      <path
        d="M193 97h24M193 106h24M194 97c17 0 17 16 0 16l15 13"
        className="tick dk"
      />
    </>
  ),
  institutional: (
    <>
      <path d="M40 78 116 44l76 34-76 34Z" className="cap" />
      <path d="M72 94v34c22 18 66 18 88 0V94" className="cap2" />
      <path d="M192 78v44" className="tick" />
      <g className="row">
        <rect x="214" y="36" width="168" height="38" rx="18" className="card" />
        {svgText(232, 60, "Is Saturday possible?")}
      </g>
      <g className="row" style={{ animationDelay: ".9s" }}>
        <rect
          x="196"
          y="86"
          width="168"
          height="38"
          rx="18"
          className="card lit"
        />
        {svgText(214, 110, "Yes, 10:30 is open")}
      </g>
      <g className="row" style={{ animationDelay: "1.8s" }}>
        <rect x="214" y="136" width="168" height="38" rx="18" className="card" />
        {svgText(232, 160, "Campus visit booked", "tx b")}
      </g>
    </>
  ),
  banking: (
    <>
      <path
        d="M205 22 282 50v54c0 46-34 76-77 92-43-16-77-46-77-92V50Z"
        className="shield"
      />
      <path d="M128 104h154" className="scan" />
      <path
        d="M165 92l40-20 40 20ZM171 136h68M178 98v30M196 98v30M214 98v30M232 98v30"
        className="tick"
      />
      {[
        ["Approved script", 24, 70],
        ["Person in charge", 292, 70],
        ["Reviewed", 46, 160],
        ["Recorded", 300, 160],
      ].map(([label, x, y], idx) => (
        <g
          key={String(label)}
          className="fade"
          style={{ animationDelay: `${idx * 0.7}s` }}
        >
          {svgText(Number(x), Number(y), String(label))}
        </g>
      ))}
    </>
  ),
};

export function ProductArt({ slug }) {
  return (
    <svg className="art" viewBox="0 0 410 220" aria-hidden="true">
      {PRODUCT_ARTS[slug.split("-")[0]]}
    </svg>
  );
}
