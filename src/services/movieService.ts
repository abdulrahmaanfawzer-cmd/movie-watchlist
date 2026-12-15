import type { Movie } from "../types/movie";

const DATA_URL = `${import.meta.env.BASE_URL}data/movies.json`;
const SIMULATED_DELAY = 500;

function delay<T>(value: T): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), SIMULATED_DELAY));
}

export async function getMovies(): Promise<Movie[]> {
  const response = await fetch(DATA_URL);
  if (!response.ok) {
    throw new Error("Failed to load movies");
  }
  const data: Movie[] = await response.json();
  return delay(data);
}

export async function addMovie(movie: Omit<Movie, "id">): Promise<Movie> {
  const newMovie: Movie = { ...movie, id: crypto.randomUUID() };
  return delay(newMovie);
}

export async function updateMovie(movie: Movie): Promise<Movie> {
  return delay(movie);
}

export async function deleteMovie(id: string): Promise<string> {
  return delay(id);
}