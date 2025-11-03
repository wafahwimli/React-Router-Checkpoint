// src/components/MovieList.js
import React from 'react';
import MovieCard from './MovieCard';

/**
 * MovieList - reçoit un tableau de films (movies) et l'affiche
 */
function MovieList({ movies }) {
  if (!movies.length) return <p>Aucun film à afficher.</p>;

  return (
    <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
      {movies.map(movie => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
}

export default MovieList;
