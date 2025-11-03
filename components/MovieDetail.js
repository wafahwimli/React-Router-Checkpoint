// src/components/MovieDetail.js  (version qui prend props.movies)
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function MovieDetail({ movies }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const movie = movies.find(m => m.id === Number(id));

  if (!movie) {
    return (
      <div style={{ padding: 24 }}>
        <h2>Film non trouvé</h2>
        <button onClick={() => navigate(-1)}>Back</button>
      </div>
    );
  }

  return (
    <div style={{ padding: 24 }}>
      <button onClick={() => navigate(-1)} style={{ marginBottom: 12 }}>← Back</button>
      <div style={{ display: 'flex', gap: 24 }}>
        <img src={movie.posterURL} alt={movie.title} style={{ width: 260, height: 380, objectFit: 'cover', borderRadius: 8 }} />
        <div style={{ maxWidth: 800 }}>
          <h1>{movie.title}</h1>
          <p><strong>Rating:</strong> {movie.rating} / 5</p>
          <p>{movie.longDescription || movie.description}</p>
          {movie.trailerURL && (
            <div style={{ marginTop: 16 }}>
              <h3>Trailer</h3>
              <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0 }}>
                <iframe
                  title={`${movie.title} trailer`}
                  src={movie.trailerURL}
                  style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default MovieDetail;
