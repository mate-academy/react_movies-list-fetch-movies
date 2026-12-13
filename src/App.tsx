import { useState } from 'react';
import './App.scss';
import { MoviesList } from './components/MoviesList';
import { FindMovie } from './components/FindMovie';
import { Movie } from './types/Movie';
import { getMovie } from './api';
import { MovieData } from './types/MovieData';

export type HandleQueryChange = (
  event: React.ChangeEvent<HTMLInputElement>,
) => void;

export type Submit = (event: React.FormEvent<HTMLFormElement>) => void;

export const App = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [query, setQuery] = useState('');
  const [isFilmNotFound, setIsFilmNotFound] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [currentMovie, setCurrentMovie] = useState<Movie | null>(null);

  const addFilm = () => {
    if (!currentMovie) {
      return;
    }

    const sameFilm = movies.some(film => film.imdbId === currentMovie.imdbId);

    if (!sameFilm) {
      setMovies(moviess => {
        return [...moviess, currentMovie];
      });
    }

    setQuery('');
    setCurrentMovie(null);
  };

  const normalizeMovie = (preparedMovie: MovieData): void => {
    const url = 'https://via.placeholder.com/360x270.png?text=no%20preview';
    const movie = {
      title: preparedMovie.Title,
      description: preparedMovie.Plot,
      imgUrl: preparedMovie.Poster !== 'N/A' ? preparedMovie.Poster : url,
      imdbUrl: `https://www.imdb.com/title/${preparedMovie.imdbID}`,
      imdbId: preparedMovie.imdbID,
    };

    setCurrentMovie(movie);
  };

  const handleQueryChange: HandleQueryChange = event => {
    setQuery(event.target.value);
  };

  const submit: Submit = event => {
    event.preventDefault();

    setIsLoading(true);
    setCurrentMovie(null);

    getMovie(query)
      .then(data => {
        if ('Title' in data) {
          setIsFilmNotFound(false);
          normalizeMovie(data);
        } else {
          setIsFilmNotFound(true);
        }
      })
      .catch(() => alert('Something went wrong. Please try again.'))
      .finally(() => setIsLoading(false));
  };

  return (
    <div className="page">
      <div className="page-content">
        <MoviesList movies={movies} />
      </div>

      <div className="sidebar">
        <FindMovie
          onChangeInput={handleQueryChange}
          query={query}
          isFilmNotFound={isFilmNotFound}
          onSubmit={submit}
          setIsFilmNotFound={setIsFilmNotFound}
          isLoading={isLoading}
          movie={currentMovie}
          addFilm={addFilm}
        />
      </div>
    </div>
  );
};
