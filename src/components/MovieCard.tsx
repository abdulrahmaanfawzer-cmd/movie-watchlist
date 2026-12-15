import type { Movie } from "../types/movie";

interface MovieCardProps {
  movie: Movie;
}

function MovieCard({ movie }: MovieCardProps) {
  return (
    <div className="movie-card">
      <img
        src={`${import.meta.env.BASE_URL}${movie.posterUrl}`}
        alt={`${movie.title} poster`}
      />
      <h3>{movie.title}</h3>
      <p>{movie.year} · {movie.genre}</p>
      <p>Rating: {movie.rating}</p>
      <p>{movie.watched ? "Watched" : "Not watched yet"}</p>
    </div>
  );
}

export default MovieCard;