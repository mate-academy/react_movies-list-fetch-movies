import React, { useState } from 'react';
import './FindMovie.scss';
import { Movie } from '../../types/Movie';
import { MovieData } from '../../types/MovieData';
import { getMovie } from '../../api';
import { MovieCard } from '../MovieCard';

const DEFAULT_POSTER =
  'https://via.placeholder.com/360x270.png?text=no%20preview';

type Props = {
  movies: Movie[];
  onAddMovie: (movie: Movie) => void;
  query: string;
  onQueryChange: (value: string) => void;
};

function normalizeMovie(data: MovieData): Movie {
  return {
    title: data.Title,
    description: data.Plot,
    imgUrl:
      !data.Poster || data.Poster === 'N/A' ? DEFAULT_POSTER : data.Poster,
    imdbUrl: `https://www.imdb.com/title/${data.imdbID}`,
    imdbId: data.imdbID,
  };
}

export const FindMovie: React.FC<Props> = ({
  movies,
  onAddMovie,
  query,
  onQueryChange,
}) => {
  const [title, setTitle] = useState(query);
  const [movie, setMovie] = useState<Movie | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);

  const handleTitleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(event.target.value);
    setHasError(false);
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      return;
    }

    onQueryChange(trimmedTitle);
    setIsLoading(true);
    setHasError(false);
    setMovie(null);

    try {
      const response = await getMovie(trimmedTitle);

      if ('Error' in response || !response.Title) {
        setHasError(true);

        return;
      }

      setMovie(normalizeMovie(response));
    } catch {
      setHasError(true);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddMovie = () => {
    if (!movie) {
      return;
    }

    const isDuplicate = movies.some(item => item.imdbId === movie.imdbId);

    if (!isDuplicate) {
      onAddMovie(movie);
    }

    setTitle('');
    setMovie(null);
    setHasError(false);
    onQueryChange('');
  };

  return (
    <>
      <form className="find-movie" onSubmit={handleSubmit}>
        <div className="field">
          <label className="label" htmlFor="movie-title">
            Movie title
          </label>

          <div className="control">
            <input
              data-cy="titleField"
              type="text"
              id="movie-title"
              placeholder="Enter a title to search"
              className={`input ${hasError ? 'is-danger' : ''}`}
              value={title}
              onChange={handleTitleChange}
            />
          </div>

          {hasError && (
            <p className="help is-danger" data-cy="errorMessage">
              Can&apos;t find a movie with such a title
            </p>
          )}
        </div>

        <div className="field is-grouped">
          <div className="control">
            <button
              data-cy="searchButton"
              type="submit"
              className={`button is-light ${isLoading ? 'is-loading' : ''}`}
              disabled={!title.trim() || isLoading}
            >
              {movie ? 'Search again' : 'Find a movie'}
            </button>
          </div>

          {movie && (
            <div className="control">
              <button
                data-cy="addButton"
                type="button"
                className="button is-primary"
                onClick={handleAddMovie}
              >
                Add to the list
              </button>
            </div>
          )}
        </div>
      </form>

      {movie && (
        <div className="container" data-cy="previewContainer">
          <h2 className="title">Preview</h2>
          <MovieCard movie={movie} />
        </div>
      )}
    </>
  );
};
