const URL_BASE = "https://pokeapi.co/api/v2/pokemon";

// Erro proprio para o caso "nao encontrado" (HTTP 404).
export class NaoEncontradoError extends Error {
  constructor(nome) {
    super(`Pokémon "${nome}" não encontrado`);
    this.name = "NaoEncontradoError";
  }
}

// Parte 1: funcao assincrona com async/await.
export async function buscarPokemon(nome, signal) {
  const resposta = await fetch(`${URL_BASE}/${encodeURIComponent(nome)}`, { signal });

  // fetch NAO lanca erro em 404/500: precisamos checar resposta.ok.
  if (resposta.status === 404) throw new NaoEncontradoError(nome);
  if (!resposta.ok) throw new Error(`Erro HTTP ${resposta.status}`);

  return resposta.json();
}
