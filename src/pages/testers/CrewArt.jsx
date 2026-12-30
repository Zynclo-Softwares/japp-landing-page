// Three testers for "what you like, what breaks and what annoys you": one happy, one puzzled, one annoyed.
const INK = '#2a1f1a';
const CREAM = '#fffaf0';
const CORAL = '#ff7d66';
const TEAL = '#27b0a0';
const BLUE = '#4f7df0';
const BEARD = '#3a2734';

/** A sleeve or a finger: a thick line with an outline. */
const Limb = ({ d, width, color }) => (
  <>
    <path d={d} strokeWidth={width + 9} />
    <path d={d} stroke={color} strokeWidth={width} />
  </>
);

/** `points` are the left and right end of the tail on the bubble, `tip` is where it points. */
const Bubble = ({ points: [from, to], tip, children }) => (
  <>
    <path d={`M${from}A48 41 0 1 1 ${to}L${tip}Z`} fill={CREAM} />
    {children}
  </>
);

const Eye = ({ x, y, r, look: [dx, dy] }) => (
  <>
    <circle cx={x} cy={y} r={r} fill="#fff" strokeWidth="3.5" />
    <g stroke="none">
      <circle cx={x + dx} cy={y + dy} r={r / 2} fill={INK} />
      <circle cx={x + dx + 3} cy={y + dy - 3.5} r="3" fill="#fff" />
    </g>
  </>
);

function PuzzledMan() {
  const skin = '#8a5434';
  return (
    <>
      <Limb d="M176 372Q124 250 134 180Q140 144 198 106" width={30} color={CORAL} />
      <path d="M146 420Q146 322 214 312H262Q332 322 334 420V590H146Z" fill={CORAL} />
      <path d="M212 278h52v36q-26 26-52 0Z" fill={skin} />
      <g transform="rotate(8 240 300)">
        <path d="M178 142Q172 74 238 70Q306 74 300 142V160H178Z" fill={BEARD} />
        <ellipse cx="176" cy="204" rx="13" ry="18" fill={skin} />
        <ellipse cx="302" cy="204" rx="13" ry="18" fill={skin} />
        <path d="M180 154Q184 130 210 132H268Q296 130 298 154V214Q298 286 239 288Q182 286 180 214Z" fill={skin} />
        <path d="M181 208Q180 285 239 286Q298 285 297 208Q288 240 270 238Q240 224 208 238Q190 240 181 208Z" fill={BEARD} />
        <Eye x={213} y={186} r={18} look={[7, -8]} />
        <Eye x={266} y={186} r={18} look={[7, -8]} />
        <path d="M194 164q16-8 34-2M250 146q18-14 36 0" stroke={BEARD} strokeWidth="8" />
        <path d="M241 194q10 16-4 18" />
        <path d="M220 256q9-11 18-2t20-7" stroke={CREAM} strokeWidth="6" />
      </g>
      {/* The hand scratches the top of his head */}
      <Limb d="M212 86Q232 74 246 88M214 98Q236 90 248 104M212 110Q230 106 240 118" width={10} color={skin} />
      <ellipse cx="206" cy="98" rx="20" ry="21" fill={skin} />
      <path d="M208 88L226 80M208 98L228 95M208 109L226 108" stroke={skin} strokeWidth="10" />
      <path d="M204 60l-7-13M224 52l-2-15" stroke={CORAL} strokeWidth="6" />
    </>
  );
}

function HappyWoman() {
  const skin = '#f4c39d';
  const hair = '#e3e6ee';
  return (
    <>
      <path d="M36 600V500Q40 420 108 414H150Q218 420 222 500V600Z" fill={TEAL} />
      <path d="M106 386h46v32q-22 20-46 0Z" fill={skin} />
      <circle cx="132" cy="240" r="30" fill={hair} />
      <path d="M62 334Q56 252 128 252Q202 252 196 334Q196 364 182 372H76Q62 364 62 334Z" fill={hair} />
      <path d="M74 326Q76 276 129 276Q182 276 184 326Q184 400 130 402Q74 400 74 326Z" fill={skin} />
      <path d="M72 326Q76 270 128 276Q182 270 186 326Q172 304 150 298Q108 314 72 326Z" fill={hair} />
      <path d="M92 336q12-16 24 0M144 336q12-16 24 0" strokeWidth="6" />
      <g fill="#f59b86" stroke="none">
        <ellipse cx="84" cy="362" rx="11" ry="7" />
        <ellipse cx="176" cy="362" rx="11" ry="7" />
      </g>
      <g stroke={CORAL} strokeWidth="5.5">
        <circle cx="104" cy="334" r="22" />
        <circle cx="156" cy="334" r="22" />
        <path d="M126 332q4-4 8 0" />
      </g>
      <path d="M98 362Q130 372 162 362Q158 394 130 394Q102 394 98 362Z" fill="#7a2230" />
      <path d="M103 366Q130 375 157 366L155 373Q130 380 105 373Z" fill="#fff" stroke="none" />
      {/* Bent arm, thumb up */}
      <path d="M84 488Q82 520 116 508M36 508Q38 566 78 562Q102 558 118 542" />
      <Limb d="M130 506L126 478" width={15} color={skin} />
      <path d="M112 506Q112 498 122 498H148Q160 498 160 508V534Q160 546 148 546H124Q112 546 112 534Z" fill={skin} />
      <path d="M130 508L126 478" stroke={skin} strokeWidth="15" />
      <path d="M146 511h12M146 523h12M146 535h11" strokeWidth="3.5" />
    </>
  );
}

