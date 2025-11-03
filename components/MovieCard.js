// src/components/MovieCard.js
import React from 'react';

/**
 * MovieCard - affiche les infos d'un film
 * Props:
 *  - movie: { title, description, posterURL, rating }
 */
function MovieCard({ movie }) {
  return (
    <div className="movie-card" style={{ border: "1px solid #ddd", borderRadius: 8, padding: 12, width: 250 }}>
      <img src={movie.posterURL} alt={movie.title} style={{ width: "100%", height: 350, objectFit: "cover", borderRadius: 6 }} />
      <h3>{movie.title}</h3>
      <p style={{ fontSize: 14 }}>{movie.description}</p>
      <div>Rating: {movie.rating} / 5</div>
    </div>
  );
}

export default MovieCard;
