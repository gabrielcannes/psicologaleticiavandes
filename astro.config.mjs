// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://psicologaleticiavandes.com.br',
  // Remove espaços sobrando do HTML sem mudar o que aparece na tela
  // (o padrão do Astro 7 segue as regras do JSX e pode "colar" palavras).
  compressHTML: true,
});
