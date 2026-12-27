function Kite({ x, y, s, top, bottom, word, ink }: {
  x: number; y: number; s: number; top: string; bottom: string; word: string; ink: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g className="kite" style={{ animationDelay: `${-x / 60}s` }}>
        <path d="M0-90 78 0 0 104-78 0Z" fill={bottom} />
        <path d="M0-90 78 0H-78Z" fill={top} />
        <path d="M0-90V104M-78 0Q0-44 78 0" fill="none" stroke="#14213d" strokeWidth="2.5" opacity=".55" />
        <path d="M0 104-15 128H15Z" fill={top} />
        <text y="32" textAnchor="middle" fill={ink} fontSize="27" fontWeight="700" fontFamily="var(--font-baloo)">
          {word}
        </text>
      </g>
    </g>
  );
}

export function Kites() {
  return (
    <svg viewBox="0 0 640 480" role="img" className="block h-auto w-full overflow-visible"
      aria-label="Three kites with the French words bonjour, merci and salut, flying over hills">
      <g fill="none" stroke="var(--ink)" strokeWidth="1.5" opacity=".7">
        <path d="M205 255Q250 400 412 428" />
        <path d="M455 215Q470 340 412 428" />
        <path d="M340 105Q350 320 412 428" />
      </g>
      <Kite x={345} y={90} s={0.68} top="#ffffff" bottom="#f9b233" word="salut" ink="#14213d" />
      <Kite x={195} y={190} s={1.25} top="#f9b233" bottom="#c5162e" word="bonjour" ink="#ffffff" />
      <Kite x={480} y={195} s={0.95} top="#c5162e" bottom="#ffffff" word="merci" ink="#14213d" />
      <path d="M-2000 474H-160Q-60 474 0 440Q110 350 220 400T420 385T640 350Q800 320 960 380T2640 420V481H-2000Z" fill="var(--hill-far)" />
      <path d="M-2000 478H-160Q0 470 90 440T330 432T640 415Q900 390 1200 430T2640 440V481H-2000Z" fill="var(--hill)" />
      <g fill="var(--ink)">
        <circle cx="404" cy="405" r="8" />
        <path d="M396 415h16l4 26h-22z" />
        <path d="M408 418 420 426" stroke="var(--ink)" strokeWidth="5" strokeLinecap="round" />
      </g>
    </svg>
  );
}
