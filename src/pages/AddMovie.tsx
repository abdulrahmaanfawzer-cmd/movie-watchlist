import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useMovieStore } from "../store/movieStore";

function AddMovie() {
  const createMovie = useMovieStore((state) => state.createMovie);
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [year, setYear] = useState("");
  const [genre, setGenre] = useState("");
  const [director, setDirector] = useState("");
  const [rating, setRating] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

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

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    if (!validate()) {
      return;
    }

    await createMovie({
      title: title.trim(),
      year: Number(year),
      genre: genre.trim(),
      director: director.trim(),
      posterUrl: "",
      rating: rating ? Number(rating) : 0,
      watched: false,
    });

    navigate("/");
  };

  return (
    <div>
      <h1>Add a Movie</h1>

      <form onSubmit={handleSubmit} noValidate>
        <div>
          <label htmlFor="title">Title</label>
          <input
            id="title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            required
            aria-invalid={Boolean(errors.title)}
            aria-describedby={errors.title ? "title-error" : undefined}
          />
          {errors.title && (
            <p id="title-error" role="alert">
              {errors.title}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="year">Year</label>
          <input
            id="year"
            type="number"
            min="1888"
            max="2100"
            value={year}
            onChange={(event) => setYear(event.target.value)}
            required
            aria-invalid={Boolean(errors.year)}
            aria-describedby={errors.year ? "year-error" : undefined}
          />
          {errors.year && (
            <p id="year-error" role="alert">
              {errors.year}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="genre">Genre</label>
          <input
            id="genre"
            value={genre}
            onChange={(event) => setGenre(event.target.value)}
            required
            aria-invalid={Boolean(errors.genre)}
            aria-describedby={errors.genre ? "genre-error" : undefined}
          />
          {errors.genre && (
            <p id="genre-error" role="alert">
              {errors.genre}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="director">Director</label>
          <input
            id="director"
            value={director}
            onChange={(event) => setDirector(event.target.value)}
          />
        </div>

        <div>
          <label htmlFor="rating">Rating (0–10)</label>
          <input
            id="rating"
            type="number"
            min="0"
            max="10"
            step="0.1"
            value={rating}
            onChange={(event) => setRating(event.target.value)}
            aria-invalid={Boolean(errors.rating)}
            aria-describedby={errors.rating ? "rating-error" : undefined}
          />
          {errors.rating && (
            <p id="rating-error" role="alert">
              {errors.rating}
            </p>
          )}
        </div>

        <button type="submit">Add Movie</button>
      </form>
    </div>
  );
}

export default AddMovie;