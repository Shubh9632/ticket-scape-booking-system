
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useMovies } from "@/contexts/MovieContext";
import { useAuth } from "@/contexts/AuthContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Clock, Calendar, Star, Users, Film } from "lucide-react";
import { format } from "date-fns";

const MovieDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { movies, showtimes, getMovieShowtimes, setSelectedMovie, setSelectedShowtime } = useMovies();
  const [movie, setMovie] = useState(movies.find((m) => m.id === id) || null);
  const [movieShowtimes, setMovieShowtimes] = useState(getMovieShowtimes(id || ""));

  useEffect(() => {
    if (id) {
      const foundMovie = movies.find((m) => m.id === id);
      if (foundMovie) {
        setMovie(foundMovie);
        setMovieShowtimes(getMovieShowtimes(id));
      } else {
        navigate("/movies");
      }
    }
  }, [id, movies, navigate, getMovieShowtimes]);

  if (!movie) {
    return <div>Loading...</div>;
  }

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  const handleBookTicket = (showtimeId: string) => {
    const selectedShowtime = showtimes.find((st) => st.id === showtimeId);
    if (selectedShowtime) {
      setSelectedMovie(movie);
      setSelectedShowtime(selectedShowtime);
      navigate(`/booking/${movie.id}/${showtimeId}`);
    }
  };

  // Group showtimes by date
  const groupedShowtimes = movieShowtimes.reduce((acc, showtime) => {
    const date = showtime.date;
    if (!acc[date]) {
      acc[date] = [];
    }
    acc[date].push(showtime);
    return acc;
  }, {} as Record<string, typeof showtimes>);

  // Get sorted dates
  const dates = Object.keys(groupedShowtimes).sort();

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      {/* Movie Banner */}
      <div className="relative h-[40vh] md:h-[50vh] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent z-10"></div>
        <img 
          src={movie.banner} 
          alt={movie.title} 
          className="w-full h-full object-cover" 
        />
      </div>

      <main className="container mx-auto px-4 -mt-20 md:-mt-32 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Movie Poster */}
          <div className="md:col-span-1">
            <div className="rounded-lg overflow-hidden shadow-xl">
              <img 
                src={movie.poster} 
                alt={movie.title} 
                className="w-full object-cover"
              />
            </div>
          </div>

          {/* Movie Details */}
          <div className="md:col-span-2">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">{movie.title}</h1>
            
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <div className="flex items-center">
                <Star className="h-4 w-4 text-yellow-400 mr-1" fill="currentColor" />
                <span className="font-medium">{movie.rating}/10</span>
              </div>
              
              <div className="flex items-center">
                <Clock className="h-4 w-4 text-muted-foreground mr-1" />
                <span>{formatDuration(movie.duration)}</span>
              </div>
              
              <div className="flex items-center">
                <Calendar className="h-4 w-4 text-muted-foreground mr-1" />
                <span>{new Date(movie.releaseDate).getFullYear()}</span>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-2 mb-6">
              {movie.genre.map((genre, index) => (
                <Badge key={index} variant="outline">
                  {genre}
                </Badge>
              ))}
            </div>
            
            <div className="space-y-4">
              <div>
                <h2 className="font-semibold mb-1 flex items-center">
                  <Film className="h-4 w-4 mr-1" />
                  Synopsis
                </h2>
                <p className="text-muted-foreground">{movie.synopsis}</p>
              </div>
              
              <div>
                <h2 className="font-semibold mb-1">Director</h2>
                <p>{movie.director}</p>
              </div>
              
              <div>
                <h2 className="font-semibold mb-1 flex items-center">
                  <Users className="h-4 w-4 mr-1" />
                  Cast
                </h2>
                <p>{movie.cast.join(", ")}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Showtimes */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-6">Showtimes</h2>
          
          {dates.length > 0 ? (
            <Tabs defaultValue={dates[0]}>
              <TabsList className="mb-4 overflow-x-auto flex w-full justify-start">
                {dates.map((date) => (
                  <TabsTrigger key={date} value={date} className="min-w-max">
                    {format(new Date(date), "EEE, MMM d")}
                  </TabsTrigger>
                ))}
              </TabsList>
              
              {dates.map((date) => (
                <TabsContent key={date} value={date}>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {groupedShowtimes[date]
                      .sort((a, b) => a.time.localeCompare(b.time))
                      .map((showtime) => (
                        <Card key={showtime.id} className="overflow-hidden">
                          <CardContent className="p-4">
                            <div className="flex justify-between items-start">
                              <div>
                                <div className="font-medium text-lg">{showtime.time}</div>
                                <div className="text-sm text-muted-foreground">
                                  {showtime.theater} • {showtime.screen}
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="font-medium">${showtime.price.toFixed(2)}</div>
                                <div className="text-sm text-muted-foreground">
                                  {showtime.availableSeats} seats left
                                </div>
                              </div>
                            </div>
                            
                            <div className="mt-4">
                              <Button 
                                onClick={() => handleBookTicket(showtime.id)}
                                disabled={showtime.availableSeats === 0 || !user}
                                className="w-full"
                              >
                                {showtime.availableSeats === 0 
                                  ? "Sold Out" 
                                  : user ? "Book Ticket" : "Login to Book"}
                              </Button>
                              
                              {!user && (
                                <p className="text-xs text-muted-foreground mt-2 text-center">
                                  Please login to book tickets
                                </p>
                              )}
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          ) : (
            <div className="text-center py-12 border rounded-lg">
              <h3 className="text-lg font-medium mb-2">No showtimes available</h3>
              <p className="text-muted-foreground">
                Check back later for upcoming showtimes
              </p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default MovieDetails;
