import { create } from "zustand";
import type { Movie } from "../types/movie";
import {
  addMovie,
  deleteMovie,
  getMovies,
  updateMovie,
} from "../services/movieService";

const STORAGE_KEY = "movie-watchlist";

interface MovieState {
  movies: Movie[];
  loading: boolean;
  error: string | null;
  fetchMovies: () => Promise<void>;
  createMovie: (movie: Omit<Movie, "id">) => Promise<boolean>;
  editMovie: (movie: Movie) => Promise<void>;
  removeMovie: (id: string) => Promise<void>;
}

function readSavedMovies(): Movie[] | null {
  try {
    const savedMovies = localStorage.getItem(STORAGE_KEY);
    if (!savedMovies) return null;

    const parsedMovies: unknown = JSON.parse(savedMovies);
    return Array.isArray(parsedMovies) ? (parsedMovies as Movie[]) : null;
  } catch {
    return null;
  }
}

function saveMovies(movies: Movie[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(movies));
}

export const useMovieStore = create<MovieState>((set, get) => ({
  movies: [],
  loading: false,
  error: null,

  fetchMovies: async () => {
    if (get().movies.length > 0) return;

    const savedMovies = readSavedMovies();

    if (savedMovies !== null) {
      set({ movies: savedMovies, loading: false, error: null });
      return;
    }

    set({ loading: true, error: null });

    try {
      const movies = await getMovies();
      set({ movies, loading: false });
    } catch {
      set({ error: "Failed to load movies.", loading: false });
    }
  },

  createMovie: async (movieData) => {
    try {
      const newMovie = await addMovie(movieData);
      const movies = [...get().movies, newMovie];

      saveMovies(movies);
      set({ movies, error: null });
      return true;
    } catch {
      set({ error: "Failed to save the movie on this device." });
      return false;
    }
  },

  editMovie: async (movie) => {
    try {
      const updated = await updateMovie(movie);
      const movies = get().movies.map((item) =>
        item.id === updated.id ? updated : item
      );

      saveMovies(movies);
      set({ movies, error: null });
    } catch {
      set({ error: "Failed to save movie changes on this device." });
    }
  },

  removeMovie: async (id) => {
    try {
      await deleteMovie(id);
      const movies = get().movies.filter((movie) => movie.id !== id);

      saveMovies(movies);
      set({ movies, error: null });
    } catch {
      set({ error: "Failed to save movie changes on this device." });
    }
  },
}));