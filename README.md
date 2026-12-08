# Colombo Soluções Tecnológicas

Site institucional estático feito com React e Vite. O conteúdo é separado dos componentes para facilitar ajustes sem mexer no layout.

## Estrutura

- `src/components/SiteChrome.jsx`: cabeçalho e rodapé.
- `src/sections/HeroSection.jsx`: chamada e descrição de abertura.
- `src/sections/ServicesSection.jsx`: serviços.
- `src/sections/PartnersSection.jsx`: marcas representadas.
- `src/sections/AboutSection.jsx`: descrição da empresa e símbolo.
- `src/data/siteContent.js`: textos, links, telefone e conteúdo das seções.
- `src/styles/`: estilos globais e estilos separados por seção/componente.
- `src/assets/`: variantes oficiais do logo e recortes do símbolo para fundos claros e escuros.

## Desenvolvimento e build

```sh
npm install
npm run dev
npm run build
```

O build estático é gerado em `dist/`, pronto para publicar em hospedagem estática como Cloudflare Pages.

## Alterar conteúdo

Edite `src/data/siteContent.js` para mudar títulos, descrições, serviços, marcas, endereço e mensagem do WhatsApp. O telefone está no formato internacional, somente dígitos: `5512991694187`.
