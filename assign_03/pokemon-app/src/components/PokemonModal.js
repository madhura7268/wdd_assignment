import React, { useEffect, useState } from "react";

function PokemonModal({ pokemon, onClose }) {

  const [details, setDetails] = useState(null);

  useEffect(() => {

    fetch(pokemon.url)
      .then(res => res.json())
      .then(data => setDetails(data));

  }, [pokemon]);

  if (!details) return <p>Loading...</p>;

  return (

    <div className="modal">

      <div className="modal-content">

        <button onClick={onClose}>Close</button>

        <h2>{details.name}</h2>

        <p>Height: {details.height}</p>
        <p>Weight: {details.weight}</p>

        <p>
          Type: {details.types.map(t => t.type.name).join(", ")}
        </p>

      </div>

    </div>

  );

}

export default PokemonModal;