import { useState } from 'react';
import './App.scss';
import { MoviesList } from './components/MoviesList';
import { FindMovie } from './components/FindMovie';
import { Movie } from './types/Movie';

export const App = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [query, setQuery] = useState('');

  const handleAddMovie = (newMovie: Movie) => {
    setMovies(currentMovies => {
      const isAlreadyAdded = currentMovies.some(
        movie => movie.imdbId === newMovie.imdbId,
      );

      if (isAlreadyAdded) {
        return currentMovies;
      }

      return [...currentMovies, newMovie];
    });
  };

  return (
    <div className="page">
      <div className="page-content">
        <MoviesList movies={movies} />
      </div>

      <div className="sidebar">
        <FindMovie
          movies={movies}
          onAddMovie={handleAddMovie}
          query={query}
          onQueryChange={setQuery}
        />
      </div>
    </div>
  );
};
