import React from 'react';
import { X, Check, Star, Sparkles, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import { Property, Review } from '../types';

interface PropertyDetailsModalProps {
  property: Property | null;
  isOpen: boolean;
  onClose: () => void;
  onBookNow: (propertyId: string) => void;
  reviews: Review[];
}

export default function PropertyDetailsModal({
  property,
  isOpen,
  onClose,
  onBookNow,
  reviews
}: PropertyDetailsModalProps) {
  if (!isOpen || !property) return null;

  // Filter reviews matching this property's name or keywords
  const propertyReviews = reviews.filter(
    (r) => r.propertyName.toLowerCase().includes(property.name.toLowerCase()) || 
           property.name.toLowerCase().includes(r.propertyName.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 20 }}
        className="relative bg-[#fcf9f8] rounded-[28px] max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-gray-100"
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 z-20 p-2 rounded-full bg-white/80 hover:bg-white text-gray-800 shadow-md transition border border-gray-100"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Hero Banner Section */}
        <div className="relative h-64 md:h-[380px] w-full">
          <img
            src={property.image}
            alt={property.name}
            className="w-full h-full object-cover rounded-t-[28px]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
          
          {property.exclusive && (
            <div className="absolute top-6 left-6 bg-tertiary-container text-[#4f3d00] px-3.5 py-1 rounded-full text-[10px] font-sans font-semibold uppercase tracking-widest flex items-center space-x-1 shadow-md">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Exclusive Sanctuary</span>
            </div>
          )}

          <div className="absolute bottom-6 left-6 md:left-10 text-white">
            <span className="text-xs uppercase tracking-widest text-tertiary-container font-semibold mb-1 block">
              {property.category} Escape
            </span>
            <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mb-2">
              {property.name}
            </h1>
            <div className="flex items-center text-sm text-white/90">
              <MapPin className="w-4 h-4 mr-1.5 text-tertiary-container shrink-0" />
              <span>{property.location}</span>
              <span className="mx-2.5 opacity-50">|</span>
              <div className="flex items-center text-yellow-400">
                <Star className="w-4 h-4 fill-current mr-1" />
                <span className="font-semibold text-white">{property.rating.toFixed(1)} Rating</span>
              </div>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="p-8 md:p-10 grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Main Info */}
          <div className="md:col-span-2 space-y-6">
            <div>
              <h3 className="font-serif text-xl md:text-2xl text-primary font-semibold mb-3">
                Experience Nature Unveiled
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                {property.description}
              </p>
              <p className="text-gray-600 text-sm leading-relaxed">
                {property.longDescription}
              </p>
            </div>

            {/* Amenities Grid */}
            <div className="border-t border-gray-100 pt-6">
              <h4 className="font-serif text-lg text-primary font-semibold mb-4">
                Sanctuary Amenities
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {property.amenities.map((amenity, i) => (
                  <div key={i} className="flex items-center text-sm text-gray-700">
                    <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center text-primary mr-3 shrink-0">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Property Specific Testimonial */}
            <div className="border-t border-gray-100 pt-6">
              <h4 className="font-serif text-lg text-primary font-semibold mb-4">
                Sanctuary Testimonials
              </h4>
              {propertyReviews.length > 0 ? (
                <div className="space-y-4">
                  {propertyReviews.map((rev) => (
                    <div key={rev.id} className="p-5 bg-white border border-gray-100 rounded-2xl shadow-sm">
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center font-serif text-primary font-semibold text-sm">
                            {rev.avatarInitials}
                          </div>
                          <div>
                            <strong className="text-sm text-gray-800 block">{rev.author}</strong>
                            <span className="text-xs text-gray-400">Stayed {rev.stayDate}</span>
                          </div>
                        </div>
                        <div className="flex text-tertiary-container">
                          {Array.from({ length: Math.floor(rev.rating) }).map((_, idx) => (
                            <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                          ))}
                        </div>
                      </div>
                      <p className="text-xs text-gray-600 italic leading-relaxed">
                        "{rev.comment}"
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-gray-400 italic">
                  Be one of the first to leave a testimonial for {property.name} after your stay.
                </p>
              )}
            </div>
          </div>

          {/* Right Booking Panel */}
          <div className="md:col-span-1">
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-lg sticky top-6 text-center space-y-5">
              <div>
                <span className="text-xs uppercase tracking-widest text-gray-400 block mb-1">
                  Exclusive Rate
                </span>
                <div className="flex items-baseline justify-center">
                  <span className="font-serif text-3xl font-semibold text-primary">
                    ${property.pricePerNight}
                  </span>
                  <span className="text-gray-500 text-sm ml-1">/ night</span>
                </div>
              </div>

              <div className="p-4 bg-primary/5 rounded-xl text-left text-xs text-primary/90 space-y-2 leading-relaxed">
                <p>✓ Complimentary airport luxury transfers</p>
                <p>✓ Curated bespoke breakfast menu</p>
                <p>✓ Personal host assistance 24/7</p>
              </div>

              <button
                onClick={() => onBookNow(property.id)}
                className="w-full bg-primary hover:bg-primary-container text-white py-3.5 rounded-full font-sans text-xs tracking-widest uppercase font-semibold hover:scale-[1.02] transition duration-300 shadow-md"
              >
                Book This Escape
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
