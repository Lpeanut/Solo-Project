import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, ShoppingBag, User, Menu, X, Heart } from 'lucide-react';
import { useCartStore } from '../../stores/cartStore';
import { useUserStore } from '../../stores/userStore';

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();
  const { items } = useCartStore();
  const { user, isLoggedIn } = useUserStore();
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: '首页', path: '/' },
    { name: '商品', path: '/products' },
    { name: '新品', path: '/products?filter=new' },
    { name: '关于我们', path: '/about' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm' : 'bg-transparent'
      }`}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
              <span className="text-white font-heading font-bold text-xl">E</span>
            </div>
            <span className="font-heading text-2xl font-semibold text-primary">
              ELEMENTS
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors duration-300 relative group ${
                  location.pathname === link.path
                    ? 'text-accent'
                    : 'text-primary hover:text-accent'
                }`}
              >
                {link.name}
                <span className={`absolute -bottom-1 left-0 w-full h-0.5 bg-accent transform origin-left transition-transform duration-300 ${
                  location.pathname === link.path ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                }`} />
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <div className={`relative transition-all duration-300 ${isScrolled ? 'w-64' : 'w-48'}`}>
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
              <input
                type="text"
                placeholder="搜索商品..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-secondary/50 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 transition-all duration-300"
              />
            </div>

            <Link
              to="/profile/favorites"
              className="p-2 rounded-full hover:bg-secondary transition-colors duration-300"
            >
              <Heart className="w-5 h-5 text-primary" />
            </Link>

            <Link
              to="/cart"
              className="p-2 rounded-full hover:bg-secondary transition-colors duration-300 relative"
            >
              <ShoppingBag className="w-5 h-5 text-primary" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-accent text-white text-xs font-medium rounded-full flex items-center justify-center">
                  {itemCount > 99 ? '99+' : itemCount}
                </span>
              )}
            </Link>

            <Link
              to="/profile"
              className="flex items-center gap-2 p-2 rounded-full hover:bg-secondary transition-colors duration-300"
            >
              {user?.avatar ? (
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-8 h-8 rounded-full object-cover"
                />
              ) : (
                <User className="w-5 h-5 text-primary" />
              )}
              {isLoggedIn && (
                <span className="text-sm font-medium text-primary hidden lg:block">
                  {user?.name}
                </span>
              )}
            </Link>
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-secondary transition-colors duration-300"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6 text-primary" />
            ) : (
              <Menu className="w-6 h-6 text-primary" />
            )}
          </button>
        </div>
      </div>

      <div
        className={`md:hidden absolute top-full left-0 right-0 bg-white shadow-lg transition-all duration-300 ${
          isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <nav className="container-custom py-4 space-y-2">
          {navLinks.map(link => (
            <Link
              key={link.path}
              to={link.path}
              className={`block px-4 py-3 rounded-lg text-base font-medium transition-colors duration-300 ${
                location.pathname === link.path
                  ? 'bg-secondary text-accent'
                  : 'text-primary hover:bg-secondary'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/cart"
            className="flex items-center justify-between px-4 py-3 rounded-lg text-base font-medium text-primary hover:bg-secondary transition-colors duration-300"
          >
            <span>购物车</span>
            {itemCount > 0 && (
              <span className="px-2 py-1 bg-accent text-white text-xs rounded-full">
                {itemCount}
              </span>
            )}
          </Link>
          <Link
            to="/profile"
            className="block px-4 py-3 rounded-lg text-base font-medium text-primary hover:bg-secondary transition-colors duration-300"
          >
            {isLoggedIn ? '个人中心' : '登录'}
          </Link>
        </nav>
      </div>
    </header>
  );
};
