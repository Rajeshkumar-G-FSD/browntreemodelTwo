import React, { useState } from 'react';
import { X, Sparkles, Send, ShieldCheck, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Property, Inquiry } from '../types';

interface ConciergeModalProps {
  isOpen: boolean;
  onClose: () => void;
  properties: Property[];
  onAddInquiry: (inquiry: Inquiry) => void;
}

export default function ConciergeModal({
  isOpen,
  onClose,
  properties,
  onAddInquiry
}: ConciergeModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [propertyName, setPropertyName] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    const newInquiry: Inquiry = {
      id: 'inq_' + Math.random().toString(36).substr(2, 9),
      name,
      email,
      message,
      propertyName: propertyName || undefined,
      createdAt: new Date().toISOString()
    };

    onAddInquiry(newInquiry);
    setSubmitted(true);
    
    // Clear fields
    setName('');
    setEmail('');
    setMessage('');
    setPropertyName('');

    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 4000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="bg-[#fcf9f8] rounded-[28px] max-w-lg w-full overflow-hidden shadow-2xl relative border border-gray-100 flex flex-col"
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 z-10 p-2 rounded-full bg-white text-gray-500 hover:text-gray-800 shadow-sm border border-gray-100 transition"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Hero Header */}
        <div className="bg-primary p-8 text-white relative">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <Heart className="w-32 h-32" />
          </div>
          <div className="flex items-center space-x-2 text-tertiary-container mb-2 relative z-10">
            <Sparkles className="w-4.5 h-4.5" />
            <span className="text-[10px] uppercase tracking-widest font-sans font-semibold">
              Bespoke Assistance
            </span>
          </div>
          <h3 className="font-serif text-2xl md:text-3xl font-semibold mb-2 relative z-10">
            Contact Concierge
          </h3>
          <p className="text-white/80 text-xs leading-relaxed max-w-sm relative z-10">
            Our private coordinators are here to curate travel agendas, custom dining requirements, private flights, or off-grid mountain activities.
          </p>
        </div>

        <div className="p-8">
          <AnimatePresence mode="wait">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-1">
                      Your Full Name
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Eleanor Vance"
                      required
                      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-1 focus:ring-primary focus:border-primary text-gray-800 text-sm outline-none transition"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="eleanor@domain.com"
                      required
                      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-1 focus:ring-primary focus:border-primary text-gray-800 text-sm outline-none transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-1">
                    Sanctuary of Interest
                  </label>
                  <select
                    value={propertyName}
                    onChange={(e) => setPropertyName(e.target.value)}
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-1 focus:ring-primary focus:border-primary text-gray-800 text-sm outline-none transition"
                  >
                    <option value="">General Inquiry / Multi-property</option>
                    {properties.map((p) => (
                      <option key={p.id} value={p.name}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-1">
                    How Can We Assure Stillness?
                  </label>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={4}
                    placeholder="Describe custom transfer requirements, dietary restraints, or activity curations..."
                    required
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-1 focus:ring-primary focus:border-primary text-gray-800 text-sm outline-none transition resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary-container text-white py-3.5 rounded-full font-sans text-xs uppercase tracking-widest font-semibold hover:scale-[1.01] transition shadow-md flex items-center justify-center space-x-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Transmit Inquiry</span>
                </button>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 text-center space-y-4"
              >
                <div className="w-14 h-14 bg-primary text-white rounded-full flex items-center justify-center mx-auto shadow-md">
                  <ShieldCheck className="w-7 h-7" />
                </div>
                <h4 className="font-serif text-2xl text-primary font-medium">Inquiry Transmitted</h4>
                <div className="text-gray-500 text-sm max-w-sm mx-auto leading-relaxed space-y-2">
                  <p>
                    Thank you. Your request is being delivered directly to our lead concierge coordinator,{' '}
                    <strong>Aurelia Vance</strong>.
                  </p>
                  <p className="text-xs text-primary font-medium">
                    "We promise a response within thirty minutes."
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
