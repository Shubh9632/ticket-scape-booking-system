
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useMovies } from "@/contexts/MovieContext";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/components/ui/use-toast";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Loader2, ArrowLeft } from "lucide-react";
import { format } from "date-fns";

interface SeatTypeInfo {
  type: string;
  color: string;
  price: string;
}

const Booking = () => {
  const { movieId, showtimeId } = useParams<{ movieId: string; showtimeId: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useAuth();
  const {
    movies,
    showtimes,
    getShowtimeSeatMap,
    toggleSeatSelection,
    selectedSeats,
    selectedMovie,
    selectedShowtime,
    setSelectedMovie,
    setSelectedShowtime,
    confirmBooking,
    loading,
  } = useMovies();

  const [seats, setSeats] = useState<any[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    if (!user) {
      toast({
        title: "Authentication required",
        description: "Please login to book tickets",
        variant: "destructive",
      });
      navigate("/login");
      return;
    }

    if (movieId && showtimeId) {
      const movie = movies.find((m) => m.id === movieId);
      const showtime = showtimes.find((s) => s.id === showtimeId);

      if (movie && showtime) {
        setSelectedMovie(movie);
        setSelectedShowtime(showtime);
        const seatMap = getShowtimeSeatMap(showtimeId);
        setSeats(seatMap);
      } else {
        navigate("/movies");
      }
    } else if (!selectedMovie || !selectedShowtime) {
      navigate("/movies");
    }
  }, [
    movieId,
    showtimeId,
    user,
    movies,
    showtimes,
    navigate,
    setSelectedMovie,
    setSelectedShowtime,
    getShowtimeSeatMap,
    selectedMovie,
    selectedShowtime,
    toast,
  ]);

  if (!selectedMovie || !selectedShowtime || !seats.length) {
    return (
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <div className="container mx-auto flex-grow flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
        <Footer />
      </div>
    );
  }

  const handleSeatClick = (seat: any) => {
    toggleSeatSelection(seat);
  };

  const handleConfirmBooking = async () => {
    if (selectedSeats.length === 0) {
      toast({
        title: "No seats selected",
        description: "Please select at least one seat to continue",
        variant: "destructive",
      });
      return;
    }

    setIsProcessing(true);
    const booking = await confirmBooking(user?.id || "");
    setIsProcessing(false);

    if (booking) {
      toast({
        title: "Booking confirmed!",
        description: `Your booking has been confirmed for ${selectedMovie.title}`,
      });
      navigate("/my-bookings");
    } else {
      toast({
        title: "Booking failed",
        description: "There was an error processing your booking",
        variant: "destructive",
      });
    }
  };

  // Group seats by row
  const seatRows = seats.reduce((acc, seat) => {
    if (!acc[seat.row]) {
      acc[seat.row] = [];
    }
    acc[seat.row].push(seat);
    return acc;
  }, {} as Record<string, typeof seats>);

  // Get sorted rows
  const rows = Object.keys(seatRows).sort();

  // Get unique seat types for legend
  const seatTypes: SeatTypeInfo[] = [
    { type: "Available", color: "bg-secondary", price: "" },
    { type: "Selected", color: "bg-primary", price: "" },
    { type: "Booked", color: "bg-gray-300", price: "" },
    { type: "Standard", color: "border border-dashed border-gray-400", price: `$${seats.find(s => s.type === "standard")?.price.toFixed(2)}` },
    { type: "Premium", color: "border border-dashed border-purple-400", price: `$${seats.find(s => s.type === "premium")?.price.toFixed(2)}` },
    { type: "VIP", color: "border border-dashed border-amber-400", price: `$${seats.find(s => s.type === "vip")?.price.toFixed(2)}` },
  ];

  // Calculate total price
  const totalPrice = selectedSeats.reduce((sum, seat) => sum + seat.price, 0);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="container mx-auto px-4 py-8 flex-grow">
        <Button
          variant="ghost"
          size="sm"
          className="mb-4"
          onClick={() => navigate(`/movies/${selectedMovie.id}`)}
        >
          <ArrowLeft className="h-4 w-4 mr-2" /> Back to movie
        </Button>

        <h1 className="text-3xl font-bold mb-2">{selectedMovie.title}</h1>
        <div className="flex flex-wrap items-center text-muted-foreground text-sm gap-x-6 gap-y-1 mb-8">
          <div>
            {format(new Date(selectedShowtime.date), "EEE, MMM d, yyyy")} at {selectedShowtime.time}
          </div>
          <div>{selectedShowtime.theater} • {selectedShowtime.screen}</div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Seat Selection */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardContent className="p-6">
                <h2 className="text-xl font-bold mb-6">Select Your Seats</h2>

                {/* Screen */}
                <div className="screen mb-12"></div>

                {/* Seat Map */}
                <div className="flex justify-center mb-8">
                  <div>
                    {rows.map((row) => (
                      <div key={row} className="flex items-center mb-2">
                        <div className="w-6 text-center font-medium mr-2">{row}</div>
                        <div className="flex">
                          {seatRows[row].map((seat) => {
                            let seatClass = "seat ";
                            
                            // Status classes
                            if (seat.status === "available") {
                              seatClass += "seat-available ";
                            } else if (seat.status === "selected") {
                              seatClass += "seat-selected ";
                            } else if (seat.status === "booked") {
                              seatClass += "seat-booked ";
                            }
                            
                            // Type classes
                            if (seat.type === "premium") {
                              seatClass += "border-2 border-purple-400 ";
                            } else if (seat.type === "vip") {
                              seatClass += "border-2 border-amber-400 ";
                            } else {
                              seatClass += "border border-gray-300 ";
                            }
                            
                            return (
                              <button
                                key={seat.id}
                                className={seatClass}
                                onClick={() => handleSeatClick(seat)}
                                disabled={seat.status === "booked"}
                              >
                                {seat.number}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Legend */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {seatTypes.map((type) => (
                    <div key={type.type} className="flex items-center">
                      <div className={`w-6 h-6 rounded ${type.color} mr-2`}></div>
                      <span className="text-sm">
                        {type.type} {type.price && `(${type.price})`}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Booking Summary */}
          <div>
            <Card className="sticky top-20">
              <CardContent className="p-6">
                <h2 className="text-xl font-bold mb-4">Booking Summary</h2>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground">Movie</h3>
                    <p className="font-medium">{selectedMovie.title}</p>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground">Showtime</h3>
                    <p className="font-medium">
                      {format(new Date(selectedShowtime.date), "EEE, MMM d")} at {selectedShowtime.time}
                    </p>
                    <p className="text-sm">{selectedShowtime.theater} • {selectedShowtime.screen}</p>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground">Selected Seats</h3>
                    {selectedSeats.length > 0 ? (
                      <div className="flex flex-wrap gap-2 mt-1">
                        {selectedSeats.map((seat) => (
                          <div key={seat.id} className="px-2 py-1 bg-secondary text-secondary-foreground rounded-md text-sm">
                            {seat.row}{seat.number} ({seat.type}) - ${seat.price.toFixed(2)}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-muted-foreground">No seats selected</p>
                    )}
                  </div>

                  <Separator />

                  <div className="flex justify-between items-center">
                    <h3 className="font-medium">Tickets ({selectedSeats.length})</h3>
                    <p className="font-medium">${totalPrice.toFixed(2)}</p>
                  </div>

                  <div className="flex justify-between items-center">
                    <h3 className="font-medium">Booking Fee</h3>
                    <p className="font-medium">$1.00</p>
                  </div>

                  <Separator />

                  <div className="flex justify-between items-center text-lg font-bold">
                    <h3>Total</h3>
                    <p>${(totalPrice + 1).toFixed(2)}</p>
                  </div>

                  <Button
                    onClick={handleConfirmBooking}
                    disabled={selectedSeats.length === 0 || isProcessing}
                    className="w-full"
                  >
                    {isProcessing && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    {isProcessing ? "Processing..." : "Confirm Booking"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Booking;
