# Tic-Tac-Toe em React

## Descrição

Jogo da velha (Tic-Tac-Toe) desenvolvido em React, a partir do tutorial estudado na disciplina de Coding. O objetivo do projeto é revisar os conceitos trabalhados em aula: análise e organização de código React, versionamento com Git e GitHub, documentação e processo de submissão.

O jogo permite alternar entre os jogadores X e O, impede jogadas em casas já ocupadas, identifica o vencedor, identifica o empate e permite reiniciar a partida.

## Tecnologias

- React (componentes de classe)
- JavaScript
- Create React App
- npm
- Git e GitHub

## Como executar

Requisitos: Node.js instalado (o npm vem junto com ele) e Git.

```bash
git clone https://github.com/luferc1/coding-tictac-toe.git
cd coding-tictac-toe
npm install
npm start
```

O jogo abre no navegador em http://localhost:3000.

A pasta `node_modules` não é enviada ao GitHub (está no `.gitignore`). Ela é criada pelo `npm install` a partir do `package.json`.

## Como jogar

1. O jogador X começa. A cada clique em uma casa vazia, a marca do jogador da vez aparece nela e a vez passa para o outro.
2. Uma casa já ocupada não pode ser alterada.
3. Vence quem completar uma linha, coluna ou diagonal com três marcas iguais. Depois da vitória, o jogo não aceita novas jogadas.
4. Se as nove casas forem preenchidas e ninguém vencer, o jogo mostra a mensagem de empate.
5. O botão "Novo Jogo" volta o tabuleiro ao estado inicial.

## Equipe

| Integrante | Papel | Contribuições |
|------------|-------|---------------|
| Lucas Macedo | Desenvolvedor e Testador | Criação e organização do repositório, trabalho na estrutura do tabuleiro, implementação da identificação de empate (branch empate-tabuleiro), realização de testes e revisão da documentação. |


## Processo Git

- A branch `main` guarda a versão estável do projeto. O primeiro commit nela trouxe o código base do tutorial.
- Cada tarefa é feita em uma branch própria, com nome que diz a tarefa (exemplo: `empate-tabuleiro`).
- Os commits são pequenos e têm mensagem que explica a alteração.
- As alterações são integradas à main por meio de Pull Requests, após a revisão.

## Uso de Inteligência Artificial

A ferramenta Claude foi utilizada como apoio durante a realização da atividade, auxiliando no esclarecimento de dúvidas, na compreensão de conceitos relacionados ao React, Git e GitHub e na orientação sobre os procedimentos de versionamento e organização do projeto.

Também foi utilizada como auxílio na elaboração e organização deste README, seguindo o modelo e as orientações fornecidas pelo professor.

A ferramenta foi utilizada como suporte ao aprendizado, sem fornecer códigos prontos para a implementação das funcionalidades do projeto.

## Testes

| Teste | Resultado | Observações |
|-------|-----------|-------------|
| T01 - Abrir o jogo | Passou | O jogo abriu no navegador com `npm start`, com o tabuleiro e o status do jogo. |
| T02 - Realizar uma jogada | Passou | A marca do jogador apareceu na casa clicada. |
| T03 - Jogadas alternadas | Passou | Os jogadores alternaram entre X e O, e o status mostrou o próximo jogador. |
| T04 - Selecionar posição ocupada | Passou | A casa ocupada não foi sobrescrita e a vez do jogador não mudou. |
| T05 - Formar sequência vencedora | Passou | O X completou uma linha na nona jogada e o jogo mostrou "Vencedor: X". |
| T06 - Continuar após vitória | Passou | Depois da vitória, o jogo não aceitou novas jogadas. |
| T07 - Reiniciar o jogo | Passou | O botão "Novo Jogo" devolveu o tabuleiro ao estado inicial. |
| T08 - Verificar empate | Passou | Partida sem vencedor (jogadas nas casas 0, 1, 2, 4, 3, 5, 7, 6, 8): apareceu a mensagem de empate. Partida em que o X completa uma linha na nona jogada: apareceu "Vencedor: X", e não o empate. |
| T09 - Atualizar a página | Passou | O jogo abriu sem erros depois de atualizar. A partida não é mantida. |