import React, { useState } from 'react';
import './FindMovie.scss';
import { getMovie } from '../../api';
import { Movie } from '../../types/Movie';
import { MovieCard } from '../MovieCard';

const defaultPosterUrl =
  'https://via.placeholder.com/360x270.png?text=no%20preview';

type Props = {
  onAdd: (movie: Movie) => void;
};

export const FindMovie: React.FC<Props> = ({ onAdd }) => {
  const [title, setTitle] = useState('');
  const [movie, setMovie] = useState<Movie | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(false);

  return (
    <>
      <form
        onSubmit={async event => {
          event.preventDefault();
          setIsLoading(true);
          setError(false);
          try {
            const result = await getMovie(title);

            if ('Title' in result) {
              const normalizedMovie: Movie = {
                title: result.Title,
                description: result.Plot,
                imgUrl:
                  result.Poster && result.Poster !== 'N/A'
                    ? result.Poster
                    : defaultPosterUrl,
                imdbUrl: `https://www.imdb.com/title/${result.imdbID}`,
                imdbId: result.imdbID,
              };

              setMovie(normalizedMovie);
            } else {
              setMovie(null);
              setError(true);
            }
          } catch (err) {
            setError(true);
          } finally {
            setIsLoading(false);
          }
        }}
        className="find-movie"
      >
        <div className="field">
          <label className="label" htmlFor="movie-title">
            Movie title
          </label>

          <div className="control">
            <input
              value={title}
              onChange={event => {
                setTitle(event.target.value);
                setError(false);
              }}
              data-cy="titleField"
              type="text"
              id="movie-title"
              placeholder="Enter a title to search"
              className={error ? 'input is-danger' : 'input'}
            />
          </div>

          {error && (
            <p className="help is-danger" data-cy="errorMessage">
              Can&apos;t find a movie with such a title
            </p>
          )}
        </div>

        <div className="field is-grouped">
          <div className="control">
            <button
              disabled={title === ''}
              data-cy="searchButton"
              type="submit"
              className={isLoading ? 'button is-loading' : 'button is-light'}
            >
              Find a movie
            </button>
          </div>

          {movie !== null && (
            <div className="control">
              <button
                data-cy="addButton"
                type="button"
                className="button is-primary"
                onClick={() => {
                  if (movie) {
                    onAdd(movie);
                    setTitle('');
                    setMovie(null);
                  }
                }}
              >
                Add to the list
              </button>
            </div>
          )}
        </div>
      </form>

      {movie !== null && (
        <div className="container" data-cy="previewContainer">
          <h2 className="title">Preview</h2>
          <MovieCard movie={movie} />
        </div>
      )}
    </>
  );
};
