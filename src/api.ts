import { MovieData } from './types/MovieData';
import { ResponseError } from './types/ReponseError';

const API_URL = `https://www.omdbapi.com/?apikey=${import.meta.env.VITE_OMDB_API_KEY}`;

export function getMovie(query: string): Promise<MovieData | ResponseError> {
  const encodedQuery = encodeURIComponent(query);

  return fetch(`${API_URL}&t=${encodedQuery}`)
    .then(res => res.json())
    .catch(() => ({
      Response: 'False',
      Error: 'unexpected error',
    }));
}
