
import { Link } from "react-router-dom";
import { Clock, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Movie } from "@/contexts/MovieContext";
import { Card, CardContent } from "@/components/ui/card";

interface MovieCardProps {
  movie: Movie;
}

const MovieCard = ({ movie }: MovieCardProps) => {
  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  return (
    <Link to={`/movies/${movie.id}`}>
      <Card className="movie-card h-full">
        <div className="relative aspect-[2/3] overflow-hidden">
          <img 
            src={movie.poster} 
            alt={movie.title}
            className="w-full h-full object-cover transition-transform hover:scale-105 duration-300"
          />
          <div className="absolute top-2 right-2">
            <div className="flex items-center bg-black/70 text-white p-1 rounded-md">
              <Star className="h-3 w-3 text-yellow-400 mr-1" fill="currentColor" />
              <span className="text-xs font-medium">{movie.rating}</span>
            </div>
          </div>
        </div>
        <CardContent className="p-4">
          <h3 className="font-semibold text-lg truncate">{movie.title}</h3>
          <div className="flex items-center text-muted-foreground text-sm mt-1">
            <Clock className="h-3 w-3 mr-1" />
            <span>{formatDuration(movie.duration)}</span>
          </div>
          <div className="flex flex-wrap gap-1 mt-2">
            {movie.genre.slice(0, 2).map((genre, index) => (
              <Badge key={index} variant="outline" className="text-xs">
                {genre}
              </Badge>
            ))}
            {movie.genre.length > 2 && (
              <Badge variant="outline" className="text-xs">
                +{movie.genre.length - 2}
              </Badge>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};

export default MovieCard;
