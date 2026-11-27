# Plano — setup inicial executável do Sincro

## Objetivo

Deixar o protótipo atual instalável e executável localmente, sem antecipar os requisitos funcionais que serão enviados depois.

## Diagnóstico

- O repositório contém um frontend React 19 com Vite 8 e React Router, além de dados fictícios em `src/data/mockData.js`.
- O `package-lock.json` já define as dependências; `node_modules` ainda não existe.
- `src/App.jsx` começa com uma barra invertida antes do primeiro `import`, impedindo a compilação.
- Não foram encontrados backend, banco de dados ou configuração de infraestrutura.
- O Node instalado é v24.14.0, compatível com os requisitos do Vite 8.

## Arquivos afetados

- `src/App.jsx`: remover o caractere inválido que impede o parse.
- `readme.md`: acrescentar instruções para instalar e executar o protótipo atual.
- `DEV/docs/plans/Plano_26_11_2026_setup_inicial.md`: registrar este plano.
- `DEV/docs/contexts/Context_26_11_2026.md`: registrar resultado e pendências.

## Etapas

1. Instalar as dependências estritamente conforme o lockfile com `npm ci`.
2. Remover o caractere inválido de `src/App.jsx`.
3. Acrescentar instruções curtas de instalação e execução ao README existente.
4. Rodar a compilação de produção e abrir as rotas principais localmente.
5. Registrar validações e próximos passos no contexto da sessão.

## Critérios de aceitação

- `npm run build` conclui sem erros.
- `npm run dev` inicia o servidor local e a landing page carrega.
- Instruções de execução local podem ser entregues ao programador.

## Escopo e riscos

- Backend, autenticação real, persistência, banco, segurança de produção e infraestrutura ficam pendentes dos requisitos do usuário.
- O lockfile será preservado; nenhuma dependência nova será introduzida.
- A alteração de `src/App.jsx` limita-se ao caractere inválido que bloqueia a execução.

## Reversão

Reverter a remoção do caractere em `src/App.jsx` e remover os dois registros desta sessão. A instalação local em `node_modules` pode ser removida sem afetar arquivos versionados.
