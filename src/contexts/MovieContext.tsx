
import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

// Types
export interface Movie {
  id: string;
  title: string;
  genre: string[];
  duration: number; // in minutes
  releaseDate: string;
  director: string;
  cast: string[];
  synopsis: string;
  rating: number;
  poster: string;
  banner: string;
  trailer: string;
}

export interface Showtime {
  id: string;
  movieId: string;
  date: string;
  time: string;
  theater: string;
  screen: string;
  price: number;
  availableSeats: number;
  totalSeats: number;
}

export interface Seat {
  id: string;
  row: string;
  number: number;
  status: "available" | "selected" | "booked";
  price: number;
  type: "standard" | "premium" | "vip";
}

export interface SeatMap {
  [key: string]: Seat[];
}

export interface Booking {
  id: string;
  userId: string;
  movieId: string;
  showtimeId: string;
  seats: string[]; // seat IDs
  totalAmount: number;
  bookingDate: string;
  status: "confirmed" | "cancelled" | "pending";
}

interface MovieContextType {
  movies: Movie[];
  showtimes: Showtime[];
  bookings: Booking[];
  seatMap: SeatMap;
  selectedMovie: Movie | null;
  selectedShowtime: Showtime | null;
  selectedSeats: Seat[];
  loading: boolean;
  error: string | null;
  setSelectedMovie: (movie: Movie | null) => void;
  setSelectedShowtime: (showtime: Showtime | null) => void;
  toggleSeatSelection: (seat: Seat) => void;
  resetSelection: () => void;
  confirmBooking: (userId: string) => Promise<Booking | null>;
  getUserBookings: (userId: string) => Booking[];
  getMovieShowtimes: (movieId: string) => Showtime[];
  getShowtimeSeatMap: (showtimeId: string) => Seat[];
  addMovie: (movie: Omit<Movie, "id">) => void;
  updateMovie: (id: string, movie: Partial<Movie>) => void;
  deleteMovie: (id: string) => void;
  addShowtime: (showtime: Omit<Showtime, "id">) => void;
}

const MovieContext = createContext<MovieContextType | undefined>(undefined);

export const useMovies = () => {
  const context = useContext(MovieContext);
  if (!context) {
    throw new Error("useMovies must be used within a MovieProvider");
  }
  return context;
};

// Sample data
const sampleMovies: Movie[] = [
  {
    id: "1",
    title: "Interstellar",
    genre: ["Sci-Fi", "Adventure", "Drama"],
    duration: 169,
    releaseDate: "2014-11-07",
    director: "Christopher Nolan",
    cast: ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain"],
    synopsis: "When Earth becomes uninhabitable in the future, a farmer and ex-NASA pilot, Joseph Cooper, is tasked to pilot a spacecraft, along with a team of researchers, to find a new planet for humans.",
    rating: 8.6,
    poster: "https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?auto=format&fit=crop&w=400&h=600",
    banner: "https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?auto=format&fit=crop&w=1500&h=500",
    trailer: "https://www.youtube.com/watch?v=zSWdZVtXT7E"
  },
  {
    id: "2",
    title: "The Matrix",
    genre: ["Sci-Fi", "Action"],
    duration: 136,
    releaseDate: "1999-03-31",
    director: "Lana Wachowski",
    cast: ["Keanu Reeves", "Laurence Fishburne", "Carrie-Anne Moss"],
    synopsis: "A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.",
    rating: 8.7,
    poster: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=400&h=600",
    banner: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1500&h=500",
    trailer: "https://www.youtube.com/watch?v=vKQi3bBA1y8"
  },
  {
    id: "3",
    title: "Inception",
    genre: ["Sci-Fi", "Action", "Thriller"],
    duration: 148,
    releaseDate: "2010-07-16",
    director: "Christopher Nolan",
    cast: ["Leonardo DiCaprio", "Joseph Gordon-Levitt", "Ellen Page"],
    synopsis: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
    rating: 8.8,
    poster: "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&w=400&h=600",
    banner: "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&w=1500&h=500",
    trailer: "https://www.youtube.com/watch?v=YoHD9XEInc0"
  }
];

