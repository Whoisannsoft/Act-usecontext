import React, { createContext, useContext, useState, type ReactNode } from 'react';

export interface Movie {
  id: string;
  title: string;
  genre: string;
  year: number;
  imageUrl?: string;
}

interface MovieContextType {
  favorites: Movie[];
  watchLater: Movie[];
  addFavorite: (movie: Movie) => void;
  removeFavorite: (id: string) => void;
  addWatchLater: (movie: Movie) => void;
  removeWatchLater: (id: string) => void;
}

const MovieContext = createContext<MovieContextType | undefined>(undefined);

export const MovieProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [favorites, setFavorites] = useState<Movie[]>([]);
  const [watchLater, setWatchLater] = useState<Movie[]>([]);

  const addFavorite = (movie: Movie) => {
    setFavorites((prev) => {
      if (!prev.find((m) => m.id === movie.id)) {
        return [...prev, movie];
      }
      return prev;
    });
  };

  const removeFavorite = (id: string) => {
    setFavorites((prev) => prev.filter((movie) => movie.id !== id));
  };

  const addWatchLater = (movie: Movie) => {
    setWatchLater((prev) => {
      if (!prev.find((m) => m.id === movie.id)) {
        return [...prev, movie];
      }
      return prev;
    });
  };

  const removeWatchLater = (id: string) => {
    setWatchLater((prev) => prev.filter((movie) => movie.id !== id));
  };

  return (
    <MovieContext.Provider
      value={{
        favorites,
        watchLater,
        addFavorite,
        removeFavorite,
        addWatchLater,
        removeWatchLater,
      }}
    >
      {children}
    </MovieContext.Provider>
  );
};

export const useMovieContext = () => {
  const context = useContext(MovieContext);
  if (context === undefined) {
    throw new Error('useMovieContext must be used within a MovieProvider');
  }
  return context;
};
