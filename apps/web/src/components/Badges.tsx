/** Candy sticker badges. 🔥 is a visual label only — no heat/popularity claim. */
export function GameBadges({ playable }: { playable: boolean }) {
  if (!playable)
    return (
      <span className="badge-sticker -rotate-3 bg-sky-cyan text-ink">SOON</span>
    );
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className="badge-sticker -rotate-6 bg-punch-pink text-white">NEW</span>
      <span className="badge-sticker rotate-3 bg-fever-gold text-ink">
        <span aria-hidden="true">🔥</span> HOT
      </span>
    </span>
  );
}
