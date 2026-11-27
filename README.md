# Site da Letícia Vandes (psicóloga online), versão minimalista

> Feito com [Astro](https://astro.build): cada seção da página é um componente em `src/components/`, e o build gera um HTML estático (sem JavaScript de framework no navegador). No Cloudflare Pages: Build command `npm run build`, Build output directory `dist`. Cada `git push` na branch `main` publica sozinho.

Página única. Rolagem normal: só uma entrada suave (fade + subida curta) em cada bloco, sem telas fixas, parallax ou rolagem lateral.

**Rodar no computador** (precisa do Node 22.23 ou mais novo; o arquivo `.node-version` faz o Cloudflare usar o Node 24):

```
npm install        # só na primeira vez
npm run dev        # abre em http://localhost:4321 e atualiza sozinho ao salvar
npm run build      # gera o site final em dist/
npm run preview    # mostra o dist/ como vai ficar no ar
```

## 1. O que você precisa preencher antes de publicar

O domínio já está colocado: `psicologaleticiavandes.com.br` (sem `www`) em `src/config/site.ts` (`SITE_URL`) e `astro.config.mjs` (`site`), além de `public/sitemap.xml` e `public/robots.txt`. Se mudar de domínio, troque nesses 4 arquivos.

Falta só o ID do Google Analytics (veja a seção 3): troque `GA_ID` em `src/config/site.ts`.

Os botões "Agendar sessão" abrem o WhatsApp dela (o mesmo número do link do Instagram). Telefone, link do WhatsApp, Instagram e mensagem inicial ficam todos em `src/config/site.ts`: trocando lá, todos os botões e links acompanham.

## 2. Publicar (Cloudflare Pages, grátis, uso comercial liberado)

1. Crie um repositório no GitHub e suba esta pasta.
2. Cloudflare > Workers & Pages > Create application > Pages > Connect to Git.
3. Framework preset: **Astro**. Build command: `npm run build`. Build output directory: `dist`.
4. Depois do primeiro deploy: Custom domains > adicione o domínio.
5. O arquivo `public/_headers` já configura cache e cabeçalhos de segurança. O CSS e o JS gerados pelo Astro ganham um nome novo a cada mudança (`/_astro/index.XXXX.css`), então ninguém fica preso numa versão velha guardada no navegador.

Evite o plano Hobby da Vercel para este site: ele é só para uso não comercial.

## 3. SEO: o que foi feito contra a concorrente e o que falta

Alvo: **"psicóloga online para mulheres"**. Concorrente analisada: psivaleriaferreira.com.br
(aparece entre os primeiros resultados dessa busca; a posição varia por local e histórico).

O que a concorrente faz bem (e a nossa página agora também faz):

| Ponto | Concorrente | Nossa página |
|---|---|---|
| Frase exata no `<title>` | "Psicóloga Online para Mulheres \| Psicóloga Valéria Ferreira" | "Psicóloga Online para Mulheres \| Letícia Vandes · TCC" |
| Frase exata na meta description e no H1 | sim (H1 repetido duas vezes) | sim, um único H1 (kicker "Psicóloga online para mulheres" + frase emocional) |
| Dores nomeadas (ansiedade, esgotamento, autocobrança...) | seis H3 de dores | seção de reconhecimento + padrões + lista "Temas que acompanho" |
| FAQ | 6 perguntas, sem marcação | 9 perguntas com `<details>` e JSON-LD FAQPage (os dois saem da mesma lista em `src/data/faq.ts`, então ficam sempre iguais) |
| Credenciais (CRP, formação) | sim | CRP 07/39692 no texto de apresentação, no rodapé e nos dados estruturados |

Onde dá para passar a concorrente (a página dela não tem): dados estruturados (WebSite, WebPage,
Person, ProfessionalService, FAQPage), um único H1, HTML leve, sem vídeo e sem Tag Manager (o Analytics só carrega depois do aceite, o que protege os Core Web Vitals),
navegação por âncoras, marca consistente (nome igual em title, OG e texto) e `hreflang`/canonical.

O que **não** foi copiado de propósito: preço promocional ("de R$ 297 por R$ 97"), "sessão de ativação",
depoimentos de pacientes, números de atendimentos. São justamente os pontos que o Código de Ética
(art. 20) e as orientações dos CRPs tratam como sensíveis (valores, previsão de resultados, autopromoção).
Confirme com o CRP antes de incluir qualquer um deles.

Checklist (o ranking depende muito do que acontece **fora** da página):

- [x] Domínio trocado. Depois de publicar, conferir `https://psicologaleticiavandes.com.br/robots.txt` e `/sitemap.xml`.
- [ ] Cadastrar o site no Google Search Console, enviar o sitemap e pedir indexação da página inicial.
- [ ] Criar o Perfil da Empresa no Google (empresa que atende online, sem endereço público) e ligar ao site.
- [x] CRP e WhatsApp preenchidos (retirados do Instagram dela).
- [ ] Se ela quiser, acrescentar formação, especializações e o nº do cadastro e-Psi (veja o comentário `DICA` em `src/components/sections/Sobre.astro`).
- [ ] Confirmar com a Letícia os textos de "Como funciona" e das perguntas (formato, valores, horários).
- [ ] Colocar o link do site em tudo que ela já tem: LinkedIn, Instagram (se houver), perfil no CRP/e-Psi,
      Doctoralia e diretórios de psicólogos. Links de sites reais e relevantes valem mais que qualquer ajuste de texto.
- [ ] Se ela criar LinkedIn, Doctoralia ou perfil no CRP, acrescentar o link no `sameAs` da `Person` em `src/data/schema.ts` (o Instagram já está).
- [ ] Rodar o PageSpeed Insights (mobile) e anotar LCP, CLS e INP como linha de base.
- [ ] Validar o JSON-LD em https://validator.schema.org (o Google quase não mostra o rich result de FAQ
      para este tipo de site; o conteúdo ainda ajuda em buscas por pergunta e em respostas de IA).
