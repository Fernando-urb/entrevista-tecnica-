import { useEffect, useState } from 'react';
import { api } from './api';
import { Pokemon } from './types';

function App() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [cart, setCart] = useState<Pokemon[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    api.list().then((data) => {
      setPokemons(data);
      // NIVEL 2: Deberías manejar el estado de carga aquí
    });
  }, []);

  const handleAddToCart = (pokemon: Pokemon) => {
    // EXTRA: Deberías validar que no se agreguen más de 3 elementos
    setCart((prev) => [...prev, pokemon]);
  };

  return (
    <main className="max-w-4xl mx-auto p-4 sm:p-6">
      <h1 className="text-3xl font-bold text-blue-600 mb-6">Poke Store</h1>

      {/* NIVEL 2 (React + Tailwind): Mostrar estado de carga si isLoading es true.
          TAILWIND 1: Dale estilo con utilidades (ej: animate-pulse, texto atenuado, spinner o skeleton) */}
      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {pokemons.map((pokemon) => (
          /* TAILWIND 3: Si el Pokémon ya está en el carrito, dale feedback visual a la tarjeta
             (ej: border-emerald-500, ring-2, o un badge indicando que ya fue agregado) */
          <article
            key={pokemon.id}
            className="flex flex-col bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow"
          >
            <img
              src={pokemon.image}
              alt={pokemon.name}
              className="w-full h-44 object-contain mb-3 bg-gray-50 rounded-lg p-2"
            />
            <div className="flex-1 flex flex-col">
              <p className="text-lg font-bold text-gray-800 capitalize">{pokemon.name}</p>
              <p className="text-sm font-semibold text-emerald-600 my-1">
                {/* NIVEL 1: El precio debería mostrarse aquí al lado del nombre o en la tarjeta */}
                $--
              </p>
              <p className="text-xs text-gray-500 line-clamp-3 mb-4">{pokemon.description}</p>
            </div>
            {/* TAILWIND 2: Si el carrito llegó al límite de 3 (o el botón está deshabilitado),
                cambiá las clases dinámicamente con Tailwind (ej: bg-gray-200, text-gray-400, cursor-not-allowed) */}
            <button
              className="w-full py-2 px-4 rounded-lg font-semibold text-sm bg-blue-600 hover:bg-blue-700 text-white transition-colors shadow-sm"
              onClick={() => handleAddToCart(pokemon)}
            >
              Agregar
            </button>
          </article>
        ))}
      </section>

      {/* NIVEL 3: Mostrar la cantidad real de elementos en el carrito */}
      <div className="fixed bottom-6 right-6 z-50">
        <button className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-5 rounded-full shadow-lg transition-transform active:scale-95">
          🛒 Carrito: ? / 3
        </button>
      </div>
    </main>
  );
}

export default App;
