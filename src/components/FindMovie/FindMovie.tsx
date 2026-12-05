import React, { useState } from 'react';
import './FindMovie.scss';
import { getMovie } from '../../api';
import { MovieCard } from '../MovieCard/MovieCard';
import { Movie } from '../../types/Movie';
import { MoviesList } from '../MoviesList';

export const FindMovie: React.FC = () => {
  const [movieTitle, setMovieTitle] = useState<string>('');
  const [hasError, setHasError] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [movie, setMovie] = useState<Movie | null>(null);
  const [movies, setMovies] = useState<Movie[]>([]);

  const DEFAULT_POSTER =
    'https://via.placeholder.com/360x270.png?text=no%20preview';

  return (
    <>
      <form
        className="find-movie"
        onSubmit={async e => {
          e.preventDefault();
          setLoading(true);
          try {
            const movieLoaded = await getMovie(movieTitle);

            if (movieLoaded.Response === 'False') {
              setHasError(true);
              setMovie(null);
            } else {
              setHasError(false);
              setMovie({
                title: movieLoaded.Title,
                description: movieLoaded.Plot,
                imgUrl:
                  movieLoaded.Poster !== 'N/A'
                    ? movieLoaded.Poster
                    : DEFAULT_POSTER,
                imdbUrl: `https://www.imdb.com/title/${movieLoaded.imdbID}`,
                imdbId: movieLoaded.imdbID,
              });
            }
          } catch (error) {
            setHasError(true);
          } finally {
            setLoading(false);
          }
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
              className="input is-danger"
              value={movieTitle}
              onChange={event => {
                setMovieTitle(event.target.value);
                setHasError(false);
              }}
            />
          </div>

          {hasError === false ? null : (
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
              className={'button is-light ' + (loading ? 'is-loading' : '')}
              disabled={movieTitle.trim() === '' ? true : false}
            >
              Find a movie
            </button>
          </div>

          <div className="control">
            {movie !== null && (
              <button
                data-cy="addButton"
                type="button"
                className="button is-primary"
                onClick={() => {
                  if (
                    movie !== null &&
                    !movies.some(m => m.imdbId === movie.imdbId)
                  ) {
                    setMovies([...movies, movie]);
                  }

                  setMovie(null);
                  setMovieTitle('');
                }}
              >
                Add to the list
              </button>
            )}
          </div>
        </div>
      </form>
      {movie !== null && (
        <div className="container" data-cy="previewContainer">
          <h2 className="title">Preview</h2>

          <MovieCard movie={movie} />
        </div>
      )}
      <MoviesList movies={movies} />
    </>
  );
};
