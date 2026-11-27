# Site da Letícia Vandes (psicóloga online), versão minimalista

> Estrutura do repositório: o site fica na pasta `public/` (é o que a Cloudflare Pages publica). Este README e o resto da raiz **não** vão para o ar. No Cloudflare Pages: Build command vazio, Build output directory = `public`. Cada `git push` na branch `main` publica sozinho.

Página única, estática (HTML, CSS e JS puros, sem build). Rolagem normal: só uma entrada suave (fade + subida curta) em cada bloco, sem telas fixas, parallax ou rolagem lateral. Abre direto no navegador,
mas para testar de verdade use um servidor local (`npx serve .` ou `python3 -m http.server`).

## 1. O que você precisa preencher antes de publicar

O domínio já está colocado: `psicologaleticiavandes.com.br` (sem `www`) em `index.html` (canonical, og:url, og:image, JSON-LD), `sitemap.xml` e `robots.txt`. Se mudar de domínio, procure por ele com Ctrl+Shift+F no VS Code e troque nos 3 arquivos.

Falta só o ID do Google Analytics (veja a seção 3): troque `G-XXXXXXXXXX` no final do `index.html`.

Os botões "Agendar sessão" abrem o WhatsApp dela (o mesmo número do link do Instagram). Se ela preferir
Calendly, formulário ou e-mail, é só trocar o `href` dos botões.

## 2. Publicar (Cloudflare Pages, grátis, uso comercial liberado)

1. Crie um repositório no GitHub e suba esta pasta.
2. Cloudflare > Workers & Pages > Create application > Pages > Connect to Git.
3. Framework preset: **None**. Build command: vazio. Build output directory: `public`.
4. Depois do primeiro deploy: Custom domains > adicione o domínio.
5. O arquivo `_headers` já configura cache e cabeçalhos de segurança.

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
| FAQ | 6 perguntas, sem marcação | 9 perguntas com `<details>` e JSON-LD FAQPage (HTML e JSON-LD devem ficar iguais) |
| Credenciais (CRP, formação) | sim | CRP 07/39692 no texto de apresentação, no rodapé e nos dados estruturados |

Onde dá para passar a concorrente (a página dela não tem): dados estruturados (WebSite, WebPage,
Person, ProfessionalService, FAQPage), um único H1, HTML leve, sem vídeo e sem Tag Manager (o Analytics só carrega depois do aceite, o que protege os Core Web Vitals),
navegação por âncoras, marca consistente (nome igual em title, OG e texto) e `hreflang`/canonical.

O que **não** foi copiado de propósito: preço promocional ("de R$ 297 por R$ 97"), "sessão de ativação",
depoimentos de pacientes, números de atendimentos. São justamente os pontos que o Código de Ética
(art. 20) e as orientações dos CRPs tratam como sensíveis (valores, previsão de resultados, autopromoção).
Confirme com o CRP antes de incluir qualquer um deles.

Checklist (o ranking depende muito do que acontece **fora** da página):

- [x] Domínio trocado nos 3 arquivos. Depois de publicar, conferir `https://psicologaleticiavandes.com.br/robots.txt` e `/sitemap.xml`.
- [ ] Cadastrar o site no Google Search Console, enviar o sitemap e pedir indexação da página inicial.
- [ ] Criar o Perfil da Empresa no Google (empresa que atende online, sem endereço público) e ligar ao site.
- [x] CRP e WhatsApp preenchidos (retirados do Instagram dela).
- [ ] Se ela quiser, acrescentar formação, especializações e o nº do cadastro e-Psi (veja o comentário `DICA` na seção Sobre).
- [ ] Confirmar com a Letícia os textos de "Como funciona" e das perguntas (formato, valores, horários).
- [ ] Colocar o link do site em tudo que ela já tem: LinkedIn, Instagram (se houver), perfil no CRP/e-Psi,
      Doctoralia e diretórios de psicólogos. Links de sites reais e relevantes valem mais que qualquer ajuste de texto.
- [ ] Se ela criar LinkedIn, Doctoralia ou perfil no CRP, acrescentar o link no `sameAs` da `Person` no JSON-LD (o Instagram já está).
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
- **Atualização visível.** O rodapé mostra "Atualizado em", e o JSON-LD tem `dateModified`. Ao mexer no conteúdo, atualize a data em 3 lugares: o `<time>` do rodapé, o `dateModified` no JSON-LD e o `lastmod` do `sitemap.xml`.
- **`robots.txt`** libera de propósito os robôs de busca e de assistentes de IA (OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User, PerplexityBot). GPTBot, ClaudeBot e Google-Extended são de treinamento de modelos; para bloquear só esses, troque `Allow: /` por `Disallow: /` nos três blocos.

### Google Analytics (GA4)

1. Em analytics.google.com crie uma propriedade e um fluxo de dados **Web**. Copie o ID de medição (formato `G-XXXXXXXXXX`).
2. No final do `index.html`, troque `G-XXXXXXXXXX` em `<script src="main.js" data-ga="G-XXXXXXXXXX">` pelo seu ID. É o único lugar.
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
index.html   conteúdo, SEO, JSON-LD
styles.css   visual do site (fundo em degradê estático, tokens no topo)
main.js      entrada suave de cada bloco + Google Analytics com aviso de cookies (ID em `data-ga`)
assets/      fotos otimizadas (WebP) + imagem de compartilhamento
fonts/       Fraunces e Figtree, hospedadas aqui (sem Google Fonts)
```

Sem JavaScript, ou com `prefers-reduced-motion` ligado, tudo aparece de uma vez, sem animação.
Para deixar a entrada ainda mais discreta (ou desligar), mexa em `.js [data-reveal]` no final do `styles.css`.
