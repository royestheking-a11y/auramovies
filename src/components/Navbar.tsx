import { Search, Mail, Settings } from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { useState } from "react";

const genres = [
  "Bollywood",
  "Hollywood",
  "Tamil",
  "Telugu",
  "Animation",
  "Cartoon",
  "Hindi Dubbed",
  "Web Series",
];

interface NavbarProps {
  activeGenre: string;
  onGenreChange: (genre: string) => void;
  onScrollToSection: (sectionId: string) => void;
  onSearch: (query: string) => void;
  onOpenContact: () => void;
  isAdminAuthenticated?: boolean;
  onOpenAdmin?: () => void;
}

export function Navbar({ activeGenre, onGenreChange, onScrollToSection, onSearch, onOpenContact, isAdminAuthenticated, onOpenAdmin }: NavbarProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const handleGenreClick = (genre: string) => {
    onGenreChange(genre);
    
    // Map genres to section IDs
    const sectionMap: { [key: string]: string } = {
      "Bollywood": "bollywood-section",
      "Hollywood": "hollywood-section",
      "Tamil": "tamil-section",
      "Telugu": "telugu-section",
      "Animation": "animation-section",
      "Cartoon": "animation-section", // Both map to same section
      "Hindi Dubbed": "hindi-dubbed-section",
      "Web Series": "web-series-section",
    };
    
    const sectionId = sectionMap[genre];
    if (sectionId) {
      onScrollToSection(sectionId);
    }
  };



  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    onSearch(query);
  };

  const handleSearchClear = () => {
    setSearchQuery("");
    onSearch("");
  };

  return (
    <nav className="sticky top-0 z-50 border-b" style={{ 
      backgroundColor: 'var(--color-bg)', 
      borderColor: 'var(--color-divider)' 
    }}>
      {/* Top Bar */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-8">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 
              className="text-3xl tracking-tight cursor-pointer"
              onClick={() => {
                onScrollToSection('hero-section');
                handleSearchClear();
              }}
            >
              <span style={{ color: 'var(--color-primary-red)' }}>AURA</span>
              <span style={{ color: 'var(--color-text-high)' }}>MOVIES</span>
            </h1>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-xl relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4" style={{ color: 'var(--color-text-muted)' }} />
            <Input
              type="text"
              placeholder="Search movies, genres, or categories..."
              value={searchQuery}
              onChange={handleSearchChange}
              className="pl-10 border-0 focus-visible:ring-1"
              style={{ 
                backgroundColor: 'var(--color-surface)', 
                color: 'var(--color-text-high)',
                borderRadius: 'var(--radius-btn)'
              }}
            />
            {searchQuery && (
              <button
                onClick={handleSearchClear}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 hover:opacity-70 transition-opacity"
                style={{ color: 'var(--color-text-muted)' }}
              >
                ✕
              </button>
            )}
          </div>

          {/* Icons */}
          <div className="flex items-center gap-3 flex-shrink-0">
            {isAdminAuthenticated && onOpenAdmin && (
              <Button 
                variant="ghost" 
                size="sm"
                className="rounded-full hover:bg-[var(--color-primary-red)] hover:text-white transition-all border border-[var(--color-primary-red)] text-[var(--color-primary-red)] hover:border-[var(--color-primary-red)]"
                onClick={onOpenAdmin}
                title="Admin Panel"
              >
                <Settings className="h-4 w-4 mr-2" />
                Admin
              </Button>
            )}
            <Button 
              variant="ghost" 
              size="icon" 
              className="rounded-full hover:bg-[var(--color-primary-red)] hover:text-white transition-all"
              onClick={onOpenContact}
              title="Contact Us"
            >
              <Mail className="h-5 w-5" style={{ color: 'var(--color-text-high)' }} />
            </Button>
          </div>
        </div>
      </div>

      {/* Genre Tabs */}
      <div className="border-t" style={{ borderColor: 'var(--color-divider)' }}>
        <div className="container mx-auto px-4">
          <div className="flex gap-1 overflow-x-auto scrollbar-hide py-3">
            {genres.map((genre) => (
              <button
                key={genre}
                onClick={() => handleGenreClick(genre)}
                className="px-4 py-2 whitespace-nowrap transition-all duration-200 rounded uppercase tracking-wide"
                style={{
                  color: activeGenre === genre ? 'var(--color-text-high)' : 'var(--color-text-muted)',
                  backgroundColor: activeGenre === genre ? 'var(--color-primary-red)' : 'transparent',
                  fontSize: '13px'
                }}
              >
                {genre}
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
