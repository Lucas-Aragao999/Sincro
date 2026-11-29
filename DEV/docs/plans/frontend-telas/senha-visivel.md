# Plano · senha-visivel

**Objetivo.** O tipo alterna, o valor é preservado e o nome acessível acompanha o estado.

**Rota.** `/login`.

**Arquivos.** `src/components/Campus.jsx` (Login) e `src/assets/Campus.css`. React e React Router.

[Desktop](../../initialDocs/D/senha-visivel%20%C2%B7%20Login.png) · [Mobile](../../initialDocs/M/senha-visivel%20%C2%B7%20Login.png) · [Base compartilhada](./README.md)

## Execução

- [ ] Preparar o cenário com dados fictícios. Senha preenchida.
- [ ] Reproduzir o cenário antes da mudança. Acionar Mostrar senha e Ocultar senha por teclado. Registrar a diferença entre o resultado observado e o objetivo.
- [ ] Implementar no ponto de entrada indicado. Reusar o estado visible e manter o controle como botão sem envio de formulário.
- [ ] Aplicar a composição abaixo nos dois tamanhos.
- [ ] Repetir o cenário e verificar o objetivo. Registrar resultado e desvios visuais no contexto da sessão.

## Composição visual

- Campo revela a senha ao alternar o olho
- Rótulo muda para Ocultar senha e preserva foco e valor

## Aceite visual

- [ ] Comparar com os PNGs em 1440 e 390 px usando dados equivalentes. Conferir os elementos acima, foco visível e acesso à última ação com teclado.
