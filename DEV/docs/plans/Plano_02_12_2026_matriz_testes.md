# Matriz de testes do Sincro

A primeira rodada prevê **64 cenários**. Cada ID representa um comportamento ou uma verificação com evidência própria. Variações parametrizadas contam dentro da mesma família. Os 48 estados do DEV serão comparados em desktop e mobile, totalizando 96 comparações visuais vinculadas ao cenário Q01. Esta é uma meta de execução. Os testes existentes só contabilizam cobertura depois de serem vinculados ao ID e executados.

A matriz acompanha o [plano de correção](./Plano_02_12_2026_correcao_e_qualidade.md). Use dados fictícios, base PostgreSQL isolada e dois contextos de navegador para aluno e professor. Para cada execução, registre ID, commit, ambiente, resultado e evidência. Marque dependência externa como bloqueio com motivo. Nos casos de falha controlada, use fixture ou stub próprio e preserve uma execução equivalente com API real nos fluxos principais.

## Unitários — `npm run test:unit`

10 cenários planejados.

| ID | Cenário | Aceite |
| --- | --- | --- |
| U01 | Prazo: ano bissexto válido e inválido; horário inválido, ano zero e data ausente | Só a data civil válida produz valor para conversão; tabela de entradas parametrizada. |
| U02 | Estado: antes, no instante e após o prazo; entrega em atraso; milissegundos | Pendente até o instante do prazo, Atrasada depois, Entregue tem prioridade. |
| U03 | Texto: vazio, espaços, limite, acima do limite, NUL e tipo inesperado | Texto válido é normalizado; entrada inválida é rejeitada sem gravar. |
| U04 | Senha: salts distintos, senha correta/incorreta e hash malformado | Mesmo valor gera hashes distintos; só a senha correta valida. |
| U05 | Logs: resposta normal e erro, identificador não fornecido pelo cliente | ID da resposta coincide com o log; somente campos autorizados são emitidos. |
| U06 | Limite: última tentativa permitida, primeira bloqueada, expiração da janela | 429 e Retry-After no limite; janela seguinte libera a operação. |
| U07 | Limite: chaves distintas e limite de memória | Uma conta ou IP não consome a cota de outra chave; memória permanece limitada. |
| U08 | Contratos de cabeçalhos: desenvolvimento, HTTPS público e recursos externos autorizados | A política aplicável é consistente; HSTS só se aplica ao ambiente HTTPS. |
| U09 | Filtros e paginação: padrão, máximo, cursor inválido e parâmetros inesperados | Entrada válida é delimitada; entrada inválida recebe resposta documentada. |
| U10 | Ordenação e agrupamento: datas iguais e virada UTC/São Paulo | Ordenação estável; dia civil em São Paulo é preservado. |

## Integração — PostgreSQL real no Docker

22 cenários planejados.

| ID | Cenário | Aceite |
| --- | --- | --- |
| I01 | Banco vazio: aplicar migrações, repetir migrações e repetir seed | Esquema e restrições existem; seed explícito não duplica contas. |
| I02 | Saúde com banco disponível e indisponível em composição isolada | 200 saudável e 503 sem detalhes internos quando o banco falha. |
| I03 | Login válido dos dois perfis e credenciais erradas | Cookie e perfil corretos; erro genérico para senha errada ou conta ausente. |
| I04 | Consulta de sessão sem cookie, cookie expirado e logout | Acesso anônimo é recusado; sessão expirada e sessão revogada deixam de autenticar. |
| I05 | Cookie e resposta em modo produção | Secure, HttpOnly e SameSite aparecem; respostas autenticadas usam no-store. |
| I06 | Escritas com origem permitida, ausente e divergente | Somente a origem autorizada passa; rejeições não alteram o banco. |
| I07 | Rate limit do login e ingresso | Limites e Retry-After batem com a documentação; um professor não consome cota de ingresso. |
| I08 | Professor cria turma; aluno tenta criar turma; nome inválido | 201 somente para professor e 400 para entrada inválida. |
| I09 | Ingresso por código correto, inválido e matrícula concorrente | Uma matrícula persistida; repetição tem resposta documentada; código inválido não altera dados. |
| I10 | Detalhe e catálogo por papel, vínculo e propriedade | Anônimo recebe 401. Recurso fora do escopo não revela nome, código ou conteúdo. |
| I11 | Professor publica em turma própria; outro professor e aluno tentam publicar | Somente o proprietário publica; tentativas indevidas não gravam. |
| I12 | Publicação idempotente e payload incompatível para mesmo identificador | Retry idêntico converge para a mesma linha; dados incompatíveis não sobrescrevem publicação. |
| I13 | Publicação na virada de dia e prazo inválido | Instante persistido corresponde a São Paulo; data inválida recebe 400. |
| I14 | Entrega vazia, grande demais, tardia e de aluno sem matrícula | Somente o texto válido e autorizado é gravado; prazo vencido continua aceitando envio. |
| I15 | Entregas simultâneas e reenvio com texto diferente | Uma linha persistida; primeira resposta original é preservada. |
| I16 | Entrega própria, de colega e acesso do professor responsável | Aluno vê só a própria resposta; professor vê apenas as respostas da turma de que é dono. |
| I17 | Agenda sem matrículas, com estados mistos e como professor | Aluno vê somente prazos próprios e metadados; professor recebe 403. |
| I18 | Catálogo resumido e detalhe com texto | A listagem nova não carrega texto de entrega; o detalhe autorizado continua disponível. |
| I19 | Paginação com prazos iguais, filtros e último cursor | Sem duplicatas, saltos nem vazamento entre contas; ordem estável. |
| I20 | Correlação de resposta e logs em sucesso, 4xx e 5xx controlado | Status e ID coincidem; corpo, e-mail, cookie e código de ingresso não aparecem no log. |
| I21 | Respostas de cabeçalhos em HTML, JSON e erro | Cada resposta tem os cabeçalhos aplicáveis, com valores consistentes. |
| I22 | Banco falha durante uma consulta ou escrita controlada | Erro genérico e estado consistente; operação pode ser repetida sem duplicar dados. |

