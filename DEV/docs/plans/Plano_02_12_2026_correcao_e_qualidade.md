# Plano de correção e qualidade do Sincro

**Objetivo**  
Fechar as lacunas verificáveis do produto, ampliar a cobertura automatizada e deixar evidência de aceite por fluxo.

**Arquitetura e escopo**  
A API Express e o PostgreSQL continuam no Docker local, na porta 34781. A Vercel serve a demonstração estática, sem conexão ao banco. Usar Node 24, node:test, PostgreSQL e Playwright. Preservar os fluxos e contratos atuais durante as correções.

**Referências**  
[Revisão de segurança, eficiência e privacidade](../Revisao_02_12_2026_seguranca_eficiencia_privacidade.md) · [Matriz de testes](./Plano_02_12_2026_matriz_testes.md) · [Referências por tela](./frontend-telas/README.md)

## Ordem e critérios de execução

P0 cobre regressões e controles necessários antes de publicar a demonstração. P1 cobre desempenho, acessibilidade e estabilidade. P2 prepara a avaliação institucional para uso com dados reais. Os lotes de interface podem avançar depois da base de testes, independentemente da medição de desempenho.

Para cada correção, escrever ou ampliar o teste, registrar a falha, implementar, repetir a suíte afetada e registrar um commit por lote. Quando um teste novo cobrir um comportamento já correto, registrar que passou na primeira execução. Testes de falha ou carga usam ambiente isolado e fixtures independentes. Para comparação visual, fixar dados, data e largura. Não usar a Neon ou dados de usuários em CI.

## P0.01 — Separar a suíte e automatizar o fluxo principal

**Arquivos previstos**  
`server/auth.test.js`, `server/*.unit.test.js`, `package.json`, `.github/workflows/backend-checks.yml` e novos testes em `tests/e2e/`.

- [ ] Levantar a linha de base rodando lint, testes unitários e integração. Mapear cada assert relevante aos IDs U01–U05 e I01–I17 da matriz.
- [ ] Organizar a integração por grupos de sessão, turmas, atividades e entrega. Usar fixtures isoladas, com limpeza após falha. Adicionar teste de migração desde banco vazio e falha controlada do banco.
- [ ] Versionar o fluxo Playwright a partir de E02, E05, E11, E13 e E16. Usar API real do Compose e contextos separados por papel. Incluir um fluxo estático E20 e casos críticos de erro sem duplicar toda a integração.
- [ ] Adicionar comandos dedicados de integração e e2e e executá-los em CI. Reservar os relatórios e capturas para falhas. Fixar a configuração desktop em 1440 px e mobile em 390 px, com fuso de São Paulo.
- [ ] Aceite: uma pessoa consegue reproduzir os testes a partir do README. Uma quebra de autorização, persistência ou navegação crítica reprova o CI. A suíte roda em banco descartável e limpa suas fixtures.

## P0.02 — Cabeçalhos, sessão e limites da API

**Arquivos previstos**  
`server/app.js`, `server/classes.js`, `vercel.json`, `server/request-log.js` e testes unitários e de integração da API.

- [ ] Criar os casos U06–U08, I05–I07 e I20–I22. Cobrir origem ausente e divergente, cookies de produção, contagem do limite e resposta em erro.
- [ ] Configurar X-Content-Type-Options, proteção contra enquadramento, Referrer-Policy e permissões documentadas. Aplicar CSP com diretivas mínimas para scripts, estilos, fontes, imagens e conexões efetivamente usados. Validar os recursos externos ou removê-los antes de restringir a política.
- [ ] Conferir HTTPS, redirecionamento e HSTS na URL da Vercel quando disponível. Manter a validação local compatível com HTTP em loopback.
- [ ] Preservar sessão opaca, scrypt e revogação. Exercitar os limites atuais e seu isolamento. Considerar um limite geral com base em carga e exposição. Revisar confiança em proxies somente se a API sair do uso local.
- [ ] Executar auditoria de dependências e verificação defensiva do código e da imagem. Registrar achados, versões corrigidas e riscos residuais. Avaliar MFA, política de senhas e controles distribuídos conforme o uso institucional.
- [ ] Aceite: os cabeçalhos esperados aparecem nos ambientes aplicáveis, a CSP não quebra o fluxo normal, autorização e limites passam e nenhum dado de usuário aparece nos logs testados.

