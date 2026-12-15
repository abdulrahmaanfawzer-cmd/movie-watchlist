export interface Movie {
  id: string;
  title: string;
  year: number;
  genre: string;
  director: string;
  posterUrl: string;
  rating: number;
  watched: boolean;
  notes?: string;
}