import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ArrowUp } from 'lucide-react';

const quickLinks = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/services', label: 'Services' },
  { path: '/projects', label: 'Projects' },
  { path: '/contact', label: 'Contact' },
];

const serviceLinks = [
  'CCTV Installation',
  'Wireless Cameras',
  'Home Automation',
  'Video Doorbell',
  'TV Wall Mounting',
  'Smart Locks',
];

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

export default function Footer() {
  return (
    <footer className="bg-jsp-bg-secondary border-t border-white/[0.06]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Logo & Tagline */}
          <div>
            <Link to="/" className="inline-block">
              <span className="text-white font-bold text-lg tracking-[0.12em] uppercase">
                JP<span className="text-jsp-orange">.</span>SECURITY
              </span>
            </Link>
            <p className="mt-4 text-jsp-text-secondary text-sm leading-relaxed">
              Protecting homes and businesses across New York with cutting-edge security solutions since 2015.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-4 mt-6">
              <a
                href="https://www.tiktok.com/@jpsecurityllc"
                target="_blank"
                rel="noopener noreferrer"
                className="text-jsp-text-muted hover:text-jsp-orange transition-colors duration-200"
                aria-label="TikTok"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.88-2.88 2.89 2.89 0 0 1 2.88-2.88c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.2a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.73a8.18 8.18 0 0 0 4.8 1.54v-3.5c-.05 0-.08-.08-.04-.08z"/>
                </svg>
              </a>
              <a
                href="https://www.instagram.com/jpsecurityllc"
                target="_blank"
                rel="noopener noreferrer"
                className="text-jsp-text-muted hover:text-jsp-orange transition-colors duration-200"
                aria-label="Instagram"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-medium text-sm uppercase tracking-wider mb-4">Quick Links</h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-jsp-text-secondary hover:text-jsp-orange transition-colors duration-200 text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-medium text-sm uppercase tracking-wider mb-4">Services</h3>
            <ul className="space-y-2.5">
              {serviceLinks.map((service) => (
                <li key={service}>
                  <Link
                    to="/services"
                    className="text-jsp-text-secondary hover:text-jsp-orange transition-colors duration-200 text-sm"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-medium text-sm uppercase tracking-wider mb-4">Contact</h3>
            <ul className="space-y-3.5">
              <li className="flex items-start gap-3">
                <Phone size={16} className="text-jsp-orange mt-0.5 shrink-0" />
                <a href="tel:845-271-0211" className="text-jsp-text-secondary hover:text-jsp-orange transition-colors text-sm">
                  845-271-0211
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={16} className="text-jsp-orange mt-0.5 shrink-0" />
                <a href="mailto:protection@jpsecurityco.com" className="text-jsp-text-secondary hover:text-jsp-orange transition-colors text-sm">
                  protection@jpsecurityco.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-jsp-orange mt-0.5 shrink-0" />
                <span className="text-jsp-text-secondary text-sm">
                  235 e 181st st<br />Bronx NY 10457
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-white/[0.06] flex items-center justify-between">
          <p className="text-jsp-text-muted text-xs">
            &copy; {new Date().getFullYear()} JP Security LLC. All rights reserved.
          </p>
          <button
            onClick={scrollToTop}
            className="w-9 h-9 rounded-full bg-jsp-bg-tertiary flex items-center justify-center text-jsp-text-muted hover:bg-jsp-orange hover:text-white transition-all duration-200"
            aria-label="Back to top"
          >
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}
