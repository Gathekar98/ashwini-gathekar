// Decorative line drawings that sit behind each section.
// Each one hints at the work: layout curves, a component tree, a git graph, wireframes.
const art = {
  hero: {
    box: '0 0 1440 420',
    drift: 26,
    draw: (
      <>
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <path
            key={i}
            className={i % 3 === 1 ? 'lime' : 'violet'}
            opacity={1 - i * 0.11}
            d={`M-60 ${300 + i * 17} C 240 ${120 + i * 30}, 470 ${420 - i * 9}, 760 ${270 + i * 15} S 1220 ${70 + i * 32}, 1500 ${210 + i * 20}`}
          />
        ))}
      </>
    ),
  },
  about: {
    box: '0 0 420 300',
    drift: 34,
    draw: (
      <>
        <path className="violet" d="M210 62v44M210 106H80v38M210 106h130v38M80 184v34M80 218H34v22M80 218h46v22M340 184v56" />
        <rect className="lime" x="150" y="22" width="120" height="40" rx="8" />
        <rect className="violet" x="30" y="144" width="100" height="40" rx="8" />
        <rect className="violet" x="290" y="144" width="100" height="40" rx="8" />
        <rect className="violet" x="6" y="240" width="56" height="34" rx="7" />
        <rect className="lime" x="98" y="240" width="56" height="34" rx="7" />
        <rect className="violet" x="306" y="240" width="68" height="34" rx="7" />
        <path className="lime" d="M176 42h68" />
        <path className="violet" d="M54 164h52M314 164h52" />
      </>
    ),
  },
  experience: {
    box: '0 0 520 240',
    drift: 30,
    draw: (
      <>
        <path className="violet" d="M0 170H520" />
        <path className="lime" d="M70 170c50 0 40-80 95-80h170c55 0 45 80 95 80" />
        <path className="violet" d="M200 90c35 0 32-52 72-52h118" />
        {[[70, 170], [430, 170], [250, 170], [480, 170]].map(([x, y]) => (
          <circle key={x} className="violet node" cx={x} cy={y} r="8" />
        ))}
        {[[165, 90], [250, 90], [335, 90]].map(([x, y]) => (
          <circle key={x} className="lime node" cx={x} cy={y} r="8" />
        ))}
        {[[272, 38], [390, 38]].map(([x, y]) => (
          <circle key={x} className="violet node" cx={x} cy={y} r="7" />
        ))}
      </>
    ),
  },
  projects: {
    box: '0 0 520 260',
    drift: 36,
    draw: (
      <>
        <rect className="violet" x="150" y="24" width="300" height="190" rx="12" />
        <path className="violet" d="M150 56h300M174 84h110v60H174zM304 88h122M304 108h96M304 128h112M174 168h70M262 168h70M350 168h76M174 188h70M262 188h70M350 188h76" />
        <circle className="lime" cx="170" cy="40" r="4" />
        <circle className="violet" cx="186" cy="40" r="4" />
        <circle className="violet" cx="202" cy="40" r="4" />
        <path className="lime" d="M40 232C110 60 330 270 500 96" />
        <path className="lime thin" d="M40 232 92 104M500 96 392 206" />
        <rect className="lime node" x="34" y="226" width="12" height="12" />
        <rect className="lime node" x="494" y="90" width="12" height="12" />
        <circle className="lime node" cx="92" cy="104" r="5" />
        <circle className="lime node" cx="392" cy="206" r="5" />
      </>
    ),
  },
  skills: {
    box: '0 0 480 260',
    drift: 30,
    draw: (
      <>
        <path className="violet" d="M60 150 170 70 290 120 400 50 450 160 320 215 290 120 170 200 60 150M170 70v130M320 215 170 200M290 120 450 160" />
        {[[60, 150, 9], [290, 120, 14], [450, 160, 9]].map(([x, y, r]) => (
          <circle key={x} className="lime node" cx={x} cy={y} r={r} />
        ))}
        {[[170, 70, 11], [400, 50, 8], [320, 215, 8], [170, 200, 7]].map(([x, y, r]) => (
          <circle key={`${x}${y}`} className="violet node" cx={x} cy={y} r={r} />
        ))}
      </>
    ),
  },
  contact: {
    box: '0 0 1440 460',
    drift: 24,
    draw: (
      <>
        {[0, 1, 2, 3, 4].map((i) => (
          <ellipse key={i} className={i === 1 ? 'lime' : 'violet'} opacity={1 - i * 0.16} cx="720" cy="230" rx={560 + i * 52} ry={150 + i * 44} />
        ))}
      </>
    ),
  },
};

export default function Vector({ name }) {
  const { box, drift, draw } = art[name];
  return (
    <div className={`vector vector--${name}`} data-drift={drift} aria-hidden="true">
      <svg viewBox={box} fill="none" preserveAspectRatio="xMidYMid meet">
        {draw}
      </svg>
    </div>
  );
}
