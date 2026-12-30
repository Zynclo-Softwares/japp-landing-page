// Three small drawings in the style of the folder on the landing page: paper, amber and a dark label.
const INK = '#24231f';
const PAPER = '#fffdf7';
const LINE = '#c9c8c4';
const AMBER = '#ffca43';

const Art = ({ children }) => (
  <svg aria-hidden="true" viewBox="20 6 284 180" fill="none" className="h-auto w-full overflow-visible md:h-24 lg:h-28" fontWeight="700" strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);

const Label = ({ x, y, width, children }) => (
  <g transform={`translate(${x} ${y})`} filter="url(#art-shadow)">
    <rect width={width} height="40" rx="11" fill={INK} stroke="#544932" strokeWidth="1.5" />
    <circle cx="22" cy="20" r="10" fill={AMBER} />
    <path d="m17.5 20 3.3 3.3 6-6.6" stroke={INK} strokeWidth="2.5" />
    <text x="40" y="25" fontSize="14" fill={PAPER}>{children}</text>
  </g>
);

/** The first drawing also holds the colours and the shadow that all three use. */
export function SignUpArt() {
  return (
    <Art>
      <defs>
        <linearGradient id="art-amber" x1="0" y1="0" x2=".45" y2="1">
          <stop stopColor="#ffdf68" />
          <stop offset=".55" stopColor="#ffc436" />
          <stop offset="1" stopColor="#ffaf14" />
        </linearGradient>
        <filter id="art-shadow" x="-25%" y="-25%" width="150%" height="170%">
          <feDropShadow dx="0" dy="5" stdDeviation="6" floodColor="#231500" floodOpacity=".25" />
        </filter>
      </defs>
      <rect x="66" y="26" width="150" height="142" rx="8" transform="rotate(-9 141 97)" fill="url(#art-amber)" filter="url(#art-shadow)" />
      <g transform="rotate(4 170 95)">
        <rect x="88" y="16" width="156" height="158" rx="8" fill={PAPER} stroke="#e3d8c4" filter="url(#art-shadow)" />
        <circle cx="114" cy="42" r="13" fill={INK} />
        <circle cx="114" cy="38" r="4.5" fill={AMBER} />
        <path d="M106.5 49a7.5 6.5 0 0 1 15 0" fill={AMBER} />
        <path d="M137 38h70" stroke="#77746d" strokeWidth="5" />
        <path d="M137 49h46" stroke={LINE} strokeWidth="5" />
        {[70, 99].map((y) => <rect key={y} x="102" y={y} width="128" height="21" rx="5" fill="#fff" stroke={LINE} strokeWidth="1.5" />)}
        <path d="M111 80.5h62m-62 29h44" stroke="#77746d" strokeWidth="4" />
        <rect x="102" y="130" width="70" height="24" rx="7" fill="url(#art-amber)" />
        <path d="M120 142h34" stroke="#492e00" strokeWidth="4" />
      </g>
      <Label x="184" y="134" width="106">You’re in</Label>
    </Art>
  );
}

export function InstallArt() {
  return (
    <Art>
      <g filter="url(#art-shadow)">
        <rect x="66" y="18" width="188" height="124" rx="11" fill={INK} stroke="#6d6046" strokeWidth="2" />
        <path d="M44 146h232l-7 14q-2 4-7 4H58q-5 0-7-4Z" fill="url(#art-amber)" />
      </g>
      <rect x="75" y="27" width="170" height="106" rx="4" fill={PAPER} />
      <path d="M140 146h40q-1 6-6 6h-28q-5 0-6-6Z" fill="#b86f00" />
      <rect x="134" y="38" width="52" height="52" rx="13" fill="url(#art-amber)" filter="url(#art-shadow)" />
      <g transform="translate(144.5 46) scale(.31)">
        <circle cx="26" cy="12.5" r="12.5" fill="#492e00" />
        <path d="M26 38v46q0 36-26 31l80-51" stroke="#492e00" strokeWidth="19" />
      </g>
      <path d="M104 111h112" stroke="#e3dfd4" strokeWidth="8" />
      <path d="M104 111h76" stroke="#e89a00" strokeWidth="8" />
      <Label x="158" y="122" width="138">Test version</Label>
    </Art>
  );
}

export function DiscordArt() {
  return (
    <Art>
      <g filter="url(#art-shadow)">
        <path d="M66 20h158q12 0 12 12v42q0 12-12 12H92L72 101V86h-6q-12 0-12-12V32q0-12 12-12Z" fill={PAPER} stroke="#e3d8c4" />
      </g>
      <text x="72" y="49" fontSize="15" fill={INK}>This button is stuck</text>
      <path d="M74 66h104" stroke={LINE} strokeWidth="5" />
      <g filter="url(#art-shadow)">
        <path d="M112 104h146q12 0 12 12v32q0 12-12 12h-4v15l-20-15H112q-12 0-12-12v-32q0-12 12-12Z" fill="url(#art-amber)" />
      </g>
      <text x="118" y="137" fontSize="15" fill="#492e00">Thanks, I see it too</text>
      <circle cx="36" cy="88" r="13" fill={INK} stroke="#544932" strokeWidth="1.5" />
      <circle cx="36" cy="84" r="4.5" fill={AMBER} />
      <path d="M28.5 95a7.5 6.5 0 0 1 15 0" fill={AMBER} />
    </Art>
  );
}
