
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useMovies } from "@/contexts/MovieContext";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/components/ui/use-toast";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { Calendar, Clock, MapPin } from "lucide-react";

const MyBookings = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useAuth();
  const { getUserBookings, movies, showtimes } = useMovies();

  useEffect(() => {
    if (!user) {
      toast({
        title: "Authentication required",
        description: "Please login to view your bookings",
        variant: "destructive",
      });
      navigate("/login");
    }
  }, [user, navigate, toast]);

  if (!user) {
    return null;
  }

  const bookings = getUserBookings(user.id);
  const upcomingBookings = bookings.filter(
    (booking) => booking.status === "confirmed" && 
    new Date(
      showtimes.find(s => s.id === booking.showtimeId)?.date + "T" + 
      showtimes.find(s => s.id === booking.showtimeId)?.time
    ) > new Date()
  );
  
  const pastBookings = bookings.filter(
    (booking) => booking.status === "confirmed" && 
    new Date(
      showtimes.find(s => s.id === booking.showtimeId)?.date + "T" + 
      showtimes.find(s => s.id === booking.showtimeId)?.time
    ) <= new Date()
  );

  const getMovieDetails = (movieId: string) => {
    return movies.find((movie) => movie.id === movieId);
  };

  const getShowtimeDetails = (showtimeId: string) => {
    return showtimes.find((showtime) => showtime.id === showtimeId);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="container mx-auto px-4 py-8 flex-grow">
        <h1 className="text-3xl font-bold mb-2">My Bookings</h1>
        <p className="text-muted-foreground mb-8">
          View and manage your movie bookings
        </p>

        <Tabs defaultValue="upcoming">
          <TabsList className="mb-6">
            <TabsTrigger value="upcoming">
              Upcoming Bookings ({upcomingBookings.length})
            </TabsTrigger>
            <TabsTrigger value="past">
              Past Bookings ({pastBookings.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="upcoming">
            {upcomingBookings.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {upcomingBookings.map((booking) => {
                  const movie = getMovieDetails(booking.movieId);
                  const showtime = getShowtimeDetails(booking.showtimeId);
                  
                  if (!movie || !showtime) return null;
                  
                  return (
                    <Card key={booking.id} className="overflow-hidden">
                      <div className="aspect-video relative">
                        <img
                          src={movie.banner}
                          alt={movie.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-2 right-2">
                          <Badge className="bg-green-500 hover:bg-green-600">
                            Confirmed
                          </Badge>
                        </div>
                      </div>
                      
                      <CardContent className="p-4">
                        <h3 className="font-bold text-lg mb-1">{movie.title}</h3>
                        
                        <div className="space-y-2 text-sm mb-4">
                          <div className="flex items-center">
                            <Calendar className="h-4 w-4 mr-2 text-muted-foreground" />
                            <span>{format(new Date(showtime.date), "EEEE, MMMM d, yyyy")}</span>
                          </div>
                          <div className="flex items-center">
                            <Clock className="h-4 w-4 mr-2 text-muted-foreground" />
                            <span>{showtime.time}</span>
                          </div>
                          <div className="flex items-center">
                            <MapPin className="h-4 w-4 mr-2 text-muted-foreground" />
                            <span>{showtime.theater} • {showtime.screen}</span>
                          </div>
                        </div>
                        
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Tickets</span>
                            <span>{booking.seats.length}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Seats</span>
                            <span>
                              {booking.seats
                                .map((seatId) => {
                                  const [, seatCode] = seatId.split("-");
                                  return seatCode;
                                })
                                .join(", ")}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Total Amount</span>
                            <span className="font-medium">
                              ${booking.totalAmount.toFixed(2)}
                            </span>
                          </div>
                        </div>
                      </CardContent>
                      
                      <CardFooter className="border-t p-4">
                        <Button className="w-full">View E-Ticket</Button>
                      </CardFooter>
                    </Card>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-12 border rounded-lg">
                <h3 className="text-lg font-medium mb-2">No upcoming bookings</h3>
                <p className="text-muted-foreground mb-6">
                  You don't have any upcoming movie bookings
                </p>
                <Button onClick={() => navigate("/movies")}>
                  Browse Movies
                </Button>
              </div>
            )}
          </TabsContent>

          <TabsContent value="past">
            {pastBookings.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {pastBookings.map((booking) => {
                  const movie = getMovieDetails(booking.movieId);
                  const showtime = getShowtimeDetails(booking.showtimeId);
                  
                  if (!movie || !showtime) return null;
                  
                  return (
                    <Card key={booking.id} className="overflow-hidden">
                      <div className="aspect-video relative">
                        <img
                          src={movie.banner}
                          alt={movie.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                          <Badge variant="outline" className="border-white text-white">
                            Watched
                          </Badge>
                        </div>
                      </div>
                      
                      <CardContent className="p-4">
                        <h3 className="font-bold text-lg mb-1">{movie.title}</h3>
                        
                        <div className="space-y-2 text-sm mb-4">
                          <div className="flex items-center">
                            <Calendar className="h-4 w-4 mr-2 text-muted-foreground" />
                            <span>{format(new Date(showtime.date), "EEEE, MMMM d, yyyy")}</span>
                          </div>
                          <div className="flex items-center">
                            <Clock className="h-4 w-4 mr-2 text-muted-foreground" />
                            <span>{showtime.time}</span>
                          </div>
                          <div className="flex items-center">
                            <MapPin className="h-4 w-4 mr-2 text-muted-foreground" />
                            <span>{showtime.theater} • {showtime.screen}</span>
                          </div>
                        </div>
                        
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Tickets</span>
                            <span>{booking.seats.length}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Seats</span>
                            <span>
                              {booking.seats
                                .map((seatId) => {
                                  const [, seatCode] = seatId.split("-");
                                  return seatCode;
                                })
                                .join(", ")}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Total Amount</span>
                            <span className="font-medium">
                              ${booking.totalAmount.toFixed(2)}
                            </span>
                          </div>
                        </div>
                      </CardContent>
                      
                      <CardFooter className="border-t p-4">
                        <Button variant="outline" className="w-full">
                          Write a Review
                        </Button>
                      </CardFooter>
                    </Card>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-12 border rounded-lg">
                <h3 className="text-lg font-medium mb-2">No past bookings</h3>
                <p className="text-muted-foreground">
                  You haven't watched any movies with us yet
                </p>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </main>

      <Footer />
    </div>
  );
};

export default MyBookings;
