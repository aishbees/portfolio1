import "@fontsource-variable/dm-sans";
import "@fontsource/dm-mono/latin-400.css";
import "./globals.css";
import Link from "next/link";
import Flower from "./_components/Flower";

export const metadata = {
  title: {
    default: "Aisha Kazi — Product Designer",
    template: "%s — Aisha Kazi",
  },
  description:
    "Product design, research and interactive prototypes by Aisha Kazi, a UC Berkeley MIMS student.",
};

const email = "mailto:aishakazi2023@berkeley.edu";
const linkedin = "https://www.linkedin.com/in/aisha-i-kazi/";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <a className="sr-only focus:not-sr-only" href="#main">
          Skip to content
        </a>
        <header className="flex flex-wrap justify-between items-center gap-5">
          <Link href="/" className="brand flex items-center gap-2">
            <span aria-hidden>✳</span>Aisha Kazi
          </Link>
          <nav aria-label="Main" className="flex items-center gap-6 md:gap-10">
            <Link href="/#work">Work</Link>
            <Link href="/playground">All projects</Link>
            <Link href="/about">About</Link>
            <a className="pill" href={email + "?subject=Resume%20request"}>
              Request résumé ↗
            </a>
          </nav>
        </header>
        <main id="main">{children}</main>
        <footer>
          <p className="label">Get in touch</p>
          <div className="flex items-center justify-between">
            <a className="display" href={email}>
              Have something<br /><em>in mind?</em> <span>↗</span>
            </a>
            <Flower />
          </div>
          <p>I’m always happy to talk about design, research, books, or an interesting problem.</p>
          <div className="flex flex-wrap gap-5 items-center mt-10">
            <a href={email}>aishakazi2023@berkeley.edu</a>
            <a href={linkedin}>LinkedIn ↗</a>
            <a href={email + "?subject=Resume%20request"}>Request résumé ↗</a>
            <a className="md:ml-auto" href="#main">
              Back to top ↑
            </a>
          </div>
        </footer>
      </body>
    </html>
  );
}
