import HeroScene from "./HeroScene";

export default function Header() {
  return (
    <section className="hero-shell" id="top" aria-labelledby="hero-title">
      <HeroScene />
      <div className="hero-copy">
        <p className="hero-kicker">THE LONG GAME</p>
        <h1 className="hero-title" id="hero-title">
          <span>THINK DEEP.</span>
          <span>PLAY SMART.</span>
          <span className="hero-accent">BUILD BIG.</span>
        </h1>
        <p className="hero-intro">
          I’m Shashank Parchure — exploring intelligent systems, engineering ideas
          and the problems worth solving.
        </p>
        <p className="hero-supporting">
          A journey of strategy, exploration &amp; engineering.
        </p>
        <div className="hero-actions">
          <a className="hero-action hero-action-primary" href="#journey">
            Explore My Journey
            <span aria-hidden="true">↘</span>
          </a>
          <a
            className="hero-action hero-action-secondary"
            href="https://drive.google.com/file/d/1EZzYh8Eu3E0Gnul5j6QT3ITh0b1arCv1/view?usp=sharing"
            download
          >
            View Résumé
            <span aria-hidden="true">↗</span>
          </a>
        </div>
        <p className="hero-meta">INNINGS 01 · IIT JODHPUR</p>
      </div>
    </section>
  );
}
