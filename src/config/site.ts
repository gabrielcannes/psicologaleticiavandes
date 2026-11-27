/**
 * Dados do site num lugar só. Mudou telefone, link ou ID? Troque aqui e o site inteiro acompanha.
 */

export const SITE_URL = 'https://psicologaleticiavandes.com.br/';

/** Google Analytics 4 (Admin > Fluxos de dados > Web). Enquanto for G-XXXXXXXXXX, nada é carregado. */
export const GA_ID = 'G-XXXXXXXXXX';

/**
 * Data da última atualização do conteúdo (vai no JSON-LD como dateModified).
 * Ao mexer nos textos, atualize aqui e o `lastmod` do public/sitemap.xml.
 */
export const DATE_MODIFIED = '2026-11-25';

export const PHONE_DISPLAY = '(51) 99018-6517';
export const PHONE_E164 = '+5551990186517';

/** Link do WhatsApp com a mensagem inicial já preenchida. */
export const WHATSAPP_URL =
  'https://wa.me/5551990186517?text=' +
  encodeURIComponent('Olá, Letícia! Gostaria de agendar uma sessão.');

export const INSTAGRAM_URL = 'https://www.instagram.com/leticiavandespsi/';
export const DEVELOPER_URL = 'https://www.linkedin.com/in/gabriel-coelho-cannes-406a84140/';

export const OG_IMAGE = `${SITE_URL}assets/og-leticia-vandes.jpg`;

export const TITLE = 'Psicóloga Online para Mulheres | Letícia Vandes · TCC';
export const DESCRIPTION =
  'Psicóloga online para mulheres com ansiedade e sobrecarga. Letícia Vandes (CRP 07/39692) atende em Terapia Cognitivo-Comportamental (TCC), por videochamada. Agende pelo WhatsApp.';
