import React from 'react';
import Card from './card';
import './App.css'; // optional if you want to style the container

function App() {
  const titles = ['React Basics', 'Hooks in React', 'Props and State'];

  return (
    <div className="app-container">
      <h1>React Like Cards ❤️</h1>
      <div className="card-container">
        {titles.map((t, index) => (
          <Card key={index} title={t} />
        ))}
      </div>
    </div>
  );
}

export default App;
