export default function Carregando() {
  return (
    <div className="flex items-center gap-3 text-slate-600" role="status">
      <span className="h-6 w-6 animate-spin rounded-full border-4 border-slate-300 border-t-red-600" />
      Buscando Pokémon...
    </div>
  );
}
