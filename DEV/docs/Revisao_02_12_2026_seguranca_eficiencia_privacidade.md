# Revisão do Sincro em 02/12/2026

Escopo: código, Docker local e build estático da Vercel. Esta revisão identifica evidências e pendências. A URL pública, a infraestrutura da escola e dados reais ficaram fora da verificação.

## Segurança

| Tema | Evidência ou lacuna |
| --- | --- |
| TLS, HTTPS e redirecionamento | Docker local usa HTTP em loopback. O HTTPS do frontend depende da Vercel e precisa ser conferido na URL final. |
| HSTS e cabeçalhos HTTP | A resposta observada do Express inclui `X-Request-Id`. HSTS, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy e CSP não estão configurados no projeto. |
| WAF, firewall, DDoS e DNS | Docker expõe apenas o app em 127.0.0.1. Não há WAF, mitigação distribuída, DNSSEC ou configuração de domínio no repositório. Controles do provedor e hardening do host são externos. |
| Hardening do serviço | Node roda como usuário sem privilégios no contêiner. PostgreSQL fica na rede interna. Atualização e escaneamento da imagem base e do host não foram verificados. |
| SQLi e IDOR | Consultas parametrizadas. A API exige sessão, perfil e vínculo ou propriedade. Há testes de isolamento entre turmas e alunos. |
| XSS e CSP | React renderiza conteúdo das entregas como texto. Falta CSP e revisão sistemática de destinos de links, recursos externos e renderizações de HTML. |
| CSRF | Escritas verificam `Origin` e a sessão usa `SameSite=Lax`. Falta token separado, que deve ser decidido conforme o modelo de ameaças e a origem da API. |
| Comandos, SSRF e desserialização | As rotas atuais recebem JSON com tamanho limitado. Nenhuma rota revisada executa entrada como comando ou busca uma URL fornecida pelo usuário. |
| Configuração e erros | Erros da API retornam códigos genéricos. O backend público não será publicado. As credenciais de demonstração e o banco local do Compose ficam reservados ao ambiente fictício. |
| Dependências | A atualização do React Router e das ferramentas de desenvolvimento zerou os alertas do npm nesta execução. Isso cobre o lockfile npm, com auditoria recorrente prevista no CI. |
| Senhas, MFA e força bruta | Senhas têm scrypt com salt aleatório. Login tem limite por IP. Faltam MFA, política institucional de senhas e controles específicos contra reutilização de credenciais roubadas. |
| Sessões, JWT e OAuth | Sessão opaca aleatória de 256 bits, com digest SHA-256 no PostgreSQL. Cookie HttpOnly, SameSite Lax, Secure no modo produção, expiração e revogação. JWT e OAuth não são usados. |
| Limites e versionamento da API | Login tem 10 tentativas por IP a cada minuto. Ingresso tem 10 por conta. Ambos são locais à instância. Faltam limite global, proteção distribuída e versionamento formal de rotas. |
| Criptografia em repouso e segredos | A API lê a conexão por variável de ambiente. A configuração fictícia do Docker usa valores locais conhecidos. Não há evidência de criptografia de volume e backup, cofre ou política de rotação. |
| Validação e uploads | A API valida campos, prazos e identificadores. Entregas são texto, com limites no formulário, API e banco. Upload, antivírus e processamento de arquivos não fazem parte do produto atual. |
| Logs e resposta a intrusão | Logs JSON com ID, método, status e duração. Campos de usuário, corpo e credenciais são excluídos. Faltam auditoria de eventos de segurança, alertas, retenção operacional e exercício de incidente. |
| Testes de segurança | Integração cobre sessão, origem, isolamento, concorrência e limite de ingresso. Faltam evidências de SAST, DAST, pentest, varredura de imagem e programa de divulgação de falhas. |

## Eficiência

| Tema | Evidência ou lacuna |
| --- | --- |
| Medição, profiling e carga | Há duração por requisição nos logs. Faltam percentis, throughput, CPU, memória, análise de GC, profiling e testes de carga reproduzíveis. |
| Complexidade, estruturas, loops e redundância | Limites usam mapas delimitados. O catálogo busca turmas e atividades em lote, mas cresce com todas as atividades e textos autorizados. Complexidade e volume ainda precisam de medição com dados representativos. |
| Carregamento sob demanda e paginação | Existem consultas específicas de turma, atividade e agenda. O frontend ainda carrega um catálogo amplo e não há paginação. Medir o catálogo e migrar as telas para leituras específicas antes de aumentar o volume. |
| Memória, CPU, I/O e pool | PostgreSQL usa pool de conexões. A API usa I/O assíncrono e validação de tamanho. Não foram medidos alocação, GC, locks, custo de scrypt sob carga ou streaming. |
| Concorrência, paralelismo e escalabilidade | Banco protege matrícula e entrega únicas. Serviço local tem uma instância. Não foram dimensionados pools, balanceamento, múltiplas réplicas, filas ou workers de negócio. |
| Banco e cache | Há índices de proprietário, matrícula, prazo e chaves primárias. Faltam planos `EXPLAIN` com volume real e análise das agregações. Dados privados usam `no-store`. Não há cache compartilhado. |
| Rede, compressão e CDN | Frontend e API local compartilham origem. Build produz arquivos estáticos com hash. Compressão efetiva, CDN, HTTP/2 e HTTP/3 dependem da Vercel e não foram medidos na URL pública. |
| Build e experiência percebida | Vite minifica e empacota. Há poucos chunks e nenhum carregamento de rota sob demanda no fluxo principal. Faltam orçamento de bundle, análise de imagens e métricas LCP, INP e CLS. |

