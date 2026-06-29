import React, { useState, useEffect } from 'react';
import { Menu, X, CalendarCheck2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  onNavClick: (section: string) => void;
  activeSection: string;
  onBookClick: () => void;
  onMyBookingsClick: () => void;
  bookingsCount: number;
}

export default function Navbar({
  onNavClick,
  activeSection,
  onBookClick,
  onMyBookingsClick,
  bookingsCount
}: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Properties', href: 'properties' },
    { label: 'Locations', href: 'locations' },
    { label: 'About', href: 'about' },
    { label: 'Gallery', href: 'gallery' },
    { label: 'Reviews', href: 'reviews' },
    { label: 'Contact', href: 'contact' },
  ];

  const handleLinkClick = (href: string) => {
    onNavClick(href);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <nav
        id="main-nav"
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#fcf9f8]/95 backdrop-blur-md shadow-sm border-b border-gray-100 py-4'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="flex justify-between items-center max-w-7xl mx-auto px-6 md:px-12">
          {/* Brand Logo */}
          <button
            onClick={() => handleLinkClick('hero')}
            className={`font-serif text-2xl md:text-3xl font-semibold tracking-tight transition-colors duration-300 ${
              isScrolled ? 'text-primary' : 'text-white'
            }`}
          >
            Brown Tree
          </button>

          {/* Links (Desktop) */}
          <div className="hidden md:flex items-center space-x-10">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <button
                  key={link.href}
                  onClick={() => handleLinkClick(link.href)}
                  className={`relative font-sans text-sm tracking-widest uppercase font-medium transition-all duration-300 ${
                    isActive
                      ? 'text-primary'
                      : isScrolled
                      ? 'text-gray-600 hover:text-primary'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-tertiary-container rounded-full"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Actions */}
          <div className="hidden md:flex items-center space-x-4">
            {bookingsCount > 0 && (
              <button
                onClick={onMyBookingsClick}
                className={`relative p-2.5 rounded-full border transition-all duration-300 flex items-center justify-center ${
                  isScrolled
                    ? 'border-primary/20 text-primary hover:bg-primary/5'
                    : 'border-white/25 text-white hover:bg-white/10'
                }`}
                title="View My Bookings"
              >
                <CalendarCheck2 className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 bg-tertiary-container text-[#4f3d00] text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-sm">
                  {bookingsCount}
                </span>
              </button>
            )}

            <button
              onClick={onBookClick}
              className="bg-primary text-white hover:bg-primary-container px-6 py-3 rounded-full font-sans text-xs tracking-wider uppercase font-semibold hover:scale-105 transition-all duration-300 shadow-md hover:shadow-lg"
            >
              Book Now
            </button>
          </div>

          {/* Mobile Actions and Hamburger Toggle */}
          <div className="flex md:hidden items-center space-x-4">
            {bookingsCount > 0 && (
              <button
                onClick={onMyBookingsClick}
                className={`relative p-2 rounded-full border transition-all duration-300 ${
                  isScrolled
                    ? 'border-primary/20 text-primary hover:bg-primary/5'
                    : 'border-white/20 text-white hover:bg-white/10'
                }`}
              >
                <CalendarCheck2 className="w-4 h-4" />
                <span className="absolute -top-1 -right-1 bg-tertiary-container text-[#4f3d00] text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {bookingsCount}
                </span>
              </button>
            )}

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-1.5 transition-colors duration-300 ${
                isScrolled ? 'text-primary' : 'text-white'
              }`}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 top-0 pt-24 pb-8 bg-[#fcf9f8] shadow-lg border-b border-gray-100 z-40 flex flex-col items-center md:hidden"
          >
            <div className="w-full flex flex-col items-center space-y-6">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleLinkClick(link.href)}
                  className={`font-sans text-base tracking-widest uppercase font-medium ${
                    activeSection === link.href ? 'text-primary' : 'text-gray-600 hover:text-primary'
                  }`}
                >
                  {link.label}
                </button>
              ))}
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onBookClick();
                }}
                className="w-4/5 bg-primary text-white py-3 rounded-full font-sans text-xs tracking-wider uppercase font-semibold text-center shadow-md"
              >
                Book Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
