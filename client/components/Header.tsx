import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { User, Menu, X, Bell, Heart, LogOut, Settings, LayoutDashboard, ChevronDown } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-secondary" />
          <span className="hidden font-bold text-lg sm:inline-block">
            BrokerHub
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-8 items-center">
          <Link to="/" className="text-sm font-semibold hover:text-primary transition-colors">
            Home
          </Link>
          
          {/* Categories Dropdown */}
          <div className="relative group">
            <button
              onClick={() => setCategoriesOpen(!categoriesOpen)}
              onMouseEnter={() => setCategoriesOpen(true)}
              className="flex items-center gap-1 text-sm font-semibold hover:text-primary transition-colors py-2"
            >
              Categories
              <ChevronDown className={`h-4 w-4 transition-transform ${categoriesOpen ? "rotate-180" : ""}`} />
            </button>
            
            {categoriesOpen && (
              <div 
                className="absolute left-0 mt-0 w-48 bg-card border border-border rounded-xl shadow-xl z-50 overflow-hidden py-2"
                onMouseEnter={() => setCategoriesOpen(true)}
                onMouseLeave={() => setCategoriesOpen(false)}
              >
                <Link
                  to="/houses"
                  onClick={() => setCategoriesOpen(false)}
                  className="block px-4 py-2.5 text-sm font-medium hover:bg-muted transition-colors"
                >
                  Houses
                </Link>
                <Link
                  to="/cars"
                  onClick={() => setCategoriesOpen(false)}
                  className="block px-4 py-2.5 text-sm font-medium hover:bg-muted transition-colors"
                >
                  Cars
                </Link>
                <Link
                  to="/services"
                  onClick={() => setCategoriesOpen(false)}
                  className="block px-4 py-2.5 text-sm font-medium hover:bg-muted transition-colors"
                >
                  Services
                </Link>
              </div>
            )}
          </div>

          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" className="relative h-9 w-9 p-0 rounded-full hover:bg-muted hover:text-primary transition-colors">
              <Heart className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="relative h-9 w-9 p-0 rounded-full hover:bg-muted hover:text-primary transition-colors">
              <Bell className="h-5 w-5" />
              <span className="absolute top-2 right-2 h-2 w-2 bg-primary rounded-full ring-2 ring-background" />
            </Button>
          </div>
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-4">
          <div className="flex items-center gap-2 pr-4 border-r border-border">
            <Link to="/login">
              <Button variant="ghost" size="sm" className="font-semibold text-sm hover:text-primary transition-colors">
                Login
              </Button>
            </Link>
            <Link to="/register">
              <Button size="sm" className="font-semibold text-sm shadow-md shadow-primary/10">
                Register
              </Button>
            </Link>
          </div>

          <div className="relative group">
            <Button
              variant="ghost"
              size="sm"
              className="h-9 w-9 p-0 rounded-full overflow-hidden border border-border hover:ring-2 hover:ring-primary/20 transition-all"
              onMouseEnter={() => setProfileMenuOpen(true)}
              onMouseLeave={() => setProfileMenuOpen(false)}
            >
              <div className="h-full w-full bg-muted flex items-center justify-center">
                <User className="h-5 w-5 text-muted-foreground" />
              </div>
            </Button>
            
            {profileMenuOpen && (
              <div 
                className="absolute right-0 mt-1 w-52 bg-card border border-border rounded-xl shadow-xl z-50 overflow-hidden py-2"
                onMouseEnter={() => setProfileMenuOpen(true)}
                onMouseLeave={() => setProfileMenuOpen(false)}
              >
                <div className="px-4 py-2 border-b border-border mb-1">
                  <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Account</p>
                </div>
                <Link
                  to="/dashboard"
                  onClick={() => setProfileMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium hover:bg-muted transition-colors"
                >
                  <LayoutDashboard className="h-4 w-4" />
                  Dashboard
                </Link>
                <Link
                  to="/profile"
                  onClick={() => setProfileMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium hover:bg-muted transition-colors"
                >
                  <Settings className="h-4 w-4" />
                  Settings
                </Link>
                <button
                  onClick={() => {
                    setProfileMenuOpen(false);
                    // Handle logout logic
                  }}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-red-500 hover:bg-red-50 transition-colors border-t border-border mt-1"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-background">
          <nav className="container py-4 space-y-3 flex flex-col">
            <Link
              to="/"
              className="text-sm font-medium hover:text-primary transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/houses"
              className="text-sm font-medium hover:text-primary transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Houses
            </Link>
            <Link
              to="/cars"
              className="text-sm font-medium hover:text-primary transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Cars
            </Link>
            <Link
              to="/services"
              className="text-sm font-medium hover:text-primary transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Services
            </Link>
            <div className="pt-3 border-t border-border space-y-2">
              <Button variant="ghost" size="sm" className="w-full gap-2">
                <Heart className="h-4 w-4" />
                Favorites
              </Button>
              <Button variant="ghost" size="sm" className="w-full gap-2">
                <Bell className="h-4 w-4" />
                Notifications
              </Button>
              <Link to="/profile" className="block" onClick={() => setMobileMenuOpen(false)}>
                <Button size="sm" className="w-full gap-2">
                  <User className="h-4 w-4" />
                  Profile
                </Button>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
