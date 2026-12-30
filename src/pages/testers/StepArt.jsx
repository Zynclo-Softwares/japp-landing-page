import { Annoyed, Heart, TriangleAlert } from 'lucide-react';

// The drawings on the testers page, in the style of the folder on the landing page: paper, amber and a dark label.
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

/** The first drawing also holds the colours and the shadow that all of them use. */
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

/** What a tester thinks, on a note. The tail points at the part of the app it is about. */
const Note = ({ at, width, tail, fill, ink, edge = 'none', Icon, children }) => (
  <g transform={at} filter="url(#art-shadow)" fill={fill} stroke={edge} strokeWidth="1.5">
    <rect width={width} height="54" rx="13" />
    <path d={tail} />
    <Icon x="17" y="16" size="22" color={ink} strokeWidth="2.4" fill="none" />
    <text x="49" y="33" fontSize="17" fill={ink} stroke="none">{children}</text>
  </g>
);

/** The test app with a resume in it, and three notes: something good, something annoying and something broken. */
export function FeedbackArt() {
  return (
    <svg aria-hidden="true" viewBox="0 0 480 592" fill="none" className="join-art" fontWeight="700" strokeLinecap="round" strokeLinejoin="round">
      <rect x="48" y="30" width="376" height="520" rx="18" transform="rotate(-5 236 290)" fill="url(#art-amber)" filter="url(#art-shadow)" />
      <rect x="38" y="24" width="400" height="528" rx="16" fill={INK} stroke="#544932" strokeWidth="1.5" filter="url(#art-shadow)" />

      {/* Title bar */}
      <rect x="54" y="35" width="26" height="26" rx="7" fill="url(#art-amber)" />
      <g transform="translate(59.3 39) scale(.155)">
        <circle cx="26" cy="12.5" r="12.5" fill="#492e00" />
        <path d="M26 38v46q0 36-26 31l80-51" stroke="#492e00" strokeWidth="19" />
      </g>
      <text x="90" y="53" fontSize="15" fill={PAPER}>Just Apply</text>
      <rect x="374" y="37" width="50" height="22" rx="7" stroke={AMBER} strokeWidth="1.5" />
      <text x="399" y="52.5" fontSize="12" textAnchor="middle" fill={AMBER}>Test</text>

      {/* A resume with one marked line */}
      <path d="M46 72h384v460q0 12-12 12H58q-12 0-12-12Z" fill="#ece5d6" />
      <rect x="70" y="94" width="336" height="426" rx="8" fill={PAPER} stroke="#e3d8c4" filter="url(#art-shadow)" />
      <circle cx="114" cy="136" r="20" fill={INK} />
      <circle cx="114" cy="130" r="7" fill={AMBER} />
      <path d="M102.5 147a11.5 10 0 0 1 23 0" fill={AMBER} />
      <path d="M151 129h132" stroke="#77746d" strokeWidth="7" />
      <path d="M151 146h84" stroke={LINE} strokeWidth="6" />
      <path d="M94 176h288" stroke={INK} strokeWidth="1.5" />
      <text x="94" y="205" fontSize="16" fill={INK}>Experience</text>
      <path d="M97 226h252m-252 48h222m-222 19h262m-262 19h176" stroke={LINE} strokeWidth="6" />
      <path d="M97 250h182" stroke="#ffdb65" strokeWidth="20" />
      <path d="M99 250h176" stroke="#77746d" strokeWidth="6" />
      <text x="94" y="350" fontSize="16" fill={INK}>Skills</text>
      <path d="M97 371h262m-262 19h230m-230 19h254m-254 19h210" stroke={LINE} strokeWidth="6" />

      {/* A question that gets in the way */}
      <g filter="url(#art-shadow)">
        <rect x="56" y="362" width="196" height="92" rx="12" fill="#fff" stroke={LINE} />
        <text x="74" y="391" fontSize="16" fill={INK}>Are you sure?</text>
        <rect x="74" y="407" width="74" height="30" rx="8" fill="url(#art-amber)" />
        <rect x="156" y="407" width="74" height="30" rx="8" stroke={LINE} strokeWidth="1.5" />
        <path d="M99 422h24" stroke="#492e00" strokeWidth="4.5" />
        <path d="M181 422h24" stroke="#77746d" strokeWidth="4.5" />
      </g>

      {/* A button that came apart */}
      <g transform="translate(-10 45)">
        <g filter="url(#art-shadow)" fill="url(#art-amber)">
          <path d="M282 410h52l-8 14 9 9-7 17h-46q-10 0-10-10v-20q0-10 10-10Z" />
          <path d="M343 412h59q10 1 9 11l-2 20q-1 10-11 9l-61-5 7-14-9-9Z" />
        </g>
        <path d="M290 430h26m36 1h38" stroke="#492e00" strokeWidth="5" />
      </g>

      <Note at="translate(322 206) rotate(3)" width="150" tail="M1 16-24 42 1 40" fill="url(#art-amber)" ink="#492e00" Icon={Heart}>I like this</Note>
      <Note at="translate(6 478) rotate(-3)" width="188" tail="M72 1 104-24 108 1" fill={INK} ink={AMBER} edge="#544932" Icon={Annoyed}>This annoys me</Note>
      <Note at="translate(306 522) rotate(2)" width="162" tail="M22 1 28-18 54 1" fill={PAPER} ink={INK} edge="#e3d8c4" Icon={TriangleAlert}>This breaks</Note>
    </svg>
  );
}
