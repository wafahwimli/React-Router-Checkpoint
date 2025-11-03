// src/App.js
import React, { useState, useEffect, useMemo } from 'react';
import moviesData from './data/moviesData';
import MovieList from './components/MovieList';
import Filter from './components/Filter';
import AddMovie from './components/AddMovie';
import './App.css';

function App() {
  // movies -> état principal
  const [movies, setMovies] = useState(() => {
    // essayer de charger depuis localStorage (persistance simple)
    const saved = localStorage.getItem('movies');
    return saved ? JSON.parse(saved) : moviesData;
  });

  // filtres
  const [searchTitle, setSearchTitle] = useState('');
  const [minRating, setMinRating] = useState(0);

  // persister movies dans localStorage quand ils changent
  useEffect(() => {
    localStorage.setItem('movies', JSON.stringify(movies));
  }, [movies]);

  // add movie
  const handleAddMovie = (newMovie) => {
    setMovies(prev => [newMovie, ...prev]);
  };

  // calculer liste filtrée (useMemo pour perf)
  const filteredMovies = useMemo(() => {
    const s = searchTitle.trim().toLowerCase();
    return movies.filter(m =>
      m.title.toLowerCase().includes(s) &&
      m.rating >= minRating
    );
  }, [movies, searchTitle, minRating]);

  return (
    <div className="App" style={{ padding: 24 }}>
      <h1>Movie App - React Hooks</h1>
      <AddMovie onAdd={handleAddMovie} />
      <Filter
        searchTitle={searchTitle}
        minRating={minRating}
        onSearchChange={setSearchTitle}
        onRatingChange={setMinRating}
      />
      <MovieList movies={filteredMovies} />
    </div>
  );
}

export default App;
