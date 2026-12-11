export default function CardPokemon({ pokemon }) {
  const imagem =
    pokemon.sprites.other["official-artwork"].front_default ?? pokemon.sprites.front_default;

  return (
    <article className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-center bg-slate-50 p-6">
        {imagem ? (
          <img src={imagem} alt={pokemon.name} className="h-48 w-48 object-contain" />
        ) : (
          <p className="text-slate-500">Sem imagem</p>
        )}
      </div>

      <div className="p-5">
        <p className="text-sm text-slate-500">#{String(pokemon.id).padStart(3, "0")}</p>
        <h2 className="text-2xl font-bold capitalize">{pokemon.name}</h2>

        <ul className="mt-3 flex flex-wrap gap-2">
          {pokemon.types.map((t) => (
            <li key={t.type.name} className="rounded-full bg-slate-900 px-3 py-1 text-sm capitalize text-white">
              {t.type.name}
            </li>
          ))}
        </ul>

        <dl className="mt-5 grid grid-cols-2 gap-4">
          <div>
            <dt className="text-sm text-slate-500">Altura</dt>
            <dd className="font-semibold">{pokemon.height / 10} m</dd>
          </div>
          <div>
            <dt className="text-sm text-slate-500">Peso</dt>
            <dd className="font-semibold">{pokemon.weight / 10} kg</dd>
          </div>
        </dl>

        <h3 className="mt-5 font-semibold">Atributos base</h3>
        <ul className="mt-2 space-y-2">
          {pokemon.stats.map((s) => (
            <li key={s.stat.name} className="grid grid-cols-[7rem_2rem_1fr] items-center gap-2 text-sm">
              <span className="capitalize text-slate-600">{s.stat.name.replace("-", " ")}</span>
              <span className="font-semibold">{s.base_stat}</span>
              <span className="h-2 rounded-full bg-slate-100">
                <span
                  className="block h-2 rounded-full bg-red-600"
                  style={{ width: `${Math.min(100, (s.base_stat / 150) * 100)}%` }}
                />
              </span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
