import React, { useState } from 'react';
import './FindMovie.scss';
import classNames from 'classnames';
import { getMovie } from '../../api';
import { Movie } from '../../types/Movie';
import { MovieCard } from '../MovieCard';

const DEFAULT_POSTER =
  'https://via.placeholder.com/360x270.png?text=no%20preview';

type Props = {
  onAdd: (movie: Movie) => void;
};

export const FindMovie: React.FC<Props> = ({ onAdd }) => {
  const [title, setTitle] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [movie, setMovie] = useState<Movie | null>(null);
  const [hasError, setHasError] = useState(false);

  return (
    <>
      <form
        className="find-movie"
        onSubmit={e => {
          e.preventDefault();
          if (!title.trim() || isLoading) {
            return;
          }

          setIsLoading(true);
          setMovie(null);
          setHasError(false);
          getMovie(title.trim())
            .then(result => {
              if ('Error' in result) {
                setHasError(true);

                return;
              }

              const foundMovie = {
                title: result.Title,
                description: result.Plot,
                imgUrl:
                  Boolean(result.Poster) && result.Poster !== 'N/A'
                    ? result.Poster
                    : DEFAULT_POSTER,
                imdbId: result.imdbID,
                imdbUrl: `https://www.imdb.com/title/${result.imdbID}`,
              };

              setMovie(foundMovie);
            })
            .finally(() => {
              setIsLoading(false);
            });
        }}
      >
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
              className={classNames('input', { 'is-danger': hasError })}
              value={title}
              onChange={e => {
                setTitle(e.target.value);
                setHasError(false);
              }}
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
              className={classNames('button is-light', {
                'is-loading': isLoading,
              })}
              disabled={!title.trim() || isLoading}
            >
              Find a movie
            </button>
          </div>
          {movie && (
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
      {movie && (
        <div className="container" data-cy="previewContainer">
          <h2 className="title">Preview</h2>
          <MovieCard movie={movie} />
        </div>
      )}
    </>
  );
};
