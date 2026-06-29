import React, { useState, useEffect } from 'react';
import { X, Calendar, Users, ShieldCheck, Sparkles, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Property, Booking } from '../types';
import { LUXURY_PACKAGES } from '../data';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  properties: Property[];
  selectedPropertyId?: string;
  onAddBooking: (booking: Booking) => void;
  initialDates?: { checkIn: string; checkOut: string; guests: number };
}

export default function BookingModal({
  isOpen,
  onClose,
  properties,
  selectedPropertyId,
  onAddBooking,
  initialDates
}: BookingModalProps) {
  const [propertyId, setPropertyId] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(2);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [bookedReceipt, setBookedReceipt] = useState<Booking | null>(null);
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [validationError, setValidationError] = useState('');

  // Auto-fill initial values if modal is opened with specific property or dates
  useEffect(() => {
    if (selectedPropertyId) {
      setPropertyId(selectedPropertyId);
    } else if (properties.length > 0) {
      setPropertyId(properties[0].id);
    }
  }, [selectedPropertyId, properties, isOpen]);

  useEffect(() => {
    if (initialDates) {
      if (initialDates.checkIn) setCheckIn(initialDates.checkIn);
      if (initialDates.checkOut) setCheckOut(initialDates.checkOut);
      if (initialDates.guests) setGuests(initialDates.guests);
    }
  }, [initialDates, isOpen]);

  // Reset booking form on open/close
  useEffect(() => {
    if (isOpen) {
      setBookedReceipt(null);
      setSelectedAddons([]);
      setValidationError('');
    }
  }, [isOpen]);

  const selectedProperty = properties.find((p) => p.id === propertyId);

  // Calculates number of nights between checkIn and checkOut
  const getNights = () => {
    if (!checkIn || !checkOut) return 1;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diffTime = end.getTime() - start.getTime();
    if (diffTime <= 0) return 1;
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const nights = getNights();

  // Price calculations
  const baseRate = selectedProperty ? selectedProperty.pricePerNight : 0;
  const accommodationTotal = baseRate * nights;
  
  const addonsTotal = selectedAddons.reduce((sum, addonId) => {
    const pkg = LUXURY_PACKAGES.find((p) => p.id === addonId);
    return sum + (pkg ? pkg.price : 0) * nights;
  }, 0);

  const subtotal = accommodationTotal + addonsTotal;
  const tax = Math.round(subtotal * 0.12);
  const totalCost = subtotal + tax;

  const handleAddonToggle = (addonId: string) => {
    if (selectedAddons.includes(addonId)) {
      setSelectedAddons(selectedAddons.filter((id) => id !== addonId));
    } else {
      setSelectedAddons([...selectedAddons, addonId]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError('');

    if (!propertyId) {
      setValidationError('Please select a sanctuary.');
      return;
    }
    if (!checkIn || !checkOut) {
      setValidationError('Please choose your check-in and check-out dates.');
      return;
    }
    if (new Date(checkOut) <= new Date(checkIn)) {
      setValidationError('Check-out date must be after check-in date.');
      return;
    }
    if (!guestName.trim()) {
      setValidationError('Please enter your full name.');
      return;
    }
    if (!guestEmail.trim() || !guestEmail.includes('@')) {
      setValidationError('Please enter a valid email address.');
      return;
    }

    const newBooking: Booking = {
      id: 'book_' + Math.random().toString(36).substr(2, 9),
      propertyId,
      propertyName: selectedProperty?.name || '',
      propertyImage: selectedProperty?.image || '',
      checkIn,
      checkOut,
      guests,
      totalCost,
      packageAddons: selectedAddons,
      status: 'confirmed'
    };

    onAddBooking(newBooking);
    setBookedReceipt(newBooking);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-md overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative bg-[#fcf9f8] rounded-[28px] max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-100 flex flex-col md:flex-row"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 z-10 p-2 rounded-full bg-white/80 hover:bg-white text-gray-800 shadow-md transition-all border border-gray-100"
        >
          <X className="w-5 h-5" />
        </button>

        <AnimatePresence mode="wait">
          {!bookedReceipt ? (
            // FORM VIEW
            <>
              {/* Left Column: Visual & Package Info */}
              <div className="md:w-5/12 bg-primary p-8 text-white flex flex-col justify-between rounded-t-[28px] md:rounded-l-[28px] md:rounded-tr-none min-h-[300px] md:min-h-full">
                <div>
                  <div className="flex items-center space-x-2 text-tertiary-container mb-4">
                    <Sparkles className="w-5 h-5" />
                    <span className="font-sans text-xs uppercase tracking-widest font-semibold">Luxury Inclusions</span>
                  </div>
                  <h3 className="font-serif text-2xl md:text-3xl mb-4">Your Private Sanctuary Awaits</h3>
                  <p className="font-sans text-sm text-white/80 leading-relaxed mb-6">
                    Every reservation includes premium airport greeting, private villa induction, custom daily breakfast, and complete access to local estate trails and activities.
                  </p>
                </div>

                {selectedProperty && (
                  <div className="bg-white/10 p-5 rounded-2xl backdrop-blur-sm border border-white/15">
                    <img
                      src={selectedProperty.image}
                      alt={selectedProperty.name}
                      className="w-full h-32 object-cover rounded-xl mb-3"
                    />
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-serif text-lg leading-tight">{selectedProperty.name}</h4>
                        <p className="text-xs text-white/70">{selectedProperty.location}</p>
                      </div>
                      <div className="text-right">
                        <span className="font-sans text-xs text-tertiary-container block uppercase font-medium">Nightly Rate</span>
                        <span className="font-serif font-semibold text-lg">${selectedProperty.pricePerNight}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Right Column: Customizer Form */}
              <div className="md:w-7/12 p-8 md:p-10 flex flex-col justify-between">
                <div>
                  <h2 className="font-serif text-2xl md:text-3xl text-primary mb-6">Tailor Your Stay</h2>
                  
                  {validationError && (
                    <div className="mb-4 p-3 bg-red-50 text-red-600 text-sm rounded-xl border border-red-100">
                      {validationError}
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Sanctuary Select */}
                      <div className="col-span-1 sm:col-span-2">
                        <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1.5">
                          Select Property
                        </label>
                        <select
                          value={propertyId}
                          onChange={(e) => setPropertyId(e.target.value)}
                          className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-1 focus:ring-primary focus:border-primary text-gray-800 text-sm outline-none transition"
                        >
                          {properties.map((p) => (
                            <option key={p.id} value={p.id}>
                              {p.name} — ${p.pricePerNight}/night
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Dates */}
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1.5">
                          Check-In
                        </label>
                        <div className="relative">
                          <input
                            type="date"
                            value={checkIn}
                            onChange={(e) => setCheckIn(e.target.value)}
                            min={new Date().toISOString().split('T')[0]}
                            required
                            className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-1 focus:ring-primary focus:border-primary text-gray-800 text-sm outline-none transition"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1.5">
                          Check-Out
                        </label>
                        <div className="relative">
                          <input
                            type="date"
                            value={checkOut}
                            onChange={(e) => setCheckOut(e.target.value)}
                            min={checkIn || new Date().toISOString().split('T')[0]}
                            required
                            className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-1 focus:ring-primary focus:border-primary text-gray-800 text-sm outline-none transition"
                          />
                        </div>
                      </div>

                      {/* Guests */}
                      <div className="col-span-1 sm:col-span-2">
                        <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1.5">
                          Guests Count
                        </label>
                        <div className="flex items-center space-x-3">
                          {[1, 2, 3, 4, 5, 6].map((num) => (
                            <button
                              key={num}
                              type="button"
                              onClick={() => setGuests(num)}
                              className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm transition ${
                                guests === num
                                  ? 'bg-primary text-white'
                                  : 'bg-white border border-gray-200 text-gray-600 hover:border-gray-300'
                              }`}
                            >
                              {num}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Contact Info */}
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1.5">
                          Your Full Name
                        </label>
                        <input
                          type="text"
                          value={guestName}
                          onChange={(e) => setGuestName(e.target.value)}
                          placeholder="Eleanor Vance"
                          required
                          className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-1 focus:ring-primary focus:border-primary text-gray-800 text-sm outline-none transition"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1.5">
                          Email Address
                        </label>
                        <input
                          type="email"
                          value={guestEmail}
                          onChange={(e) => setGuestEmail(e.target.value)}
                          placeholder="eleanor@luxury-stays.com"
                          required
                          className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-1 focus:ring-primary focus:border-primary text-gray-800 text-sm outline-none transition"
                        />
                      </div>
                    </div>

                    {/* Luxury Addons */}
                    <div className="space-y-3">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500">
                        Select Custom Add-ons (Optional)
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-48 overflow-y-auto pr-1">
                        {LUXURY_PACKAGES.map((pkg) => {
                          const isSelected = selectedAddons.includes(pkg.id);
                          return (
                            <button
                              type="button"
                              key={pkg.id}
                              onClick={() => handleAddonToggle(pkg.id)}
                              className={`flex flex-col text-left p-3 rounded-xl border transition ${
                                isSelected
                                  ? 'border-primary bg-primary/5'
                                  : 'border-gray-200 bg-white hover:border-gray-300'
                              }`}
                            >
                              <div className="flex justify-between items-start w-full">
                                <span className="font-serif text-sm font-medium text-primary">
                                  {pkg.name}
                                </span>
                                <span className="text-xs font-semibold text-secondary whitespace-nowrap ml-2">
                                  +${pkg.price}/night
                                </span>
                              </div>
                              <span className="text-[11px] text-gray-500 mt-1 leading-normal">
                                {pkg.description}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Pricing Summary */}
                    <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 space-y-2 text-sm text-gray-600 mt-4">
                      <div className="flex justify-between">
                        <span>Accommodation ({nights} {nights === 1 ? 'night' : 'nights'})</span>
                        <span className="font-medium text-gray-800">${accommodationTotal}</span>
                      </div>
                      {addonsTotal > 0 && (
                        <div className="flex justify-between">
                          <span>Luxury Packages</span>
                          <span className="font-medium text-gray-800">${addonsTotal}</span>
                        </div>
                      )}
                      <div className="flex justify-between">
                        <span>Resort Tax & Fees (12%)</span>
                        <span className="font-medium text-gray-800">${tax}</span>
                      </div>
                      <div className="border-t border-gray-200 pt-2 flex justify-between font-serif text-lg text-primary font-semibold">
                        <span>Total Escape Package</span>
                        <span>${totalCost}</span>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-primary hover:bg-primary-container text-white py-4 rounded-full font-sans text-xs tracking-widest uppercase font-semibold hover:scale-[1.01] transition duration-300 mt-4 flex items-center justify-center space-x-2 shadow-lg"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>Request Booking & Inclusions</span>
                    </button>
                  </form>
                </div>
              </div>
            </>
          ) : (
            // CONFIRMATION RECEIPT VIEW
            <div className="p-10 w-full flex flex-col items-center justify-center text-center">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center mb-6 shadow-xl shadow-primary/20"
              >
                <ShieldCheck className="w-8 h-8" />
              </motion.div>
              <h2 className="font-serif text-3xl text-primary mb-2">Escape Request Confirmed</h2>
              <p className="text-gray-500 max-w-md text-sm mb-8 leading-relaxed">
                Thank you, <strong className="text-gray-800">{guestName}</strong>. Your sanctuary has been successfully reserved. A concierge coordinator will contact you at <strong className="text-gray-800">{guestEmail}</strong> within the hour to coordinate your transfer.
              </p>

              {/* Styled Invoice Receipt */}
              <div className="w-full max-w-lg bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-md text-left mb-8">
                <div className="p-5 bg-primary text-white flex justify-between items-center">
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-white/70 block">Reservation ID</span>
                    <strong className="font-mono text-sm">{bookedReceipt.id}</strong>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] uppercase tracking-widest text-white/70 block">Status</span>
                    <strong className="text-xs bg-tertiary-container text-[#4f3d00] px-2.5 py-0.5 rounded-full uppercase">
                      Confirmed
                    </strong>
                  </div>
                </div>

                <div className="p-6 space-y-4 text-sm text-gray-600">
                  <div className="flex items-center space-x-4 border-b border-gray-100 pb-4">
                    <img
                      src={bookedReceipt.propertyImage}
                      alt={bookedReceipt.propertyName}
                      className="w-20 h-20 object-cover rounded-xl"
                    />
                    <div>
                      <h4 className="font-serif text-lg text-primary leading-tight">
                        {bookedReceipt.propertyName}
                      </h4>
                      <p className="text-xs text-gray-500">{selectedProperty?.location}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 border-b border-gray-100 pb-4">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-gray-400 block">Check-In</span>
                      <strong className="text-gray-800">{new Date(bookedReceipt.checkIn).toLocaleDateString('en-US', { dateStyle: 'medium' })}</strong>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-gray-400 block">Check-Out</span>
                      <strong className="text-gray-800">{new Date(bookedReceipt.checkOut).toLocaleDateString('en-US', { dateStyle: 'medium' })}</strong>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-gray-400 block">Guests count</span>
                      <strong className="text-gray-800">{bookedReceipt.guests} {bookedReceipt.guests === 1 ? 'Guest' : 'Guests'}</strong>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-gray-400 block">Stay Duration</span>
                      <strong className="text-gray-800">{nights} {nights === 1 ? 'Night' : 'Nights'}</strong>
                    </div>
                  </div>

                  {bookedReceipt.packageAddons.length > 0 && (
                    <div className="border-b border-gray-100 pb-4">
                      <span className="text-[10px] uppercase tracking-wider text-gray-400 block mb-1.5">
                        In-Villa Add-ons Included
                      </span>
                      <div className="space-y-1">
                        {bookedReceipt.packageAddons.map((addonId) => {
                          const addon = LUXURY_PACKAGES.find((p) => p.id === addonId);
                          return (
                            <div key={addonId} className="flex items-center text-xs text-primary font-medium">
                              <Check className="w-3.5 h-3.5 text-tertiary-container mr-1.5 shrink-0" />
                              <span>{addon?.name}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  <div className="flex justify-between pt-2">
                    <span className="font-serif text-lg text-primary font-bold">Total Amount Invested</span>
                    <span className="font-serif text-xl text-primary font-bold">${bookedReceipt.totalCost}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={onClose}
                className="px-8 py-3 bg-primary hover:bg-primary-container text-white rounded-full font-sans text-xs tracking-wider uppercase font-semibold transition"
              >
                Finish & View Bookings
              </button>
            </div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