function AnnoyedWoman() {
  const skin = '#dfa374';
  const hair = '#9b3347';
  return (
    <>
      <path d="M288 352Q276 262 356 258Q438 262 428 352Q436 420 418 432H298Q280 420 288 352Z" fill={hair} />
      <path d="M258 600V502Q264 432 332 424H380Q450 432 454 502V600Z" fill={BLUE} />
      <path d="M334 396h46v30q-23 22-46 0Z" fill={skin} />
      <path d="M298 346Q296 290 357 288Q416 290 416 346Q420 410 357 412Q294 410 298 346Z" fill={skin} />
      <path d="M294 342Q300 272 357 272Q414 272 420 342Q398 328 392 306Q372 328 340 326Q310 328 294 342Z" fill={hair} />
      <g fill="#f0745f" stroke="none">
        <ellipse cx="314" cy="378" rx="15" ry="11" />
        <ellipse cx="400" cy="378" rx="15" ry="11" />
      </g>
      <Eye x={333} y={352} r={17} look={[-7, 3]} />
      <Eye x={383} y={352} r={17} look={[-7, 3]} />
      <path d="M313 352A20 20 0 0 1 353 352ZM363 352A20 20 0 0 1 403 352Z" fill={skin} stroke="none" />
      <path d="M315 352h36M365 352h36" strokeWidth="5" />
      <path d="M314 328l34 11M402 328l-34 11" stroke="#6d2233" strokeWidth="8" />
      <path d="M340 392q18-15 36 0" strokeWidth="6" />
      {/* Crossed arms, the left one behind */}
      <path d="M258 502Q262 562 334 551L396 526M340 512L386 494" />
      <path d="M432 502Q430 540 386 535L322 508" stroke={BLUE} strokeWidth="30" />
      <path d="M454 502Q450 562 382 551L308 520M412 510Q410 523 392 519L320 489" />
      <circle cx="306" cy="500" r="18" fill={skin} />
      <path d="M388 494Q404 480 416 490Q424 500 414 510Q402 518 390 512Z" fill={skin} />
      <path d="M297 493q12-4 20 5M296 504q12-4 20 5M402 497l13-3M403 505h11" strokeWidth="3.5" />
    </>
  );
}

export default function CrewArt() {
  return (
    <svg aria-hidden="true" viewBox="0 0 480 592" fill="none" stroke={INK} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" className="join-art">
      <clipPath id="crew-frame">
        <path d="M-20-20H500V336H470V528Q470 580 418 580H62Q10 580 10 528V336H-20Z" />
      </clipPath>
      <path d="M10 336A230 230 0 0 1 470 336V528Q470 580 418 580H62Q10 580 10 528Z" fill="#ffc436" stroke="none" />
      <g clipPath="url(#crew-frame)">
        <PuzzledMan />
        <HappyWoman />
        <AnnoyedWoman />
      </g>
      <Bubble points={['48 237', '76 233']} tip="70 257">
        <path d="M54 220C12 192 32 166 54 184C76 166 96 192 54 220Z" fill={CORAL} strokeWidth="4" />
      </Bubble>
      <Bubble points={['346 70', '362 90']} tip="335 91">
        <path d="M376 46q2-17 18-16q18 2 13 19q-4 9-14 13v7" stroke={TEAL} strokeWidth="9" />
        <circle cx="393" cy="83" r="5.5" fill={TEAL} stroke="none" />
      </Bubble>
      <Bubble points={['404 237', '432 240']} tip="413 263">
        <path d="M396 208q-4-26 14-26t6 30q-10 12-10-4t20-20t10 26t-6 0t18-22t2 24" strokeWidth="5" />
      </Bubble>
    </svg>
  );
}
