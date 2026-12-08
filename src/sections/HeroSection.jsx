import { siteContent } from '../data/siteContent.js';
import '../styles/hero.css';

export default function HeroSection() {
  const { hero } = siteContent;
  return (
    <section className="hero-section" id="inicio" aria-labelledby="hero-title">
      <p className="eyebrow eyebrow-centered">{hero.eyebrow}</p>
      <h1 id="hero-title">{hero.titlePrefix} <span>{hero.titleEmphasis}</span></h1>
      <p className="hero-description">{hero.description}</p>
      <ul className="highlight-list" aria-label="Áreas de atuação">
        {hero.highlights.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </section>
  );
}
