import { siteContent } from '../data/siteContent.js';
import WhatsAppLink from './WhatsAppLink.jsx';
import symbol from '../assets/colombo-symbol.png';
import lightSymbol from '../assets/colombo-symbol-light.png';
import '../styles/chrome.css';

export default function SiteChrome({ children }) {
  return (
    <>
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Colombo — início">
          <img src={symbol} alt="" />
          <span className="brand-copy">
            <strong>{siteContent.companyName}</strong>
            <small>{siteContent.tagline}</small>
          </span>
        </a>
        <nav className="main-nav" aria-label="Navegação principal">
          {siteContent.navigation.map((item) => (
            <a key={item.href} href={item.href}>{item.label}</a>
          ))}
          <WhatsAppLink className="button button-primary header-contact" />
        </nav>
      </header>
      {children}
      <footer className="site-footer" id="contato">
        <span className="footer-brand"><img src={lightSymbol} alt="" />{siteContent.companyName} {siteContent.tagline}</span>
        {siteContent.address && <span>{siteContent.address}</span>}
        <WhatsAppLink className="footer-contact" children="Contato pelo WhatsApp" />
      </footer>
    </>
  );
}
