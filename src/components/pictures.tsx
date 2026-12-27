import type { Picture } from "@/content/types";

const outline = { fill: "none", stroke: "var(--ink)", strokeWidth: 3, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const cloud = <path d="M22 44a11 11 0 0 1 1-22 16 16 0 0 1 30-2 12 12 0 0 1 5 24Z" fill="var(--sky)" stroke="var(--ink)" strokeWidth="3" strokeLinejoin="round" />;
const face = (fill: string, rest: React.ReactNode) => (
  <>
    <circle cx="40" cy="40" r="29" fill={fill} />
    <g fill="none" stroke="#14213d" strokeWidth="3.5" strokeLinecap="round">{rest}</g>
  </>
);
const eyes = <path d="M30 33v3M50 33v3" />;

const drawings: Record<Extract<Picture, { draw: string }>["draw"], React.ReactNode> = {
  sun: (
    <>
      <path d="M40 8v8M40 64v8M8 40h8M64 40h8M17 17l6 6M57 57l6 6M63 17l-6 6M23 57l-6 6" {...outline} stroke="var(--marigold)" strokeWidth="5" />
      <circle cx="40" cy="40" r="16" fill="var(--marigold)" />
    </>
  ),
  rain: <>{cloud}<path d="m26 53-4 12M40 53l-4 12M54 53l-4 12" {...outline} stroke="#2f7fd6" strokeWidth="4" /></>,
  snow: <>{cloud}<path d="M25 53v12M20 56l10 6M30 56l-10 6M52 53v12M47 56l10 6M57 56l-10 6" {...outline} strokeWidth="2.5" /></>,
  wind: <path d="M10 30h38a9 9 0 1 0-9-9M10 42h52a9 9 0 1 1-9 9M10 54h26a8 8 0 1 1-8 8" {...outline} stroke="#2f7fd6" strokeWidth="4" />,
  hot: <Thermometer level={20} colour="#d62839" />,
  cold: <Thermometer level={46} colour="#2f7fd6" />,
  happy: face("#ffd451", <>{eyes}<path d="M27 46a14 14 0 0 0 26 0" /></>),
  sad: face("#9cc8f0", <>{eyes}<path d="M29 54a13 13 0 0 1 22 0" /></>),
  angry: face("#ff9a8f", <><path d="m24 27 10 5M56 27l-10 5M31 37v2M49 37v2M30 53h20" /></>),
  tired: face("#d3c4ec", <><path d="M25 35h10M45 35h10M34 51a6 6 0 0 0 12 0 6 6 0 0 0-12 0" /></>),
  ill: face("#b9dfa4", <><path d="m26 31 7 6M33 31l-7 6M47 31l7 6M54 31l-7 6M28 53q4-6 8 0t8 0 8 0" /></>),
};

function Thermometer({ level, colour }: { level: number; colour: string }) {
  return (
    <>
      <path d="M32 45V16a8 8 0 0 1 16 0v29a14 14 0 1 1-16 0Z" fill="var(--paper)" stroke="var(--ink)" strokeWidth="3" />
      <path d={`M40 ${level}V57`} stroke={colour} strokeWidth="6" strokeLinecap="round" />
      <circle cx="40" cy="57" r="8" fill={colour} />
    </>
  );
}

const box = (x: number, y: number, size = 32) => <rect x={x} y={y} width={size} height={size} rx="3" fill="var(--marigold)" stroke="var(--ink)" strokeWidth="3" />;
const ball = (x: number, y: number) => <circle cx={x} cy={y} r="9" fill="var(--kite)" stroke="var(--ink)" strokeWidth="2" />;
const places: Record<Extract<Picture, { place: string }>["place"], React.ReactNode> = {
  in: <><path d="M22 34v32h36V34" fill="var(--panel)" stroke="var(--ink)" strokeWidth="3" />{ball(40, 53)}<path d="M22 34v32h36V34" {...outline} /></>,
  on: <>{box(24, 38)}{ball(40, 27)}</>,
  under: <><path d="M18 32h44v8H18Z" fill="var(--marigold)" stroke="var(--ink)" strokeWidth="3" /><path d="M23 40v28M57 40v28" {...outline} />{ball(40, 59)}</>,
  front: <>{box(24, 22, 36)}{ball(34, 57)}</>,
  behind: <>{ball(58, 28)}{box(20, 30, 36)}</>,
  next: <>{box(12, 34)}{ball(58, 57)}</>,
  between: <>{box(3, 42, 24)}{box(53, 42, 24)}{ball(40, 57)}</>,
  far: <>{box(3, 44, 22)}{ball(68, 57)}<path d="M31 57h22" {...outline} strokeDasharray="2 7" /></>,
};

function Clock({ hour, minute }: { hour: number; minute: number }) {
  const hand = (turn: number, length: number) => {
    const angle = turn * 2 * Math.PI;
    return `M40 40l${(Math.sin(angle) * length).toFixed(2)} ${(-Math.cos(angle) * length).toFixed(2)}`;
  };
  return (
    <>
      <circle cx="40" cy="40" r="29" fill="var(--paper)" stroke="var(--ink)" strokeWidth="3" />
      <path d="M40 15v5M40 60v5M15 40h5M60 40h5" {...outline} />
      <path d={hand((hour + minute / 60) / 12, 14)} {...outline} strokeWidth="5" />
      <path d={hand(minute / 60, 20)} {...outline} stroke="var(--kite)" />
    </>
  );
}

/** Drawings beside words. The words carry the meaning, so screen readers skip these. */
export function PictureView({ picture }: { picture: Picture }) {
  return (
    <svg aria-hidden viewBox="0 0 80 80" className="size-20 shrink-0">
      {"colour" in picture && <rect x="6" y="6" width="68" height="68" rx="10" fill={picture.colour} stroke="var(--line)" strokeWidth="2" />}
      {"draw" in picture && drawings[picture.draw]}
      {"place" in picture && places[picture.place]}
      {"clock" in picture && <Clock hour={picture.clock[0]} minute={picture.clock[1]} />}
    </svg>
  );
}

export function Person({ dots }: { dots: [x: number, y: number][] }) {
  return (
    <svg aria-hidden viewBox="0 0 200 310" className="mx-auto h-80 w-auto shrink-0">
      <g stroke="var(--mark)" strokeLinecap="round" fill="none" data-tone="a">
        <path d="M74 92 48 130 36 172M126 92l26 38 12 42" strokeWidth="18" />
        <path d="M86 180v104M114 180v104" strokeWidth="22" />
        <path d="M100 56v24" strokeWidth="16" />
      </g>
      <g fill="var(--mark)" data-tone="a">
        <circle cx="100" cy="34" r="26" />
        <rect x="68" y="78" width="64" height="112" rx="20" />
        <path d="M72 280h26v18H64a8 8 0 0 1 8-18ZM102 280h26a8 8 0 0 1 8 18h-34Z" />
      </g>
      {dots.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="11" fill="var(--marigold)" stroke="#14213d" strokeWidth="2" />
          <text x={x} y={y + 5} textAnchor="middle" fontSize="14" fontWeight="600" fill="#14213d">{i + 1}</text>
        </g>
      ))}
    </svg>
  );
}
