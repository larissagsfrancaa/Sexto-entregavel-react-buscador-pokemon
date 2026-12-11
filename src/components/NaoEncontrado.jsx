export default function NaoEncontrado({ termo, onLimpar }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-6 text-center">
      <h2 className="text-xl font-semibold">Nenhum Pokémon encontrado</h2>
      <p className="mt-2 text-slate-600">
        Não achamos nada para "{termo}". Confira a grafia ou tente o número da Pokédex.
      </p>
      <button
        type="button"
        onClick={onLimpar}
        className="mt-5 rounded-md bg-red-600 px-4 py-2 font-medium text-white hover:bg-red-700"
      >
        Limpar busca
      </button>
    </div>
  );
}
