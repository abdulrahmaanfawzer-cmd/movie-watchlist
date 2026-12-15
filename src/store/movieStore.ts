import { create } from "zustand";
import type { Movie } from "../types/movie";
import { getMovies } from "../services/movieService";

interface MovieState {
  movies: Movie[];
  loading: boolean;
  error: string | null;
  fetchMovies: () => Promise<void>;
}

export const useMovieStore = create<MovieState>((set) => ({
  movies: [],
  loading: false,
  error: null,
  fetchMovies: async () => {
    set({ loading: true, error: null });
    try {
      const movies = await getMovies();
      set({ movies, loading: false });
    } catch {
      set({ error: "Failed to load movies.", loading: false });
    }
  },
}));