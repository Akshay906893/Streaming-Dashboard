import { Movie, MovieApiResponse } from '@/types/movie';

const BASE_URL = process.env.TMDB_BASE_URL!;
const API_KEY = process.env.TMDB_API_KEY!;

export async function fetchPopularMovies(): Promise<Movie[]> {
  try {
    const res = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return [];
    const data: MovieApiResponse = await res.json();
    return data.results ?? [];
  } catch (e) {
    console.warn('fetchPopularMovies failed:', e);
    return [];
  }
}

export async function fetchMovieDetails(id: string): Promise<Movie> {
  try {
    const res = await fetch(`${BASE_URL}/movie/${id}?api_key=${API_KEY}`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) throw new Error('Network response not ok');
    const data: Movie = await res.json();
    return data;
  } catch (e) {
    console.warn(`fetchMovieDetails failed for id=${id}:`, e);
    // return a safe fallback Movie so prerendering doesn't crash
    return {
      id: Number(id) || 0,
      title: 'Unknown',
      overview: '',
      poster_path: '',
      backdrop_path: '',
      release_date: '',
      vote_average: 0,
    };
  }
}
