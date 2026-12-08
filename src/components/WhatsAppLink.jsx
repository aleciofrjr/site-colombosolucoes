import { siteContent, getWhatsAppUrl } from '../data/siteContent.js';

export default function WhatsAppLink({ className = '', children = 'Fale pelo WhatsApp' }) {
  return (
    <a
      className={className}
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noreferrer"
      aria-label={`${children} com ${siteContent.companyName} pelo WhatsApp`}
    >
      {children}
      <span aria-hidden="true"> ↗</span>
    </a>
  );
}
