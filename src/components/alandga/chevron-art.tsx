export function ChevronArt() {
  return (
    <div className="chevron-art" aria-hidden="true">
      <svg viewBox="0 0 600 600" fill="none">
        <path className="chevron-stone" d="M45 355 245 155 445 355 345 455 245 355 145 455Z" />
        <path className="chevron-blue" d="M175 440 375 240 575 440 475 540 375 440 275 540Z" />
        <path className="chevron-orange" d="M120 255 320 55 520 255 420 355 320 255 220 355Z" />
        <path className="chevron-outline" d="M50 275 250 75 450 275" />
        <path className="chevron-outline" d="M90 530 290 330 490 530" />
        <circle className="art-dot" cx="515" cy="145" r="7" />
        <path className="art-cross" d="M90 115v22m-11-11h22M525 565v22m-11-11h22" />
      </svg>
      <span className="art-caption">IDEAS IN MOTION</span>
    </div>
  );
}