## Interface e experiência

| Tema | Evidência ou lacuna |
| --- | --- |
| Fluxos, navegação e onboarding | Login, ingresso, publicação, agenda, entrega e acompanhamento são navegáveis. Há menus, trilhas, busca e estados vazios. Onboarding se limita a orientação contextual. |
| Formulários, feedback e recuperação | Campos têm rótulos, validação, estados de espera, erro e sucesso. Há confirmação de criação e reenvios protegidos no banco. Não existe desfazer genérico. |
| Visual, tipografia, cores, grid e ícones | Há referências no DEV, tokens de cor, componentes e ícones reutilizados. O modo escuro persiste no navegador. A conferência visual completa dos estados continua pendente. |
| Responsividade, toque e plataformas | Desktop e mobile foram exercitados no Playwright. Faltam verificação formal de ergonomia, ambientes físicos e adaptação a orientações. O produto usa convenções da web. |
| Internacionalização | Interface em pt-BR e datas no horário de São Paulo. Faltam traduções, idiomas RTL e testes de expansão de texto. |
| Acessibilidade | Há rótulos, alt quando necessário, navegação por teclado, foco visível, diálogos e respeito a movimento reduzido. Faltam auditoria WCAG, leitores de tela, contraste de todos os estados e pesquisa inclusiva. |
| Microcopy, usabilidade e métricas | Há mensagens e protótipos de referência. Faltam teste com usuários, métricas de conclusão e abandono, NPS, CSAT, SUS e experimentação. |

## LGPD e termos

| Operação | Dados e acesso observáveis | Pendência institucional |
| --- | --- | --- |
| Conta e autenticação local | Nome, e-mail, perfil, hash de senha e sessão. A API controla acesso e o titular vê o próprio perfil. | Definir controlador, finalidade, base legal, critério de criação de contas e retenção. |
| Turmas, matrículas e entregas | Relações de turma e resposta em texto. Aluno vê a própria entrega. Professor responsável vê as entregas da turma. | Limitar instruções e texto ao necessário. Definir retenção, pedidos de titulares e tratamento de dados de menores. |
| Demonstração pública | Contas fictícias e dados locais no navegador. Sessão da demo em sessionStorage e dados e tema em localStorage. | Orientar a evitar dados reais. Verificar logs/passagem de dados do provedor, fontes externas, cookies efetivos e transferência internacional aplicável. |
| Observabilidade, backup e descarte | Logs operacionais têm metadados. O volume local persiste após parar o Compose. | Definir retenção e descarte em volume e backups, teste de restauração, contratos de operadores e critérios de RIPD. |

- **Governança e direitos.** A escola precisa definir base legal por finalidade, canal do titular, encarregado quando aplicável, procedimento e prazos. Para crianças e adolescentes, avaliar e documentar o melhor interesse. Consentimento e sua revogação precisam de fluxo quando forem a base adotada. [LGPD](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm) · [Guia da ANPD](https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/guia_legitimo_interesse.pdf/%40%40download/file#page=9)
- **Incidentes e terceiros.** Definir responsáveis, contenção, registro, avaliação de risco e comunicação quando exigida. A regra geral da ANPD prevê três dias úteis para a comunicação nos casos aplicáveis, com ressalvas legais. Avaliar contratos e mecanismos de transferência quando houver tratamento internacional. [Incidentes](https://www.gov.br/anpd/pt-br/canais_atendimento/agente-de-tratamento/comunicado-de-incidente-de-seguranca-cis) · [Transferência internacional](https://www.gov.br/anpd/pt-br/assuntos/assuntos-internacionais/transferencia-internacional-de-dados)
- **Termos e política.** O app ainda não oferece termos, política, canal oficial, registro de aceite ou versionamento. A escola deve definir regras de uso, suspensão, disponibilidade, propriedade intelectual, atualizações, foro e obrigações de consumo quando aplicáveis. Verificar tecnologias efetivamente usadas antes de definir banner ou preferências de cookies. O Sincro não processa pagamentos no escopo atual.

## Prioridades

1. Configurar e testar os cabeçalhos e CSP na Vercel e no Express. Validar HTTPS, HSTS e rotas diretas na URL publicada.
2. Verificar tamanho e latência do catálogo com dados representativos. Usar as rotas específicas para reduzir a exposição de texto e adotar paginação se o volume justificar.
3. Antes de usar dados reais, aprovar inventário, base legal, canal, termos, política, retenção, operador e resposta a incidentes com a escola.
