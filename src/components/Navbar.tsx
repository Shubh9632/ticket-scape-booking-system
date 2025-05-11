
import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Menu, X, User, Film, TicketIcon, LogOut, Settings } from "lucide-react";

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="bg-background/95 backdrop-blur-sm sticky top-0 z-50 w-full border-b">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center space-x-2" onClick={closeMenu}>
          <TicketIcon className="h-6 w-6 text-primary" />
          <span className="font-bold text-xl">MovieTix</span>
        </Link>

        {/* Desktop menu */}
        <nav className="hidden md:flex items-center gap-6">
          <Link to="/" className="text-foreground/80 hover:text-primary transition-colors">
            Home
          </Link>
          <Link to="/movies" className="text-foreground/80 hover:text-primary transition-colors">
            Movies
          </Link>
          {user && (
            <Link to="/my-bookings" className="text-foreground/80 hover:text-primary transition-colors">
              My Bookings
            </Link>
          )}
          {isAdmin && (
            <Link to="/admin" className="text-foreground/80 hover:text-primary transition-colors">
              Admin Panel
            </Link>
          )}
        </nav>

        {/* Account buttons */}
        <div className="hidden md:flex gap-2">
          {user ? (
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground">
                Welcome, {user.name}
              </span>
              <Button variant="outline" size="sm" onClick={logout}>
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          ) : (
            <div className="flex gap-2">
              <Button asChild variant="outline" size="sm">
                <Link to="/login">Login</Link>
              </Button>
              <Button asChild size="sm">
                <Link to="/register">Register</Link>
              </Button>
            </div>
          )}
        </div>

        {/* Mobile menu button */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon" className="h-10 w-10 p-0">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[80%]">
            <div className="flex flex-col h-full">
              <div className="flex items-center justify-between border-b pb-4">
                <Link to="/" className="flex items-center" onClick={closeMenu}>
                  <TicketIcon className="h-5 w-5 text-primary mr-2" />
                  <span className="font-semibold">MovieTix</span>
                </Link>
                <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)}>
                  <X className="h-4 w-4" />
                </Button>
              </div>
              
              <nav className="flex flex-col gap-4 py-6">
                <Link 
                  to="/" 
                  className="flex items-center text-lg px-2 py-1 hover:text-primary transition-colors"
                  onClick={closeMenu}
                >
                  Home
                </Link>
                <Link 
                  to="/movies" 
                  className="flex items-center text-lg px-2 py-1 hover:text-primary transition-colors"
                  onClick={closeMenu}
                >
                  <Film className="mr-2 h-4 w-4" />
                  Movies
                </Link>
                
                {user && (
                  <Link 
                    to="/my-bookings" 
                    className="flex items-center text-lg px-2 py-1 hover:text-primary transition-colors"
                    onClick={closeMenu}
                  >
                    <TicketIcon className="mr-2 h-4 w-4" />
                    My Bookings
                  </Link>
                )}
                
                {isAdmin && (
                  <Link 
                    to="/admin" 
                    className="flex items-center text-lg px-2 py-1 hover:text-primary transition-colors"
                    onClick={closeMenu}
                  >
                    <Settings className="mr-2 h-4 w-4" />
                    Admin Panel
                  </Link>
                )}
              </nav>
              
              <div className="mt-auto border-t pt-4">
                {user ? (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 px-2">
                      <User className="h-4 w-4 opacity-70" />
                      <span className="text-sm text-muted-foreground">{user.name}</span>
                    </div>
                    <Button 
                      className="w-full" 
                      variant="outline" 
                      size="sm" 
                      onClick={() => {
                        logout();
                        closeMenu();
                      }}
                    >
                      <LogOut className="h-4 w-4 mr-2" />
                      Logout
                    </Button>
                  </div>
                ) : (
                  <div className="flex flex-col gap-2">
                    <Button asChild variant="outline" onClick={closeMenu}>
                      <Link to="/login">Login</Link>
                    </Button>
                    <Button asChild onClick={closeMenu}>
                      <Link to="/register">Register</Link>
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
};

export default Navbar;