## P1.01 — Medir e reduzir consultas e payloads

**Arquivos previstos**  
`server/classes.js`, `src/components/Campus.jsx`, `db/` caso uma medida justifique índice e cenários em `tests/`.

- [ ] Gerar dados sintéticos em três escalas registradas. Medir p50, p95, p99, erro, tamanho de resposta, quantidade de consultas, CPU e memória. Guardar o comando e o resultado. Identificar o gargalo com planos SQL ou profiling conforme a evidência.
- [ ] Cobrir U09, U10 e I18–I19 antes de mudar o contrato. Migrar turma, atividade e agenda para consultas específicas. Manter os textos completos apenas nos detalhes autorizados. Se os dados medidos exigirem paginação, ordenar por prazo e ID e testar cursor, filtros e estabilidade.
- [ ] Repetir as medições no mesmo ambiente. Definir orçamento para payload, latência e bundle a partir da linha de base. Considerar cache, compressão, filas, balanceamento ou paralelismo quando houver gargalo ou requisito concreto.
- [ ] Aceite: o catálogo resumido deixa de transportar texto de entregas. O comparativo antes/depois registra desempenho e volume. Turmas, autorizações, datas e estados continuam corretos.

## P1.02 — Corrigir telas com comparação e evidência de uso

**Arquivos previstos**  
`src/components/Campus.jsx`, `src/assets/Campus.css`, `tests/e2e/` e referências `DEV/docs/initialDocs/`.

- [ ] Gerar as capturas correspondentes aos 48 estados em desktop e mobile com dados equivalentes às referências. Mapear desvios de conteúdo, hierarquia, espaçamento e comportamento antes de alterar estilos.
- [ ] Corrigir por fluxo nesta ordem: entrada e sessão, turmas e matrícula, publicação, agenda e entregas, perfil e configurações. Cobrir E01–E20. Conferir claro e escuro, listas vazias, erros, lotação e foco.
- [ ] Executar avaliação automatizada de acessibilidade e revisão manual de teclado, leitor de tela, contraste e toque. Complementar com tarefas de usabilidade usando dados fictícios. Registrar barreira, cenário e resultado.
- [ ] Medir Web Vitals e peso da navegação inicial. Usar os resultados para decidir sobre divisão de código e otimização de imagens. Revisar pt-BR, quebra de textos e legibilidade. Planejar idiomas adicionais quando houver público definido.
- [ ] Aceite: cada estado tem comparação e resultado registrado. Divergências aceitas têm justificativa. Os fluxos críticos passam com API real e as correções de foco e contraste são reproduzíveis.

## P2.01 — Preparar privacidade, operação e aceite externo

**Arquivos previstos**  
`DEV/arquiteture/08-seguranca-privacidade.md`, `DEV/arquiteture/09-infraestrutura-operacao.md`, `readme.md` e, após aprovação, textos de termos e privacidade.

- [ ] Completar inventário por operação com dados, acesso, finalidade, localização, retenção e descarte. Registrar fornecedores e tecnologias realmente usadas na demonstração e em possível instalação institucional.
- [ ] Validar com a escola os responsáveis, bases legais, tratamento de menores, canal dos titulares, termos e política. Decidir registro de aceite, preferências de cookies e transferências segundo o uso real. Executar uma simulação de incidente e um teste de restauração com dados fictícios.
- [ ] Na URL pública da Vercel, conferir HTTPS, cabeçalhos, rotas abertas diretamente, demonstração isolada e ausência de chamadas à API local. Registrar data, URL e commit. Conferir domínio e infraestrutura externa quando forem aplicáveis.
- [ ] Aceite: a demonstração tem evidência pública registrada. Uso de dados reais exige aprovação institucional documentada, responsável identificado e operação testada.

## Evidência para fechar a rodada

Registrar a quantidade executada de cada família, falhas, lacunas e bloqueios com responsável. A meta inicial de 64 cenários organiza a execução. A prioridade é cobrir cada comportamento relevante, incluindo as regressões que motivaram a revisão. A comparação visual gera 96 comparações separadas da contagem de testes.