- [ ] Próximo passo de maior retorno: uma página por tema ("psicóloga online para ansiedade",
      "autocobrança", "procrastinação", "crises de ansiedade") ligando para esta página inicial.

### Estrutura dos textos (SEO e respostas de IA)

Os textos seguem a parte de otimização de conteúdo para buscadores de IA (AEO), adaptada ao português:

- **Resposta primeiro.** Cada bloco abre com a informação principal em uma frase ("O atendimento psicológico é online, por videochamada, individual e sigiloso."). O contexto vem depois.
- **Blocos que se explicam sozinhos.** Cada parágrafo, card e resposta do FAQ faz sentido se for lido fora da página. Por isso repetimos "Letícia Vandes", "online" e "TCC" em vez de usar "ela", "isso" ou "essa abordagem".
- **Frases curtas e afirmativas.** Sujeito, verbo, complemento. Sem "talvez", "geralmente", "pode ser que" onde a informação é um fato (como funciona, o que é TCC, formato do atendimento).
- **Exceção de propósito:** resultados de tratamento nunca são prometidos. A resposta de FAQ sobre eficácia cita estudos e diz que nenhuma terapia garante resultado (Código de Ética, art. 20).
- **Entidades claras.** Nome, CRP 07/39692, "Terapia Cognitivo-Comportamental (TCC)", "psicóloga clínica", "videochamada", "mulheres com ansiedade e sobrecarga" aparecem sempre com a mesma grafia.
- **Atualização visível.** O JSON-LD tem `dateModified`. Ao mexer no conteúdo, atualize a data em 2 lugares: `DATE_MODIFIED` em `src/config/site.ts` e o `lastmod` do `public/sitemap.xml`.
- **`robots.txt`** libera de propósito os robôs de busca e de assistentes de IA (OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User, PerplexityBot). GPTBot, ClaudeBot e Google-Extended são de treinamento de modelos; para bloquear só esses, troque `Allow: /` por `Disallow: /` nos três blocos.

### Google Analytics (GA4)

