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
    if (!title.trim()) newErrors.title = "Title is required.";
    if (!year || Number(year) < 1888 || Number(year) > 2100) {
      newErrors.year = "Enter a valid year.";
    }
    if (!genre.trim()) newErrors.genre = "Genre is required.";
    if (rating && (Number(rating) < 0 || Number(rating) > 10)) {
      newErrors.rating = "Rating must be between 0 and 10.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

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
          <input id="title" value={title} onChange={(e) => setTitle(e.target.value)} />
          {errors.title && <p role="alert">{errors.title}</p>}
        </div>

        <div>
          <label htmlFor="year">Year</label>
          <input id="year" type="number" value={year} onChange={(e) => setYear(e.target.value)} />
          {errors.year && <p role="alert">{errors.year}</p>}
        </div>

        <div>
          <label htmlFor="genre">Genre</label>
          <input id="genre" value={genre} onChange={(e) => setGenre(e.target.value)} />
          {errors.genre && <p role="alert">{errors.genre}</p>}
        </div>

        <div>
          <label htmlFor="director">Director</label>
          <input id="director" value={director} onChange={(e) => setDirector(e.target.value)} />
        </div>

        <div>
          <label htmlFor="rating">Rating (0–10)</label>
          <input id="rating" type="number" value={rating} onChange={(e) => setRating(e.target.value)} />
          {errors.rating && <p role="alert">{errors.rating}</p>}
        </div>

        <button type="submit" disabled={Object.keys(errors).length > 0 && Object.values(errors).some(Boolean)}>
          Add Movie
        </button>
      </form>
    </div>
  );
}

export default AddMovie;