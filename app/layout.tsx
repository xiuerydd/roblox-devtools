import type { Metadata } from "next";
import "./globals.css";
import { CookieBanner } from "@/components/CookieBanner";
import { ThemeToggle } from "./components/ThemeToggle";

export const metadata: Metadata = {
  title: {
    default: "Roblox Dev Tools — Guides and Utilities for Creators",
    template: "%s · Roblox Dev Tools",
  },
  description:
    "Development tools and guides for Roblox creators: Luau code snippets, the DevEx payout calculator, Studio efficiency tips, and a Creator Store guide. Static, no login required, free.",
  keywords: ["Roblox development", "Roblox Studio", "Luau tutorial", "DevEx payout", "Roblox creator", "game development"],
  metadataBase: new URL("https://devtools.robloxguides.xyz"),
  openGraph: {
    title: "Roblox Dev Tools",
    description: "A collection of development tools and guides for Roblox creators",
    type: "website",
  },
};

const nav = [
  { href: "/", label: "Home" },
  { href: "/luau-snippets", label: "Luau Snippets" },
  { href: "/devex-calculator", label: "DevEx Calculator" },
  { href: "/debugging", label: "Debugging" },
  { href: "/publishing", label: "Publishing" },
  { href: "/monetization", label: "Monetization" },
  { href: "/studio-tips", label: "Studio Tips" },
  { href: "/marketplace-guide", label: "Creator Store Guide" },
  { href: "/getting-started", label: "Getting Started" },
];

const legalLinks = [
  { href: "/privacy", label: "Privacy" },
  { href: "/cookie-policy", label: "Cookies" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/terms", label: "Terms" },
];

const subdomains = [
  "roblox", "tools", "pcg", "calc",
  "devtools", "sports", "codes", "robux",
  "bloxfruits", "adoptme", "kinglegacy", "petsim99", "animeadv", "mm2",
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script dangerouslySetInnerHTML={{__html:`(function(){try{var t=localStorage.getItem('theme');if(t){document.documentElement.setAttribute('data-theme',t);}}catch(e){}})();`}} />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7687330138473612" crossOrigin="anonymous"></script>
      </head>
      <body>
        <div className="layout">
          <aside className="sidebar">
            <div className="brand">roblox-devtools</div>
            <div className="brand-sub">Creator tools / v0.1</div>
            <nav>
              {nav.map((n) => (
                <a key={n.href} href={n.href}>
                  {n.label}
                </a>
              ))}
              <ThemeToggle />
            </nav>
          </aside>
          <main className="content">
          <img src="/hero.svg" alt="" style={{width:"100%",maxWidth:"800px",height:"auto",margin:"0 auto 24px",display:"block",borderRadius:"16px"}} />

          {children}</main>
        </div>
        <footer>
          <div className="footer-links">
            {legalLinks.map((l) => (<a key={l.href} href={l.href}>{l.label}</a>))}
          </div>
          <div>Independent developer tools reference. Not affiliated with Roblox Corporation.</div>
          <div className="footer-subs">
            {subdomains.map((s) => (
              <a key={s} href={`https://${s}.robloxguides.xyz`}>{s}.robloxguides.xyz</a>
            ))}
          </div>
        </footer>
        <CookieBanner />
      </body>
    </html>
  );
}
