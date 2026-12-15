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
    question: 'Como funciona o atendimento online?',
    open: true,
    answer: [
      'As sessões acontecem por videochamada, pelo Google Meet, com duração de 50 minutos. Você só precisa de um dispositivo com câmera, internet e um local reservado.',
    ],
  },
  {
    question: 'Preciso saber exatamente o que quero trabalhar e falar antes de começar?',
    answer: [
      'Não. Você não precisa chegar sabendo exatamente o que dizer ou por onde começar. Vamos compreender juntas o que está acontecendo, e eu vou te guiando ao longo das sessões.',
    ],
  },
  {
    question: 'O que é Terapia Cognitivo-Comportamental (TCC)?',
    answer: [
      'É uma abordagem da psicologia amplamente estudada e com forte respaldo científico. Busca compreender como pensamentos, emoções e comportamentos se relacionam, ajudando você a desenvolver formas mais saudáveis de lidar com as dificuldades.',
    ],
  },
  {
    question: 'O atendimento é sigiloso?',
    answer: [
      'Sim. Tudo o que é compartilhado durante as sessões é protegido pelo sigilo profissional, conforme as normas do Conselho Federal de Psicologia.',
    ],
  },
  {
    question: 'Quais são os valores?',
    answer: [
      'O valor é informado no primeiro contato pelo WhatsApp. Assim, também posso explicar como funcionam os pagamentos.',
    ],
  },
  {
    question: 'Atende por convênio?',
    answer: [
      'Os atendimentos são particulares. Alguns planos oferecem reembolso para consultas fora da rede credenciada, dependendo da cobertura contratada. Posso emitir o recibo para que você consulte essa possibilidade com seu convênio.',
    ],
  },
  {
    question: 'Posso fazer terapia online de qualquer lugar?',
    answer: [
      'Sim! Você pode participar de onde estiver, desde que tenha uma boa conexão com a internet e um local reservado para a sessão.',
    ],
  },
  {
    question: 'Como faço para agendar?',
    answer: [
      'É só clicar em “Agendar sessão” e me enviar uma mensagem pelo WhatsApp. Conversamos sobre o que você procura, esclareço suas dúvidas e, se fizer sentido para você, combinamos a primeira sessão.',
    ],
  },
  {
    question: 'Precisa de ajuda imediata?',
    answer: [
      'Em situações de crise ou risco à vida, procure um serviço de emergência, como o SAMU (192). Se precisar conversar, o CVV (188) oferece apoio emocional gratuito, 24 horas por dia.',
    ],
  },
];
