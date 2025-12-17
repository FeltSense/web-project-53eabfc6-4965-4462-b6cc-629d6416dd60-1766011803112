import Link from 'next/link';
import { Instagram, Twitter, Linkedin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-100">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-24 md:py-32">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Brand Section */}
          <div className="flex flex-col justify-start">
            <h3 className="text-2xl font-bold tracking-tight mb-3 text-white font-serif">
              Curated Fashion Boutique
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-8">
              Discover timeless pieces curated for the modern wardrobe. Elevate your style with our handpicked collection.
            </p>
            {/* Social Icons */}
            <div className="flex gap-4">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-rose-400 transition-colors duration-300"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-rose-400 transition-colors duration-300"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-rose-400 transition-colors duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="flex flex-col">
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-6">
              Explore
            </h4>
            <ul className="space-y-4">
              <li>
                <Link
                  href="#services"
                  className="text-slate-400 hover:text-rose-400 transition-colors duration-300 text-sm"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="#testimonials"
                  className="text-slate-400 hover:text-rose-400 transition-colors duration-300 text-sm"
                >
                  Testimonials
                </Link>
              </li>
              <li>
                <Link
                  href="#pricing"
                  className="text-slate-400 hover:text-rose-400 transition-colors duration-300 text-sm"
                >
                  Pricing
                </Link>
              </li>
              <li>
                <Link
                  href="#contact"
                  className="text-slate-400 hover:text-rose-400 transition-colors duration-300 text-sm"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Information */}
          <div className="flex flex-col">
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-6">
              Information
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="mailto:hello@curatedfashion.com"
                  className="text-slate-400 hover:text-rose-400 transition-colors duration-300 text-sm"
                >
                  hello@curatedfashion.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+1-555-123-4567"
                  className="text-slate-400 hover:text-rose-400 transition-colors duration-300 text-sm"
                >
                  +1 (555) 123-4567
                </a>
              </li>
              <li className="text-slate-400 text-sm">
                New York, NY 10001
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="flex flex-col">
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-6">
              Stay Updated
            </h4>
            <p className="text-slate-400 text-sm mb-4">
              Get early access to new collections and exclusive offers.
            </p>
            <form className="flex flex-col gap-3">
              <input
                type="email"
                placeholder="Your email"
                className="bg-slate-900 border border-slate-800 rounded-lg px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-rose-400 transition-colors duration-300"
              />
              <button
                type="submit"
                className="bg-rose-400 hover:bg-rose-500 text-slate-950 font-semibold py-2 px-4 rounded-lg transition-colors duration-300 text-sm"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-800 pt-8 mt-8">
          {/* Bottom Section */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-slate-500 text-sm text-center md:text-left">
              © {currentYear} Curated Fashion Boutique. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a
                href="#"
                className="text-slate-500 hover:text-slate-300 transition-colors duration-300 text-sm"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-slate-500 hover:text-slate-300 transition-colors duration-300 text-sm"
              >
                Terms of Service
              </a>
              <a
                href="#"
                className="text-slate-500 hover:text-slate-300 transition-colors duration-300 text-sm"
              >
                Cookie Settings
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
