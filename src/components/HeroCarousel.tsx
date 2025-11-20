import { useEffect, useState } from "react";
import { Play, Download, Star } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "./ui/carousel";

interface HeroMovie {
  id: string;
  title: string;
  description: string;
  rating: number;
  year: string;
  genres: string[];
  image: string;
  downloadLink?: string;
  trailerLink?: string;
}

interface HeroCarouselProps {
  movies: HeroMovie[];
  onScrollToSection: (sectionId: string) => void;
}

export function HeroCarousel({ movies, onScrollToSection }: HeroCarouselProps) {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) return;

    // Auto-play
    const interval = setInterval(() => {
      api.scrollNext();
    }, 6000);

    // Track current slide
    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });

    return () => clearInterval(interval);
  }, [api]);

  const getMovieSectionId = (genres: string[]) => {
    // Map movie genres to section IDs
    if (genres.includes("Action") || genres.includes("Thriller")) return "bollywood-section";
    if (genres.includes("Sci-Fi")) return "hollywood-section";
    if (genres.includes("Animation") || genres.includes("Fantasy")) return "animation-section";
    if (genres.includes("Mystery")) return "bollywood-section";
    return "bollywood-section"; // default
  };

  return (
    <div className="relative w-full">
      <Carousel setApi={setApi} className="w-full" opts={{ loop: true }}>
        <CarouselContent>
          {movies.map((movie) => (
            <CarouselItem key={movie.id}>
              <div className="relative w-full h-[70vh] overflow-hidden">
                {/* Background Image */}
                <div 
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ 
                    backgroundImage: `url(${movie.image})`,
                  }}
                />
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/70 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

                {/* Content */}
                <div className="relative h-full container mx-auto px-4 flex items-center">
                  <div className="max-w-2xl space-y-6">
                    {/* Genres */}
                    <div className="flex flex-wrap gap-2">
                      {movie.genres.map((genre) => (
                        <span
                          key={genre}
                          className="px-3 py-1 rounded uppercase tracking-wider"
                          style={{
                            backgroundColor: 'rgba(212, 0, 0, 0.3)',
                            color: 'var(--color-primary-red)',
                            fontSize: '12px',
                            border: '1px solid var(--color-primary-red)'
                          }}
                        >
                          {genre}
                        </span>
                      ))}
                    </div>

                    {/* Title */}
                    <h2 
                      className="text-5xl md:text-6xl tracking-tight"
                      style={{ color: 'var(--color-text-high)' }}
                    >
                      {movie.title}
                    </h2>

                    {/* Meta Info */}
                    <div className="flex items-center gap-4">
                      <Badge 
                        className="gap-1 px-3 py-1"
                        style={{ 
                          backgroundColor: 'var(--color-rating)',
                          color: '#000'
                        }}
                      >
                        <Star className="h-4 w-4 fill-current" />
                        {movie.rating}
                      </Badge>
                      <span style={{ color: 'var(--color-text-muted)' }}>
                        {movie.year}
                      </span>
                    </div>

                    {/* Description */}
                    <p 
                      className="text-lg max-w-xl leading-relaxed"
                      style={{ color: 'var(--color-text-muted)' }}
                    >
                      {movie.description}
                    </p>

                    {/* CTAs */}
                    <div className="flex gap-4 pt-4">
                      <Button 
                        size="lg"
                        className="gap-2"
                        style={{ 
                          backgroundColor: 'var(--color-primary-red)',
                          borderRadius: 'var(--radius-btn)'
                        }}
                        onClick={() => {
                          if (movie.downloadLink) {
                            window.open(movie.downloadLink, '_blank');
                          }
                        }}
                      >
                        <Download className="h-5 w-5" />
                        Download Now
                      </Button>
                      <Button 
                        size="lg"
                        variant="outline"
                        className="gap-2"
                        style={{
                          borderColor: 'var(--color-text-high)',
                          color: 'var(--color-text-high)',
                          backgroundColor: 'rgba(255, 255, 255, 0.1)',
                          borderRadius: 'var(--radius-btn)'
                        }}
                        onClick={() => {
                          if (movie.trailerLink) {
                            window.open(movie.trailerLink, '_blank');
                          }
                        }}
                      >
                        <Play className="h-5 w-5" />
                        Watch Trailer
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>

      {/* Dots Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-2 z-10">
        {movies.map((_, index) => (
          <button
            key={index}
            onClick={() => api?.scrollTo(index)}
            className="w-2 h-2 rounded-full transition-all duration-300"
            style={{
              backgroundColor: current === index ? 'var(--color-primary-red)' : 'rgba(255, 255, 255, 0.5)',
              width: current === index ? '24px' : '8px'
            }}
          />
        ))}
      </div>
    </div>
  );
}