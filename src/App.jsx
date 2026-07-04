import { useState } from 'react'
import './App.css'

function App() {

  const [search, setSearch] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState("");

  async function getMovies(){
    const response = await fetch(`https://www.omdbapi.com/?s=${search}`);

    const data  = await response.json();

    if (data.Search) {
      setMovies(data.Search);
      setError("");
    } else {
      setMovies([]);
      setError("Movie Not Found!!");
    }

  }

  return (
    <div className='container'>
      <h1>Movie Explorer</h1>
      <p>Welcome</p>

      <div className='search-bar'>
        <input onChange={(event) => setSearch(event.target.value)} 
        type="text"
        value={search}
        placeholder="Search movies..." />
        

        <button onClick={getMovies}>Search</button>

        <button onClick={() => setSearch("")}>Clear</button>

      </div>
      
      {movies.map((movie) => (
        <div className='movie-card' key={movie.imdbID}>

          <img
            src={movie.Poster}
            alt={movie.Title}
          
          />
          <h3>{movie.Title}</h3>
          <p>{movie.Year}</p>

        </div>
      ))}
    </div>
  )
}

export default App
