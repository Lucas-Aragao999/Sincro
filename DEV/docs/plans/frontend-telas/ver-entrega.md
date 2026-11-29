# Plano · ver-entrega

**Objetivo.** Conteúdo e horário correspondem à linha; foco volta ao gatilho e o fundo fica inacessível.

**Rota.** `/atividade/:classId/:activityId`.

**Arquivos.** `src/components/Campus.jsx` (Activity, variante professor) e `src/assets/Campus.css`. React e React Router.

[Desktop](../../initialDocs/D/ver-entrega%20%C2%B7%20Acompanhar%20entregas.png) · [Mobile](../../initialDocs/M/ver-entrega%20%C2%B7%20Acompanhar%20entregas.png) · [Base compartilhada](./README.md)

## Execução

- [ ] Preparar o cenário com dados fictícios. Duas entregas com textos distintos.
- [ ] Reproduzir o cenário antes da mudança. Abrir a segunda, rolar um texto longo, fechar por Escape e reabrir a primeira. Registrar a diferença entre o resultado observado e o objetivo.
- [ ] Implementar no ponto de entrada indicado. Substituir details por diálogo com seleção por aluno; manter conteúdo textual e quebras.
- [ ] Aplicar a composição abaixo nos dois tamanhos.
- [ ] Repetir o cenário e verificar o objetivo. Registrar resultado e desvios visuais no contexto da sessão.

## Composição visual

- Diálogo sobre acompanhamento escurecido
- Nome do aluno, atividade e horário de envio
- Caixa clara com texto e quebras preservadas, Fechar entrega e botão X
- Mobile com altura limitada, rolagem interna e retorno de foco

## Aceite visual

- [ ] Comparar com os PNGs em 1440 e 390 px usando dados equivalentes. Conferir os elementos acima, foco visível e acesso à última ação com teclado.
