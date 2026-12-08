import { siteContent } from '../data/siteContent.js';
import '../styles/services.css';

export default function ServicesSection() {
  const { services } = siteContent;
  return (
    <section className="content-section services-section" id="servicos" aria-labelledby="services-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">{services.eyebrow}</p>
          <h2 id="services-title">{services.title}</h2>
        </div>
        <p className="section-intro">{services.intro}</p>
      </div>
      <div className="service-grid">
        {services.items.map((item) => (
          <article className="service-card" key={item.number}>
            <p className="service-index">{item.number} / {item.category}</p>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
