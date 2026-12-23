import { useState, type FormEvent } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import AppButton from "../components/AppButton";
import TextField from "../components/TextField";
import { useMovieStore } from "../store/movieStore";

function MovieDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const movie = useMovieStore((state) =>
    state.movies.find((item) => item.id === id)
  );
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

    if (!title.trim()) {
      newErrors.title = "Title is required.";
    }

    if (!year || Number(year) < 1888 || Number(year) > 2100) {
      newErrors.year = "Enter a valid year.";
    }

    if (!genre.trim()) {
      newErrors.genre = "Genre is required.";
    }

    if (rating && (Number(rating) < 0 || Number(rating) > 10)) {
      newErrors.rating = "Rating must be between 0 and 10.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleUpdate = async (event: FormEvent) => {
    event.preventDefault();

    if (!validate()) return;

    await editMovie({
      ...movie,
      title: title.trim(),
      year: Number(year),
      genre: genre.trim(),
      rating: rating ? Number(rating) : 0,
      watched,
    });

    setIsEditing(false);
  };

  const handleDelete = async () => {
    const confirmed = window.confirm(
      `Delete "${movie.title}"? This cannot be undone.`
    );

    if (!confirmed) return;

    await removeMovie(movie.id);
    navigate("/");
  };

  if (isEditing) {
    return (
      <div>
        <h1>Edit {movie.title}</h1>

        <form onSubmit={handleUpdate} noValidate>
          <TextField
            id="edit-title"
            label="Title"
            autoFocus
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            error={errors.title}
            required
          />

          <TextField
            id="edit-year"
            label="Year"
            type="number"
            min="1888"
            max="2100"
            value={year}
            onChange={(event) => setYear(event.target.value)}
            error={errors.year}
            required
          />

          <TextField
            id="edit-genre"
            label="Genre"
            value={genre}
            onChange={(event) => setGenre(event.target.value)}
            error={errors.genre}
            required
          />

          <TextField
            id="edit-rating"
            label="Rating (0–10)"
            type="number"
            min="0"
            max="10"
            step="0.1"
            value={rating}
            onChange={(event) => setRating(event.target.value)}
            error={errors.rating}
          />

          <div>
            <label>
              <input
                type="checkbox"
                checked={watched}
                onChange={(event) => setWatched(event.target.checked)}
              />
              Watched
            </label>
          </div>

          <AppButton type="submit">Save Changes</AppButton>
          <AppButton
            type="button"
            variant="secondary"
            onClick={() => setIsEditing(false)}
          >
            Cancel
          </AppButton>
        </form>
      </div>
    );
  }

  return (
    <div>
      <Link to="/">Back to list</Link>
      <h1>{movie.title}</h1>

      {movie.posterUrl && (
  <img
    className="movie-detail-poster"
    src={
      movie.posterUrl.startsWith("data:")
        ? movie.posterUrl
        : `${import.meta.env.BASE_URL}${movie.posterUrl}`
    }
    alt={`${movie.title} poster`}
  />
)}

      <p>{movie.year} · {movie.genre}</p>
      <p>Director: {movie.director}</p>
      <p>Rating: {movie.rating}</p>
      <p>{movie.watched ? "Watched" : "Not watched yet"}</p>
      {movie.notes && <p>Notes: {movie.notes}</p>}

      <div className="page-actions">
        <AppButton type="button" onClick={() => setIsEditing(true)}>
          Edit
        </AppButton>
        <AppButton
          type="button"
          variant="secondary"
          onClick={handleDelete}
        >
          Delete
        </AppButton>
      </div>
    </div>
  );
}

export default MovieDetail;