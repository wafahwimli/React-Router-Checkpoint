// src/components/MovieCard.js
import React from 'react';
import { Link } from 'react-router-dom';

function MovieCard({ movie }) {
  return (
    <div className="movie-card" style={{ border: "1px solid #ddd", borderRadius: 8, padding: 12, width: 250 }}>
      <Link to={`/movies/${movie.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
        <img src={movie.posterURL} alt={movie.title} style={{ width: "100%", height: 350, objectFit: "cover", borderRadius: 6 }} />
        <h3>{movie.title}</h3>
        <p style={{ fontSize: 14 }}>{movie.description}</p>
        <div>Rating: {movie.rating} / 5</div>
      </Link>
    </div>
  );
}

export default MovieCard;