const sampleShowtimes: Showtime[] = [
  {
    id: "st1",
    movieId: "1",
    date: "2025-05-15",
    time: "18:30",
    theater: "Cineplex",
    screen: "Screen 1",
    price: 12.99,
    availableSeats: 120,
    totalSeats: 150
  },
  {
    id: "st2",
    movieId: "1",
    date: "2025-05-15",
    time: "21:00",
    theater: "Cineplex",
    screen: "Screen 2",
    price: 12.99,
    availableSeats: 100,
    totalSeats: 150
  },
  {
    id: "st3",
    movieId: "2",
    date: "2025-05-15",
    time: "19:00",
    theater: "Cineplex",
    screen: "Screen 3",
    price: 10.99,
    availableSeats: 80,
    totalSeats: 120
  },
  {
    id: "st4",
    movieId: "3",
    date: "2025-05-15",
    time: "20:00",
    theater: "Cineplex",
    screen: "Screen 4",
    price: 11.99,
    availableSeats: 90,
    totalSeats: 150
  }
];

// Generate seat map
const generateSeatMap = (): SeatMap => {
  const seatMap: SeatMap = {};
  
  sampleShowtimes.forEach(showtime => {
    const seats: Seat[] = [];
    const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
    
    rows.forEach(row => {
      // Standard seats (10 per row)
      for (let i = 1; i <= 10; i++) {
        const seatType = row >= 'F' ? 'premium' : (row >= 'H' ? 'vip' : 'standard');
        const seatPrice = seatType === 'premium' ? 15.99 : (seatType === 'vip' ? 19.99 : 12.99);
        
        // Randomly mark some seats as booked (about 30%)
        const status = Math.random() > 0.7 ? 'booked' : 'available';
        
        seats.push({
          id: `${showtime.id}-${row}${i}`,
          row,
          number: i,
          status,
          price: seatPrice,
          type: seatType as 'standard' | 'premium' | 'vip'
        });
      }
    });
    
    seatMap[showtime.id] = seats;
  });
  
  return seatMap;
};

interface MovieProviderProps {
  children: ReactNode;
}

