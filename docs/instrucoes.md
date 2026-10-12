# Clínica Yas — briefing do site

Site odontológico leve e acessível, com aparência própria e foco em explicar os serviços e iniciar pedidos de agendamento pelo WhatsApp. Trate a confiança como resultado de informação clara e imagens reais, não de promessas ou elementos decorativos.

## Stack e arquitetura

- Astro gera a página estática; mantenha em HTML estático tudo que não precisa de estado no navegador.
- Use React e TypeScript somente na experiência interativa do catálogo e do pedido. Preserve a hidratação isolada com `client:load`; não transforme o site inteiro em uma aplicação client-side.
- Use o pipeline `astro:assets` para imagens locais e dimensionadas. Não adicione bibliotecas ou camadas de estilo sem necessidade.
- Centralize catálogo e faixas de preço em `src/data/services.ts`. Use componentes, convenções e dependências já existentes.
- `npm run check` valida os tipos e a página; `npm run build` executa a validação e gera o site em `dist/`.

## Conteúdo e fluxo

- Apresente clínica, dentista, serviços, contato e um caminho claro para conversar. Use somente fatos presentes no projeto ou confirmados pela clínica. Não invente endereço, horários, credenciais, equipe, depoimentos, resultados ou disponibilidade.
- Mantenha serviços e preços fornecidos pela clínica atualizados em `src/data/services.ts`. Exiba as faixas como estimativas; não as apresente como orçamento garantido.
- Permita selecionar serviços, ajustar quantidades, revisar ou remover itens e conferir a estimativa antes de enviar. Inclua a data e o período desejados quando fornecidos pela pessoa.
- Gere uma mensagem revisável e abra `https://wa.me/5511998110574` com o texto codificado. Informe que o pedido não confirma uma consulta e que a clínica precisa responder pelo WhatsApp.
- Peça somente o necessário. Não colete nem inclua dados de saúde. Se não for possível iniciar a conversa, explique como contatar a clínica.

## Identidade e qualidade

- Use a marca curta `yas.` na navegação, Fraunces nos títulos e DM Sans no texto; mantenha as fontes locais pelo Fontsource.
- Use branco, azul-petróleo e tons minerais claros, com Fraunces nos títulos e DM Sans no texto. Reserve a cor de destaque para ações e estados interativos; garanta contraste legível.
- Dê protagonismo às fotografias reais da clínica e da dentista; preserve os originais, escolha cortes adequados a cada tela, inclua texto alternativo útil e otimize as imagens exibidas.
- Prefira uma composição editorial direta, com hierarquia clara, espaço intencional e poucas chamadas. Use interações para mostrar mudanças de estado; evite aparência de template, slogans genéricos, cartões repetidos, chamadas redundantes e movimento decorativo.
- Faça a página funcionar a partir de 320 px, sem rolagem horizontal, com foco visível, navegação por teclado e alvos de toque confortáveis. Respeite `prefers-reduced-motion`.
- Ao alterar o fluxo, confira estados vazio e inválido, cálculo, revisão do pedido, teclado e link do WhatsApp. Não simule reservas, integrações ou confirmação de horário.
