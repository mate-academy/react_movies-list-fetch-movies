import { MovieData } from './types/MovieData';
import { ResponseError } from './types/ReponseError';

const myKey = '9dbb2521'
// const API_URL = 'https://www.omdbapi.com/?apikey=your-key';
const API_URL = `https://www.omdbapi.com/?apikey=${myKey}`;

export function getMovie(query: string): Promise<MovieData | ResponseError> {
  return fetch(`${API_URL}&t=${query}`)
    .then(res => res.json())
    .catch(() => ({
      Response: 'False',
      Error: 'unexpected error',
    }));
}

export function isError(data: MovieData | ResponseError): data is ResponseError {
  return data.Response === 'False';
}