export const MovieProvider: React.FC<MovieProviderProps> = ({ children }) => {
  const [movies, setMovies] = useState<Movie[]>(sampleMovies);
  const [showtimes, setShowtimes] = useState<Showtime[]>(sampleShowtimes);
  const [seatMap, setSeatMap] = useState<SeatMap>(generateSeatMap());
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [selectedShowtime, setSelectedShowtime] = useState<Showtime | null>(null);
  const [selectedSeats, setSelectedSeats] = useState<Seat[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Toggle seat selection
  const toggleSeatSelection = (seat: Seat) => {
    if (seat.status === 'booked') return;

    const seatExists = selectedSeats.some(s => s.id === seat.id);
    
    if (seatExists) {
      // Remove seat from selection
      setSelectedSeats(selectedSeats.filter(s => s.id !== seat.id));
      
      // Update seat status in seatMap
      if (selectedShowtime) {
        const updatedSeatMap = { ...seatMap };
        const seatIndex = updatedSeatMap[selectedShowtime.id].findIndex(s => s.id === seat.id);
        
        if (seatIndex !== -1) {
          updatedSeatMap[selectedShowtime.id][seatIndex].status = 'available';
          setSeatMap(updatedSeatMap);
        }
      }
    } else {
      // Add seat to selection
      setSelectedSeats([...selectedSeats, seat]);
      
      // Update seat status in seatMap
      if (selectedShowtime) {
        const updatedSeatMap = { ...seatMap };
        const seatIndex = updatedSeatMap[selectedShowtime.id].findIndex(s => s.id === seat.id);
        
        if (seatIndex !== -1) {
          updatedSeatMap[selectedShowtime.id][seatIndex].status = 'selected';
          setSeatMap(updatedSeatMap);
        }
      }
    }
  };

  // Reset selection
  const resetSelection = () => {
    // Reset selected seats in seatMap
    if (selectedShowtime) {
      const updatedSeatMap = { ...seatMap };
      
      selectedSeats.forEach(seat => {
        const seatIndex = updatedSeatMap[selectedShowtime.id].findIndex(s => s.id === seat.id);
        if (seatIndex !== -1) {
          updatedSeatMap[selectedShowtime.id][seatIndex].status = 'available';
        }
      });
      
      setSeatMap(updatedSeatMap);
    }
    
    setSelectedSeats([]);
    setSelectedShowtime(null);
    setSelectedMovie(null);
  };

  // Confirm booking
  const confirmBooking = async (userId: string): Promise<Booking | null> => {
    try {
      setLoading(true);
      
      if (!selectedMovie || !selectedShowtime || selectedSeats.length === 0) {
        setError("Booking information incomplete");
        return null;
      }
      
      // Calculate total amount
      const totalAmount = selectedSeats.reduce((sum, seat) => sum + seat.price, 0);
      
      // Create booking
      const newBooking: Booking = {
        id: `booking-${Date.now()}`,
        userId,
        movieId: selectedMovie.id,
        showtimeId: selectedShowtime.id,
        seats: selectedSeats.map(seat => seat.id),
        totalAmount,
        bookingDate: new Date().toISOString(),
        status: "confirmed"
      };
      
      // Update seatMap to mark selected seats as booked
      const updatedSeatMap = { ...seatMap };
      selectedSeats.forEach(seat => {
        const seatIndex = updatedSeatMap[selectedShowtime.id].findIndex(s => s.id === seat.id);
        if (seatIndex !== -1) {
          updatedSeatMap[selectedShowtime.id][seatIndex].status = 'booked';
        }
      });
      
      // Update showtime available seats
      const updatedShowtimes = [...showtimes];
      const showtimeIndex = updatedShowtimes.findIndex(st => st.id === selectedShowtime.id);
      if (showtimeIndex !== -1) {
        updatedShowtimes[showtimeIndex].availableSeats -= selectedSeats.length;
      }
      
      // Update state
      setSeatMap(updatedSeatMap);
      setShowtimes(updatedShowtimes);
      setBookings([...bookings, newBooking]);
      
      // Reset selection
      setSelectedSeats([]);
      
      return newBooking;
    } catch (err) {
      console.error("Error confirming booking:", err);
      setError("Failed to confirm booking");
      return null;
    } finally {
      setLoading(false);
    }
  };

  // Get user bookings
  const getUserBookings = (userId: string) => {
    return bookings.filter(booking => booking.userId === userId);
  };

  // Get movie showtimes
  const getMovieShowtimes = (movieId: string) => {
    return showtimes.filter(showtime => showtime.movieId === movieId);
  };

  // Get showtime seat map
  const getShowtimeSeatMap = (showtimeId: string) => {
    return seatMap[showtimeId] || [];
  };

  // Admin functions
  const addMovie = (movie: Omit<Movie, "id">) => {
    const newMovie = {
      ...movie,
      id: `movie-${Date.now()}`
    };
    setMovies([...movies, newMovie]);
  };

  const updateMovie = (id: string, movieUpdate: Partial<Movie>) => {
    setMovies(movies.map(movie => 
      movie.id === id ? { ...movie, ...movieUpdate } : movie
    ));
  };

  const deleteMovie = (id: string) => {
    setMovies(movies.filter(movie => movie.id !== id));
    // Also remove related showtimes
    setShowtimes(showtimes.filter(showtime => showtime.movieId !== id));
  };

  const addShowtime = (showtime: Omit<Showtime, "id">) => {
    const newShowtime = {
      ...showtime,
      id: `st-${Date.now()}`
    };
    setShowtimes([...showtimes, newShowtime]);
    
    // Generate seats for this showtime
    const seats: Seat[] = [];
    const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
    
    rows.forEach(row => {
      for (let i = 1; i <= 10; i++) {
        const seatType = row >= 'F' ? 'premium' : (row >= 'H' ? 'vip' : 'standard');
        const seatPrice = seatType === 'premium' ? 15.99 : (seatType === 'vip' ? 19.99 : 12.99);
        
        seats.push({
          id: `${newShowtime.id}-${row}${i}`,
          row,
          number: i,
          status: 'available',
          price: seatPrice,
          type: seatType as 'standard' | 'premium' | 'vip'
        });
      }
    });
    
    setSeatMap({
      ...seatMap,
      [newShowtime.id]: seats
    });
  };

  const value = {
    movies,
    showtimes,
    bookings,
    seatMap,
    selectedMovie,
    selectedShowtime,
    selectedSeats,
    loading,
    error,
    setSelectedMovie,
    setSelectedShowtime,
    toggleSeatSelection,
    resetSelection,
    confirmBooking,
    getUserBookings,
    getMovieShowtimes,
    getShowtimeSeatMap,
    addMovie,
    updateMovie,
    deleteMovie,
    addShowtime
  };

  return <MovieContext.Provider value={value}>{children}</MovieContext.Provider>;
};