## Ponta a ponta — Playwright

20 cenários planejados.

| ID | Cenário | Aceite |
| --- | --- | --- |
| E01 | Landing e login direto como visitante | CTA leva ao login; acesso privado redireciona corretamente. |
| E02 | Entrar como aluno e professor, recarregar e sair | Cada papel abre seu painel; Voltar após sair não mostra tela privada. |
| E03 | Credenciais inválidas, espera, erro e recuperação | Campos e mensagens mantêm contexto; formulário volta a permitir envio. |
| E04 | Professor sem turma e primeira criação | Cartão vazio, diálogo e código correto; confirmação fecha sem reabrir na recarga. |
| E05 | Ingresso com código inválido e depois válido | Erro acionável, correção sem perder foco e nova turma aparece após ingresso. |
| E06 | Ingresso repetido e acesso ao detalhe | A ação abre a turma existente e não duplica a matrícula. |
| E07 | Turmas preenchidas, busca sem resultados e restauração | A busca limita cartões; indicadores continuam refletindo o total. |
| E08 | Lista de turmas carregando, falha e nova tentativa | Espera, falha e vazio são distintos; nova tentativa recupera a lista. |
| E09 | Atividades do professor e filtro por turma | Link no menu, filtro acessível, abertura da atividade certa e bloqueio para aluno. |
| E10 | Publicação inválida, envio em andamento e falha recuperável | Foco no primeiro erro; espera bloqueia duplicidade; valores sobrevivem à falha. |
| E11 | Publicação válida e atividade aberta pelo aluno | Título, turma e prazo batem no detalhe e na agenda. |
| E12 | Agenda com zero, um e vários prazos no mesmo dia | Marcadores e filtro corretos; limpar restaura a lista e o menu não cobre a última ação. |
| E13 | Entrega vazia, envio tardio e sucesso | Foco no campo vazio; atraso permite envio; confirmação mostra texto e horário após recarga. |
| E14 | Falha no envio e nova tentativa | Rascunho permanece e o envio seguinte salva uma única resposta. |
| E15 | Professor publica sem alunos e copia o código | Cópia contém o valor da turma; falha oferece alternativa manual. |
| E16 | Professor atualiza entregas após envio em outro contexto | Novo texto fica visível sem recarga; falha simulada preserva dados anteriores. |
| E17 | Diálogo de entrega em desktop e mobile | Abre a resposta certa; Escape fecha, foco retorna e texto longo pode rolar. |
| E18 | Tema escuro, recarga e logout | Preferência persiste; telas e diálogos mantêm legibilidade nos dois temas. |
| E19 | 404, acesso negado, sessão expirada e links diretos | Mensagem e destino adequados a cada caso, sem nomes de recursos privados. |
| E20 | Demo Vercel: login, rota direta, recarga e entrega | Credenciais fictícias funcionam, entrega fica no navegador e não há chamada à API local. |

## Verificações complementares — acessibilidade, operação e desempenho

12 cenários planejados.

| ID | Cenário | Aceite |
| --- | --- | --- |
| Q01 | Comparação com os 48 pares do DEV | 48 estados × 2 larguras, com dados equivalentes e registro do que diverge. O conjunto vale 96 comparações, separado da contagem de cenários. |
| Q02 | Acessibilidade automatizada das telas principais | Executar avaliação em claro/escuro, desktop/mobile. Registrar regra, componente e regressão. |
| Q03 | Revisão manual por teclado e leitor de tela | Foco, rótulos, avisos, navegação e diálogos são compreensíveis durante o fluxo completo. |
| Q04 | Usabilidade com dados fictícios | Registrar conclusão, hesitações e erros nas tarefas de ingresso, publicação e entrega. |
| Q05 | Carga local no catálogo, agenda, login e entrega | Registrar volume, p50/p95/p99, erros e CPU/memória. Somente em ambiente isolado. |
| Q06 | Plano de consulta e volume de dados | Registrar planos SQL, tamanho do JSON e número de consultas nos cenários representativos. |
| Q07 | Web Vitals e orçamento do frontend | Medir LCP, INP, CLS e tamanho de recursos em ambiente controlado e navegação repetível. |
| Q08 | Auditoria npm, análise estática e imagem Docker | Guardar relatórios sem segredos e registrar achados, correção ou aceitação com responsável. |
| Q09 | Vercel pública: HTTPS, cabeçalhos, rotas e recursos | Conferir domínio, redirecionamento, política aplicada e links diretos. Pendente até existir URL. |
| Q10 | Restauração e descarte de backup fictício | Restaurar em banco isolado e verificar autorização, consistência e descarte. |
| Q11 | Inventário e simulação de incidente | Confirmar finalidade, acesso, retenção, responsável e fluxo de resposta sem dados reais. |
| Q12 | Documentos de privacidade e tecnologias efetivas | Conferir inventário, política e termos com uso real. Aprovação institucional é evidência separada. |

## Fechamento de cada lote

- [ ] Mapear testes existentes e identificar o que falta para cada ID.
- [ ] Executar o caso antes da correção e registrar a falha observada, quando houver comportamento a corrigir.
- [ ] Corrigir e repetir o teste focado e a suíte afetada.
- [ ] Validar Docker e modo Vercel conforme o lote. Registrar desvios, resultados e revisão.

