import { create } from "zustand";
import type { Movie } from "../types/movie";
import { getMovies, addMovie, updateMovie, deleteMovie } from "../services/movieService";

interface MovieState {
  movies: Movie[];
  loading: boolean;
  error: string | null;
  fetchMovies: () => Promise<void>;
  createMovie: (movie: Omit<Movie, "id">) => Promise<void>;
  editMovie: (movie: Movie) => Promise<void>;
  removeMovie: (id: string) => Promise<void>;
}

export const useMovieStore = create<MovieState>((set, get) => ({
  movies: [],
  loading: false,
  error: null,

  fetchMovies: async () => {
  if (get().movies.length > 0) return; // don't overwrite existing/edited data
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
      set({ movies: [...get().movies, newMovie] });
    } catch {
      set({ error: "Failed to add movie." });
    }
  },

  editMovie: async (movie) => {
    try {
      const updated = await updateMovie(movie);
      set({
        movies: get().movies.map((m) => (m.id === updated.id ? updated : m)),
      });
    } catch {
      set({ error: "Failed to update movie." });
    }
  },

  removeMovie: async (id) => {
    try {
      await deleteMovie(id);
      set({ movies: get().movies.filter((m) => m.id !== id) });
    } catch {
      set({ error: "Failed to delete movie." });
    }
  },
}));