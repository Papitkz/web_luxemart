import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useCart } from '@/hooks/useCart';
import { 
  Search, 
  User, 
  ShoppingCart, 
  Menu, 
  X, 
  ChevronDown,
  LogOut,
  Package,
  Settings,
  HelpCircle
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { toast } from 'sonner';

const Header: React.FC = () => {
  const { currentUser, userData, logout } = useAuth();
  const { getTotalItems } = useCart();
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = async () => {
    try {
      await logout();
      toast.success('Logged out successfully');
      navigate('/');
    } catch (error) {
      toast.error('Failed to logout');
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
      setIsSearchOpen(false);
      setSearchQuery('');
    }
  };

  const getDashboardLink = () => {
    if (!userData) return '/';
    switch (userData.role) {
      case 'admin':
        return '/admin';
      case 'seller':
        return '/seller';
      case 'customer_service':
        return '/cs';
      default:
        return '/profile';
    }
  };

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Products', href: '/products' },
    { name: 'Deals', href: '/products?deals=true' },
    { name: 'New Arrivals', href: '/products?new=true' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-white/90 backdrop-blur-xl shadow-lg py-3'
          : 'bg-white py-5'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <Link 
            to="/" 
            className="flex items-center gap-2 group"
          >
            <div className="w-10 h-10 bg-[#f53e32] rounded-lg flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300">
              <span className="text-white font-bold text-xl">L</span>
            </div>
            <span className={`font-bold text-2xl text-[#2b2b2b] transition-all duration-300 ${isScrolled ? 'text-xl' : ''}`}>
              LUXE<span className="text-[#f53e32]">MART</span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className="relative text-[#2b2b2b] font-medium text-sm uppercase tracking-wider hover:text-[#f53e32] transition-colors duration-300 group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#f53e32] transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-300"
            >
              <Search className="w-5 h-5 text-[#2b2b2b]" />
            </button>

            {currentUser ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-300 hidden sm:flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#f53e32] to-[#ff6b5b] flex items-center justify-center">
                      <span className="text-white font-medium text-sm">
                        {userData?.displayName?.charAt(0).toUpperCase() || 'U'}
                      </span>
                    </div>
                    <ChevronDown className="w-4 h-4 text-[#777]" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <div className="px-3 py-2 border-b">
                    <p className="font-medium text-sm">{userData?.displayName}</p>
                    <p className="text-xs text-[#777]">{userData?.email}</p>
                    <p className="text-xs text-[#f53e32] mt-1 capitalize">{userData?.role}</p>
                  </div>
                  <DropdownMenuItem onClick={() => navigate(getDashboardLink())}>
                    <User className="w-4 h-4 mr-2" />
                    Dashboard
                  </DropdownMenuItem>
                  {userData?.role === 'buyer' && (
                    <>
                      <DropdownMenuItem onClick={() => navigate('/orders')}>
                        <Package className="w-4 h-4 mr-2" />
                        My Orders
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => navigate('/addresses')}>
                        <Settings className="w-4 h-4 mr-2" />
                        Addresses
                      </DropdownMenuItem>
                    </>
                  )}
                  <DropdownMenuItem onClick={() => navigate('/support')}>
                    <HelpCircle className="w-4 h-4 mr-2" />
                    Support
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="text-[#f53e32]">
                    <LogOut className="w-4 h-4 mr-2" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link
                to="/login"
                className="hidden sm:flex items-center gap-2 px-4 py-2 bg-[#f53e32] text-white rounded-full font-medium text-sm hover:bg-[#e0352a] transition-colors duration-300"
              >
                <User className="w-4 h-4" />
                Sign In
              </Link>
            )}

            <Link
              to="/cart"
              className="relative p-2 hover:bg-gray-100 rounded-full transition-colors duration-300"
            >
              <ShoppingCart className="w-5 h-5 text-[#2b2b2b]" />
              {getTotalItems() > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#f53e32] text-white text-xs font-bold rounded-full flex items-center justify-center animate-bounce">
                  {getTotalItems()}
                </span>
              )}
            </Link>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 hover:bg-gray-100 rounded-full transition-colors duration-300"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 text-[#2b2b2b]" />
              ) : (
                <Menu className="w-6 h-6 text-[#2b2b2b]" />
              )}
            </button>
          </div>
        </div>

        {isSearchOpen && (
          <form
            onSubmit={handleSearch}
            className="mt-4 animate-in slide-in-from-top-2 duration-300"
          >
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for products..."
                className="w-full px-5 py-3 pr-12 bg-gray-50 border border-[#e9e9e9] rounded-full text-sm focus:outline-none focus:border-[#f53e32] focus:ring-2 focus:ring-[#f53e32]/20 transition-all duration-300"
                autoFocus
              />
              <button
                type="submit"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2 hover:bg-gray-200 rounded-full transition-colors duration-300"
              >
                <Search className="w-5 h-5 text-[#777]" />
              </button>
            </div>
          </form>
        )}
      </div>

      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white shadow-xl border-t border-[#e9e9e9] animate-in slide-in-from-top duration-300">
          <nav className="flex flex-col p-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="py-3 px-4 text-[#2b2b2b] font-medium hover:bg-gray-50 rounded-lg transition-colors duration-300"
              >
                {link.name}
              </Link>
            ))}
            {!currentUser && (
              <div className="mt-4 pt-4 border-t border-[#e9e9e9] flex flex-col gap-3">
                <Link
                  to="/login"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="py-3 px-4 text-center bg-[#f53e32] text-white rounded-full font-medium"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="py-3 px-4 text-center border border-[#e9e9e9] text-[#2b2b2b] rounded-full font-medium"
                >
                  Create Account
                </Link>
              </div>
            )}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
