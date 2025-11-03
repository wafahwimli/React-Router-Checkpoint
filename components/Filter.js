// src/components/Filter.js
import React from 'react';

/**
 * Filter
 * Props:
 *  - searchTitle (string)
 *  - minRating (number)
 *  - onSearchChange (fn)
 *  - onRatingChange (fn)
 */
function Filter({ searchTitle, minRating, onSearchChange, onRatingChange }) {
  return (
    <div style={{ marginBottom: 16, display: "flex", gap: 12, alignItems: "center" }}>
      <input
        type="text"
        placeholder="Rechercher par titre..."
        value={searchTitle}
        onChange={(e) => onSearchChange(e.target.value)}
      />
      <label>
        Note minimale:
        <select value={minRating} onChange={(e) => onRatingChange(Number(e.target.value))}>
          <option value={0}>0</option>
          <option value={1}>1</option>
          <option value={2}>2</option>
          <option value={3}>3</option>
          <option value={4}>4</option>
          <option value={5}>5</option>
        </select>
      </label>
    </div>
  );
}

export default Filter;
