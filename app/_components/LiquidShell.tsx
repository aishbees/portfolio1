import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "../preview-5/liquid.css";

export default function LiquidShell({ children, about = false }: {
  children: React.ReactNode;
  about?: boolean;
}) {
  const home = about ? "/" : "";
  return (
    <div className="liquid">
      <nav aria-label="Portfolio">
        <a className="wordmark" href={about ? "/" : "#main"}>Aisha Kazi</a>
        <a href={`${home}#work`}>Work</a>
        <a href={`${home}#writing`}>Writing</a>
        <a href="/about" aria-current={about ? "page" : undefined}>About</a>
        <a href="mailto:aishakazi2023@berkeley.edu">Contact ↗</a>
      </nav>
      {children}
      <div className="liquidEnd">
        <a href="mailto:aishakazi2023@berkeley.edu">Get in touch ↗</a>
        <a href="https://www.linkedin.com/in/aisha-i-kazi/">LinkedIn ↗</a>
        <a href="mailto:aishakazi2023@berkeley.edu?subject=Resume%20request">Request résumé ↗</a>
        <a href="#main">Back to top ↑</a>
      </div>
    </div>
  );
}
