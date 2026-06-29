import React, { useState, useEffect, useRef } from 'react';
import {
  MapPin,
  Calendar,
  Users,
  Search,
  Sparkles,
  ArrowRight,
  Send,
  Star,
  ChevronLeft,
  ChevronRight,
  Info,
  Compass,
  ArrowUpRight,
  CheckCircle,
  HelpCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Data & Types
import { Property, Review, Booking, Inquiry } from './types';
import { INITIAL_PROPERTIES, INITIAL_REVIEWS } from './data';

// Components
import Navbar from './components/Navbar';
import BookingModal from './components/BookingModal';
import PropertyDetailsModal from './components/PropertyDetailsModal';
import ReviewsSection from './components/ReviewsSection';
import BentoGrid from './components/BentoGrid';
import ConciergeModal from './components/ConciergeModal';
import MyBookingsModal from './components/MyBookingsModal';

export default function App() {
  // Local state persisted in localStorage
  const [properties] = useState<Property[]>(INITIAL_PROPERTIES);
  const [reviews, setReviews] = useState<Review[]>(() => {
    const saved = localStorage.getItem('brown_tree_reviews');
    return saved ? JSON.parse(saved) : INITIAL_REVIEWS;
  });
  const [bookings, setBookings] = useState<Booking[]>(() => {
    const saved = localStorage.getItem('brown_tree_bookings');
    return saved ? JSON.parse(saved) : [];
  });
  const [inquiries, setInquiries] = useState<Inquiry[]>(() => {
    const saved = localStorage.getItem('brown_tree_inquiries');
    return saved ? JSON.parse(saved) : [];
  });

  // UI state
  const [activeSection, setActiveSection] = useState('hero');
  const [selectedCategory, setSelectedCategory] = useState('All');
  
  // Modals state
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedPropertyId, setSelectedPropertyId] = useState<string | undefined>(undefined);
  const [isConciergeOpen, setIsConciergeOpen] = useState(false);
  const [isMyBookingsOpen, setIsMyBookingsOpen] = useState(false);
  const [selectedPropertyDetail, setSelectedPropertyDetail] = useState<Property | null>(null);

  // Search input state in Hero widget
  const [searchDestination, setSearchDestination] = useState('');
  const [searchCheckIn, setSearchCheckIn] = useState('');
  const [searchCheckOut, setSearchCheckOut] = useState('');
  const [searchGuests, setSearchGuests] = useState(2);

  // Newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);

  // Persist states in localStorage
  useEffect(() => {
    localStorage.setItem('brown_tree_reviews', JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem('brown_tree_bookings', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem('brown_tree_inquiries', JSON.stringify(inquiries));
  }, [inquiries]);

  // Track active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      const sections = ['properties', 'locations', 'about', 'reviews', 'contact'];
      
      let currentSection = 'hero';
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el && scrollPosition >= el.offsetTop && scrollPosition < el.offsetTop + el.offsetHeight) {
          currentSection = section;
          break;
        }
      }
      setActiveSection(currentSection);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (sectionId: string) => {
    if (sectionId === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setActiveSection('hero');
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
    }
  };

  // Booking handlers
  const handleAddBooking = (booking: Booking) => {
    setBookings((prev) => [booking, ...prev]);
  };

  const handleCancelBooking = (bookingId: string) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status: 'cancelled' as const } : b))
    );
  };

  const handleUpdateBookingDates = (bookingId: string, checkIn: string, checkOut: string) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, checkIn, checkOut } : b))
    );
  };

  // Review & Inquiry handlers
  const handleAddReview = (review: Review) => {
    setReviews((prev) => [review, ...prev]);
  };

  const handleAddInquiry = (inquiry: Inquiry) => {
    setInquiries((prev) => [inquiry, ...prev]);
  };

  // Launch pre-filled booking flow from Hero search bar
  const handleHeroSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSelectedPropertyId(undefined);
    setIsBookingOpen(true);
  };

  // Handle newsletter signup
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !newsletterEmail.includes('@')) return;
    setNewsletterSubmitted(true);
    setTimeout(() => {
      setNewsletterEmail('');
      setNewsletterSubmitted(false);
    }, 4000);
  };

  // Filtering properties
  const filteredProperties = properties.filter((p) => {
    if (selectedCategory === 'All') return true;
    return p.category.toLowerCase() === selectedCategory.toLowerCase();
  });

  return (
    <div className="min-h-screen bg-[#fcf9f8] text-[#1b1c1c] overflow-x-hidden selection:bg-[#cca730]/20 selection:text-[#4f3d00]">
      {/* Dynamic Sticky Header */}
      <Navbar
        onNavClick={handleNavClick}
        activeSection={activeSection}
        onBookClick={() => {
          setSelectedPropertyId(undefined);
          setIsBookingOpen(true);
        }}
        onMyBookingsClick={() => setIsMyBookingsOpen(true)}
        bookingsCount={bookings.filter((b) => b.status === 'confirmed').length}
      />

      {/* 1. Immersive Hero Section */}
      <header className="relative min-h-[100vh] flex items-center justify-center overflow-hidden pt-20">
        {/* Parallax Background Visual */}
        <div className="absolute inset-0 z-0">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuCdpEEuyPVjBnUjy7p36skOIZwN5OAXsa3e9Do0AX6C4LKyYbiDva28vGRtwwxbvTftW4n5ZsYGtxOYUvFqRIQ2vf1Utzzsk7175m4X9LAU90xUc6wWSjHyBBnFCcSIioeZt8lNsC60Y8iYnK793NiMHqrr5Ac5pK4Vv4gaeB2-8kZJYh78x7JpeTvmLF_A0uFCFSyUd_BMvAL60X5uTq2ndGbXxKQZuQcDpEFHq0N7WytNI4_Nk9Mkq22Wq5puVcx6_sFX43uDrLk')`,
              transform: 'scale(1.1)',
            }}
          />
          {/* Subtle Dark Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/20 to-[#fcf9f8]/95" />
        </div>

        {/* Content Box */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full flex flex-col items-center text-center -mt-[5vh]">
          {/* Staggered entrance animations */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="space-y-6"
          >
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-white font-bold leading-[1.1] tracking-tight max-w-5xl">
              Experience Nature with Brown Tree
            </h1>
            <p className="font-sans text-lg md:text-xl text-white/90 max-w-3xl mx-auto font-light leading-relaxed">
              Luxury Resorts, Heritage Stays, Home Stays & Service Apartments crafted for unforgettable, restorative experiences.
            </p>
          </motion.div>

          {/* Floating Glassmorphism Booking Widget */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
            className="w-full max-w-4xl mt-12 bg-[#fcf9f8]/85 backdrop-blur-xl rounded-[28px] p-6 md:p-8 shadow-[0_40px_80px_rgba(29,70,38,0.12)] border border-white/20 text-left"
          >
            <form onSubmit={handleHeroSearchSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-6 items-end">
              {/* Destination */}
              <div className="flex flex-col">
                <label className="text-[10px] font-sans font-bold uppercase tracking-wider text-gray-500 mb-2.5 flex items-center">
                  <MapPin className="w-3.5 h-3.5 mr-1 text-primary" />
                  <span>Destination</span>
                </label>
                <input
                  type="text"
                  placeholder="Where to escape?"
                  value={searchDestination}
                  onChange={(e) => setSearchDestination(e.target.value)}
                  className="w-full bg-white px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary text-gray-800 transition"
                />
              </div>

              {/* Check-In */}
              <div className="flex flex-col">
                <label className="text-[10px] font-sans font-bold uppercase tracking-wider text-gray-500 mb-2.5 flex items-center">
                  <Calendar className="w-3.5 h-3.5 mr-1 text-primary" />
                  <span>Check In</span>
                </label>
                <input
                  type="date"
                  value={searchCheckIn}
                  onChange={(e) => setSearchCheckIn(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full bg-white px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary text-gray-800 transition"
                />
              </div>

              {/* Check-Out */}
              <div className="flex flex-col">
                <label className="text-[10px] font-sans font-bold uppercase tracking-wider text-gray-500 mb-2.5 flex items-center">
                  <Calendar className="w-3.5 h-3.5 mr-1 text-primary" />
                  <span>Check Out</span>
                </label>
                <input
                  type="date"
                  value={searchCheckOut}
                  onChange={(e) => setSearchCheckOut(e.target.value)}
                  min={searchCheckIn || new Date().toISOString().split('T')[0]}
                  className="w-full bg-white px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary text-gray-800 transition"
                />
              </div>

              {/* Search Trigger */}
              <button
                type="submit"
                className="w-full bg-primary hover:bg-primary-container text-white py-3.5 px-6 rounded-full font-sans text-xs uppercase tracking-widest font-semibold transition hover:scale-[1.02] flex items-center justify-center space-x-2 shadow-md hover:shadow-lg"
              >
                <Search className="w-4 h-4" />
                <span>Find Sanctuary</span>
              </button>
            </form>
          </motion.div>
        </div>

        {/* Down Scroll Indicator */}
        <div
          onClick={() => handleNavClick('properties')}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center opacity-70 cursor-pointer text-white hover:opacity-100 transition duration-300"
        >
          <span className="text-[9px] font-sans font-bold tracking-widest uppercase mb-2">
            Scroll to Explore
          </span>
          <div className="w-[1px] h-14 bg-gradient-to-b from-white to-transparent animate-pulse" />
        </div>
      </header>

      {/* 2. Iconic Sanctuaries Section */}
      <section id="properties" className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-widest text-[#cca730] font-semibold mb-2 block">
              DESTINATIONS
            </span>
            <h2 className="font-serif text-3xl md:text-4xl text-primary font-bold">
              Iconic Sanctuaries
            </h2>
            <p className="text-gray-500 text-sm mt-3 leading-relaxed">
              Discover our meticulously curated collection of properties, each harmoniously integrated into the world's most breathtaking landscapes.
            </p>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
              {['All', 'Forest', 'Mountain', 'Beach', 'Heritage'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase transition ${
                    selectedCategory === cat
                      ? 'bg-primary text-white shadow-sm'
                      : 'bg-gray-50 text-gray-500 hover:bg-gray-100 hover:text-primary'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Properties Showcase (Grid / Slider representation) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredProperties.map((p) => (
                <motion.div
                  key={p.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="group bg-[#fcf9f8] rounded-[24px] overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300 flex flex-col justify-between border border-gray-100/50"
                >
                  {/* Image container */}
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                    
                    {p.exclusive && (
                      <span className="absolute top-4 right-4 bg-white/20 backdrop-blur-md text-white px-3 py-1 rounded-full text-[9px] uppercase tracking-wider font-semibold">
                        Exclusive
                      </span>
                    )}

                    <button
                      onClick={() => setSelectedPropertyDetail(p)}
                      className="absolute bottom-4 right-4 bg-white/90 hover:bg-white text-primary w-10 h-10 rounded-full flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition duration-300"
                      title="Inspect details"
                    >
                      <Info className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <h3 className="font-serif text-lg md:text-xl text-primary font-bold">
                          {p.name}
                        </h3>
                        <div className="flex items-center text-xs text-yellow-500 font-semibold">
                          <Star className="w-3.5 h-3.5 fill-current mr-1" />
                          <span>{p.rating.toFixed(1)}</span>
                        </div>
                      </div>
                      
                      <p className="text-xs text-gray-500 flex items-center mb-3">
                        <MapPin className="w-3.5 h-3.5 text-[#cca730] mr-1 shrink-0" />
                        <span>{p.location}</span>
                      </p>

                      <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed">
                        {p.description}
                      </p>
                    </div>

                    <div className="flex justify-between items-center pt-4 border-t border-gray-100/50">
                      <div>
                        <span className="text-[10px] uppercase tracking-wider text-gray-400 block">
                          Per Night
                        </span>
                        <span className="font-serif text-lg font-bold text-primary">
                          ${p.pricePerNight}
                        </span>
                      </div>

                      <div className="flex space-x-2">
                        <button
                          onClick={() => setSelectedPropertyDetail(p)}
                          className="px-4 py-2.5 border border-primary/20 text-primary hover:bg-primary/5 rounded-full text-xs font-semibold uppercase tracking-wider transition"
                        >
                          Details
                        </button>
                        <button
                          onClick={() => {
                            setSelectedPropertyId(p.id);
                            setIsBookingOpen(true);
                          }}
                          className="px-4 py-2.5 bg-primary hover:bg-primary-container text-white rounded-full text-xs font-semibold uppercase tracking-wider transition hover:scale-105 shadow-sm"
                        >
                          Book Now
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

        </div>
      </section>

      {/* 3. Bento Grid: The Brown Tree Difference */}
      <BentoGrid />

      {/* 4. Guest Stories Section */}
      <ReviewsSection
        reviews={reviews}
        properties={properties}
        onAddReview={handleAddReview}
      />

      {/* 5. Escape CTA Panel */}
      <section className="py-28 relative overflow-hidden flex items-center justify-center text-center min-h-[550px]">
        {/* Background photo */}
        <div className="absolute inset-0 z-0">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuDrCr4CjAJCnXG2l2o72sIt3-QUN0GtbgWiERZT-5UmEblDf-E6Xnm8MNJj461F1ErT5SlsJ7O1RyrVMKFFxPEzzPHUFZ33xltRzyMIEal05d9yz5FhKWnXVCoitDPUlVr6QKeZlzWCblW5r1n8NABJaFpA6C-wUnXwUByU2CvZqwirSMtKIgbKNVV3M39jIh-YJohBZgcdkMEDPfwR5PSNR88yaEvZCvh9UODfQGJaPc7y6PFprDYrN9Gjm51nr2aX14T1jZO08Dc')`,
            }}
          />
          <div className="absolute inset-0 bg-primary/70 mix-blend-multiply" />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto px-6 text-white space-y-8">
          <span className="text-xs uppercase tracking-widest text-[#cca730] font-semibold block">
            ESCAPE WITH PRESTIGE
          </span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white font-bold tracking-tight">
            Ready for Your Next Escape?
          </h2>
          <p className="font-sans text-base md:text-lg text-white/80 max-w-xl mx-auto leading-relaxed">
            Begin planning your bespoke wellness travel plan or coordinate with a private concierge advisor.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4">
            <button
              onClick={() => {
                setSelectedPropertyId(undefined);
                setIsBookingOpen(true);
              }}
              className="w-full sm:w-auto bg-[#cca730] text-[#241a00] hover:bg-[#ffe088] px-8 py-4 rounded-full font-sans text-xs uppercase tracking-widest font-semibold hover:scale-105 transition duration-300 shadow-lg"
            >
              Reserve Your Stay
            </button>
            <button
              onClick={() => setIsConciergeOpen(true)}
              className="w-full sm:w-auto bg-transparent hover:bg-white/10 text-white border border-white/30 px-8 py-4 rounded-full font-sans text-xs uppercase tracking-widest font-semibold transition backdrop-blur-sm"
            >
              Contact Concierge
            </button>
          </div>
        </div>
      </section>

      {/* 6. Footer Section */}
      <footer id="contact" className="bg-[#303030] text-white/90 pt-20 pb-12 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-12">
          
          {/* Logo & Info */}
          <div className="space-y-6">
            <h3 className="font-serif text-2xl text-white font-bold">
              Brown Tree
            </h3>
            <p className="text-xs text-gray-400 max-w-xs leading-relaxed">
              Curating quiet luxury and restorative stillness across the world's most pristine and historic environments.
            </p>
            <div className="text-[10px] text-gray-500 font-sans tracking-wide">
              © 2026 Brown Tree Luxury Hospitality. All rights reserved.
            </div>
          </div>

          {/* Legal column */}
          <div className="space-y-4">
            <h4 className="text-[10px] uppercase tracking-widest text-[#cca730] font-semibold">
              Legal
            </h4>
            <div className="flex flex-col space-y-2 text-xs text-gray-400">
              <a href="#" className="hover:text-white transition">Privacy Policy</a>
              <a href="#" className="hover:text-white transition">Terms of Service</a>
              <a href="#" className="hover:text-white transition">Cookie Policy</a>
              <a href="#" className="hover:text-white transition">Accessibility Standards</a>
            </div>
          </div>

          {/* Connect column */}
          <div className="space-y-4">
            <h4 className="text-[10px] uppercase tracking-widest text-[#cca730] font-semibold">
              Connect
            </h4>
            <div className="flex flex-col space-y-2 text-xs text-gray-400">
              <a href="#" className="hover:text-white transition">Instagram</a>
              <a href="#" className="hover:text-white transition">Journal</a>
              <a href="#" className="hover:text-white transition">Press Room</a>
              <button onClick={() => setIsConciergeOpen(true)} className="text-left hover:text-white transition">
                Direct Host Link
              </button>
            </div>
          </div>

          {/* Newsletter signup */}
          <div className="space-y-4">
            <h4 className="text-[10px] uppercase tracking-widest text-[#cca730] font-semibold">
              Newsletter
            </h4>
            <p className="text-xs text-gray-400 leading-relaxed">
              Subscribe to our private journal for exclusive stories and early booking priority.
            </p>
            
            <AnimatePresence mode="wait">
              {!newsletterSubmitted ? (
                <form onSubmit={handleNewsletterSubmit} className="relative w-full max-w-xs">
                  <input
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Email address"
                    required
                    className="w-full bg-transparent border-0 border-b border-gray-600 focus:border-[#cca730] focus:ring-0 pl-0 pb-2.5 text-white placeholder:text-gray-500 text-sm outline-none transition"
                  />
                  <button type="submit" className="absolute right-0 bottom-2.5 text-gray-400 hover:text-[#cca730] transition">
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-3 bg-primary/10 rounded-xl border border-primary/20 text-xs text-[#a8d6a9]"
                >
                  ✓ Subscribed. Welcome to the Circle.
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </footer>

      {/* MODALS GATEWAYS */}
      
      {/* Booking Form Customizer Modal */}
      <AnimatePresence>
        {isBookingOpen && (
          <BookingModal
            isOpen={isBookingOpen}
            onClose={() => setIsBookingOpen(false)}
            properties={properties}
            selectedPropertyId={selectedPropertyId}
            onAddBooking={handleAddBooking}
            initialDates={{
              checkIn: searchCheckIn,
              checkOut: searchCheckOut,
              guests: searchGuests
            }}
          />
        )}
      </AnimatePresence>

      {/* Property Details Inspection Modal */}
      <AnimatePresence>
        {selectedPropertyDetail && (
          <PropertyDetailsModal
            property={selectedPropertyDetail}
            isOpen={selectedPropertyDetail !== null}
            onClose={() => setSelectedPropertyDetail(null)}
            onBookNow={(propertyId) => {
              setSelectedPropertyDetail(null);
              setSelectedPropertyId(propertyId);
              setIsBookingOpen(true);
            }}
            reviews={reviews}
          />
        )}
      </AnimatePresence>

      {/* Direct Concierge Contact Modal */}
      <AnimatePresence>
        {isConciergeOpen && (
          <ConciergeModal
            isOpen={isConciergeOpen}
            onClose={() => setIsConciergeOpen(false)}
            properties={properties}
            onAddInquiry={handleAddInquiry}
          />
        )}
      </AnimatePresence>

      {/* My Bookings Manager Drawer */}
      <AnimatePresence>
        {isMyBookingsOpen && (
          <MyBookingsModal
            isOpen={isMyBookingsOpen}
            onClose={() => setIsMyBookingsOpen(false)}
            bookings={bookings}
            onCancelBooking={handleCancelBooking}
            onUpdateBookingDates={handleUpdateBookingDates}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
