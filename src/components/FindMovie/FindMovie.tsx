import React, { useState } from 'react';
import './FindMovie.scss';
import { Movie } from '../../types/Movie';
import { getMovie } from '../../api';
import classNames from 'classnames';
import { MovieCard } from '../MovieCard';

const noPreviewImage =
  'https://via.placeholder.com/360x270.png?text=no%20preview';

type Props = {
  onAdd: (value: Movie) => void;
};

export const FindMovie: React.FC<Props> = ({ onAdd }) => {
  const [query, setQuery] = useState('');
  const [currentMovie, setCurrentMovie] = useState<Movie | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);

  return (
    <>
      <form
        className="find-movie"
        onSubmit={event => {
          event.preventDefault();

          setHasError(false);
          setIsLoading(true);

          getMovie(query)
            .then(data => {
              if ('Error' in data) {
                setHasError(true);

                return null;
              }

              return {
                title: data.Title,
                description: data.Plot,
                imgUrl: data.Poster === 'N/A' ? noPreviewImage : data.Poster,
                imdbUrl: `https://www.imdb.com/title/${data.imdbID}`,
                imdbId: data.imdbID,
              };
            })
            .then(setCurrentMovie)
            .finally(() => setIsLoading(false));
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
              value={query}
              id="movie-title"
              placeholder="Enter a title to search"
              className={classNames('input', {
                'is-danger': hasError,
              })}
              onChange={event => {
                setHasError(false);
                setQuery(event.target.value);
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
              className={classNames('button', 'is-light', {
                'is-loading': isLoading,
              })}
              disabled={!query.trim() || isLoading}
            >
              {currentMovie !== null ? 'Search again' : 'Find a movie'}
            </button>
          </div>

          {currentMovie !== null && (
            <div className="control">
              <button
                data-cy="addButton"
                type="button"
                className="button is-primary"
                onClick={() => {
                  onAdd(currentMovie);
                  setQuery('');
                  setCurrentMovie(null);
                }}
              >
                Add to the list
              </button>
            </div>
          )}
        </div>
      </form>

      {currentMovie !== null && (
        <div className="container" data-cy="previewContainer">
          <h2 className="title">Preview</h2>
          <MovieCard movie={currentMovie} />
        </div>
      )}
    </>
  );
};
