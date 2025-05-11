
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useMovies } from "@/contexts/MovieContext";
import { useToast } from "@/components/ui/use-toast";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Film, Plus, Users, Ticket, Calendar, Edit, Trash2 } from "lucide-react";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user, isAdmin } = useAuth();
  const { movies, showtimes, bookings, deleteMovie } = useMovies();

  useEffect(() => {
    if (!user || !isAdmin) {
      toast({
        title: "Access denied",
        description: "You need admin privileges to access this page",
        variant: "destructive",
      });
      navigate("/");
    }
  }, [user, isAdmin, navigate, toast]);

  if (!isAdmin) {
    return null;
  }

  // Statistics
  const totalMovies = movies.length;
  const totalShowtimes = showtimes.length;
  const totalBookings = bookings.length;
  const totalRevenue = bookings.reduce((sum, booking) => sum + booking.totalAmount, 0);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="container mx-auto px-4 py-8 flex-grow">
        <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
        <p className="text-muted-foreground mb-8">
          Manage movies, showtimes, and view statistics
        </p>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="p-6 flex items-center">
              <div className="rounded-full p-3 bg-blue-100 mr-4">
                <Film className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Movies</p>
                <h3 className="text-2xl font-bold">{totalMovies}</h3>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 flex items-center">
              <div className="rounded-full p-3 bg-purple-100 mr-4">
                <Calendar className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Showtimes</p>
                <h3 className="text-2xl font-bold">{totalShowtimes}</h3>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 flex items-center">
              <div className="rounded-full p-3 bg-green-100 mr-4">
                <Ticket className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Bookings</p>
                <h3 className="text-2xl font-bold">{totalBookings}</h3>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 flex items-center">
              <div className="rounded-full p-3 bg-amber-100 mr-4">
                <Users className="h-6 w-6 text-amber-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Revenue</p>
                <h3 className="text-2xl font-bold">${totalRevenue.toFixed(2)}</h3>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="movies">
          <TabsList className="mb-6">
            <TabsTrigger value="movies">Movies</TabsTrigger>
            <TabsTrigger value="showtimes">Showtimes</TabsTrigger>
            <TabsTrigger value="bookings">Bookings</TabsTrigger>
          </TabsList>

          {/* Movies Tab */}
          <TabsContent value="movies">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Movies</CardTitle>
                  <CardDescription>
                    Manage your movie listings
                  </CardDescription>
                </div>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="flex items-center gap-1">
                      <Plus className="h-4 w-4" />
                      <span>Add Movie</span>
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl">
                    <DialogHeader>
                      <DialogTitle>Add New Movie</DialogTitle>
                    </DialogHeader>
                    <div className="grid grid-cols-2 gap-4 py-4">
                      <div className="space-y-2">
                        <Label htmlFor="title">Movie Title</Label>
                        <Input id="title" placeholder="Enter movie title" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="duration">Duration (minutes)</Label>
                        <Input id="duration" type="number" placeholder="120" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="director">Director</Label>
                        <Input id="director" placeholder="Director name" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="release">Release Date</Label>
                        <Input id="release" type="date" />
                      </div>
                      <div className="space-y-2 col-span-2">
                        <Label htmlFor="genre">Genre</Label>
                        <Input id="genre" placeholder="Action, Drama, etc." />
                      </div>
                      <div className="space-y-2 col-span-2">
                        <Label htmlFor="synopsis">Synopsis</Label>
                        <Textarea id="synopsis" placeholder="Enter movie synopsis" rows={4} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="poster">Poster URL</Label>
                        <Input id="poster" placeholder="https://example.com/poster.jpg" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="banner">Banner URL</Label>
                        <Input id="banner" placeholder="https://example.com/banner.jpg" />
                      </div>
                    </div>
                    <div className="flex justify-end gap-2">
                      <Button variant="outline">Cancel</Button>
                      <Button>Save Movie</Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Title</TableHead>
                        <TableHead>Genre</TableHead>
                        <TableHead>Duration</TableHead>
                        <TableHead>Release Date</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {movies.map((movie) => (
                        <TableRow key={movie.id}>
                          <TableCell className="font-medium">{movie.title}</TableCell>
                          <TableCell>{movie.genre.join(", ")}</TableCell>
                          <TableCell>{movie.duration} min</TableCell>
                          <TableCell>{new Date(movie.releaseDate).toLocaleDateString()}</TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-2">
                              <Button variant="ghost" size="icon">
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button 
                                variant="ghost" 
                                size="icon"
                                onClick={() => {
                                  deleteMovie(movie.id);
                                  toast({
                                    title: "Movie deleted",
                                    description: `${movie.title} has been removed`,
                                  });
                                }}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Showtimes Tab */}
          <TabsContent value="showtimes">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Showtimes</CardTitle>
                  <CardDescription>
                    Manage movie showtimes
                  </CardDescription>
                </div>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="flex items-center gap-1">
                      <Plus className="h-4 w-4" />
                      <span>Add Showtime</span>
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Add New Showtime</DialogTitle>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="space-y-2">
                        <Label htmlFor="movie">Select Movie</Label>
                        <select className="w-full px-3 py-2 border rounded-md">
                          <option value="">Select a movie</option>
                          {movies.map((movie) => (
                            <option key={movie.id} value={movie.id}>
                              {movie.title}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="date">Date</Label>
                          <Input id="date" type="date" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="time">Time</Label>
                          <Input id="time" type="time" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="theater">Theater</Label>
                        <Input id="theater" placeholder="Theater name" />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="screen">Screen</Label>
                          <Input id="screen" placeholder="Screen number" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="price">Ticket Price ($)</Label>
                          <Input id="price" type="number" placeholder="12.99" step="0.01" />
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-end gap-2">
                      <Button variant="outline">Cancel</Button>
                      <Button>Save Showtime</Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Movie</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Time</TableHead>
                        <TableHead>Theater & Screen</TableHead>
                        <TableHead>Price</TableHead>
                        <TableHead>Available Seats</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {showtimes.map((showtime) => {
                        const movie = movies.find(m => m.id === showtime.movieId);
                        return (
                          <TableRow key={showtime.id}>
                            <TableCell className="font-medium">{movie?.title}</TableCell>
                            <TableCell>{new Date(showtime.date).toLocaleDateString()}</TableCell>
                            <TableCell>{showtime.time}</TableCell>
                            <TableCell>{showtime.theater} • {showtime.screen}</TableCell>
                            <TableCell>${showtime.price.toFixed(2)}</TableCell>
                            <TableCell>{showtime.availableSeats}/{showtime.totalSeats}</TableCell>
                            <TableCell className="text-right">
                              <div className="flex justify-end gap-2">
                                <Button variant="ghost" size="icon">
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="icon">
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Bookings Tab */}
          <TabsContent value="bookings">
            <Card>
              <CardHeader>
                <CardTitle>Booking History</CardTitle>
                <CardDescription>
                  View all customer bookings
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Booking ID</TableHead>
                        <TableHead>Movie</TableHead>
                        <TableHead>Date & Time</TableHead>
                        <TableHead>User</TableHead>
                        <TableHead>Seats</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {bookings.map((booking) => {
                        const movie = movies.find(m => m.id === booking.movieId);
                        const showtime = showtimes.find(s => s.id === booking.showtimeId);
                        return (
                          <TableRow key={booking.id}>
                            <TableCell className="font-mono text-xs">
                              {booking.id.substring(0, 8)}...
                            </TableCell>
                            <TableCell className="font-medium">{movie?.title}</TableCell>
                            <TableCell>
                              {showtime ? (
                                <>
                                  {new Date(showtime.date).toLocaleDateString()} • {showtime.time}
                                </>
                              ) : "N/A"}
                            </TableCell>
                            <TableCell>User #{booking.userId}</TableCell>
                            <TableCell>{booking.seats.length} seats</TableCell>
                            <TableCell>${booking.totalAmount.toFixed(2)}</TableCell>
                            <TableCell>
                              <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                {booking.status}
                              </span>
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      <Footer />
    </div>
  );
};

export default AdminDashboard;
