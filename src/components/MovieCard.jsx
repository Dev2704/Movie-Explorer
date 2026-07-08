function MovieCard({ movie, favorites, toggleFav }){

    const exists = favorites.some((favMovie) => favMovie.imdbID === movie.imdbID);

    return (
        <div className="movie-card">
            <img src={movie.Poster} alt={movie.Title} />

            <h3>{movie.Title}</h3>
            <p>{movie.Year}</p>

            <button className="favorite-btn" onClick={() => toggleFav(movie)}>
                {exists ? '❤️' :'🤍'}
            </button>
        </div>
    );
}

export default MovieCard;