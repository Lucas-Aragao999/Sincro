# PostgreSQL do Sincro na Neon

- Vincular o repositório ao projeto e ao branch `production` indicados e executar o deploy do serviço Postgres pela CLI.
- Carregar as variáveis geradas somente nos processos Node do backend. Reusar o pool `pg` e priorizar a conexão direta para a migração quando disponível.
- Aplicar a migração de autenticação e verificar saúde, login, consulta da sessão e logout no aplicativo usando o banco remoto.
- Registrar os resultados e manter credenciais nos arquivos locais ignorados pelo Git ou no ambiente da hospedagem.
