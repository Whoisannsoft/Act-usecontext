import React from 'react';
import { MovieCard } from '../components/MovieCard';
import { useMovieContext } from '../context/MovieContext';
import './Pages.css';

export const Saved: React.FC = () => {
  const { favorites, watchLater } = useMovieContext();

  return (
    <div className="page-container">
      <header className="page-header">
        <h1>Tus Películas Guardadas</h1>
        <p>Gestiona tus favoritas y las que quieres ver después.</p>
      </header>

      <div className="saved-sections">
        <section className="saved-section">
          <div className="section-header">
            <h2>Favoritas</h2>
            <span className="badge">{favorites.length}</span>
          </div>
          
          {favorites.length === 0 ? (
            <div className="empty-state">
              <p>No has agregado películas aún.</p>
            </div>
          ) : (
            <div className="movies-grid">
              {favorites.map(movie => (
                <MovieCard 
                  key={movie.id} 
                  movie={movie} 
                  showRemoveFavorite={true} 
                />
              ))}
            </div>
          )}
        </section>

        <div className="section-divider"></div>

        <section className="saved-section">
          <div className="section-header">
            <h2>Ver más tarde</h2>
            <span className="badge">{watchLater.length}</span>
          </div>
          
          {watchLater.length === 0 ? (
            <div className="empty-state">
              <p>No has agregado películas aún.</p>
            </div>
          ) : (
            <div className="movies-grid">
              {watchLater.map(movie => (
                <MovieCard 
                  key={movie.id} 
                  movie={movie} 
                  showRemoveWatchLater={true} 
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
