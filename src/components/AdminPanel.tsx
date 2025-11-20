import { useState, useEffect } from "react";
import { LogOut, Plus, Edit2, Trash2, Mail as MailIcon, MessageSquare, Film, Image as ImageIcon, Star, Calendar, BarChart3, TrendingUp, Users, Activity } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Badge } from "./ui/badge";
import { ScrollArea } from "./ui/scroll-area";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { API_BASE_URL } from "../utils/api/config";
import { toast } from "sonner@2.0.3";
import { ImageUpload } from "./ImageUpload";

interface Movie {
  id: string;
  title: string;
  year: string;
  rating: number;
  description: string;
  image: string;
  genres: string[];
  category: string;
  downloadLink?: string;
  trailerLink?: string;
}

interface CarouselItem {
  id: string;
  title: string;
  description: string;
  rating: number;
  year: string;
  genres: string[];
  image: string;
  downloadLink: string;
  trailerLink: string;
}

interface Message {
  id: string;
  name: string;
  email: string;
  message: string;
  timestamp: string;
  read: boolean;
}

export function AdminPanel({ onLogout, onGoHome }: { onLogout: () => void; onGoHome?: () => void }) {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [movies, setMovies] = useState<Movie[]>([]);
  const [carouselItems, setCarouselItems] = useState<CarouselItem[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [editingMovie, setEditingMovie] = useState<Movie | null>(null);
  const [editingCarousel, setEditingCarousel] = useState<CarouselItem | null>(null);
  const [showMovieForm, setShowMovieForm] = useState(false);
  const [showCarouselForm, setShowCarouselForm] = useState(false);

  const serverUrl = API_BASE_URL;

  useEffect(() => {
    loadMovies();
    loadCarouselItems();
    loadMessages();
  }, []);

  const loadMovies = async () => {
    try {
      const response = await fetch(`${serverUrl}/movies`);
      const data = await response.json();
      if (data.success) {
        setMovies(data.movies);
      }
    } catch (error) {
      console.error("Error loading movies:", error);
      toast.error("Failed to load movies");
    }
  };

  const loadCarouselItems = async () => {
    try {
      const response = await fetch(`${serverUrl}/carousel`);
      const data = await response.json();
      if (data.success) {
        setCarouselItems(data.carouselItems);
      }
    } catch (error) {
      console.error("Error loading carousel items:", error);
      toast.error("Failed to load carousel items");
    }
  };

  const loadMessages = async () => {
    try {
      const response = await fetch(`${serverUrl}/messages`);
      const data = await response.json();
      if (data.success) {
        setMessages(data.messages);
      }
    } catch (error) {
      console.error("Error loading messages:", error);
      toast.error("Failed to load messages");
    }
  };

  const saveMovie = async (movie: Movie) => {
    try {
      const response = await fetch(`${serverUrl}/movies`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(movie),
      });
      const data = await response.json();
      if (data.success) {
        loadMovies();
        setShowMovieForm(false);
        setEditingMovie(null);
        toast.success("Movie saved successfully");
      }
    } catch (error) {
      console.error("Error saving movie:", error);
      toast.error("Failed to save movie");
    }
  };

  const deleteMovie = async (id: string) => {
    if (!confirm("Are you sure you want to delete this movie?")) return;
    try {
      const response = await fetch(`${serverUrl}/movies/${id}`, {
        method: "DELETE",
      });
      const data = await response.json();
      if (data.success) {
        loadMovies();
        toast.success("Movie deleted successfully");
      }
    } catch (error) {
      console.error("Error deleting movie:", error);
      toast.error("Failed to delete movie");
    }
  };

  const saveCarouselItem = async (item: CarouselItem) => {
    try {
      const response = await fetch(`${serverUrl}/carousel`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(item),
      });
      const data = await response.json();
      if (data.success) {
        loadCarouselItems();
        setShowCarouselForm(false);
        setEditingCarousel(null);
        toast.success("Carousel item saved successfully");
      }
    } catch (error) {
      console.error("Error saving carousel item:", error);
      toast.error("Failed to save carousel item");
    }
  };

  const deleteCarouselItem = async (id: string) => {
    if (!confirm("Are you sure you want to delete this carousel item?")) return;
    try {
      const response = await fetch(`${serverUrl}/carousel/${id}`, {
        method: "DELETE",
      });
      const data = await response.json();
      if (data.success) {
        loadCarouselItems();
        toast.success("Carousel item deleted successfully");
      }
    } catch (error) {
      console.error("Error deleting carousel item:", error);
      toast.error("Failed to delete carousel item");
    }
  };

  const markAsRead = async (id: string) => {
    try {
      const response = await fetch(`${serverUrl}/messages/${id}/read`, {
        method: "PUT",
      });
      const data = await response.json();
      if (data.success) {
        loadMessages();
        toast.success("Message marked as read");
      }
    } catch (error) {
      console.error("Error marking message as read:", error);
      toast.error("Failed to mark message as read");
    }
  };

  const deleteMessage = async (id: string) => {
    if (!confirm("Are you sure you want to delete this message?")) return;
    try {
      const response = await fetch(`${serverUrl}/messages/${id}`, {
        method: "DELETE",
      });
      const data = await response.json();
      if (data.success) {
        loadMessages();
        toast.success("Message deleted successfully");
      }
    } catch (error) {
      console.error("Error deleting message:", error);
      toast.error("Failed to delete message");
    }
  };

  const unreadCount = messages.filter((m) => !m.read).length;

  // Calculate category counts
  const categoryStats = {
    "Trending Now": movies.filter(m => m.category === "Trending Now").length,
    "Popular Movies": movies.filter(m => m.category === "Popular Movies").length,
    "Bollywood": movies.filter(m => m.category === "Bollywood").length,
    "Hollywood": movies.filter(m => m.category === "Hollywood").length,
    "Tamil": movies.filter(m => m.category === "Tamil").length,
    "Telugu": movies.filter(m => m.category === "Telugu").length,
    "Animation": movies.filter(m => m.category === "Animation").length,
    "Hindi Dubbed": movies.filter(m => m.category === "Hindi Dubbed").length,
    "Web Series": movies.filter(m => m.category === "Web Series").length,
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#0E0E0E" }}>
      {/* Header */}
      <div
        className="sticky top-0 z-10 border-b backdrop-blur-md"
        style={{
          backgroundColor: "rgba(24, 24, 24, 0.95)",
          borderColor: "#2A2A2A",
        }}
      >
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <h1 
                className="text-3xl cursor-pointer transition-opacity hover:opacity-80"
                onClick={onGoHome}
                title="Go to Homepage"
              >
                <span style={{ color: "#D40000" }}>AURA</span>
                <span style={{ color: "#FFFFFF" }}>MOVIES</span>
              </h1>
              <Badge 
                variant="outline" 
                className="border-[#D40000] text-[#D40000]"
              >
                Admin Panel
              </Badge>
            </div>
            <div className="flex items-center gap-3">
              {onGoHome && (
                <Button
                  onClick={onGoHome}
                  variant="outline"
                  className="border-[#2A2A2A] text-[#FFFFFF] hover:bg-[#2A2A2A] transition-all"
                  title="View Homepage"
                >
                  Homepage
                </Button>
              )}
              <Button
                onClick={onLogout}
                variant="outline"
                className="border-[#D40000] text-[#D40000] hover:bg-[#D40000] hover:text-white transition-all"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList 
            className="grid w-full grid-cols-4 mb-8 h-auto p-1" 
            style={{ backgroundColor: "#181818" }}
          >
            <TabsTrigger
              value="dashboard"
              className="data-[state=active]:bg-[#D40000] data-[state=active]:text-white text-gray-400 py-3"
            >
              <BarChart3 className="h-4 w-4 mr-2" />
              Dashboard
            </TabsTrigger>
            <TabsTrigger
              value="movies"
              className="data-[state=active]:bg-[#D40000] data-[state=active]:text-white text-gray-400 py-3"
            >
              <Film className="h-4 w-4 mr-2" />
              Movies ({movies.length})
            </TabsTrigger>
            <TabsTrigger
              value="carousel"
              className="data-[state=active]:bg-[#D40000] data-[state=active]:text-white text-gray-400 py-3"
            >
              <ImageIcon className="h-4 w-4 mr-2" />
              Hero Carousel ({carouselItems.length})
            </TabsTrigger>
            <TabsTrigger
              value="messages"
              className="data-[state=active]:bg-[#D40000] data-[state=active]:text-white text-gray-400 py-3 relative"
            >
              <MessageSquare className="h-4 w-4 mr-2" />
              Messages ({messages.length})
              {unreadCount > 0 && (
                <Badge className="ml-2 bg-[#D40000] text-white text-xs px-2 py-0.5">
                  {unreadCount}
                </Badge>
              )}
            </TabsTrigger>
          </TabsList>

          {/* Dashboard Tab */}
          <TabsContent value="dashboard">
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl mb-2" style={{ color: "#FFFFFF" }}>
                  Welcome to Admin Dashboard
                </h2>
                <p style={{ color: "#9CA3AF" }}>
                  Manage your AURAMOVIES content from here
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card style={{ backgroundColor: "#181818", borderColor: "#2A2A2A" }}>
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center gap-2 text-lg" style={{ color: "#FFFFFF" }}>
                      <Film className="h-5 w-5" style={{ color: "#D40000" }} />
                      Total Movies
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-4xl" style={{ color: "#D40000" }}>
                      {movies.length}
                    </div>
                    <p className="text-sm mt-2" style={{ color: "#9CA3AF" }}>
                      Movies in database
                    </p>
                  </CardContent>
                </Card>

                <Card style={{ backgroundColor: "#181818", borderColor: "#2A2A2A" }}>
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center gap-2 text-lg" style={{ color: "#FFFFFF" }}>
                      <ImageIcon className="h-5 w-5" style={{ color: "#D40000" }} />
                      Hero Carousel
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-4xl" style={{ color: "#D40000" }}>
                      {carouselItems.length}
                    </div>
                    <p className="text-sm mt-2" style={{ color: "#9CA3AF" }}>
                      Featured movies
                    </p>
                  </CardContent>
                </Card>

                <Card style={{ backgroundColor: "#181818", borderColor: "#2A2A2A" }}>
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center gap-2 text-lg" style={{ color: "#FFFFFF" }}>
                      <MessageSquare className="h-5 w-5" style={{ color: "#D40000" }} />
                      Messages
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-4xl" style={{ color: "#D40000" }}>
                      {messages.length}
                    </div>
                    <p className="text-sm mt-2" style={{ color: "#9CA3AF" }}>
                      {unreadCount} unread
                    </p>
                  </CardContent>
                </Card>

                <Card style={{ backgroundColor: "#181818", borderColor: "#2A2A2A" }}>
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center gap-2 text-lg" style={{ color: "#FFFFFF" }}>
                      <Activity className="h-5 w-5" style={{ color: "#D40000" }} />
                      Status
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl" style={{ color: "#10B981" }}>
                      Active
                    </div>
                    <p className="text-sm mt-2" style={{ color: "#9CA3AF" }}>
                      System operational
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Quick Actions */}
              <Card style={{ backgroundColor: "#181818", borderColor: "#2A2A2A" }}>
                <CardHeader>
                  <CardTitle style={{ color: "#FFFFFF" }}>Quick Actions</CardTitle>
                  <CardDescription style={{ color: "#9CA3AF" }}>
                    Common tasks and shortcuts
                  </CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Button
                    onClick={() => {
                      setActiveTab("movies");
                      setEditingMovie({
                        id: `movie-${Date.now()}`,
                        title: "",
                        year: "2025",
                        rating: 8.0,
                        description: "",
                        image: "",
                        genres: [],
                        category: "Bollywood",
                      });
                      setShowMovieForm(true);
                    }}
                    className="h-auto py-6 flex flex-col items-center gap-2"
                    style={{ backgroundColor: "#D40000" }}
                  >
                    <Plus className="h-6 w-6" />
                    <span>Add New Movie</span>
                  </Button>
                  <Button
                    onClick={() => {
                      setActiveTab("carousel");
                      setEditingCarousel({
                        id: `hero-${Date.now()}`,
                        title: "",
                        description: "",
                        rating: 8.0,
                        year: "2025",
                        genres: [],
                        image: "",
                        downloadLink: "",
                        trailerLink: "",
                      });
                      setShowCarouselForm(true);
                    }}
                    className="h-auto py-6 flex flex-col items-center gap-2"
                    variant="outline"
                    style={{ borderColor: "#D40000", color: "#D40000" }}
                  >
                    <ImageIcon className="h-6 w-6" />
                    <span>Add to Carousel</span>
                  </Button>
                  <Button
                    onClick={() => setActiveTab("messages")}
                    className="h-auto py-6 flex flex-col items-center gap-2"
                    variant="outline"
                    style={{ borderColor: "#D40000", color: "#D40000" }}
                  >
                    <MessageSquare className="h-6 w-6" />
                    <span>View Messages</span>
                  </Button>
                </CardContent>
              </Card>

              {/* Category Breakdown */}
              <Card style={{ backgroundColor: "#181818", borderColor: "#2A2A2A" }}>
                <CardHeader>
                  <CardTitle style={{ color: "#FFFFFF" }}>Movies by Category</CardTitle>
                  <CardDescription style={{ color: "#9CA3AF" }}>
                    Distribution of movies across all categories
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {Object.entries(categoryStats).map(([category, count]) => (
                      <div
                        key={category}
                        className="p-4 rounded-lg border hover:border-[#D40000] transition-all cursor-pointer"
                        style={{
                          backgroundColor: "#0E0E0E",
                          borderColor: "#2A2A2A",
                        }}
                        onClick={() => setActiveTab("movies")}
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm mb-1" style={{ color: "#9CA3AF" }}>
                              {category}
                            </p>
                            <p className="text-2xl" style={{ color: "#FFFFFF" }}>
                              {count}
                            </p>
                          </div>
                          <div
                            className="h-12 w-12 rounded-full flex items-center justify-center"
                            style={{ backgroundColor: "rgba(212, 0, 0, 0.1)" }}
                          >
                            <Film className="h-6 w-6" style={{ color: "#D40000" }} />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Recent Messages Preview */}
              {messages.length > 0 && (
                <Card style={{ backgroundColor: "#181818", borderColor: "#2A2A2A" }}>
                  <CardHeader>
                    <CardTitle style={{ color: "#FFFFFF" }}>Recent Messages</CardTitle>
                    <CardDescription style={{ color: "#9CA3AF" }}>
                      Latest user inquiries
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {messages.slice(0, 3).map((message) => (
                        <div
                          key={message.id}
                          className="flex items-start justify-between p-4 rounded-lg border"
                          style={{
                            backgroundColor: "#0E0E0E",
                            borderColor: !message.read ? "#D40000" : "#2A2A2A",
                          }}
                        >
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <p style={{ color: "#FFFFFF" }}>{message.name}</p>
                              {!message.read && (
                                <Badge className="bg-[#D40000] text-white text-xs">New</Badge>
                              )}
                            </div>
                            <p className="text-sm line-clamp-2" style={{ color: "#9CA3AF" }}>
                              {message.message}
                            </p>
                          </div>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => setActiveTab("messages")}
                            style={{ color: "#D40000" }}
                          >
                            View
                          </Button>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>

          {/* Movies Tab */}
          <TabsContent value="movies">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl mb-1" style={{ color: "#FFFFFF" }}>
                    Movies Management
                  </h2>
                  <p style={{ color: "#9CA3AF" }}>
                    Add, edit, or remove movies from your collection
                  </p>
                </div>
                <Button
                  onClick={() => {
                    setEditingMovie({
                      id: `movie-${Date.now()}`,
                      title: "",
                      year: "2025",
                      rating: 8.0,
                      description: "",
                      image: "",
                      genres: [],
                      category: "Bollywood",
                    });
                    setShowMovieForm(true);
                  }}
                  className="bg-[#D40000] hover:bg-[#b00000]"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add New Movie
                </Button>
              </div>

              {showMovieForm && editingMovie && (
                <MovieForm
                  movie={editingMovie}
                  onSave={saveMovie}
                  onCancel={() => {
                    setShowMovieForm(false);
                    setEditingMovie(null);
                  }}
                />
              )}

              <ScrollArea className="h-[calc(100vh-300px)]">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {movies.map((movie) => (
                    <div
                      key={movie.id}
                      className="rounded-lg overflow-hidden border hover:border-[#D40000] transition-all"
                      style={{
                        backgroundColor: "#181818",
                        borderColor: "#2A2A2A",
                      }}
                    >
                      <img
                        src={movie.image}
                        alt={movie.title}
                        className="w-full h-48 object-cover"
                      />
                      <div className="p-4">
                        <h3 className="text-lg mb-2" style={{ color: "#FFFFFF" }}>
                          {movie.title}
                        </h3>
                        <div className="flex items-center gap-2 mb-2">
                          <Badge 
                            variant="outline" 
                            style={{ borderColor: "#2A2A2A", color: "#9CA3AF" }}
                          >
                            {movie.year}
                          </Badge>
                          <Badge className="bg-[#D40000]">
                            <Star className="h-3 w-3 mr-1" />
                            {movie.rating}
                          </Badge>
                          <Badge 
                            variant="outline"
                            style={{ borderColor: "#2A2A2A", color: "#9CA3AF" }}
                          >
                            {movie.category}
                          </Badge>
                        </div>
                        <p
                          className="text-sm mb-3 line-clamp-2"
                          style={{ color: "#9CA3AF" }}
                        >
                          {movie.description}
                        </p>
                        <div className="flex gap-2">
                          <Button
                            onClick={() => {
                              setEditingMovie(movie);
                              setShowMovieForm(true);
                            }}
                            size="sm"
                            variant="outline"
                            className="flex-1"
                            style={{ borderColor: "#D40000", color: "#D40000" }}
                          >
                            <Edit2 className="h-3 w-3 mr-1" />
                            Edit
                          </Button>
                          <Button
                            onClick={() => deleteMovie(movie.id)}
                            size="sm"
                            variant="outline"
                            className="border-red-800 text-red-400 hover:bg-red-950"
                          >
                            <Trash2 className="h-3 w-3 mr-1" />
                            Delete
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </div>
          </TabsContent>

          {/* Carousel Tab */}
          <TabsContent value="carousel">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl mb-1" style={{ color: "#FFFFFF" }}>
                    Hero Carousel Management
                  </h2>
                  <p style={{ color: "#9CA3AF" }}>
                    Featured movies displayed on homepage
                  </p>
                </div>
                <Button
                  onClick={() => {
                    setEditingCarousel({
                      id: `hero-${Date.now()}`,
                      title: "",
                      description: "",
                      rating: 8.0,
                      year: "2025",
                      genres: [],
                      image: "",
                      downloadLink: "",
                      trailerLink: "",
                    });
                    setShowCarouselForm(true);
                  }}
                  className="bg-[#D40000] hover:bg-[#b00000]"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Carousel Item
                </Button>
              </div>

              {showCarouselForm && editingCarousel && (
                <CarouselForm
                  item={editingCarousel}
                  onSave={saveCarouselItem}
                  onCancel={() => {
                    setShowCarouselForm(false);
                    setEditingCarousel(null);
                  }}
                />
              )}

              <ScrollArea className="h-[calc(100vh-300px)]">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {carouselItems.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-lg overflow-hidden border hover:border-[#D40000] transition-all"
                      style={{
                        backgroundColor: "#181818",
                        borderColor: "#2A2A2A",
                      }}
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-64 object-cover"
                      />
                      <div className="p-4">
                        <h3 className="text-xl mb-2" style={{ color: "#FFFFFF" }}>
                          {item.title}
                        </h3>
                        <div className="flex items-center gap-2 mb-3">
                          <Badge 
                            variant="outline"
                            style={{ borderColor: "#2A2A2A", color: "#9CA3AF" }}
                          >
                            {item.year}
                          </Badge>
                          <Badge className="bg-[#D40000]">
                            <Star className="h-3 w-3 mr-1" />
                            {item.rating}
                          </Badge>
                        </div>
                        <p
                          className="text-sm mb-3 line-clamp-3"
                          style={{ color: "#9CA3AF" }}
                        >
                          {item.description}
                        </p>
                        <div className="flex gap-2">
                          <Button
                            onClick={() => {
                              setEditingCarousel(item);
                              setShowCarouselForm(true);
                            }}
                            size="sm"
                            variant="outline"
                            className="flex-1"
                            style={{ borderColor: "#D40000", color: "#D40000" }}
                          >
                            <Edit2 className="h-3 w-3 mr-1" />
                            Edit
                          </Button>
                          <Button
                            onClick={() => deleteCarouselItem(item.id)}
                            size="sm"
                            variant="outline"
                            className="border-red-800 text-red-400 hover:bg-red-950"
                          >
                            <Trash2 className="h-3 w-3 mr-1" />
                            Delete
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </div>
          </TabsContent>

          {/* Messages Tab */}
          <TabsContent value="messages">
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl mb-1" style={{ color: "#FFFFFF" }}>
                  User Messages
                </h2>
                <p style={{ color: "#9CA3AF" }}>
                  Messages received from contact form
                </p>
              </div>

              <ScrollArea className="h-[calc(100vh-300px)]">
                <div className="space-y-4">
                  {messages.length === 0 ? (
                    <Card style={{ backgroundColor: "#181818", borderColor: "#2A2A2A" }}>
                      <CardContent className="py-12 text-center">
                        <MailIcon className="h-12 w-12 mx-auto mb-4 opacity-30" style={{ color: "#9CA3AF" }} />
                        <p style={{ color: "#9CA3AF" }}>No messages yet</p>
                      </CardContent>
                    </Card>
                  ) : (
                    messages.map((message) => (
                      <div
                        key={message.id}
                        className={`rounded-lg border p-6 ${
                          !message.read ? "border-l-4" : ""
                        }`}
                        style={{
                          backgroundColor: "#181818",
                          borderColor: !message.read
                            ? "#D40000"
                            : "#2A2A2A",
                        }}
                      >
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <h3
                                className="text-lg"
                                style={{ color: "#FFFFFF" }}
                              >
                                {message.name}
                              </h3>
                              {!message.read && (
                                <Badge className="bg-[#D40000] text-white">New</Badge>
                              )}
                            </div>
                            <a
                              href={`mailto:${message.email}`}
                              className="text-sm hover:underline"
                              style={{ color: "#D40000" }}
                            >
                              {message.email}
                            </a>
                          </div>
                          <p
                            className="text-xs"
                            style={{ color: "#9CA3AF" }}
                          >
                            {new Date(message.timestamp).toLocaleString()}
                          </p>
                        </div>
                        <p className="mb-4" style={{ color: "#E5E7EB" }}>
                          {message.message}
                        </p>
                        <div className="flex gap-2">
                          {!message.read && (
                            <Button
                              onClick={() => markAsRead(message.id)}
                              size="sm"
                              variant="outline"
                              style={{ borderColor: "#D40000", color: "#D40000" }}
                            >
                              Mark as Read
                            </Button>
                          )}
                          <Button
                            onClick={() => deleteMessage(message.id)}
                            size="sm"
                            variant="outline"
                            className="border-red-800 text-red-400 hover:bg-red-950"
                          >
                            <Trash2 className="h-3 w-3 mr-1" />
                            Delete
                          </Button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </ScrollArea>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

function MovieForm({
  movie,
  onSave,
  onCancel,
}: {
  movie: Movie;
  onSave: (movie: Movie) => void;
  onCancel: () => void;
}) {
  const [formData, setFormData] = useState(movie);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <Card style={{ backgroundColor: "#181818", borderColor: "#2A2A2A" }}>
      <CardHeader>
        <CardTitle style={{ color: "#FFFFFF" }}>
          {movie.title ? "Edit Movie" : "Add New Movie"}
        </CardTitle>
        <CardDescription style={{ color: "#9CA3AF" }}>
          Fill in the movie details below
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="title" style={{ color: "#FFFFFF" }}>Title</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
                style={{ backgroundColor: "#0E0E0E", borderColor: "#2A2A2A", color: "#FFFFFF" }}
              />
            </div>
            <div>
              <Label htmlFor="year" style={{ color: "#FFFFFF" }}>Year</Label>
              <Input
                id="year"
                value={formData.year}
                onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                required
                style={{ backgroundColor: "#0E0E0E", borderColor: "#2A2A2A", color: "#FFFFFF" }}
              />
            </div>
            <div>
              <Label htmlFor="rating" style={{ color: "#FFFFFF" }}>Rating</Label>
              <Input
                id="rating"
                type="number"
                step="0.1"
                min="0"
                max="10"
                value={formData.rating}
                onChange={(e) =>
                  setFormData({ ...formData, rating: parseFloat(e.target.value) })
                }
                required
                style={{ backgroundColor: "#0E0E0E", borderColor: "#2A2A2A", color: "#FFFFFF" }}
              />
            </div>
            <div>
              <Label htmlFor="category" style={{ color: "#FFFFFF" }}>Category</Label>
              <select
                id="category"
                className="flex h-10 w-full rounded-md border px-3 py-2 text-sm"
                style={{ backgroundColor: "#0E0E0E", borderColor: "#2A2A2A", color: "#FFFFFF" }}
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              >
                <option value="Trending Now">Trending Now</option>
                <option value="Popular Movies">Popular Movies</option>
                <option value="Bollywood">Bollywood</option>
                <option value="Hollywood">Hollywood</option>
                <option value="Tamil">Tamil</option>
                <option value="Telugu">Telugu</option>
                <option value="Animation">Animation</option>
                <option value="Hindi Dubbed">Hindi Dubbed</option>
                <option value="Web Series">Web Series</option>
              </select>
            </div>
          </div>
          <ImageUpload
            value={formData.image}
            onChange={(imageUrl) => setFormData({ ...formData, image: imageUrl })}
            aspectRatio={2 / 3}
            label="Movie Image"
          />
          <div>
            <Label htmlFor="description" style={{ color: "#FFFFFF" }}>Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={3}
              required
              style={{ backgroundColor: "#0E0E0E", borderColor: "#2A2A2A", color: "#FFFFFF" }}
            />
          </div>
          <div>
            <Label htmlFor="genres" style={{ color: "#FFFFFF" }}>Genres (comma-separated)</Label>
            <Input
              id="genres"
              value={formData.genres.join(", ")}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  genres: e.target.value.split(",").map((g) => g.trim()),
                })
              }
              style={{ backgroundColor: "#0E0E0E", borderColor: "#2A2A2A", color: "#FFFFFF" }}
            />
          </div>
          <div>
            <Label htmlFor="downloadLink" style={{ color: "#FFFFFF" }}>Download Link (optional)</Label>
            <Input
              id="downloadLink"
              value={formData.downloadLink || ""}
              onChange={(e) => setFormData({ ...formData, downloadLink: e.target.value })}
              style={{ backgroundColor: "#0E0E0E", borderColor: "#2A2A2A", color: "#FFFFFF" }}
            />
          </div>
          <div>
            <Label htmlFor="trailerLink" style={{ color: "#FFFFFF" }}>Trailer Link (optional)</Label>
            <Input
              id="trailerLink"
              value={formData.trailerLink || ""}
              onChange={(e) => setFormData({ ...formData, trailerLink: e.target.value })}
              style={{ backgroundColor: "#0E0E0E", borderColor: "#2A2A2A", color: "#FFFFFF" }}
            />
          </div>
          <div className="flex gap-2 pt-4">
            <Button type="submit" className="bg-[#D40000] hover:bg-[#b00000]">
              Save Movie
            </Button>
            <Button 
              type="button" 
              onClick={onCancel} 
              variant="outline"
              style={{ borderColor: "#2A2A2A", color: "#FFFFFF" }}
            >
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

function CarouselForm({
  item,
  onSave,
  onCancel,
}: {
  item: CarouselItem;
  onSave: (item: CarouselItem) => void;
  onCancel: () => void;
}) {
  const [formData, setFormData] = useState(item);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <Card style={{ backgroundColor: "#181818", borderColor: "#2A2A2A" }}>
      <CardHeader>
        <CardTitle style={{ color: "#FFFFFF" }}>
          {item.title ? "Edit Carousel Item" : "Add Carousel Item"}
        </CardTitle>
        <CardDescription style={{ color: "#9CA3AF" }}>
          Fill in the carousel item details below
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="title" style={{ color: "#FFFFFF" }}>Title</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
                style={{ backgroundColor: "#0E0E0E", borderColor: "#2A2A2A", color: "#FFFFFF" }}
              />
            </div>
            <div>
              <Label htmlFor="year" style={{ color: "#FFFFFF" }}>Year</Label>
              <Input
                id="year"
                value={formData.year}
                onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                required
                style={{ backgroundColor: "#0E0E0E", borderColor: "#2A2A2A", color: "#FFFFFF" }}
              />
            </div>
            <div>
              <Label htmlFor="rating" style={{ color: "#FFFFFF" }}>Rating</Label>
              <Input
                id="rating"
                type="number"
                step="0.1"
                min="0"
                max="10"
                value={formData.rating}
                onChange={(e) =>
                  setFormData({ ...formData, rating: parseFloat(e.target.value) })
                }
                required
                style={{ backgroundColor: "#0E0E0E", borderColor: "#2A2A2A", color: "#FFFFFF" }}
              />
            </div>
          </div>
          <ImageUpload
            value={formData.image}
            onChange={(imageUrl) => setFormData({ ...formData, image: imageUrl })}
            aspectRatio={16 / 9}
            label="Carousel Image"
          />
          <div>
            <Label htmlFor="description" style={{ color: "#FFFFFF" }}>Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={3}
              required
              style={{ backgroundColor: "#0E0E0E", borderColor: "#2A2A2A", color: "#FFFFFF" }}
            />
          </div>
          <div>
            <Label htmlFor="genres" style={{ color: "#FFFFFF" }}>Genres (comma-separated)</Label>
            <Input
              id="genres"
              value={formData.genres.join(", ")}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  genres: e.target.value.split(",").map((g) => g.trim()),
                })
              }
              style={{ backgroundColor: "#0E0E0E", borderColor: "#2A2A2A", color: "#FFFFFF" }}
            />
          </div>
          <div>
            <Label htmlFor="downloadLink" style={{ color: "#FFFFFF" }}>Download Link</Label>
            <Input
              id="downloadLink"
              value={formData.downloadLink}
              onChange={(e) => setFormData({ ...formData, downloadLink: e.target.value })}
              required
              style={{ backgroundColor: "#0E0E0E", borderColor: "#2A2A2A", color: "#FFFFFF" }}
            />
          </div>
          <div>
            <Label htmlFor="trailerLink" style={{ color: "#FFFFFF" }}>Trailer Link</Label>
            <Input
              id="trailerLink"
              value={formData.trailerLink}
              onChange={(e) => setFormData({ ...formData, trailerLink: e.target.value })}
              required
              style={{ backgroundColor: "#0E0E0E", borderColor: "#2A2A2A", color: "#FFFFFF" }}
            />
          </div>
          <div className="flex gap-2 pt-4">
            <Button type="submit" className="bg-[#D40000] hover:bg-[#b00000]">
              Save Item
            </Button>
            <Button 
              type="button" 
              onClick={onCancel} 
              variant="outline"
              style={{ borderColor: "#2A2A2A", color: "#FFFFFF" }}
            >
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
