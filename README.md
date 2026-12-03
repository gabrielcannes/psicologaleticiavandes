# Letícia Vandes · Psicóloga Online

Site institucional de **Letícia Vandes**, psicóloga clínica (CRP 07/39692) especializada em Terapia Cognitivo-Comportamental (TCC), com atendimento online para mulheres.

**Produção:** [psicologaleticiavandes.com.br](https://psicologaleticiavandes.com.br)

![Astro](https://img.shields.io/badge/Astro-7.4-BC52EE?logo=astro&logoColor=white)
![Cloudflare Pages](https://img.shields.io/badge/Deploy-Cloudflare%20Pages-F38020?logo=cloudflare&logoColor=white)
![Node](https://img.shields.io/badge/Node-%E2%89%A522.23-339933?logo=node.js&logoColor=white)

---

## Sumário

1. [Visão geral](#visão-geral)
2. [Tecnologias](#tecnologias)
3. [Primeiros passos](#primeiros-passos)
4. [Configuração](#configuração)
5. [Estrutura do projeto](#estrutura-do-projeto)
6. [Deploy](#deploy)
7. [Google Analytics e privacidade](#google-analytics-e-privacidade)
8. [SEO e otimização para IA](#seo-e-otimização-para-ia)
9. [Conformidade ética](#conformidade-ética)
10. [Pendências](#pendências)

---

## Visão geral

Landing page de página única, gerada como HTML estático, sem JavaScript de framework no navegador.

- **Desempenho:** HTML leve, imagens em WebP, fontes hospedadas localmente e nenhum script de terceiros antes do consentimento.
- **Experiência:** rolagem nativa, com uma entrada suave (fade e deslocamento curto) em cada bloco. Não há telas fixas, parallax nem rolagem horizontal.
- **Acessibilidade:** sem JavaScript, ou com `prefers-reduced-motion` ativo, todo o conteúdo aparece imediatamente, sem animação.
- **SEO:** dados estruturados (JSON-LD), um único H1, canonical, `hreflang`, sitemap e `robots.txt` configurados.
- **Privacidade:** o Google Analytics só carrega após o aceite explícito (LGPD).

## Tecnologias

| Camada | Ferramenta |
|---|---|
| Framework | [Astro](https://astro.build) 7.4 (saída estática) |
| Hospedagem | Cloudflare Pages |
| Fontes | Fraunces e Figtree (self-hosted) |
| Métricas | Google Analytics 4, condicionado a consentimento |

## Primeiros passos

### Pré-requisitos

- Node.js **22.23** ou superior. O arquivo `.node-version` fixa o Node 24 no ambiente de build do Cloudflare.

### Comandos

```bash
npm install       # instala as dependências
npm run dev       # servidor local em http://localhost:4321 com recarga automática
npm run build     # gera o site de produção em dist/
npm run preview   # serve o conteúdo de dist/ para conferência final
```

## Configuração

As informações de contato e de identidade ficam centralizadas em [`src/config/site.ts`](src/config/site.ts). Uma alteração nesse arquivo se reflete em todos os botões e links do site.

| Constante | Descrição |
|---|---|
| `SITE_URL` | Domínio canônico (`https://psicologaleticiavandes.com.br`, sem `www`) |
| `GA_ID` | ID de medição do GA4 (`G-XXXXXXXXXX` mantém o Analytics desativado) |
| `PHONE_DISPLAY`, `PHONE_E164` | Telefone exibido e em formato internacional |
| `WHATSAPP_URL` | Link do WhatsApp com a mensagem inicial. Os botões "Agendar sessão" usam este link |
| `INSTAGRAM_URL` | Perfil do Instagram |
| `TITLE`, `DESCRIPTION`, `OG_IMAGE` | Metadados do `<head>` e das prévias em redes sociais |
| `DATE_MODIFIED` | Data de última atualização exibida no JSON-LD |

### Troca de domínio

O domínio aparece em quatro arquivos, que devem ser atualizados juntos:

- `src/config/site.ts` (`SITE_URL`)
- `astro.config.mjs` (`site`)
- `public/sitemap.xml`
- `public/robots.txt`

### Atualização de conteúdo

Sempre que o conteúdo mudar, atualize a data em dois lugares: `DATE_MODIFIED` em `src/config/site.ts` e `lastmod` em `public/sitemap.xml`.

## Estrutura do projeto

```text
src/
├── pages/index.astro             Ordem das seções da página
├── layouts/Base.astro            <head> (SEO, Open Graph, JSON-LD), ícones, animação e Analytics
├── config/site.ts                Contatos, ID do Analytics, metadados e data de atualização
├── data/
│   ├── faq.ts                    Perguntas frequentes (alimentam a seção e o JSON-LD)
│   └── schema.ts                 Dados estruturados para buscadores e assistentes de IA
├── styles/global.css             Tokens de design: fontes, cores, tipografia, botões e ícones
└── components/
    ├── Header.astro              Barra superior e menu
    ├── Footer.astro              Rodapé
    ├── WhatsAppButton.astro      Botão "Agendar sessão"
    ├── Icon.astro                Uso de ícones
    ├── IconSprite.astro          Definição dos ícones (sprite SVG)
    ├── Reveal.astro              Animação de entrada dos blocos
    ├── Analytics.astro           Google Analytics e aviso de cookies
    └── sections/                 Uma seção por arquivo, cada uma com o próprio CSS
        ├── Hero.astro
        ├── Reconhecimento.astro
        ├── Alivio.astro
        ├── Sobre.astro
        ├── Construir.astro
        ├── ComoFunciona.astro
        ├── Faq.astro
        └── Agendar.astro

public/
├── assets/                       Fotos otimizadas (WebP) e imagem de compartilhamento
├── fonts/                        Arquivos das fontes
├── _headers                      Cache e cabeçalhos de segurança
├── robots.txt
└── sitemap.xml
```

### Guia de edição

| Para alterar | Edite |
|---|---|
| Texto ou foto de uma seção | O arquivo correspondente em `src/components/sections/`. Listas (cartões, passos, temas, diferenciais) ficam no frontmatter, entre os `---` |
| Perguntas frequentes | `src/data/faq.ts` |
| Cores, fontes e botões globais | `src/styles/global.css` |
| Intensidade da animação de entrada | CSS de `src/components/Reveal.astro` |
| Ordem das seções | `src/pages/index.astro` |

> **Convenção de estilos:** os componentes usam `<style is:global>` de forma intencional. Como todas as classes têm o prefixo `lv-` e são únicas, o CSS se comporta como uma folha de estilo comum, sem o escopo automático do Astro.

## Deploy

O site é publicado no **Cloudflare Pages**, cujo plano gratuito permite uso comercial. Cada `git push` na branch `main` dispara um novo deploy automaticamente.

### Configuração inicial

1. Publique o repositório no GitHub.
2. No Cloudflare, acesse **Workers & Pages → Create application → Pages → Connect to Git**.
3. Defina:
   - **Framework preset:** Astro
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Após o primeiro deploy, adicione o domínio em **Custom domains**.

### Cache

O arquivo `public/_headers` define as políticas de cache e os cabeçalhos de segurança. Os arquivos CSS e JS gerados pelo Astro recebem um hash no nome (`/_astro/index.XXXX.css`) a cada alteração, o que garante que os visitantes nunca recebam uma versão desatualizada.

> O plano Hobby da Vercel não é indicado para este projeto, pois restringe o uso a fins não comerciais.

## Google Analytics e privacidade

### Ativação

1. Em [analytics.google.com](https://analytics.google.com), crie uma propriedade e um fluxo de dados do tipo **Web**.
2. Copie o ID de medição (formato `G-XXXXXXXXXX`) e substitua o valor de `GA_ID` em `src/config/site.ts`.

Enquanto o ID for o valor padrão, nenhum script é carregado e nenhum aviso de cookies é exibido.

### Consentimento (LGPD)

- Com um ID válido, o site exibe um aviso com os botões **Recusar** e **Aceitar**, de mesmo peso visual.
- O Google só é chamado após o aceite. A escolha fica salva no `localStorage` (chave `lv-cookies`).
- O link "Preferências de cookies", no rodapé, permite rever a escolha a qualquer momento.
- Os sinais de publicidade ficam desativados (`allow_google_signals` e `allow_ad_personalization_signals` = `false`).
- A política de privacidade do site, se houver, deve mencionar o uso do Google Analytics.

### Eventos

| Evento | Parâmetro | Descrição |
|---|---|---|
| `click_whatsapp` | `link_location` | Clique em um link do WhatsApp |
| `click_instagram` | `link_location` | Clique em um link do Instagram |

O parâmetro `link_location` traz o `id` da seção de origem, ou `header`/`footer`. Para medir conversões, marque `click_whatsapp` como **evento-chave** em **Administrador → Eventos**.

### Leitura dos dados

- **Tráfego vindo de assistentes de IA:** em **Relatórios → Aquisição → Aquisição de tráfego**, adicione a dimensão "Origem da sessão" e filtre por `chatgpt.com`, `perplexity.ai`, `gemini.google.com`, `copilot.microsoft.com` etc.
- **Subnotificação esperada:** como o Analytics só mede quem aceita os cookies, os números ficam abaixo do tráfego real. Use o Google Search Console para ver impressões e buscas completas.

## SEO e otimização para IA

### Palavra-chave principal

**"psicóloga online para mulheres"**

### Análise competitiva

A página foi construída a partir de uma análise de um site concorrente bem posicionado para essa busca (psivaleriaferreira.com.br; a posição varia conforme local e histórico do usuário).

| Critério | Concorrente | Este site |
|---|---|---|
| Palavra-chave exata no `<title>` | Sim | "Psicóloga Online para Mulheres \| Letícia Vandes · TCC" |
| Palavra-chave na meta description e no H1 | Sim (H1 duplicado) | Sim, com um único H1 |
| Dores nomeadas (ansiedade, esgotamento, autocobrança) | Seis H3 | Seção de reconhecimento, padrões e lista de temas |
| FAQ | 6 perguntas, sem marcação | 9 perguntas com `<details>` e JSON-LD `FAQPage`, geradas da mesma fonte (`src/data/faq.ts`) |
| Credenciais | Sim | CRP no texto, no rodapé e nos dados estruturados |

**Diferenciais técnicos deste site:** dados estruturados (`WebSite`, `WebPage`, `Person`, `ProfessionalService`, `FAQPage`), H1 único, HTML leve, ausência de vídeo e de Tag Manager (o que protege os Core Web Vitals), navegação por âncoras, marca consistente em title, Open Graph e texto, além de canonical e `hreflang`.

**Não adotado intencionalmente:** preço promocional, "sessão de ativação", depoimentos de pacientes e número de atendimentos. Esses pontos são tratados como sensíveis pelo Código de Ética Profissional do Psicólogo (art. 20) e pelas orientações dos CRPs. Qualquer inclusão deve ser validada antes com o CRP.

### Diretrizes de conteúdo (AEO)

Os textos seguem práticas de otimização para mecanismos de resposta (Answer Engine Optimization), adaptadas ao português:

- **Resposta primeiro:** cada bloco abre com a informação principal em uma frase, e o contexto vem depois.
- **Blocos autossuficientes:** cada parágrafo, card e resposta do FAQ faz sentido fora da página. Por isso, termos como "Letícia Vandes", "online" e "TCC" são repetidos em vez de substituídos por pronomes.
- **Frases curtas e afirmativas:** sujeito, verbo e complemento, sem atenuantes ("talvez", "geralmente") quando a informação é um fato.
- **Sem promessa de resultado:** a resposta sobre eficácia cita estudos e deixa claro que nenhuma terapia garante resultados (Código de Ética, art. 20).
- **Entidades consistentes:** nome, CRP, "Terapia Cognitivo-Comportamental (TCC)", "psicóloga clínica" e "videochamada" aparecem sempre com a mesma grafia.
- **Atualização visível:** o JSON-LD inclui `dateModified` (veja [Atualização de conteúdo](#atualização-de-conteúdo)).

### Robôs e rastreadores

O `robots.txt` libera intencionalmente os robôs de busca e de assistentes de IA (`OAI-SearchBot`, `ChatGPT-User`, `Claude-SearchBot`, `Claude-User`, `PerplexityBot`). Os agentes `GPTBot`, `ClaudeBot` e `Google-Extended` são usados para treinamento de modelos. Para bloqueá-los, troque `Allow: /` por `Disallow: /` nos respectivos blocos.

## Conformidade ética

A publicidade de serviços psicológicos segue regras próprias (Código de Ética Profissional e resoluções do CFP/CRP), e o atendimento online exige cadastro no **e-Psi**. Antes da divulgação, recomenda-se:

- Conferir as normas vigentes com o CRP.
- Revisar os textos, em especial promessas de resultado e linguagem comercial.
- Confirmar os dados de contato exibidos no rodapé.

O rodapé inclui o contato do **CVV (188)** para situações de crise.

## Pendências

### Configuração

- [x] Domínio definido nos arquivos de configuração
- [x] CRP e WhatsApp preenchidos
- [ ] Inserir o ID do Google Analytics (`GA_ID`)
- [ ] Após publicar, validar `/robots.txt` e `/sitemap.xml` em produção

### Conteúdo

- [ ] Validar com a Letícia os textos de "Como funciona" e do FAQ (formato, valores, horários)
- [ ] Incluir formação, especializações e número do cadastro e-Psi, se desejado (veja o comentário `DICA` em `src/components/sections/Sobre.astro`)

### SEO e presença digital

- [ ] Cadastrar o site no Google Search Console, enviar o sitemap e solicitar indexação
- [ ] Criar o Perfil da Empresa no Google (atendimento online, sem endereço público) e vinculá-lo ao site
- [ ] Adicionar o link do site em todos os perfis existentes: LinkedIn, Instagram, CRP/e-Psi, Doctoralia e diretórios de psicólogos
- [ ] Incluir novos perfis no `sameAs` da entidade `Person` em `src/data/schema.ts` (o Instagram já está incluído)
- [ ] Registrar a linha de base de LCP, CLS e INP no PageSpeed Insights (mobile)
- [ ] Validar o JSON-LD em [validator.schema.org](https://validator.schema.org)
- [ ] Criar páginas por tema ("psicóloga online para ansiedade", "autocobrança", "procrastinação", "crises de ansiedade") com links para a página inicial

> O rich result de FAQ raramente é exibido pelo Google para este tipo de site, mas o conteúdo estruturado continua relevante para buscas por perguntas e para respostas de assistentes de IA.
