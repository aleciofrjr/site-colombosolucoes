import { siteContent } from '../data/siteContent.js';
import '../styles/partners.css';

export default function PartnersSection() {
  const { partners } = siteContent;
  return (
    <section className="partners-section" id="marcas" aria-labelledby="partners-title">
      <div className="partners-heading">
        <p className="eyebrow">{partners.eyebrow}</p>
        <h2 id="partners-title">{partners.title}</h2>
      </div>
      <div className="partner-list">
        {partners.items.map((name) => (
          <div className="partner-placeholder" key={name} aria-label={name}>{name}</div>
        ))}
      </div>
    </section>
  );
}
