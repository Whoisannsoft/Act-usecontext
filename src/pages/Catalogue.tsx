import React from 'react';
import { MovieCard } from '../components/MovieCard';
import { type Movie } from '../context/MovieContext';
import './Pages.css';

const CATALOGUE_MOVIES: Movie[] = [
  {
    id: '1',
    title: 'Inception',
    genre: 'Sci-Fi',
    year: 2010,
    imageUrl: 'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: '2',
    title: 'The Dark Knight',
    genre: 'Action',
    year: 2008,
    imageUrl: 'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: '3',
    title: 'Interstellar',
    genre: 'Sci-Fi',
    year: 2014,
    imageUrl: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=2072&auto=format&fit=crop',
  },
  {
    id: '4',
    title: 'Pulp Fiction',
    genre: 'Crime',
    year: 1994,
    imageUrl: 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: '5',
    title: 'The Matrix',
    genre: 'Action',
    year: 1999,
    imageUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: '6',
    title: 'Parasite',
    genre: 'Thriller',
    year: 2019,
    imageUrl: 'https://images.unsplash.com/photo-1580130601254-05fa235abeab?q=80&w=2148&auto=format&fit=crop',
  }
];

export const Catalogue: React.FC = () => {
  return (
    <div className="page-container">
      <header className="page-header">
        <h1>Catálogo de Películas</h1>
        <p>Explora nuestra selección y guarda tus favoritas.</p>
      </header>
      
      <div className="movies-grid">
        {CATALOGUE_MOVIES.map(movie => (
          <MovieCard 
            key={movie.id} 
            movie={movie} 
            showAddActions={true} 
          />
        ))}
      </div>
    </div>
  );
};
