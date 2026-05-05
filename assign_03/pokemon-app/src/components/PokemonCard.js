import React from "react";

function PokemonCard({ pokemon, onClick }) {

  const id = pokemon.url.split("/")[6];

  const image =
    `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;

  return (

    <div className="card" onClick={onClick}>

      <img src={image} alt={pokemon.name} />

      <h3>
        {pokemon.name}
      </h3>

    </div>

  );

}

export default PokemonCard;