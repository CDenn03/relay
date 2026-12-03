import BotMark from "./BotMark";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap header-row">
        <a href="#top" className="brand"><BotMark /> Relay</a>
        <nav className="cluster" aria-label="Footer">
          <a href="#demo">Demo</a>
          <a href="#features">Features</a>
          <a href="#use-cases">Use cases</a>
        </nav>
      </div>
    </footer>
  );
}
