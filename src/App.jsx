import { useState, useEffect } from 'react'
import './App.css'
import MovieCard from "./components/MovieCard";

function App() {
  

  const [search, setSearch] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  
  const [fav, setFav] = useState(() => {
    const saved = localStorage.getItem("favorite");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("favorite", JSON.stringify(fav))
  }, [fav]);

  async function getMovies(){

    if (search.trim() == ""){
      setError("Please enter a movie name.");
      return;
    }

    setLoading(true);
    setMovies([]);
    setError("");

    const response = await fetch(`https://www.omdbapi.com/?apikey=${import.meta.env.VITE_OMDB_API_KEY}&s=${search}`);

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

  function goHome(){
    window.location.reload();
  }

  function toggleFav(movie){
    const exists = fav.some((favMovie) => favMovie.imdbID === movie.imdbID);

    if (exists) {
      setFav(
        fav.filter((favMovie) => favMovie.imdbID !== movie.imdbID)
      ) 
    } else {
      setFav([...fav, movie]);
    }
  }

  console.log("Current favorites:", fav);

  return (
    <div className='container'>
      <h1 onClick={goHome}>Movie Explorer</h1>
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
        <MovieCard 
          key={movie.imdbID}
          movie = {movie}
          favorites = {fav}
          toggleFav = {toggleFav}
        />
      ))}
      </div>

      {fav.length > 0 ? (
      <>
        <h3 className="favorites-heading">
          💗 Favorites ({fav.length})
        </h3>

        <div className="movies">
          {fav.map((movie) => (
            <MovieCard
              key={movie.imdbID}
              movie={movie}
              favorites={fav}
              toggleFav={toggleFav}
            />
          ))}
        </div>
      </>
      ) : (
        <p className="empty-favorites">
          💗 No favorite movies yet. Click the heart on any movie to add one!
        </p>
      )}
    </div>
  )
}

export default App
