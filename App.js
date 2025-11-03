// src/App.js
import React, { useState, useEffect, useMemo } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import moviesData from './data/moviesData';
import MovieList from './components/MovieList';
import Filter from './components/Filter';
import AddMovie from './components/AddMovie';
import MovieDetail from './components/MovieDetail';
import './App.css';

function App() {
  const [movies, setMovies] = useState(() => {
    const saved = localStorage.getItem('movies');
    return saved ? JSON.parse(saved) : moviesData;
  });

  useEffect(() => {
    localStorage.setItem('movies', JSON.stringify(movies));
  }, [movies]);

  const [searchTitle, setSearchTitle] = useState('');
  const [minRating, setMinRating] = useState(0);

  const handleAddMovie = (newMovie) => setMovies(prev => [newMovie, ...prev]);

  const filteredMovies = useMemo(() => {
    const s = searchTitle.trim().toLowerCase();
    return movies.filter(m => m.title.toLowerCase().includes(s) && m.rating >= minRating);
  }, [movies, searchTitle, minRating]);

  return (
    <BrowserRouter>
      <div className="App" style={{ padding: 24 }}>
        <h1>Movie App - React Router</h1>
        <Routes>
          <Route path="/" element={
            <>
              <AddMovie onAdd={handleAddMovie} />
              <Filter
                searchTitle={searchTitle}
                minRating={minRating}
                onSearchChange={setSearchTitle}
                onRatingChange={setMinRating}
              />
              <MovieList movies={filteredMovies} />
            </>
          }/>

          {/* route detail : on passe movies en prop */}
          <Route path="/movies/:id" element={<MovieDetail movies={movies} />} />

          {/* fallback */}
          <Route path="*" element={<div style={{padding:24}}><h2>Page introuvable</h2></div>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
