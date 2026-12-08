export const siteContent = {
  companyName: 'Colombo',
  tagline: 'Soluções Tecnológicas',
  navigation: [
    { label: 'Início', href: '#inicio' },
    { label: 'Serviços', href: '#servicos' },
    { label: 'Marcas', href: '#marcas' },
    { label: 'Empresa', href: '#empresa' },
  ],
  whatsappNumber: '5512991694187',
  whatsappMessage: 'Olá! Gostaria de conhecer melhor as soluções da Colombo.',
  hero: {
    eyebrow: 'Conectividade · Segurança · Acesso',
    titlePrefix: 'Tecnologia que',
    titleEmphasis: 'conecta e protege.',
    description:
      'Redes, controle de acesso e identificação facial para empresas. Apresentamos as soluções que a Colombo representa e instala.',
    highlights: ['Redes e infraestrutura', 'Segurança e acesso', 'Suporte de TI'],
  },
  services: {
    eyebrow: 'O que fazemos',
    title: 'Soluções para conectar, controlar e proteger.',
    intro: 'Tecnologia pensada para a rotina e as necessidades de cada empresa.',
    items: [
      {
        number: '01',
        category: 'Redes',
        title: 'Redes e infraestrutura',
        description: 'Instalação, organização e suporte para redes de dados.',
      },
      {
        number: '02',
        category: 'Acesso',
        title: 'Catracas digitais',
        description: 'Controle de entrada e saída integrado à rotina da empresa.',
      },
      {
        number: '03',
        category: 'Identificação',
        title: 'Portões e reconhecimento facial',
        description: 'Acesso automatizado com identificação e segurança.',
      },
    ],
  },
  partners: {
    eyebrow: 'Nossas parcerias',
    title: 'Marcas representadas',
    items: ['Marca parceira 1', 'Marca parceira 2', 'Marca parceira 3'],
  },
  about: {
    eyebrow: 'Sobre a Colombo',
    title: 'Experiência e parceria em cada projeto.',
    description:
      'A Colombo oferece soluções de tecnologia, conectividade e segurança para empresas. Como representante de marcas parceiras, ajuda cada cliente a encontrar a solução adequada para sua necessidade.',
  },
  address: '',
};

export function getWhatsAppUrl() {
  const number = siteContent.whatsappNumber.replace(/\D/g, '');
  const baseUrl = number ? `https://wa.me/${number}` : 'https://wa.me/';
  return `${baseUrl}?text=${encodeURIComponent(siteContent.whatsappMessage)}`;
}