1. Em analytics.google.com crie uma propriedade e um fluxo de dados **Web**. Copie o ID de medição (formato `G-XXXXXXXXXX`).
2. Em `src/config/site.ts`, troque `GA_ID = 'G-XXXXXXXXXX'` pelo seu ID. É o único lugar.
3. Enquanto o ID for `G-XXXXXXXXXX`, nada é carregado e nenhum aviso aparece.
4. Com ID real, aparece um aviso de cookies com **Recusar** e **Aceitar** do mesmo peso. O Google só é chamado depois do "Aceitar" (LGPD). A escolha fica salva no navegador (`localStorage`, chave `lv-cookies`) e o rodapé tem o link "Preferências de cookies" para mudar de ideia.
5. Sinais de publicidade do Google ficam desligados (`allow_google_signals` e `allow_ad_personalization_signals` = false).
6. Eventos enviados além das visitas: `click_whatsapp` e `click_instagram`, com o parâmetro `link_location` (o id da seção onde estava o link, ou `header`/`footer`). No GA4, vá em Administrador > Eventos e marque `click_whatsapp` como **evento-chave** para contar como conversão.
7. Para ver visitas vindas de assistentes de IA: Relatórios > Aquisição > Aquisição de tráfego, adicione a dimensão "Origem da sessão" e filtre por chatgpt.com, perplexity.ai, gemini.google.com, copilot.microsoft.com etc.
8. Atualize a política de privacidade do site para citar o Google Analytics, se ela existir (ou crie uma página curta).
9. Como só mede quem aceita, os números do Analytics ficam abaixo do tráfego real. Para ver todas as impressões e buscas, use também o Search Console.

## 4. Antes de divulgar

Psicólogos têm regras próprias de publicidade (Código de Ética e normas do CFP/CRP) e,
para atendimento online, o cadastro no e-Psi. Vale a Letícia conferir as normas vigentes
com o CRP dela e revisar os textos (promessas de resultado e linguagem de "venda" são os
pontos sensíveis) e o número no rodapé. O rodapé já traz o CVV (188) para casos de crise.

## 5. Estrutura

```
src/
  pages/index.astro              ordem das seções da página (só isso)
  layouts/Base.astro             <head> (SEO, redes sociais, JSON-LD) + barra, ícones, animação e Analytics
  config/site.ts                 telefone, WhatsApp, Instagram, ID do Analytics, título, descrição, data
  data/faq.ts                    perguntas frequentes (geram a seção e o JSON-LD)
  data/schema.ts                 dados estruturados (JSON-LD) para Google e assistentes de IA
  styles/global.css              fontes, cores, tipografia, botões, ícones e arcos (o que é comum)
  components/
    Header.astro                 barra do topo + menu (HTML, CSS e JS do menu juntos)
    Footer.astro                 rodapé
    WhatsAppButton.astro         botão "Agendar sessão"
    Icon.astro / IconSprite.astro  ícones (uso / desenhos)
    Reveal.astro                 entrada suave dos blocos
    Analytics.astro              Google Analytics + aviso de cookies
    sections/                    uma seção por arquivo, cada uma com o seu CSS:
      Hero, Reconhecimento, Alivio, Sobre, Construir, ComoFunciona, Faq, Agendar
public/
  assets/                        fotos otimizadas (WebP) + imagem de compartilhamento
  fonts/                         Fraunces e Figtree, hospedadas aqui (sem Google Fonts)
  _headers, robots.txt, sitemap.xml
```

**Onde mexer:** um texto ou uma foto de uma seção → o arquivo da seção em `src/components/sections/`. As listas (cartões, passos, temas, diferenciais) ficam no topo de cada arquivo, entre os `---`. Cor, fonte ou botão do site todo → `src/styles/global.css`.

Os estilos de cada componente usam `<style is:global>` de propósito: as classes `lv-*` já são únicas, e assim o CSS se comporta igual ao de um arquivo comum.

Sem JavaScript, ou com `prefers-reduced-motion` ligado, tudo aparece de uma vez, sem animação.
Para deixar a entrada ainda mais discreta (ou desligar), mexa no CSS de `src/components/Reveal.astro`.
