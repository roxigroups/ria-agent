const NAVY = "#2b4bc4";
const BLUE = "#3f7dff";
const ICE = "#a9c6ff";
const TEAL = "#00cfc0";
const WHITE = "#fff";
const GOLD = "#e0b04a";

const rect = (x, y, width, height, fill, rx = 0) => (
  <rect
    key={`${x},${y},${width},${fill}`}
    x={x}
    y={y}
    width={width}
    height={height}
    fill={fill}
    rx={rx}
  />
);

const circle = (cx, cy, r, fill) => (
  <circle key={`${cx},${cy},${r}`} cx={cx} cy={cy} r={r} fill={fill} />
);

const SCENES = {
  warehouse: (
    <>
      {rect(30, 40, 8, 150, NAVY)}
      {rect(150, 40, 8, 150, NAVY)}
      {rect(270, 40, 8, 150, NAVY)}
      {[85, 135, 184].map((y) => rect(30, y, 248, 6, NAVY))}
      {rect(48, 55, 36, 30, BLUE)}
      {rect(90, 62, 26, 23, ICE)}
      {rect(172, 50, 44, 35, TEAL)}
      {rect(222, 60, 30, 25, BLUE)}
      {rect(46, 102, 46, 33, ICE)}
      {rect(100, 108, 34, 27, GOLD)}
      {rect(170, 100, 30, 35, BLUE)}
      {rect(208, 106, 48, 29, ICE)}
      {rect(52, 152, 34, 32, TEAL)}
      {rect(94, 158, 42, 26, BLUE)}
      {rect(176, 150, 70, 34, NAVY)}
      {rect(176, 162, 70, 4, ICE)}
    </>
  ),
  shop: (
    <>
      {rect(50, 70, 220, 120, WHITE)}
      {rect(50, 70, 220, 120, "#cfe0ff")}
      {[0, 1, 2, 3, 4, 5].map((idx) => (
        <path
          key={idx}
          d={`M${44 + idx * 39} 44h39v30a19.5 14 0 0 1-39 0Z`}
          fill={idx % 2 ? WHITE : BLUE}
        />
      ))}
      {rect(44, 36, 234, 12, NAVY)}
      {rect(70, 106, 90, 54, NAVY)}
      {rect(78, 112, 20, 42, TEAL)}
      {rect(102, 124, 16, 30, GOLD)}
      {rect(122, 116, 28, 38, ICE)}
      {rect(190, 102, 54, 88, NAVY)}
      {circle(236, 148, 4, GOLD)}
      {rect(30, 188, 260, 4, NAVY)}
    </>
  ),
  ledger: (
    <>
      <path key="p" d="M60 36h130l30 30v124H60Z" fill="#dbe7ff" />
      <path key="f" d="M190 36v30h30Z" fill={ICE} />
      {rect(78, 60, 70, 10, NAVY)}
      {[90, 110, 130].map((y) => rect(78, y, 120, 6, ICE))}
      {rect(78, 152, 54, 22, TEAL, 11)}
      {circle(236, 150, 40, NAVY)}
      {circle(236, 150, 31, BLUE)}
      <path
        d="m221 151 10 10 20-22"
        fill="none"
        stroke={WHITE}
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  ),
  circle: (
    <>
      <circle
        cx="160"
        cy="112"
        r="66"
        fill="none"
        stroke={BLUE}
        strokeWidth="5"
      />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((idx) => {
        const angle = (idx / 8) * Math.PI * 2 - Math.PI / 2;
        const cx = Math.round(160 + 66 * Math.cos(angle));
        const cy = Math.round(112 + 66 * Math.sin(angle));
        return (
          <g key={idx}>
            {circle(cx, cy, 17, idx === 1 ? TEAL : "#cfdfff")}
            {circle(cx, cy - 4, 5.5, NAVY)}
            <path d={`M${cx - 9} ${cy + 10}a9 8 0 0 1 18 0Z`} fill={NAVY} />
          </g>
        );
      })}
      {circle(160, 112, 26, GOLD)}
      {circle(160, 112, 19, "#f1cd7b")}
      <path
        d="M152 103h16M152 110h16M153 103c12 0 12 11 0 11l10 10"
        fill="none"
        stroke={NAVY}
        strokeWidth="3"
        strokeLinecap="round"
      />
    </>
  ),
  school: (
    <>
      {rect(40, 96, 240, 94, ICE)}
      {rect(118, 72, 84, 118, "#e6eeff")}
      <path d="M108 74 160 38l52 36Z" fill={NAVY} />
      {rect(158, 12, 4, 30, NAVY)}
      <path d="M162 12h28l-7 9 7 9h-28Z" fill={TEAL} />
      {circle(160, 62, 8, WHITE)}
      {rect(146, 142, 28, 48, NAVY)}
      {[56, 88, 212, 244].map((x) => rect(x, 112, 20, 24, BLUE))}
      {[56, 88, 212, 244].map((x) => rect(x, 150, 20, 24, BLUE))}
      {rect(130, 92, 18, 30, BLUE)}
      {rect(172, 92, 18, 30, BLUE)}
      {rect(24, 188, 272, 4, NAVY)}
    </>
  ),
  bank: (
    <>
      <path key="r" d="M40 78 160 26l120 52Z" fill={NAVY} />
      {circle(160, 58, 11, GOLD)}
      {rect(48, 78, 224, 12, BLUE)}
      {[64, 108, 190, 234].map((x) => rect(x, 94, 22, 76, "#dbe7ff"))}
      {[64, 108, 190, 234].map((x) => rect(x + 15, 94, 7, 76, ICE))}
      {rect(143, 108, 34, 62, NAVY)}
      {rect(48, 170, 224, 10, BLUE)}
      {rect(36, 180, 248, 12, NAVY)}
    </>
  ),
  workshop: (
    <>
      {rect(36, 96, 170, 94, "#dbe7ff")}
      <path d="M36 96V62l42 34V62l42 34V62l42 34h44" fill={BLUE} />
      {rect(176, 34, 22, 62, NAVY)}
      {rect(54, 118, 34, 26, TEAL)}
      {rect(98, 118, 34, 26, ICE)}
      {rect(146, 126, 40, 64, NAVY)}
      <circle
        cx="246"
        cy="142"
        r="27"
        fill="none"
        stroke={NAVY}
        strokeWidth="15"
        strokeDasharray="14 7.2"
      />
      <circle
        cx="246"
        cy="142"
        r="20"
        fill="none"
        stroke={NAVY}
        strokeWidth="14"
      />
      {circle(246, 142, 8, GOLD)}
      {rect(24, 188, 272, 4, NAVY)}
    </>
  ),
  towers: (
    <>
      {rect(44, 84, 62, 106, ICE)}
      {rect(112, 30, 76, 160, NAVY)}
      {rect(196, 64, 70, 126, BLUE)}
      {[0, 1, 2, 3, 4, 5].map((r) =>
        [0, 1, 2].map((c) =>
          rect(124 + c * 20, 46 + r * 22, 12, 12, (r + c) % 3 ? ICE : TEAL),
        ),
      )}
      {[0, 1, 2, 3].map((r) =>
        [0, 1].map((c) => rect(210 + c * 24, 82 + r * 24, 14, 12, WHITE)),
      )}
      {[0, 1, 2].map((r) =>
        [0, 1].map((c) => rect(56 + c * 22, 102 + r * 24, 14, 12, WHITE)),
      )}
      {rect(24, 188, 272, 4, NAVY)}
    </>
  ),
};

export function IndustryScene({ name, label }) {
  return (
    <svg className="scene" viewBox="0 0 320 206" role="img" aria-label={label}>
      {SCENES[name]}
    </svg>
  );
}
