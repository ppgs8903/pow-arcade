const ROW_A = ["FREE TO PLAY", "NO DOWNLOAD", "POW! FRUIT", "ENDLESS MODE", "6 LEVELS", "BROWSER ARCADE"];
const ROW_B = ["TAP · MASH · HOLD · SWIPE", "FEVER ×2", "NEVER TAP THE BOMB", "30-SECOND LEVELS", "PHONE + DESKTOP", "NO SIGN-UP"];

function Row({ items, reverse, className }: { items: string[]; reverse?: boolean; className: string }) {
  const line = items.map((t) => `${t} ★ `).join("");
  return (
    <div className={`marquee ${className}`} aria-hidden="true">
      <div className={`marquee-track ${reverse ? "marquee-reverse" : ""}`}>
        <span className="marquee-chunk">{line.repeat(2)}</span>
        <span className="marquee-chunk">{line.repeat(2)}</span>
      </div>
    </div>
  );
}

/** Two counter-scrolling brand tickers. Decorative (aria-hidden): the same
 *  selling points are in the hero copy for screen readers and search. */
export function Marquee() {
  return (
    <div className="marquee-wrap">
      <Row items={ROW_A} className="bg-ink text-fever-gold" />
      <Row items={ROW_B} reverse className="bg-punch-pink text-white" />
    </div>
  );
}
