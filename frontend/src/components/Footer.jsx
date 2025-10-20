import { Link } from 'react-router-dom';
import { Instagram, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer data-testid="footer" className="bg-[#7d0d35] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About Section */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <img
                src="https://customer-assets.emergentagent.com/job_antral-mun/artifacts/ypjldj7q_0b94ec68-fbf5-486c-89c4-2c5fc2a1aa1c.jpeg"
                alt="ANTRAL MUN"
                className="h-12 w-12 object-contain"
              />
              <h3 className="text-xl font-bold">ANTRAL MUN</h3>
            </div>
            <p className="text-sm text-white/80">
              Fostering diplomatic excellence and global awareness through Model United Nations.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-sm text-white/80 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-sm text-white/80 hover:text-white transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link to="/committee" className="text-sm text-white/80 hover:text-white transition-colors">
                  Committee
                </Link>
              </li>
              <li>
                <Link to="/registration" className="text-sm text-white/80 hover:text-white transition-colors">
                  Registration
                </Link>
              </li>
              <li>
                <Link to="/secretariat" className="text-sm text-white/80 hover:text-white transition-colors">
                  Join Secretariat
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <div className="space-y-3">
              <a
                href="mailto:yadavamanjeet317@gmail.com"
                className="flex items-center space-x-2 text-sm text-white/80 hover:text-white transition-colors"
              >
                <Mail size={16} />
                <span>yadavamanjeet317@gmail.com</span>
              </a>
              <a
                href="https://instagram.com/y_amanjeet__"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-sm text-white/80 hover:text-white transition-colors"
              >
                <Instagram size={16} />
                <span>@y_amanjeet__</span>
              </a>
              <div className="flex items-center space-x-2 text-sm text-white/80">
                <MapPin size={16} />
                <span>Venue: To Be Confirmed</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 mt-8 pt-8 text-center">
          <p className="text-sm text-white/70">
            © {new Date().getFullYear()} ANTRAL MUN. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;