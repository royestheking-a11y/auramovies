import { useState, useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { HeroCarousel } from "./components/HeroCarousel";
import { MovieSection } from "./components/MovieSection";
import { Footer } from "./components/Footer";
import { SearchResults } from "./components/SearchResults";
import { ContactDialog } from "./components/ContactDialog";
import { AdminLogin } from "./components/AdminLogin";
import { AdminPanel } from "./components/AdminPanel";
import { Toaster } from "./components/ui/sonner";
import { API_BASE_URL } from "./utils/api/config";
import idliKaraiImage from "figma:asset/a13116d552c7b08d42568b66b1186f2eb3895552.png";
import ourFaultImage from "figma:asset/6a0e4a7fea4ccbb8310d5b5d7f4bfac28c2d138f.png";
import strikingRescueImage from "figma:asset/4704c878d84693e6a261451f3a9c84575803aa16.png";
import badsBollywoodImage from "figma:asset/cad5b97558066190a98c1c820ef9d8d99baee344.png";

// Default hero movies (used if no carousel items in database)
const defaultHeroMovies = [
  {
    id: "hero-1",
    title: "Idli Karai",
    description: "A rural man moves to Dubai pursuing dreams and work. After disaster strikes, he returns home, discovering his village's worth and fighting to fulfill his father's wishes despite challenges.",
    rating: 8.7,
    year: "2025",
    genres: ["Drama", "Family"],
    image: idliKaraiImage,
    downloadLink: "https://technews24.site/links/NE5rZm1hcXdFSC9UZEp4dU9sTVFjVUJoejFjTW9IVG56SCtiQ0kycDRzbVdpaXFRYzNRdzNPSC9GcG5OdlE1Yw==",
    trailerLink: "https://www.youtube.com/watch?v=mJc5Oiemu-U",
  },
  {
    id: "hero-2",
    title: "Our Fault",
    description: "Jenna and Lion's wedding brings about the long-awaited reunion between Noah and Nick some time after their breakup. Nick's inability to forgive Noah stands as an insurmountable barrier. Both resist fuelling a flame that still burns brightly.",
    rating: 8.5,
    year: "2025",
    genres: ["Romance", "Drama"],
    image: ourFaultImage,
    downloadLink: "https://technews24.site/links/YTROOTd6NzFlTmdQd1I5UHZmMmpFVFdSem9IWm5LMndVaDNGWjhrYkFVSHZHTlVZeVBNQk9tdWFEVHF3eTcvZQ==",
    trailerLink: "https://www.youtube.com/watch?v=f27QempqWdY",
  },
  {
    id: "hero-3",
    title: "Striking Rescue",
    description: "A veteran Muay Thai expert goes on a take-no-prisoners mission of revenge after his wife and daughter are brutally murdered by mysterious forces.",
    rating: 8.3,
    year: "2024",
    genres: ["Action", "Thriller"],
    image: strikingRescueImage,
    downloadLink: "https://technews24.site/links/YWVUaEE4M1BsbEpPQk43ODBhNms1a2lIOWdwTm5IcEQ4QjRoR1R1eHcxZFFwcW16dU42d1hPaHB1RlpOWFFyaA==",
    trailerLink: "https://www.youtube.com/watch?v=bWOU0KOv064",
  },
  {
    id: "hero-4",
    title: "The Bads of Bollywood",
    description: "An entertaining ride through the adventures of an ambitious outsider navigating the glitzy yet tricky world of Bollywood, with self-aware humor, cameos, and larger-than-life characters for a tongue-in-cheek take on Indian cinema.",
    rating: 8.6,
    year: "2025",
    genres: ["Comedy", "Drama"],
    image: badsBollywoodImage,
    downloadLink: "https://technews24.site/links/Q0VsMnRpWGJ2eHRIVmZyd0VFVjVUMlRScUEzV3l1Wk81aTNWMXVSSmJGekFXUGs5NCtvVDZUd095clpDUnd3bQ==",
    trailerLink: "https://www.youtube.com/watch?v=J-0f7teDD2I",
  },
];

export default function App() {
  const [activeGenre, setActiveGenre] = useState("Bollywood");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [showAdmin, setShowAdmin] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showContactDialog, setShowContactDialog] = useState(false);
  
  // State for movies and carousel from backend
  const [heroMovies, setHeroMovies] = useState(defaultHeroMovies);
  const [allMovies, setAllMovies] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const serverUrl = API_BASE_URL;

  // Load movies and carousel items from backend
  useEffect(() => {
    loadData();
  }, []);

  // Map carousel items from database to use correct imported images
  const mapCarouselImage = (item: any) => {
    const imageMap: Record<string, string> = {
      "idliKarai": idliKaraiImage,
      "ourFault": ourFaultImage,
      "strikingRescue": strikingRescueImage,
      "badsBollywood": badsBollywoodImage,
    };
    
    // If image is an identifier (string), map it to imported image
    if (typeof item.image === 'string' && imageMap[item.image]) {
      return { ...item, image: imageMap[item.image] };
    }
    
    // If image is already a URL or valid path, use it as is
    return item;
  };

  const loadData = async () => {
    setLoading(true);
    try {
      // Load carousel items
      const carouselResponse = await fetch(`${serverUrl}/carousel`);
      if (!carouselResponse.ok) {
        throw new Error(`Carousel fetch failed: ${carouselResponse.status}`);
      }
      const carouselData = await carouselResponse.json();
      
      if (carouselData.success && carouselData.carouselItems && carouselData.carouselItems.length > 0) {
        // Map carousel items to use correct imported images
        const mappedCarouselItems = carouselData.carouselItems.map(mapCarouselImage);
        setHeroMovies(mappedCarouselItems);
      }

      // Load movies
      const moviesResponse = await fetch(`${serverUrl}/movies`);
      if (!moviesResponse.ok) {
        throw new Error(`Movies fetch failed: ${moviesResponse.status}`);
      }
      const moviesData = await moviesResponse.json();
      
      if (moviesData.success && moviesData.movies) {
        setAllMovies(moviesData.movies);
      }
    } catch (error) {
      console.error("Error loading data:", error);
      // Set empty arrays on error
      setHeroMovies(defaultHeroMovies);
      setAllMovies([]);
    } finally {
      setLoading(false);
    }
  };

  // Organize movies by category
  const getMoviesByCategory = (category: string) => {
    return allMovies.filter(movie => movie.category === category);
  };

  const trendingMovies = getMoviesByCategory("Trending Now");
  const popularMovies = getMoviesByCategory("Popular Movies");
  const bollywoodMovies = getMoviesByCategory("Bollywood");
  const hollywoodMovies = getMoviesByCategory("Hollywood");
  const tamilMovies = getMoviesByCategory("Tamil");
  const teluguMovies = getMoviesByCategory("Telugu");
  const animationMovies = getMoviesByCategory("Animation");
  const hindiDubbedMovies = getMoviesByCategory("Hindi Dubbed");
  const webSeriesMovies = getMoviesByCategory("Web Series");

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const navbarHeight = 120;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition - navbarHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);

    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    // Search across all movies
    const searchLower = query.toLowerCase();
    const results = allMovies.filter(movie => {
      const matchTitle = movie.title.toLowerCase().includes(searchLower);
      const matchDescription = movie.description?.toLowerCase().includes(searchLower);
      const matchGenres = movie.genres?.some((g: string) => g.toLowerCase().includes(searchLower));
      const matchYear = movie.year.includes(searchLower);
      const matchCategory = movie.category.toLowerCase().includes(searchLower);

      return matchTitle || matchDescription || matchGenres || matchYear || matchCategory;
    });

    setSearchResults(results);
  };

  const handleCloseSearch = () => {
    setSearchQuery("");
    setSearchResults([]);
  };

  const handleOpenAdmin = () => {
    setShowAdmin(true);
  };

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
    // Store auth state in localStorage
    localStorage.setItem("adminAuth", "true");
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setShowAdmin(false);
    localStorage.removeItem("adminAuth");
    // Reload data when logging out to refresh the website with latest content
    loadData();
  };

  // Navigate from admin panel to homepage while keeping authentication
  const handleGoToHomepage = () => {
    setShowAdmin(false);
    // Reload data to show updated movies
    loadData();
  };

  // Check for existing auth state on mount
  useEffect(() => {
    const authState = localStorage.getItem("adminAuth");
    if (authState === "true") {
      setIsAuthenticated(true);
    }
  }, []);

  // Show Admin Login if admin panel is opened but not authenticated
  if (showAdmin && !isAuthenticated) {
    return (
      <>
        <AdminLogin 
          onLogin={handleLoginSuccess} 
          onBack={() => setShowAdmin(false)}
        />
        <Toaster />
      </>
    );
  }

  // Show Admin Panel if authenticated
  if (showAdmin && isAuthenticated) {
    return (
      <>
        <AdminPanel onLogout={handleLogout} onGoHome={handleGoToHomepage} />
        <Toaster />
      </>
    );
  }

  // Show Main Website
  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--color-bg)' }}>
      <Navbar 
        activeGenre={activeGenre} 
        onGenreChange={setActiveGenre}
        onScrollToSection={scrollToSection}
        onSearch={handleSearch}
        onOpenContact={() => setShowContactDialog(true)}
        isAdminAuthenticated={isAuthenticated}
        onOpenAdmin={handleOpenAdmin}
      />
      
      {/* Search Results Overlay */}
      {searchQuery && (
        <SearchResults 
          results={searchResults} 
          searchQuery={searchQuery}
          onClose={handleCloseSearch}
        />
      )}

      <main>
        {/* Hero Carousel */}
        <div id="hero-section">
          <HeroCarousel movies={heroMovies} onScrollToSection={scrollToSection} />
        </div>

        {/* Trending Section */}
        {trendingMovies.length > 0 && (
          <MovieSection title="🔥 Trending Now" movies={trendingMovies} layout="horizontal" />
        )}

        {/* Popular Section */}
        {popularMovies.length > 0 && (
          <MovieSection title="⭐ Popular Movies" movies={popularMovies} layout="grid" />
        )}

        {/* Hindi Dubbed Section */}
        {hindiDubbedMovies.length > 0 && (
          <div id="hindi-dubbed-section">
            <MovieSection title="🎬 Hindi Dubbed Movies" movies={hindiDubbedMovies} layout="grid" />
          </div>
        )}

        {/* Bollywood Section */}
        {bollywoodMovies.length > 0 && (
          <div id="bollywood-section">
            <MovieSection title="Bollywood Blockbusters" movies={bollywoodMovies} layout="grid" />
          </div>
        )}

        {/* Hollywood Section */}
        {hollywoodMovies.length > 0 && (
          <div id="hollywood-section">
            <MovieSection title="Hollywood Hits" movies={hollywoodMovies} layout="grid" />
          </div>
        )}

        {/* Animation Section */}
        {animationMovies.length > 0 && (
          <div id="animation-section">
            <MovieSection title="Animation & Cartoons" movies={animationMovies} layout="grid" />
          </div>
        )}

        {/* Tamil Section */}
        {tamilMovies.length > 0 && (
          <div id="tamil-section">
            <MovieSection title="Tamil Hits" movies={tamilMovies} layout="grid" />
          </div>
        )}

        {/* Telugu Section */}
        {teluguMovies.length > 0 && (
          <div id="telugu-section">
            <MovieSection title="Telugu Blockbusters" movies={teluguMovies} layout="grid" />
          </div>
        )}

        {/* Web Series Section */}
        {webSeriesMovies.length > 0 && (
          <div id="web-series-section">
            <MovieSection title="Web Series" movies={webSeriesMovies} layout="grid" />
          </div>
        )}

        {/* Show message if no movies are available */}
        {!loading && allMovies.length === 0 && (
          <div className="container mx-auto px-6 py-24 text-center">
            <h2 className="text-2xl mb-4" style={{ color: 'var(--color-text-high)' }}>
              No movies available yet
            </h2>
            <p style={{ color: 'var(--color-text-muted)' }}>
              Movies will appear here once they are added through the admin panel.
            </p>
          </div>
        )}
      </main>

      <Footer onOpenAdmin={handleOpenAdmin} />
      {showContactDialog && (
        <ContactDialog onClose={() => setShowContactDialog(false)} />
      )}
      <Toaster />
    </div>
  );
}
