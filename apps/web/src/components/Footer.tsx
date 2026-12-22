import { useEffect, useState } from "react";
import { REDDIT_COMMUNITY_URL, href } from "../site";

/** Contact link: the address is assembled in JS on mount so the plain
 *  address never appears in page text/HTML for scrapers. Clicking opens
 *  the visitor's mail app with subject + body pre-filled. */
function ContactLink({ children, className }: { children: string; className?: string }) {
  const [url, setUrl] = useState("#contact");
  useEffect(() => {
    const addr = ["cypher8903", "protonmail.com"].join("@");
    const subject = encodeURIComponent("POW! ARCADE feedback");
    const body = encodeURIComponent(
      "Hi POW! ARCADE team,\n\nGame / page:\nWhat happened:\nDevice & browser:\n\nThanks!",
    );
    setUrl(`mailto:${addr}?subject=${subject}&body=${body}`);
  }, []);
  return (
    <a id="contact" href={url} className={className}>
      {children}
    </a>
  );
}

export function Footer() {
  return (
    <footer className="site-footer border-t-2 border-ink bg-inverse-surface text-inverse-on-surface">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-gutter-lg px-gutter-md py-gutter-xl sm:grid-cols-2 lg:grid-cols-4 lg:px-gutter-lg">
        <div className="footer-col">
          <p className="font-headline text-headline-md text-fever-gold">POW! ARCADE</p>
          <p className="mt-gutter-sm max-w-xs text-body-md leading-relaxed">
            Free online mini games in your browser — no download, no sign-up.
            Featured: POW! FRUIT (砰砰果拳).
          </p>
          <p className="mt-gutter-md text-label-sm opacity-80">
            © 2026 POW! ARCADE. All rights reserved.
          </p>
        </div>

        <nav className="footer-col" aria-label="Footer games">
          <h2>Games</h2>
          <ul>
            <li><a href={href("games")}>All mini games</a></li>
            <li><a href={href("pow-fruit")}>POW! FRUIT 🔥 NEW</a></li>
            <li><a href={href("how-to-play")}>How to play</a></li>
            <li><a href={href("platforms")}>Where to play</a></li>
            <li><a href={href("blog")}>Dev blog</a></li>
            <li><a href={href("faq")}>FAQ</a></li>
          </ul>
        </nav>

        <nav className="footer-col" aria-label="Footer legal and contact">
          <h2>Legal &amp; contact</h2>
          <ul>
            <li><a href={href("privacy")}>Privacy Policy</a></li>
            <li><a href={href("terms")}>Terms of Use</a></li>
            <li><ContactLink>Contact us ✉️</ContactLink></li>
            <li>
              <a href={REDDIT_COMMUNITY_URL} target="_blank" rel="noopener noreferrer">
                r/pow_fruit_dev on Reddit
              </a>
            </li>
          </ul>
        </nav>

        <nav className="footer-col" aria-label="Friends">
          <h2>Friends</h2>
          <ul>
            <li>
              <a href="https://meowstash.online/" target="_blank" rel="noopener">
                MeowStash 🐱
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
