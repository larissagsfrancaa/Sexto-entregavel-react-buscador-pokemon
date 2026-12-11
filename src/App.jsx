import { useEffect, useRef, useState } from "react";
import { buscarPokemon, NaoEncontradoError } from "./services/pokeapi.js";
import Busca from "./components/Busca.jsx";
import Carregando from "./components/Carregando.jsx";
import MensagemErro from "./components/MensagemErro.jsx";
import NaoEncontrado from "./components/NaoEncontrado.jsx";
import CardPokemon from "./components/CardPokemon.jsx";

// status: "ocioso" | "carregando" | "sucesso" | "erro" | "naoEncontrado"
export default function App() {
  const [termo, setTermo] = useState("");
  const [status, setStatus] = useState("carregando");
  const [pokemon, setPokemon] = useState(null);
  const [buscado, setBuscado] = useState("");
  const ultimaBusca = useRef(0);

  // Parte 1: chamada assincrona dentro do useEffect (ao abrir a pagina).
  useEffect(() => {
    const controller = new AbortController();

    async function carregarInicial() {
      try {
        const dados = await buscarPokemon("pikachu", controller.signal);
        setPokemon(dados);
        setStatus("sucesso");
      } catch (e) {
        if (e.name === "AbortError") return;
        setStatus("erro");
      }
    }

    carregarInicial();
    return () => controller.abort(); // cleanup
  }, []);

  // Parte 2: busca acionada pelo submit do formulario (nao pelo useEffect).
  async function buscar(e) {
    e.preventDefault();
    const nome = termo.trim().toLowerCase();
    if (!nome) return;

    const idBusca = ++ultimaBusca.current;
    setBuscado(nome);
    setStatus("carregando");

    try {
      const dados = await buscarPokemon(nome);
      if (idBusca !== ultimaBusca.current) return; // ignora resposta antiga
      setPokemon(dados);
      setStatus("sucesso");
    } catch (erro) {
      if (idBusca !== ultimaBusca.current) return;
      // Parte 3: 404 vira "nao encontrado"; o resto (rede, 500) vira erro.
      setStatus(erro instanceof NaoEncontradoError ? "naoEncontrado" : "erro");
    }
  }

  function limpar() {
    ultimaBusca.current++;
    setTermo("");
    setBuscado("");
    setPokemon(null);
    setStatus("ocioso");
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <main className="mx-auto max-w-xl px-4 py-10">
        <h1 className="text-3xl font-bold tracking-tight">Buscador de Pokémon</h1>
        <p className="mt-1 text-slate-600">Digite o nome ou o número de um Pokémon.</p>

        <Busca
          termo={termo}
          onMudar={setTermo}
          onBuscar={buscar}
          desabilitado={status === "carregando"}
        />

        <section className="mt-8" aria-live="polite">
          {status === "ocioso" && (
            <p className="text-slate-500">Nenhuma busca ainda. Experimente "bulbasaur" ou "25".</p>
          )}
          {status === "carregando" && <Carregando />}
          {status === "erro" && <MensagemErro onLimpar={limpar} />}
          {status === "naoEncontrado" && <NaoEncontrado termo={buscado} onLimpar={limpar} />}
          {status === "sucesso" && pokemon && <CardPokemon pokemon={pokemon} />}
        </section>
      </main>
    </div>
  );
}
