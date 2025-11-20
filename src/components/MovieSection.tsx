import { ChevronRight, X } from "lucide-react";
import { MovieCard } from "./MovieCard";
import { useState } from "react";

interface Movie {
  id: string;
  title: string;
  year: string;
  rating: number;
  description: string;
  image: string;
  genres?: string[];
  downloadLink?: string;
  trailerLink?: string;
}

interface MovieSectionProps {
  title: string;
  movies: Movie[];
  layout?: "grid" | "horizontal";
}

export function MovieSection({ title, movies, layout = "grid" }: MovieSectionProps) {
  const [showAll, setShowAll] = useState(false);
  
  // Show limited movies for initial display
  const displayMovies = layout === "horizontal" ? movies.slice(0, 8) : movies.slice(0, 8);
  
  return (
    <>
      <section className="py-12">
        <div className="container mx-auto px-4">
          {/* Section Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 
              className="text-3xl"
              style={{ color: 'var(--color-text-high)' }}
            >
              {title}
            </h2>
            <button 
              onClick={() => setShowAll(true)}
              className="flex items-center gap-2 transition-colors group"
              style={{ color: 'var(--color-text-muted)' }}
            >
              <span className="group-hover:text-[var(--color-primary-red)] transition-colors">
                See All
              </span>
              <ChevronRight 
                className="h-5 w-5 group-hover:text-[var(--color-primary-red)] group-hover:translate-x-1 transition-all" 
              />
            </button>
          </div>

          {/* Movies Grid/Horizontal */}
          {layout === "grid" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {displayMovies.map((movie) => (
                <MovieCard key={movie.id} {...movie} />
              ))}
            </div>
          ) : (
            <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory">
              {displayMovies.map((movie) => (
                <div key={movie.id} className="flex-shrink-0 w-72 snap-start">
                  <MovieCard {...movie} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Full Movies Modal */}
      {showAll && (
        <div 
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto"
          style={{ backgroundColor: 'rgba(0, 0, 0, 0.95)' }}
        >
          <div className="w-full min-h-screen py-8 px-4">
            <div className="container mx-auto">
              {/* Modal Header */}
              <div className="flex items-center justify-between mb-8 sticky top-0 py-4" style={{ backgroundColor: 'var(--color-bg)' }}>
                <h2 
                  className="text-3xl"
                  style={{ color: 'var(--color-text-high)' }}
                >
                  {title} ({movies.length} Movies)
                </h2>
                <button
                  onClick={() => setShowAll(false)}
                  className="w-10 h-10 flex items-center justify-center rounded-full transition-all hover:scale-110"
                  style={{ backgroundColor: 'var(--color-surface)' }}
                >
                  <X className="h-6 w-6" style={{ color: 'var(--color-primary-red)' }} />
                </button>
              </div>

              {/* All Movies Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                {movies.map((movie) => (
                  <MovieCard key={movie.id} {...movie} />
                ))}
              </div>

              {/* Close Button at Bottom */}
              <div className="flex justify-center mt-12 mb-8">
                <button
                  onClick={() => setShowAll(false)}
                  className="px-8 py-3 rounded-lg transition-all hover:scale-105"
                  style={{ 
                    backgroundColor: 'var(--color-primary-red)',
                    color: 'white'
                  }}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}