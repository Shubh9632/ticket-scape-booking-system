
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useMovies } from "@/contexts/MovieContext";
import MovieCard from "@/components/MovieCard";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight, Calendar, Clock, MapPin } from "lucide-react";

const Index = () => {
  const { movies, loading } = useMovies();

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      {/* Hero Banner */}
      <section className="relative">
        <div className="relative h-[60vh] overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-cinema-dark to-transparent z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&w=1500&q=80"
            alt="Movie Banner" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 flex items-center z-20">
            <div className="container mx-auto px-4">
              <div className="max-w-lg">
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                  Book Your Movie Experience
                </h1>
                <p className="text-lg text-gray-200 mb-6">
                  Find the latest movies and book your tickets seamlessly with our
                  Movie Ticket Booking System.
                </p>
                <Button asChild size="lg" className="bg-cinema-purple hover:bg-cinema-purple/90">
                  <Link to="/movies">Browse Movies</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Now Showing */}
      <section className="py-12 bg-cinema-light">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">Now Showing</h2>
            <Button asChild variant="ghost" className="flex items-center gap-2">
              <Link to="/movies">
                View All <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="relative">
            <Carousel
              opts={{ align: "start" }}
              className="w-full"
            >
              <CarouselContent>
                {movies.map((movie) => (
                  <CarouselItem key={movie.id} className="basis-full md:basis-1/2 lg:basis-1/3 xl:basis-1/4 p-2">
                    <MovieCard movie={movie} />
                  </CarouselItem>
                ))}
              </CarouselContent>
              <div className="hidden md:block">
                <CarouselPrevious className="left-0" />
                <CarouselNext className="right-0" />
              </div>
            </Carousel>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-center mb-10">How It Works</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Choose Movie & Time */}
            <Link to="/movies" className="group">
              <div className="flex flex-col items-center text-center p-4 transition-transform hover:transform hover:scale-105">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Calendar className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Choose Movie & Time</h3>
                <p className="text-muted-foreground">
                  Browse from a wide selection of movies and select your preferred showtime.
                </p>
              </div>
            </Link>
            
            {/* Select Your Seats - Links to the first movie for demonstration */}
            <Link to={movies.length > 0 ? `/movies/${movies[0].id}` : "/movies"} className="group">
              <div className="flex flex-col items-center text-center p-4 transition-transform hover:transform hover:scale-105">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <MapPin className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Select Your Seats</h3>
                <p className="text-muted-foreground">
                  Choose the best available seats from our interactive seating map.
                </p>
              </div>
            </Link>
            
            {/* Confirm & Pay - Links to the first movie and showtime for demonstration */}
            <Link 
              to={movies.length > 0 && movies[0].id ? `/booking/${movies[0].id}/st1` : "/movies"} 
              className="group"
            >
              <div className="flex flex-col items-center text-center p-4 transition-transform hover:transform hover:scale-105">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Clock className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Confirm & Pay</h3>
                <p className="text-muted-foreground">
                  Review your booking details, make payment and receive your e-ticket.
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-12 bg-cinema-dark text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Ready to Experience Cinema at its Best?
          </h2>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            Join thousands of movie enthusiasts who book their tickets hassle-free with our
            Movie Ticket Booking System. Don't miss out on the latest blockbusters!
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button asChild size="lg" className="bg-cinema-purple hover:bg-cinema-purple/90">
              <Link to="/movies">Browse Movies</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white/10">
              <Link to="/register">Create Account</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
