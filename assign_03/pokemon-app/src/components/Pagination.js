import React from "react";

function Pagination({ next, prev, fetchPokemon }) {

  return (

    <div className="pagination">

      {prev && (
        <button onClick={() => fetchPokemon(prev)}>
          Previous
        </button>
      )}

      {next && (
        <button onClick={() => fetchPokemon(next)}>
          Next
        </button>
      )}

    </div>

  );

}

export default Pagination;