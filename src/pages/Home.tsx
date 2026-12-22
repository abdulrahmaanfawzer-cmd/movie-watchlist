import { useEffect } from "react";
import { useMovieStore } from "../store/movieStore";
import MovieCard from "../components/MovieCard";
import { Link } from "react-router-dom";

function Home() {
  const movies = useMovieStore((state) => state.movies);
  const loading = useMovieStore((state) => state.loading);
  const error = useMovieStore((state) => state.error);
  const fetchMovies = useMovieStore((state) => state.fetchMovies);

  useEffect(() => {
    void fetchMovies();
  }, [fetchMovies]);

  return (
    <section aria-labelledby="home-heading">
      <h1 id="home-heading">Movie Watchlist</h1>

      {loading && <p role="status">Loading movies...</p>}
      {error && <p role="alert">{error}</p>}

      {!loading && !error && movies.length === 0 && (
        <p>No movies found.</p>
      )}

      {!loading && !error && movies.length > 0 && (
        <ul className="movie-grid">
          {movies.map((movie) => (
            <li key={movie.id}>
              <Link to={`/movie/${movie.id}`} className="movie-link">
                <MovieCard movie={movie} />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default Home;