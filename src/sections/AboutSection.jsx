import { siteContent } from '../data/siteContent.js';
import symbol from '../assets/colombo-symbol.png';
import '../styles/about.css';

export default function AboutSection() {
  const { about } = siteContent;
  return (
    <section className="about-section" id="empresa" aria-labelledby="about-title">
      <div className="about-heading">
        <p className="eyebrow">{about.eyebrow}</p>
        <h2 id="about-title">{about.title}</h2>
      </div>
      <p className="about-description">{about.description}</p>
      <div className="about-symbol-wrap">
        <img className="about-symbol" src={symbol} alt="Símbolo da Colombo" />
      </div>
    </section>
  );
}
