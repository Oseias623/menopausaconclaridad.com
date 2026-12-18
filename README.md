# Menopausia con Claridad — landing page

Página de vendas em React + TypeScript + Vite + Tailwind. Este repositório
não contém o backend nem a área de membros completa.

## Comece aqui

1. [Instruções para Claude](CLAUDE.md)
2. [Briefing atual: mudar somente o esqueleto](docs/BRIEF-REESTRUTURACAO-LP.md)
3. [Estrutura da referência enviada](docs/REFERENCIA-ESQUELETO.md)
4. [Identidade visual](DESIGN_SYSTEM.md)
5. Código em `App.tsx` e componentes realmente renderizados.

`docs/PENDENCIAS-LP-MENOPAUSIA.md` é histórico, não checklist atual.
O briefing atual não substitui a copy existente por textos daquela nota.

## Executar localmente

Requer Node.js compatível com Vite 6 (recomendado Node 22) e npm.

```sh
npm ci
node scripts/decode-assets.mjs
npm run dev -- --host 127.0.0.1
```

O decode gera imagens a partir de assets-b64; é necessário antes da primeira
prévia dev. O build possui hook prebuild, mas ambientes com ignore-scripts podem pulá-lo.
Para garantir os assets nesses ambientes, execute o decode explicitamente antes
do build:

```sh
node scripts/decode-assets.mjs
```

Build e prévia:

```sh
npm run build
npm run preview -- --host 127.0.0.1
```

Não configure uma chave Gemini para fazer este redesign. A LP atual pode ser
compilada sem ela. Existem arquivos legados de geração e o vite.config.ts
possui substituição de variáveis para o bundle: nunca inserir segredos ali.
Não ativar esses recursos como parte da tarefa visual.

## Mapa

- `App.tsx`: conteúdo e composição da página; nem todo campo é renderizado.
- `components/`: layout e textos adicionais; conferir o JSX ativo.
- `public/`: imagens, capturas, capas e fontes locais.
- `assets-b64/`, `scripts/decode-assets.mjs`: imagens reconstruídas no build.
- `services/tracking.ts`: UTMs e sck no checkout.
- `index.html`: idioma es-MX, GTM, Clarity e fontes.
- `vercel.json`: headers de segurança/cache; preservar.

## Entrega esperada

Branch de redesign, build passando, prévia e screenshots mobile/desktop,
checagem de CTAs/FAQ/imagens/tracking e lista de alterações. Sem publicação
ou merge automático. O escopo detalhado está no briefing.
