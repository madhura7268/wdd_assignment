import React, { useEffect, useState } from "react";
import PokemonCard from "./components/PokemonCard";
import PokemonModal from "./components/PokemonModal";
import Pagination from "./components/Pagination";
import "./App.css";

function App() {

  const [pokemon, setPokemon] = useState([]);
  const [nextPage, setNextPage] = useState(null);
  const [prevPage, setPrevPage] = useState(null);
  const [selectedPokemon, setSelectedPokemon] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchPokemon = (url) => {

    setLoading(true);

    fetch(url)
      .then((res) => res.json())
      .then((data) => {

        setPokemon(data.results);
        setNextPage(data.next);
        setPrevPage(data.previous);

        setLoading(false);
      })
      .catch(() => {

        setError("Failed to load pokemon");
        setLoading(false);

      });
  };

  useEffect(() => {
    fetchPokemon("https://pokeapi.co/api/v2/pokemon");
  }, []);

  return (

    <div className="app">

      <h1>Pokemon Explorer</h1>

      {loading && <p>Loading Pokemon...</p>}
      {error && <p>{error}</p>}

      <div className="grid">

        {pokemon.map((p, index) => (

          <PokemonCard
            key={index}
            pokemon={p}
            index={index}
            onClick={() => setSelectedPokemon(p)}
          />

        ))}

      </div>

      {selectedPokemon && (

        <PokemonModal
          pokemon={selectedPokemon}
          onClose={() => setSelectedPokemon(null)}
        />

      )}

      <Pagination
        next={nextPage}
        prev={prevPage}
        fetchPokemon={fetchPokemon}
      />

    </div>

  );
}

export default App;