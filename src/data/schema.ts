/**
 * Dados estruturados (JSON-LD) que o Google e os assistentes de IA leem.
 * Valide em https://validator.schema.org depois de mudar algo aqui.
 */
import { faq } from './faq';
import {
  SITE_URL, TITLE, DESCRIPTION, DATE_MODIFIED, OG_IMAGE, INSTAGRAM_URL, PHONE_E164,
} from '../config/site';

const id = (frag: string) => `${SITE_URL}#${frag}`;

export const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': id('site'),
      url: SITE_URL,
      name: 'Letícia Vandes, psicóloga',
      inLanguage: 'pt-BR',
    },
    {
      '@type': 'WebPage',
      '@id': id('webpage'),
      url: SITE_URL,
      name: TITLE,
      description: DESCRIPTION,
      dateModified: DATE_MODIFIED,
      inLanguage: 'pt-BR',
      isPartOf: { '@id': id('site') },
      about: { '@id': id('servico') },
      primaryImageOfPage: { '@type': 'ImageObject', url: OG_IMAGE, width: 1200, height: 630 },
    },
    {
      '@type': 'Person',
      '@id': id('leticia'),
      name: 'Letícia Vandes',
      jobTitle: 'Psicóloga clínica',
      description:
        'Letícia Vandes é psicóloga clínica (CRP 07/39692). Atende online, em Terapia Cognitivo-Comportamental (TCC), mulheres com ansiedade e sobrecarga.',
      url: SITE_URL,
      image: OG_IMAGE,
      knowsAbout: [
        'Terapia Cognitivo-Comportamental', 'ansiedade', 'estresse', 'sobrecarga', 'autocobrança',
        'perfeccionismo', 'procrastinação', 'crises de ansiedade', 'ataques de pânico',
      ],
      // Se ela criar LinkedIn, Doctoralia ou perfil no CRP, acrescente o link aqui.
      sameAs: [INSTAGRAM_URL],
      hasCredential: {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'Registro profissional',
        name: 'CRP 07/39692',
        recognizedBy: { '@type': 'Organization', name: 'Conselho Regional de Psicologia' },
      },
    },
    {
      '@type': 'ProfessionalService',
      '@id': id('servico'),
      name: 'Psicoterapia online com Letícia Vandes',
      description: 'Psicoterapia online (Terapia Cognitivo-Comportamental) para mulheres com ansiedade e sobrecarga.',
      serviceType: 'Psicoterapia online (Terapia Cognitivo-Comportamental)',
      url: SITE_URL,
      image: OG_IMAGE,
      provider: { '@id': id('leticia') },
      areaServed: { '@type': 'Country', name: 'Brasil' },
      availableLanguage: 'pt-BR',
      audience: { '@type': 'Audience', audienceType: 'Mulheres adultas com ansiedade e sobrecarga' },
      sameAs: [INSTAGRAM_URL],
      telephone: PHONE_E164,
    },
    {
      '@type': 'FAQPage',
      '@id': id('faq'),
      inLanguage: 'pt-BR',
      isPartOf: { '@id': id('webpage') },
      mainEntity: faq.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer.join(' ') },
      })),
    },
  ],
};
