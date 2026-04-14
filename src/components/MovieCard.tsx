import React from 'react';
import { type Movie, useMovieContext } from '../context/MovieContext';
import { Heart, Clock, X } from 'lucide-react';
import './MovieCard.css';

interface MovieCardProps {
  movie: Movie;
  showAddActions?: boolean;
  showRemoveFavorite?: boolean;
  showRemoveWatchLater?: boolean;
}

export const MovieCard: React.FC<MovieCardProps> = ({ 
  movie, 
  showAddActions = false,
  showRemoveFavorite = false,
  showRemoveWatchLater = false
}) => {
  const { 
    addFavorite, 
    addWatchLater, 
    removeFavorite, 
    removeWatchLater,
    favorites,
    watchLater
  } = useMovieContext();

  const isFavorite = favorites.some(m => m.id === movie.id);
  const isWatchLater = watchLater.some(m => m.id === movie.id);

  return (
    <div className="movie-card">
      <div className="movie-image-container">
        {movie.imageUrl ? (
          <img src={movie.imageUrl} alt={movie.title} className="movie-image" />
        ) : (
          <div className="movie-image-placeholder">No Image</div>
        )}
        <div className="movie-overlay">
          <div className="movie-genre">{movie.genre}</div>
        </div>
      </div>
      <div className="movie-info">
        <h3 className="movie-title">{movie.title}</h3>
        <p className="movie-year">{movie.year}</p>
        
        <div className="movie-actions">
          {showAddActions && (
            <>
              <button 
                className={`btn-action btn-favorite ${isFavorite ? 'active' : ''}`}
                onClick={() => isFavorite ? removeFavorite(movie.id) : addFavorite(movie)}
                title={isFavorite ? "Quitar de favoritos" : "Añadir a favoritos"}
              >
                <Heart size={18} fill={isFavorite ? 'currentColor' : 'none'} />
              </button>
              <button 
                className={`btn-action btn-watch-later ${isWatchLater ? 'active' : ''}`}
                onClick={() => isWatchLater ? removeWatchLater(movie.id) : addWatchLater(movie)}
                title={isWatchLater ? "Quitar de ver más tarde" : "Ver más tarde"}
              >
                <Clock size={18} fill={isWatchLater ? 'currentColor' : 'none'} />
              </button>
            </>
          )}

          {showRemoveFavorite && (
            <button 
              className="btn-action btn-remove"
              onClick={() => removeFavorite(movie.id)}
              title="Quitar de favoritos"
            >
              <X size={18} />
              <span>Remover</span>
            </button>
          )}

          {showRemoveWatchLater && (
            <button 
              className="btn-action btn-remove"
              onClick={() => removeWatchLater(movie.id)}
              title="Quitar de ver más tarde"
            >
              <X size={18} />
              <span>Remover</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
