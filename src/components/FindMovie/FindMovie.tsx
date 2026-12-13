import React from 'react';
import './FindMovie.scss';
import { HandleQueryChange, Submit } from '../../App';
import classNames from 'classnames';
import { Movie } from '../../types/Movie';
import { MovieCard } from '../MovieCard';

type Props = {
  onChangeInput: HandleQueryChange;
  query: string;
  isFilmNotFound: boolean;
  onSubmit: Submit;
  setIsFilmNotFound: (value: boolean) => void;
  isLoading: boolean;
  movie: Movie | null;
  addFilm: () => void;
};

export const FindMovie: React.FC<Props> = React.memo(
  ({
    onChangeInput,
    query,
    isFilmNotFound,
    onSubmit,
    setIsFilmNotFound,
    isLoading,
    movie,
    addFilm,
  }) => {
    return (
      <>
        <form className="find-movie" onSubmit={onSubmit}>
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
                className={classNames('input', { 'is-danger': isFilmNotFound })}
                value={query}
                onChange={event => {
                  onChangeInput(event);
                  setIsFilmNotFound(false);
                }}
              />
            </div>

            {isFilmNotFound && (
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
                disabled={query.length === 0}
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
                  onClick={addFilm}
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
  },
);
FindMovie.displayName = 'FindMovie';
