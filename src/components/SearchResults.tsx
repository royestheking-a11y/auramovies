import { X } from "lucide-react";
import { MovieCard } from "./MovieCard";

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
  category?: string;
}

interface SearchResultsProps {
  results: Movie[];
  searchQuery: string;
  onClose: () => void;
}

export function SearchResults({ results, searchQuery, onClose }: SearchResultsProps) {
  if (!searchQuery) return null;

  return (
    <div className="fixed inset-0 z-40 overflow-hidden">
      {/* Backdrop - starts below navbar */}
      <div 
        className="absolute inset-0 top-[120px] bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Results Panel */}
      <div className="absolute inset-x-0 top-[120px] bottom-0 overflow-auto">
        <div className="container mx-auto px-4 py-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6 sticky top-0 pb-4 z-10" style={{ backgroundColor: 'var(--color-bg)' }}>
            <div>
              <h2 className="text-2xl" style={{ color: 'var(--color-text-high)' }}>
                Search Results
              </h2>
              <p style={{ color: 'var(--color-text-muted)', marginTop: '4px' }}>
                {results.length > 0 
                  ? `Found ${results.length} ${results.length === 1 ? 'result' : 'results'} for "${searchQuery}"`
                  : `No results found for "${searchQuery}"`
                }
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-white/10 transition-colors"
              style={{ color: 'var(--color-text-high)' }}
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Results Grid */}
          {results.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {results.map((movie) => (
                <div key={movie.id}>
                  <MovieCard {...movie} />
                  {movie.category && (
                    <div 
                      className="mt-2 text-center px-2 py-1 rounded"
                      style={{
                        backgroundColor: 'rgba(212, 0, 0, 0.2)',
                        color: 'var(--color-primary-red)',
                        fontSize: '11px'
                      }}
                    >
                      {movie.category}
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-xl" style={{ color: 'var(--color-text-muted)' }}>
                Try searching with different keywords
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}