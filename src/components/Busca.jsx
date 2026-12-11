export default function Busca({ termo, onMudar, onBuscar, desabilitado }) {
  return (
    <form onSubmit={onBuscar} className="mt-6 flex gap-2">
      <label htmlFor="busca" className="sr-only">
        Nome ou número do Pokémon
      </label>
      <input
        id="busca"
        value={termo}
        onChange={(e) => onMudar(e.target.value)}
        placeholder="Ex.: charmander"
        className="min-w-0 flex-1 rounded-md border border-slate-300 bg-white px-3 py-2 focus:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-600/30"
      />
      <button
        type="submit"
        disabled={desabilitado || !termo.trim()}
        className="rounded-md bg-red-600 px-4 py-2 font-medium text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        Buscar
      </button>
    </form>
  );
}
