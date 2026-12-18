# Briefing atual — esqueleto novo, conteúdo MCC

## Pedido explícito de Oseias

“no caso seria so o esqueleto do site e preencheria com nossoas informacoes”

Usar o modelo enviado como referência de disposição e hierarquia, não de copy,
marca, produto ou tecnologia. Manter React/Vite e a identidade MCC.
Este pacote documenta a mudança; não implementa o redesign.
Base examinada: main em 68c8c4f. Atualizar a branch antes de começar.

## Fontes e precedência

1. Pedido atual e futuras correções explícitas de Oseias.
2. Conteúdo efetivamente renderizado em App.tsx e seus componentes.
3. DESIGN_SYSTEM.md e tokens/estilos atuais para marca.
4. REFERENCIA-ESQUELETO.md somente para organização visual.
5. PENDENCIAS-LP-MENOPAUSIA.md: histórico, não instrução atual.

Não confundir campos e componentes legados com promessas aprovadas.
Se houver divergência entre texto, componente e documentação, mostrar antes
 de alterar. Não usar pendências antigas para substituir a headline atual.

## Produto e oferta presentes no código (não auditoria do backend)

- Programa digital Menopausia con Claridad, em espanhol (es-MX).
- Mecanismo apresentado: Decisiones Listas; rotina educativa por perfil,
  organizada em manhã, tarde e noite após questionário.
- Uso pelo navegador do celular, sem instalar aplicativo.
- Oferta atual: US$ 19,90, pagamento único, acesso de por vida,
  garantia de 7 dias conforme condições Hotmart.
- Incluídos no stack atual: rotina por perfil; Banco de Recetas (84 páginas);
  guia MCC; Los 7 Enemigos de la Menopausia; Nutrientes Clave;
  Reset del Ritmo Circadiano; Rutinas de Fuerza.
- Adicionais no checkout são opcionais e não integram automaticamente o pacote.
- Preservar checkout e sua instrumentação. Não testar com compra real.
- Conteúdo educativo, não tratamento, diagnóstico ou substituto de consulta.
  Não criar prazo de resultado, perda de peso, cura ou antes/depois.

Esses pontos refletem a LP versionada, não uma nova validação comercial.
Não expandir as promessas sem verificar a entrega e obter aprovação.

## Direção de layout

A referência tem hero em duas colunas, demonstração do produto, cards de
conteúdo, bloco de oferta, garantia e FAQ. Adaptar com nossos materiais.
Proposta de organização para a prévia, sujeita à aprovação visual:

1. Hero: headline/subheadline atuais, visual real do MCC e CTA visível.
2. Demonstração: mostrar o produto por dentro e como se usa.
3. Conteúdo incluído: agrupar materiais sem alterar o que é oferecido.
4. Oferta: produto + stack + preço + CTA + condições próximos.
5. Garantia real do MCC.
6. FAQ existente e avisos necessários.

Redistribuir os argumentos atuais de problema, identificação e objeções
nesses blocos ou em blocos de apoio. Não eliminar argumentos ou reescrever
copy silenciosamente: apresentar proposta de cortes se necessária.
Não forçar correspondência para o bloco de especialista: não há pessoa
comprovada. Depoimentos: em 2026-12-18 Oseias autorizou reutilizar os 15
depoimentos que estavam no repo (`realTestimonials`), em faixa após o hero.
Ancoragem de preço (de US$ 39,90 por US$ 19,90) autorizada na mesma data.

## Preservar

- Copy em espanhol; headline e mecanismo existentes, salvo revisão aprovada.
- Paleta verde/dourado MCC; Playfair Display e Montserrat, conforme tokens.
- Imagens reais disponíveis. Não importar amarelo, logo, fotos ou capas do modelo.
- Preço, garantia, inclusões, checkout, UTMs e sck.
- GTM e Clarity existentes em index.html, sem duplicar tags.
- Headers de segurança/cache e fontes locais.
- Correções recentes de cliques/zoom: testar interações antes e depois.
- Acessibilidade: teclado, foco, contraste, alt e hierarquia de títulos.

## Mapa de conteúdo e assets

- Hero.tsx + App.tsx: abertura; conferir texto e imagem realmente usados.
- ProductShowcase.tsx, PreviewSection.tsx: demonstração/mecanismo.
- DeliverablesSection.tsx e CSS: materiais incluídos.
- RecipeExample.tsx, RoutineExample.tsx: exemplos de uso.
- SimplePricing.tsx + content.simplePricing: stack, preço, checkout.
- GuaranteeSection.tsx, FAQSection.tsx: condições e dúvidas.
- ProblemSection, IdentificationSection, WrongPathSection, ComparisonSection,
  ObjectionsSection e AudienceSection: argumentos ativos a redistribuir.
- CountdownTimer.tsx: inspecionar comportamento; nome do arquivo não autoriza
  adicionar urgência ou contagem fictícia.
- public/app-quiz-real.webp e app-rutina-real.webp: capturas disponíveis.
- public/quiz-premium-screen*.webp e routine-premium-static*.webp: variantes.
- public/recetario-ejemplo-p74.webp: exemplo do receituário.
- public/library/ e public/deliverables/: capas/excertos/variantes responsivas.
- public/hands-private-reference.webp: asset já existente, não inferir
  testemunho pessoal ou identidade a partir da imagem.

Os componentes podem ter conteúdo hardcoded além de App.tsx; revisar ambos.
Não reativar Testimonials, AIGeneratorSidebar ou blocos antigos só porque existem.

## Limites e dúvidas a escalar

Este repo é da LP. Não contém todo o histórico de negócio, os PDFs privados,
credenciais, backend, automações ou autorização de novos depoimentos.
Nada disso é necessário para reorganizar a apresentação da oferta existente.
Se uma mudança depender disso, parar nessa parte e perguntar.
Não copiar documentos privados do segundo cérebro para este repo público.
Não preencher CNPJ, especialista, política ou prova social com placeholders.

## Execução e aceite

- Criar branch a partir da main atual, sem sobrescrever trabalho de terceiros.
- Capturar baseline local mobile/desktop antes da mudança.
- Implementar só a LP; sem migrar stack ou alterar banco/app/checkout.
- Rodar npm ci, decode de assets e npm run build.
- Testar em 390px e 1440px, além de overflow em 320px.
- Conferir imagens sem 404, ausência de erros no console e FAQ por teclado.
- Conferir CTAs: URLs válidas e mesmo destino comercial anterior.
- Com UTMs de teste, verificar sua preservação e sck=utm_content; sem UTMs,
  preservar o destino original. Não concluir compra ou enviar conversões falsas.
- Em testes automatizados, bloquear requisições de analytics para não poluir dados.
- Comparar oferta/copy antes e depois; listar todo corte ou mudança para revisão.
- Entregar screenshots mobile/desktop, resultado do build e pendências honestas.
- Sem merge/deploy de produção antes de aprovação. Push de branch pode disparar
  preview automático; não alterar integração Vercel por iniciativa própria.
