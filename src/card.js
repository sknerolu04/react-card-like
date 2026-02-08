// src/Card.js
import React, { useState } from 'react';
import './card.css';

function Card({ title }) {
  const [liked, setLiked] = useState(false);

  const handleLike = () => {
    setLiked(!liked);
  };

  return (
    <div className={`card ${liked ? 'liked' : ''}`}>
      <h2>{title}</h2>
      <p>{liked ? '❤️ Liked' : '💔 Not Liked'}</p>
      <button onClick={handleLike}>{liked ? 'Unlike' : 'Like'}</button>
    </div>
  );
}

export default Card;
