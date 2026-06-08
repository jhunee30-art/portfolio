import Link from "next/link";
import { artistInfo } from "@/data/works";

const TwitterIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

const InstagramIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <circle cx="12" cy="12" r="4"/>
    <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
  </svg>
);

const ArtStationIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M0 17.723l2.027 3.505h.001a2.424 2.424 0 0 0 2.164 1.333h13.457l-2.792-4.838H0zm24 .025c0-.484-.143-.935-.388-1.314L15.728 2.728a2.424 2.424 0 0 0-2.142-1.289H9.419L21.598 22.54l1.92-3.325c.378-.637.482-.919.482-1.467zm-11.129-3.462L7.428 4.858l-5.444 9.428z"/>
  </svg>
);

const PixivIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M4.935 0A4.924 4.924 0 0 0 0 4.935v14.13A4.924 4.924 0 0 0 4.935 24h14.13A4.924 4.924 0 0 0 24 19.065V4.935A4.924 4.924 0 0 0 19.065 0zm7.81 4.547c2.181 0 4.058.676 5.399 1.847a6.297 6.297 0 0 1 2.116 4.77c0 3.812-2.932 6.37-7.515 6.37h-2.44l-.73 3.905H7.032l2.284-12.28c.56-1.183 1.58-1.947 2.857-2.25.48-.115.964-.163 1.572-.163zm.193 2.438c-.328 0-.65.03-.974.09l-1.084 5.824h1.568c2.087 0 3.498-1.126 3.498-3.132 0-1.723-1.16-2.782-3.008-2.782z"/>
  </svg>
);

export default function Footer() {
  const year = new Date().getFullYear();
  const snsLinks = [
    { href: artistInfo.sns.twitter, icon: <TwitterIcon />, label: "Twitter" },
    { href: artistInfo.sns.instagram, icon: <InstagramIcon />, label: "Instagram" },
    { href: artistInfo.sns.artstation, icon: <ArtStationIcon />, label: "ArtStation" },
    { href: artistInfo.sns.pixiv, icon: <PixivIcon />, label: "Pixiv" },
  ].filter((s) => s.href);

  return (
    <footer className="border-t border-ivory-300 bg-ivory-50">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-16">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <p className="font-display text-2xl font-light tracking-widest text-ink-dark mb-1">
              {artistInfo.name.toUpperCase()}
            </p>
            <p className="label-sm">{artistInfo.tagline}</p>
          </div>

          <div className="flex flex-col items-start md:items-end gap-4">
            {/* SNS icons */}
            <div className="flex gap-5">
              {snsLinks.map((s) => (
                <Link
                  key={s.label}
                  href={s.href!}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink-light hover:text-accent transition-colors duration-300"
                  aria-label={s.label}
                >
                  {s.icon}
                </Link>
              ))}
            </div>
            <Link
              href={`mailto:${artistInfo.email}`}
              className="label-sm hover:text-accent transition-colors duration-300"
            >
              {artistInfo.email}
            </Link>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-ivory-300 flex flex-col md:flex-row items-start md:items-center justify-between gap-2">
          <p className="label-sm">© {year} {artistInfo.name}. All rights reserved.</p>
          <p className="label-sm">Character Designer & Illustrator</p>
        </div>
      </div>
    </footer>
  );
}
