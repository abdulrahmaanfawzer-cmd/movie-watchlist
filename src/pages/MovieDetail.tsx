import { useState, type FormEvent } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useMovieStore } from "../store/movieStore";

function MovieDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const movie = useMovieStore((state) => state.movies.find((m) => m.id === id));
  const editMovie = useMovieStore((state) => state.editMovie);
  const removeMovie = useMovieStore((state) => state.removeMovie);

  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(movie?.title ?? "");
  const [year, setYear] = useState(movie ? String(movie.year) : "");
  const [genre, setGenre] = useState(movie?.genre ?? "");
  const [rating, setRating] = useState(movie ? String(movie.rating) : "");
  const [watched, setWatched] = useState(movie?.watched ?? false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!movie) {
    return (
      <p>
        Movie not found. <Link to="/">Back to list</Link>
      </p>
    );
  }

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!title.trim()) newErrors.title = "Title is required.";
    if (!year || Number(year) < 1888 || Number(year) > 2100) {
      newErrors.year = "Enter a valid year.";
    }
    if (!genre.trim()) newErrors.genre = "Genre is required.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleUpdate = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    await editMovie({
      ...movie,
      title: title.trim(),
      year: Number(year),
      genre: genre.trim(),
      rating: Number(rating),
      watched,
    });
    setIsEditing(false);
  };

  const handleDelete = async () => {
    const confirmed = window.confirm(`Delete "${movie.title}"? This cannot be undone.`);
    if (!confirmed) return;
    await removeMovie(movie.id);
    navigate("/");
  };

  if (isEditing) {
    return (
      <div>
        <h1>Edit {movie.title}</h1>
        <form onSubmit={handleUpdate} noValidate>
          <div>
            <label htmlFor="edit-title">Title</label>
            <input id="edit-title" value={title} onChange={(e) => setTitle(e.target.value)} />
            {errors.title && <p role="alert">{errors.title}</p>}
          </div>
          <div>
            <label htmlFor="edit-year">Year</label>
            <input id="edit-year" type="number" value={year} onChange={(e) => setYear(e.target.value)} />
            {errors.year && <p role="alert">{errors.year}</p>}
          </div>
          <div>
            <label htmlFor="edit-genre">Genre</label>
            <input id="edit-genre" value={genre} onChange={(e) => setGenre(e.target.value)} />
            {errors.genre && <p role="alert">{errors.genre}</p>}
          </div>
          <div>
            <label htmlFor="edit-rating">Rating</label>
            <input id="edit-rating" type="number" value={rating} onChange={(e) => setRating(e.target.value)} />
          </div>
          <div>
            <label htmlFor="edit-watched">
              <input
                id="edit-watched"
                type="checkbox"
                checked={watched}
                onChange={(e) => setWatched(e.target.checked)}
              />
              Watched
            </label>
          </div>
          <button type="submit">Save Changes</button>
          <button type="button" onClick={() => setIsEditing(false)}>Cancel</button>
        </form>
      </div>
    );
  }

  return (
    <div>
      <Link to="/">&larr; Back</Link>
      <h1>{movie.title}</h1>
      <img src={`${import.meta.env.BASE_URL}${movie.posterUrl}`} alt={`${movie.title} poster`} />
      <p>{movie.year} · {movie.genre}</p>
      <p>Director: {movie.director}</p>
      <p>Rating: {movie.rating}</p>
      <p>{movie.watched ? "Watched" : "Not watched yet"}</p>
      {movie.notes && <p>Notes: {movie.notes}</p>}
      <button onClick={() => setIsEditing(true)}>Edit</button>
      <button onClick={handleDelete}>Delete</button>
    </div>
  );
}

export default MovieDetail;