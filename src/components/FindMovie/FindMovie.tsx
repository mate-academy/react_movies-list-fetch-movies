import React, { useState } from 'react';
import './FindMovie.scss';
import classNames from 'classnames';
import { Movie } from '../../types/Movie';
import { getMovie } from '../../api';
import { MovieCard } from '../MovieCard';

interface Props {
  query: string;
  onQuery: (v: string) => void;
  onMovies: React.Dispatch<React.SetStateAction<Movie[]>>;
  movies: Movie[];
}

export const FindMovie: React.FC<Props> = ({
  query,
  onQuery,
  onMovies,
  movies,
}) => {
  const [loading, setLoading] = useState(false);
  const [movie, setMovie] = useState<Movie | null>(null);
  const [error, setError] = useState(false);

  const defaultPicture =
    'https://via.placeholder.com/360x270.png?text=no%20preview';
  const imdbUrl = 'https://www.imdb.com/title/';

  const handleClickSearch = (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    getMovie(query)
      .then(data => {
        if ('Error' in data) {
          setError(true);
          setMovie(null);

          return;
        }

        setMovie({
          title: data.Title,
          description: data.Plot,
          imgUrl: data.Poster === 'N/A' ? defaultPicture : data.Poster,
          imdbId: data.imdbID,
          imdbUrl: imdbUrl + data.imdbID,
        });
      })
      // eslint-disable-next-line no-console
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  };

  const handleAddMovie = () => {
    if (movie === null) {
      return;
    }

    if (movies.find(itemMovie => itemMovie.imdbId === movie.imdbId)) {
      return;
    } else {
      onMovies(prev => [...prev, movie]);
    }
  };

  return (
    <>
      <form className="find-movie" onSubmit={event => handleClickSearch(event)}>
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
              className={classNames('input', { 'is-danger': error })}
              value={query}
              onChange={event => {
                onQuery(event.target.value);
                setError(false);
              }}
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
              data-cy="searchButton"
              type="submit"
              className={classNames('button is-light', {
                'is-loading': loading,
              })}
              disabled={!Boolean(query.trim())}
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
                  onQuery('');
                  setMovie(null);
                  handleAddMovie();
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
