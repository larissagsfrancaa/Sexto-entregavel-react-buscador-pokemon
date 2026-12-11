export default function MensagemErro({ onLimpar }) {
  return (
    <div className="rounded-lg border border-red-200 bg-red-50 p-5" role="alert">
      <h2 className="font-semibold text-red-800">Não foi possível buscar os dados</h2>
      <p className="mt-1 text-red-700">
        Verifique sua conexão com a internet ou tente de novo em instantes.
      </p>
      <button
        type="button"
        onClick={onLimpar}
        className="mt-4 rounded-md border border-red-300 bg-white px-4 py-2 text-red-800 hover:bg-red-100"
      >
        Limpar
      </button>
    </div>
  );
}
