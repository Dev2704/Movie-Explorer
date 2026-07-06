import { useState, useEffect } from 'react'
import './App.css'

function App() {
  

  const [search, setSearch] = useState("Batman");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() =>{
    getMovies();
  }, []);
  async function getMovies(){

    if (search.trim() == ""){
      setError("Please enter a movie name.");
      return;
    }

    setLoading(true);
    setMovies([]);
    setError("");

    const response = await fetch(`https://www.omdbapi.com/?&s=${search}`);

    const data  = await response.json();

    if (data.Search) {
      setMovies(data.Search);
      setError("");
    } else {
      setMovies([]);
      setError("Movie Not Found!!");
    }

    setLoading(false);

  }

  return (
    <div className='container'>
      <h1>Movie Explorer</h1>
      <p>Welcome</p>

      <div className='search-bar'>
        <input onChange={(event) => setSearch(event.target.value)} 
        type="text"
        value={search}
        placeholder="Search movies..." 
        onKeyDown={(event) => {
          if (event.key == "Enter"){
            getMovies();
          }
        }}/>

        <button onClick={getMovies}>Search</button>

        <button onClick={() => {setSearch(""); setMovies([]); setError("")}}>Clear</button>

      </div>

      {loading && <p>🔍 Searching movies...</p>}
      
      {error && <p className="error">{error}</p>}

      <div className='movies'>
      {movies.map((movie) => (
        <div className='movie-card' key={movie.imdbID}>

          <img
            src={
              movie.Poster !== "N/A"
              ? movie.Poster
              : "https://placehold.co/300x450?text=No+Poster"
            }
            alt={movie.Title}
          />

          <h3>{movie.Title}</h3>
          <p>{movie.Year}</p>

        </div>
      ))}
      </div>
    </div>
  )
}

export default App
