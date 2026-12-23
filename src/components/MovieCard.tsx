import type { Movie } from "../types/movie";

interface MovieCardProps {
  movie: Movie;
}

function MovieCard({ movie }: MovieCardProps) {
  const posterSrc = movie.posterUrl.startsWith("data:")
    ? movie.posterUrl
    : movie.posterUrl
      ? `${import.meta.env.BASE_URL}${movie.posterUrl}`
      : "";

  return (
    <div className="movie-card">
      {posterSrc ? (
        <img src={posterSrc} alt={`${movie.title} poster`} />
      ) : (
        <div className="movie-card-poster-placeholder">
          Poster unavailable
        </div>
      )}

      <h3>{movie.title}</h3>
      <p>{movie.year} · {movie.genre}</p>
      <p>Rating: {movie.rating}</p>
      <p>{movie.watched ? "Watched" : "Not watched yet"}</p>
    </div>
  );
}

export default MovieCard;