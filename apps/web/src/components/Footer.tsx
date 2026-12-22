import { useEffect, useState } from "react";
import {
  CONTACT_BODY,
  CONTACT_EMAIL_PARTS,
  CONTACT_SUBJECT,
  FOOTER_GAME_LINKS,
  FRIEND_LINKS,
  LEGAL_LINKS,
  PLAYGAMA_URL,
  REDDIT_COMMUNITY_URL,
  href,
} from "../site";

/** Contact link: the address is assembled in JS on mount so the plain
 *  address never appears in page text/HTML for scrapers. Clicking opens
 *  the visitor's mail app with subject + body pre-filled. */
function ContactLink({ children, className }: { children: string; className?: string }) {
  const [url, setUrl] = useState("#contact");
  useEffect(() => {
    const addr = CONTACT_EMAIL_PARTS.join("@");
    const subject = encodeURIComponent(CONTACT_SUBJECT);
    const body = encodeURIComponent(CONTACT_BODY);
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
            {FOOTER_GAME_LINKS.map((l) => (
              <li key={l.path}><a href={href(l.path)}>{l.label}</a></li>
            ))}
          </ul>
        </nav>

        <nav className="footer-col" aria-label="Footer legal and contact">
          <h2>Legal &amp; contact</h2>
          <ul>
            {LEGAL_LINKS.map((l) => (
              <li key={l.path}><a href={href(l.path)}>{l.label}</a></li>
            ))}
            <li><ContactLink>Contact us ✉️</ContactLink></li>
            <li>
              <a href={PLAYGAMA_URL} target="_blank" rel="noopener noreferrer">
                Play POW! FRUIT on Playgama
              </a>
            </li>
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
            {FRIEND_LINKS.map((l) => (
              <li key={l.url}>
                <a href={l.url} target="_blank" rel="noopener">{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
