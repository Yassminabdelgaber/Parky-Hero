import { Link } from "react-router-dom";
import { useLang } from "../../i18n/LangContext.jsx";
import "./Hero.css";

export default function Hero() {
  const { t } = useLang();
  const h = t.hero;

  return (
    <section className="hero" id="home">
      <div className="hero__backdrop" aria-hidden="true" />
      <div className="hero__copy">
        <span className="hero__eyebrow">PARKY <i /> SMART PARKING EXPERIENCE</span>
        <h1>
          {h.titleA}
          <span>{h.titleB}</span>
        </h1>
        <p>{h.text}</p>
        <div className="hero__cta">
          <Link to={{ pathname: "/", hash: "#download" }} className="btn btn--gold btn--lg">
            {h.primary}
          </Link>
          <Link to={{ pathname: "/", hash: "#how" }} className="btn btn--glass btn--lg">
            {h.secondary}
            <span className="hero__cta-arrow" aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
      <a className="hero__scroll" href="#how" aria-label={h.scroll}>
        <span />
      </a>
    </section>
  );
}
