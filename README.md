# Buscador de Pokémon (React + PokeAPI + Tailwind)

Projeto de estudo sobre **consumo de API** com `fetch`, `async/await`, `useEffect` e estados de loading/erro/vazio.

**Repositório:** `COLE-AQUI-O-LINK-DO-SEU-GITHUB`

API usada: [PokeAPI](https://pokeapi.co/) (pública, sem chave).

## Como rodar

```bash
npm install
npm run dev
```

## Estrutura

```
src/
├── App.jsx                  # estado, useEffect inicial e busca por submit
├── services/pokeapi.js      # função async com fetch + checagem de response.ok
└── components/
    ├── Busca.jsx            # formulário
    ├── Carregando.jsx       # spinner (Loading)
    ├── MensagemErro.jsx     # falha de conexão/HTTP (Error)
    ├── NaoEncontrado.jsx    # 404 + botão Limpar
    └── CardPokemon.jsx      # dados em card (Success)
```

## Parte 1 – Função assíncrona no `useEffect`

`buscarPokemon` usa `async/await`. No `App`, uma função `carregarInicial` é declarada dentro do `useEffect` e chamada logo em seguida (o callback do `useEffect` não pode ser `async`). Ao abrir a página, ela carrega o Pikachu. O `AbortController` cancela a requisição no cleanup.

## Parte 2 – Buscador

- Formulário controlado com `useState` (`termo`).
- A busca roda na função do **submit**, e não no `useEffect`, porque é disparada por uma ação do usuário.
- Estados: **Loading** (spinner), **Error** (falha de conexão ou erro HTTP) e **Success** (dados em um card do Tailwind).

## Parte 3 – Desafio

Se a API devolve **404**, o serviço lança `NaoEncontradoError` e o app mostra a tela "Nenhum Pokémon encontrado" com o botão **Limpar busca**, que reseta o campo e o estado.

## Parte 4 – Reflexão

**Por que o `useEffect` é o local ideal para chamadas de API?**

Chamar uma API é um **efeito colateral**: comunica-se com um sistema fora do React. O corpo do componente precisa ser puro, porque roda a cada renderização, e um `fetch` ali seria repetido sem controle (e, com `setState`, causaria loop infinito). O `useEffect` roda **depois** da renderização e o array de dependências controla **quando** (`[]` só na montagem, `[x]` quando `x` muda). Ele também oferece o **cleanup**, que permite cancelar a requisição (`AbortController`) ao desmontar o componente ou antes de um novo efeito, evitando atualizar estado de algo que já saiu da tela. Quando a chamada é disparada por uma ação do usuário (como o submit de um formulário), o lugar certo é o próprio manipulador do evento.

**Como o `try/catch` e o `response.ok` ajudam a lidar com erros?**

O `fetch` só rejeita a Promise em **erros de rede** (sem internet, DNS, servidor inacessível). Respostas **404 ou 500 não lançam erro**: a Promise é resolvida normalmente. Por isso usamos dois mecanismos:

- `response.ok` (ou `response.status`) detecta os **erros HTTP**. Se for falso, lançamos um erro com `throw new Error(...)`.
- `try/catch` captura tanto esse erro lançado quanto as falhas de rede, e assim podemos mudar o estado para `erro` ou `naoEncontrado`.

Sem essa checagem, o app tentaria ler como dados válidos uma resposta de erro e a interface quebraria ou ficaria sem feedback.

## Como publicar no GitHub

```bash
git init
git add .
git commit -m "Buscador de Pokemon com PokeAPI e Tailwind"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/buscador-pokemon.git
git push -u origin main
```

Depois, cole o link do repositório no topo deste README e na entrega.
