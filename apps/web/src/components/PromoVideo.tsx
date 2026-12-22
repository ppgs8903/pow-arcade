import { useEffect, useRef } from "react";
import { href } from "../site";

/** POW! FRUIT promo video (real gameplay render, 18s, portrait).
 *  Muted autoplay loop only while in view; never with sound, never under
 *  prefers-reduced-motion. Poster + preload="none" keep LCP untouched. */
export function PromoVideo({ compact = false }: { compact?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (en.isIntersecting) video.play().catch(() => {});
          else video.pause();
        }),
      { threshold: 0.35 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  return (
    <section
      data-reveal
      aria-label="POW! FRUIT gameplay video"
      className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-gutter-lg px-gutter-md lg:grid-cols-12 lg:px-gutter-lg"
    >
      <div className="flex justify-center lg:col-span-5">
        <div className="phone-frame comic-shadow-lg">
          <video
            ref={ref}
            className="block aspect-[9/16] w-full rounded-[28px] object-cover"
            src={href("video/pow-fruit-promo.mp4")}
            poster={href("video/pow-fruit-poster.webp")}
            width={540}
            height={960}
            muted
            loop
            playsInline
            controls
            preload="none"
            aria-label="POW! FRUIT promo video: real gameplay with tap, mash, hold, swipe and drag fruit punching, FEVER mode and a cheering crowd"
          />
        </div>
      </div>
      <div className="lg:col-span-7">
        <h2 className="font-display text-display-md-mobile text-on-surface lg:text-display-md">
          Watch POW! FRUIT in action
        </h2>
        <p className="mt-gutter-md max-w-prose font-body text-body-lg text-on-surface-variant">
          18 seconds of real gameplay, recorded straight from the game:
          tap circles before the ring closes, mash the golden fruit, hold
          to charge, swipe along the arrow, drag fruit into the star ring —
          and never punch the bomb. Chain hits to trigger FEVER ×2 while
          the crowd builds up around you.
        </p>
        {!compact && (
          <p className="mt-gutter-md max-w-prose font-body text-body-md text-on-surface-variant">
            Six levels at 128–148 BPM plus endless survival where your score
            constantly drains. The same game runs free in your browser
            above — no download, no sign-up, on phone or desktop.
          </p>
        )}
        <div className="mt-gutter-lg flex flex-wrap gap-gutter-md">
          <a href="#play-stage" data-magnetic className="btn-primary min-h-12">
            Play it now — free
          </a>
          <a href={href("how-to-play")} data-magnetic className="btn-ghost min-h-12">
            How to play
          </a>
        </div>
      </div>
    </section>
  );
}
