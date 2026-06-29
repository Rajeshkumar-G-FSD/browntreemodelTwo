import React, { useState } from 'react';
import { X, Calendar, Users, Trash2, CalendarDays, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Booking } from '../types';

interface MyBookingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  bookings: Booking[];
  onCancelBooking: (bookingId: string) => void;
  onUpdateBookingDates: (bookingId: string, checkIn: string, checkOut: string) => void;
}

export default function MyBookingsModal({
  isOpen,
  onClose,
  bookings,
  onCancelBooking,
  onUpdateBookingDates
}: MyBookingsModalProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editCheckIn, setEditCheckIn] = useState('');
  const [editCheckOut, setEditCheckOut] = useState('');

  const handleStartEdit = (b: Booking) => {
    setEditingId(b.id);
    setEditCheckIn(b.checkIn);
    setEditCheckOut(b.checkOut);
  };

  const handleSaveEdit = (bookingId: string) => {
    if (!editCheckIn || !editCheckOut) return;
    if (new Date(editCheckOut) <= new Date(editCheckIn)) {
      alert('Check-out date must be after check-in.');
      return;
    }
    onUpdateBookingDates(bookingId, editCheckIn, editCheckOut);
    setEditingId(null);
  };

  if (!isOpen) return null;

  const activeBookings = bookings.filter((b) => b.status === 'confirmed');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="bg-[#fcf9f8] rounded-[28px] max-w-xl w-full p-8 shadow-2xl relative border border-gray-100 max-h-[85vh] flex flex-col"
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-white text-gray-500 hover:text-gray-800 shadow-sm border border-gray-100 transition"
        >
          <X className="w-4 h-4" />
        </button>

        <h3 className="font-serif text-2xl md:text-3xl text-primary font-bold mb-6">
          My Reserved Escapes
        </h3>

        <div className="flex-1 overflow-y-auto space-y-4 pr-1">
          {activeBookings.length === 0 ? (
            <div className="py-12 text-center space-y-4">
              <CalendarDays className="w-12 h-12 text-gray-300 mx-auto" />
              <h4 className="font-serif text-lg text-primary font-medium">No active escapes booked</h4>
              <p className="text-gray-400 text-xs max-w-xs mx-auto">
                Your luxury itinerary is empty. Find a perfect sanctuary and reserve your custom packages.
              </p>
            </div>
          ) : (
            <AnimatePresence>
              {activeBookings.map((b) => (
                <motion.div
                  key={b.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm space-y-3.5 relative"
                >
                  <div className="flex items-center space-x-4">
                    <img
                      src={b.propertyImage}
                      alt={b.propertyName}
                      className="w-16 h-16 object-cover rounded-xl"
                    />
                    <div>
                      <h4 className="font-serif text-base text-primary font-semibold leading-tight">
                        {b.propertyName}
                      </h4>
                      <span className="text-[10px] uppercase font-mono tracking-wider text-gray-400 block mt-1">
                        Ref: {b.id}
                      </span>
                    </div>
                  </div>

                  {editingId === b.id ? (
                    /* EDITING FORM */
                    <div className="p-3.5 bg-gray-50 rounded-xl border border-gray-100 space-y-3">
                      <div className="grid grid-cols-2 gap-3 text-xs">
                        <div>
                          <label className="block text-[10px] text-gray-400 font-semibold mb-1 uppercase">
                            Edit Check-In
                          </label>
                          <input
                            type="date"
                            value={editCheckIn}
                            onChange={(e) => setEditCheckIn(e.target.value)}
                            className="w-full p-2 bg-white border border-gray-200 rounded-lg text-gray-800"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] text-gray-400 font-semibold mb-1 uppercase">
                            Edit Check-Out
                          </label>
                          <input
                            type="date"
                            value={editCheckOut}
                            onChange={(e) => setEditCheckOut(e.target.value)}
                            className="w-full p-2 bg-white border border-gray-200 rounded-lg text-gray-800"
                          />
                        </div>
                      </div>
                      <div className="flex justify-end space-x-2 pt-1">
                        <button
                          onClick={() => setEditingId(null)}
                          className="px-3 py-1.5 text-xs text-gray-500 hover:text-gray-700 bg-white border border-gray-200 rounded-lg"
                        >
                          Cancel
                        </button>
                        <button
                          onClick={() => handleSaveEdit(b.id)}
                          className="px-3 py-1.5 text-xs text-white bg-primary hover:bg-primary-container rounded-lg"
                        >
                          Save Dates
                        </button>
                      </div>
                    </div>
                  ) : (
                    /* VIEW MODE */
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pt-1 text-xs text-gray-500">
                      <div className="space-y-1">
                        <div className="flex items-center space-x-1.5 text-gray-700">
                          <Calendar className="w-3.5 h-3.5 text-[#cca730]" />
                          <span>
                            {new Date(b.checkIn).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}{' '}
                            –{' '}
                            {new Date(b.checkOut).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                          </span>
                        </div>
                        <div className="flex items-center space-x-1.5">
                          <Users className="w-3.5 h-3.5 text-gray-400" />
                          <span>{b.guests} {b.guests === 1 ? 'Guest' : 'Guests'}</span>
                          <span className="mx-1.5">•</span>
                          <strong className="text-primary">${b.totalCost} total</strong>
                        </div>
                      </div>

                      <div className="flex space-x-2 w-full sm:w-auto justify-end">
                        <button
                          onClick={() => handleStartEdit(b)}
                          className="px-3 py-1.5 text-xs bg-gray-50 border border-gray-200 text-gray-600 rounded-lg hover:bg-gray-100"
                        >
                          Edit Dates
                        </button>
                        <button
                          onClick={() => onCancelBooking(b.id)}
                          className="p-1.5 border border-red-100 text-red-500 bg-red-50/50 hover:bg-red-50 rounded-lg hover:text-red-600 transition"
                          title="Cancel Reservation"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
          )}
        </div>

        <button
          onClick={onClose}
          className="w-full mt-6 bg-primary hover:bg-primary-container text-white py-3 rounded-full font-sans text-xs uppercase tracking-widest font-semibold"
        >
          Close Manager
        </button>
      </motion.div>
    </div>
  );
}
