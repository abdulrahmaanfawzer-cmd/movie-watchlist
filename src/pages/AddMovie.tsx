import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import AppButton from "../components/AppButton";
import TextField from "../components/TextField";
import { useMovieStore } from "../store/movieStore";

function readImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result);
      } else {
        reject(new Error("Could not read the image."));
      }
    };

    reader.onerror = () => reject(new Error("Could not read the image."));
    reader.readAsDataURL(file);
  });
}

function AddMovie() {
  const createMovie = useMovieStore((state) => state.createMovie);
  const storeError = useMovieStore((state) => state.error);
  const navigate = useNavigate();
  const posterInputRef = useRef<HTMLInputElement>(null);

  const [title, setTitle] = useState("");
  const [year, setYear] = useState("");
  const [genre, setGenre] = useState("");
  const [director, setDirector] = useState("");
  const [posterUrl, setPosterUrl] = useState("");
  const [posterName, setPosterName] = useState("");
  const [posterError, setPosterError] = useState("");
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

  const handlePosterChange = async (
    event: ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    event.target.value = "";

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setPosterError("Choose an image file.");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setPosterError("Choose an image smaller than 2 MB.");
      return;
    }

    try {
      const imageData = await readImage(file);
      setPosterUrl(imageData);
      setPosterName(file.name);
      setPosterError("");
    } catch {
      setPosterError("Could not load that image. Try another file.");
    }
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    if (!validate()) return;

    const saved = await createMovie({
      title: title.trim(),
      year: Number(year),
      genre: genre.trim(),
      director: director.trim(),
      posterUrl,
      rating: rating ? Number(rating) : 0,
      watched: false,
    });

    if (saved) {
      navigate("/");
    }
  };

  return (
    <div>
      <h1>Add a Movie</h1>

      <form onSubmit={handleSubmit} noValidate>
        <TextField
          id="title"
          label="Title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          error={errors.title}
          required
        />

        <TextField
          id="year"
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
          id="genre"
          label="Genre"
          value={genre}
          onChange={(event) => setGenre(event.target.value)}
          error={errors.genre}
          required
        />

        <TextField
          id="director"
          label="Director"
          value={director}
          onChange={(event) => setDirector(event.target.value)}
        />

        <div>
          <span id="poster-label">Poster image (optional)</span>
          <input
            ref={posterInputRef}
            id="poster-file"
            type="file"
            accept="image/*"
            onChange={handlePosterChange}
            aria-labelledby="poster-label"
            style={{ display: "none" }}
          />

          <AppButton
            type="button"
            variant="secondary"
            onClick={() => posterInputRef.current?.click()}
          >
            Choose poster image
          </AppButton>

          {posterName && <p>Selected: {posterName}</p>}
          {posterError && <p role="alert">{posterError}</p>}

          {posterUrl && (
            <img
              className="poster-preview"
              src={posterUrl}
              alt={`Selected poster for ${title || "new movie"}`}
            />
          )}
        </div>

        <TextField
          id="rating"
          label="Rating (0–10)"
          type="number"
          min="0"
          max="10"
          step="0.1"
          value={rating}
          onChange={(event) => setRating(event.target.value)}
          error={errors.rating}
        />

        {storeError && <p role="alert">{storeError}</p>}

        <AppButton type="submit">Save Movie</AppButton>
      </form>
    </div>
  );
}

export default AddMovie;