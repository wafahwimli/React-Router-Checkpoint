// src/components/AddMovie.js
import React, { useState } from 'react';

/**
 * AddMovie
 * Props:
 *  - onAdd (fn) : fonction pour ajouter un film
 */
function AddMovie({ onAdd }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [posterURL, setPosterURL] = useState('');
  const [rating, setRating] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return alert("Titre requis");
    const newMovie = {
      id: Date.now(),
      title,
      description,
      posterURL: posterURL || "https://via.placeholder.com/300x450?text=No+Image",
      rating: Number(rating)
    };
    onAdd(newMovie);
    // reset
    setTitle('');
    setDescription('');
    setPosterURL('');
    setRating(0);
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: 24 }}>
      <h3>Ajouter un film</h3>
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Titre" />
      <br />
      <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description" />
      <br />
      <input value={posterURL} onChange={(e) => setPosterURL(e.target.value)} placeholder="URL de l'affiche" />
      <br />
      <label>
        Note:
        <select value={rating} onChange={(e) => setRating(e.target.value)}>
          <option value={0}>0</option>
          <option value={1}>1</option>
          <option value={2}>2</option>
          <option value={3}>3</option>
          <option value={4}>4</option>
          <option value={5}>5</option>
        </select>
      </label>
      <br />
      <button type="submit">Ajouter</button>
    </form>
  );
}

export default AddMovie;
