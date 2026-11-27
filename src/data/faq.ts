/**
 * Perguntas frequentes. Esta lista gera as duas coisas:
 *  - o acordeão da seção "Perguntas frequentes" (src/components/sections/Faq.astro)
 *  - o JSON-LD FAQPage que o Google lê (src/layouts/Base.astro)
 * Assim o texto visível e o dos dados estruturados nunca ficam diferentes.
 *
 * `answer`: um parágrafo por item. No JSON-LD os parágrafos viram um texto só.
 * `sources`: links de referência mostrados em letra pequena abaixo da resposta (opcional).
 */

export interface FaqItem {
  question: string;
  answer: string[];
  sources?: { label: string; href: string }[];
  open?: boolean;
}

export const faq: FaqItem[] = [
  {
    question: 'A terapia online funciona para ansiedade e sobrecarga?',
    open: true,
    answer: [
      'Sim, a terapia online pode ajudar na ansiedade e na sobrecarga. A Terapia Cognitivo-Comportamental (TCC) é uma das abordagens mais estudadas no mundo para a ansiedade, e as pesquisas mostram que a terapia por videochamada funciona de forma parecida com a presencial.',
      'Para a sobrecarga e o estresse do dia a dia, estudos também mostram que a TCC ajuda a reduzir os sintomas.',
      'Cada pessoa tem o seu ritmo e nenhuma terapia garante resultado. Por isso, combinamos objetivos juntas e vamos revisando o caminho ao longo das sessões.',
    ],
    sources: [
      { label: 'Hofmann et al., 2012', href: 'https://pubmed.ncbi.nlm.nih.gov/23459093/' },
      { label: 'Fernandez et al., 2021', href: 'https://doi.org/10.1002/cpp.2594' },
      { label: 'Hedman-Lagerlöf et al., 2023', href: 'https://pubmed.ncbi.nlm.nih.gov/37159350/' },
      {
        label: 'Ruotsalainen et al., 2015 (Cochrane)',
        href: 'https://www.cambridge.org/core/journals/bjpsych-advances/article/preventing-occupational-stress-in-healthcare-workers-a-cochrane-review/EADA1A0765B8AAA966A1D905017385C2',
      },
    ],
  },
  {
    question: 'O que é Terapia Cognitivo-Comportamental (TCC)?',
    answer: [
      'A Terapia Cognitivo-Comportamental (TCC) é uma abordagem da psicologia que trabalha a relação entre pensamentos, emoções e comportamentos. Na prática, psicóloga e paciente definem objetivos juntas, e a paciente pratica no dia a dia as estratégias combinadas nas sessões.',
    ],
  },
  {
    question: 'Como saber se eu preciso de terapia?',
    answer: [
      'Você pode procurar terapia quando preocupações, autocobrança ou cansaço ocupam espaço demais na sua rotina, no seu sono, no seu corpo ou nos seus relacionamentos. Você não precisa estar em crise para começar.',
    ],
  },
  {
    question: 'Como é a primeira sessão?',
    answer: [
      'A primeira sessão é uma conversa para eu entender o que te trouxe até aqui, como está a sua rotina e o que você espera da terapia. Você também tira dúvidas sobre como o processo funciona, sem pressa e sem precisar ter tudo organizado antes.',
    ],
  },
  {
    question: 'As sessões online são sigilosas?',
    answer: [
      'Sim. O sigilo profissional, previsto no Código de Ética Profissional do Psicólogo, vale para o atendimento online da mesma forma que no presencial. Para aproveitar melhor a sessão, procure um lugar reservado, com internet estável e, se possível, fones de ouvido.',
    ],
  },
  {
    question: 'Posso fazer terapia online de qualquer lugar?',
    answer: [
      'Sim. Como as sessões acontecem por videochamada, você participa de onde estiver, desde que seja um lugar reservado e com boa conexão de internet.',
    ],
  },
  {
    question: 'Qual a diferença entre terapia online e presencial?',
    answer: [
      'A principal diferença é o formato: o atendimento online acontece por videochamada, e o presencial, no consultório, com os mesmos princípios éticos e técnicos. No online, você economiza o tempo de deslocamento e faz a sessão em um ambiente que já conhece, o que ajuda a manter a regularidade das sessões.',
    ],
  },
  {
    question: 'Como agendar, e quais são os valores e horários?',
    answer: [
      'O agendamento é feito pelo WhatsApp da Letícia Vandes, (51) 99018-6517. Valores e horários disponíveis são combinados no primeiro contato.',
    ],
  },
  {
    question: 'A terapia online serve para momentos de crise?',
    answer: [
      'A psicoterapia é um acompanhamento contínuo e não substitui o atendimento de emergência. Se você estiver em sofrimento intenso ou pensando em se machucar, ligue 188 (Centro de Valorização da Vida, CVV, 24 horas, ligação gratuita) ou procure o serviço de urgência mais próximo.',
    ],
  },
];
