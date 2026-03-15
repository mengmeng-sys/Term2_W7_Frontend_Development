import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

// CHILD COMPONENT
const Rating = ({ currentStars, onUpdate }) => (
  <div>
    <p>Current Rating: {currentStars} ⭐</p>
    {/* GAP 1: Trigger onUpdate with a new value (e.g., 5) */}
    <button onClick={() => onUpdate(5)}>Rate 5 Stars</button>
  </div>
);

// PARENT COMPONENT
function App() {
  const [movie, setMovie] = useState({ title: "Inception", stars: 0 });

  const handleScoreUpdate = (newStars) => {
    const updatedMovie = { ...movie, stars: newStars };
    setMovie(updatedMovie);
    localStorage.setItem("movie", JSON.stringify(updatedMovie));
  };

  return (
    <div className="p-10 border shadow-lg">
      <h1>{movie.title}</h1>
      {/* GAP 2: Pass the callback function to the child component */}
      <Rating currentStars={movie.stars} onUpdate={handleScoreUpdate} />
    </div>
  );
}
export default App
