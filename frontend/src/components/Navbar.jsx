import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Committee', path: '/committee' },
    { name: 'Team', path: '/team' },
    { name: 'Matrix', path: '/matrix' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav
      data-testid="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center space-x-3" data-testid="navbar-logo">
            <img
              src="https://customer-assets.emergentagent.com/job_antral-mun/artifacts/ypjldj7q_0b94ec68-fbf5-486c-89c4-2c5fc2a1aa1c.jpeg"
              alt="ANTRAL MUN Logo"
              className="h-12 w-12 object-contain"
            />
            <span className={`text-xl font-bold transition-colors ${
              scrolled ? 'text-[#7d0d35]' : 'text-white'
            }`}>
              ANTRAL MUN
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                data-testid={`nav-link-${link.name.toLowerCase()}`}
                className={`text-sm font-medium transition-all duration-300 hover:scale-105 ${
                  location.pathname === link.path
                    ? scrolled ? 'text-[#7d0d35]' : 'text-white'
                    : scrolled ? 'text-gray-700 hover:text-[#af3d65]' : 'text-white/90 hover:text-white'
                } ${
                  location.pathname === link.path ? 'border-b-2 border-current pb-1' : ''
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/registration"
              data-testid="nav-register-button"
              className="px-6 py-2 bg-[#7d0d35] text-white rounded-full font-medium hover:bg-[#af3d65] transition-all duration-300 hover:scale-105 hover:shadow-lg"
            >
              Register
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            data-testid="mobile-menu-button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`md:hidden p-2 rounded-lg transition-colors ${
              scrolled ? 'text-[#7d0d35]' : 'text-white'
            }`}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div data-testid="mobile-menu" className="md:hidden bg-white shadow-xl">
          <div className="px-4 py-6 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                data-testid={`mobile-nav-link-${link.name.toLowerCase()}`}
                onClick={() => setMobileMenuOpen(false)}
                className={`block text-base font-medium transition-colors ${
                  location.pathname === link.path
                    ? 'text-[#7d0d35]'
                    : 'text-gray-700 hover:text-[#af3d65]'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/registration"
              data-testid="mobile-register-button"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-center px-6 py-3 bg-[#7d0d35] text-white rounded-full font-medium hover:bg-[#af3d65] transition-all duration-300"
            >
              Register
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;