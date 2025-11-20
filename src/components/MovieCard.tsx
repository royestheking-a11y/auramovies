import { Star, Download, Play } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface MovieCardProps {
  title: string;
  year: string;
  rating: number;
  description: string;
  image: string;
  genres?: string[];
  downloadLink?: string;
  trailerLink?: string;
}

export function MovieCard({ title, year, rating, description, image, genres, downloadLink, trailerLink }: MovieCardProps) {
  return (
    <div 
      className="group relative overflow-hidden transition-all duration-300 hover:scale-105 hover:z-10"
      style={{ 
        backgroundColor: 'var(--color-surface)', 
        borderRadius: 'var(--radius-card)' 
      }}
    >
      {/* Image Container */}
      <div className="relative aspect-[2/3] overflow-hidden">
        <ImageWithFallback
          src={image}
          alt={title}
          className="w-full h-full object-cover"
        />
        
        {/* Gradient Overlay - Always visible on mobile, on hover for desktop */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Action Buttons - Always visible on mobile, on hover for desktop */}
        <div className="absolute inset-x-0 bottom-0 p-4 md:translate-y-full md:group-hover:translate-y-0 transition-transform duration-300">
          <div className="flex gap-2 items-center">
            {downloadLink && (
              <Button 
                className="flex-1"
                size="sm"
                style={{ 
                  backgroundColor: 'var(--color-primary-red)',
                  borderRadius: 'var(--radius-btn)',
                  height: '36px'
                }}
                onClick={() => {
                  window.open(downloadLink, '_blank');
                }}
              >
                <Download className="h-4 w-4 mr-2" />
                Download
              </Button>
            )}
            {trailerLink && (
              <button
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: 'var(--radius-btn)',
                  border: '1px solid var(--color-text-high)',
                  color: 'var(--color-text-high)',
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
                onClick={() => {
                  window.open(trailerLink, '_blank');
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.2)';
                  e.currentTarget.style.transform = 'scale(1.05)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
                  e.currentTarget.style.transform = 'scale(1)';
                }}
              >
                <Play className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Info Section */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="line-clamp-1" style={{ color: 'var(--color-text-high)' }}>
            {title}
          </h3>
          <Badge 
            className="flex-shrink-0 gap-1"
            style={{ 
              backgroundColor: 'var(--color-rating)',
              color: '#000'
            }}
          >
            <Star className="h-3 w-3 fill-current" />
            {rating}
          </Badge>
        </div>
        
        <p className="mb-2" style={{ color: 'var(--color-text-muted)', fontSize: '14px' }}>
          {year}
        </p>
        
        {genres && genres.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-3">
            {genres.map((genre) => (
              <span
                key={genre}
                className="px-2 py-1 rounded"
                style={{
                  backgroundColor: 'rgba(212, 0, 0, 0.2)',
                  color: 'var(--color-primary-red)',
                  fontSize: '11px'
                }}
              >
                {genre}
              </span>
            ))}
          </div>
        )}
        
        <p 
          className="line-clamp-2" 
          style={{ color: 'var(--color-text-muted)', fontSize: '14px' }}
        >
          {description}
        </p>
      </div>
    </div>
  );
}