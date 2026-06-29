import React, { useState } from 'react';
import { Star, Plus, X, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Review, Property } from '../types';

interface ReviewsSectionProps {
  reviews: Review[];
  properties: Property[];
  onAddReview: (review: Review) => void;
}

export default function ReviewsSection({
  reviews,
  properties,
  onAddReview
}: ReviewsSectionProps) {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [author, setAuthor] = useState('');
  const [propertyName, setPropertyName] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [successMsg, setSuccessMsg] = useState(false);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !propertyName || !comment.trim()) {
      return;
    }

    const initials = author
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);

    const newReview: Review = {
      id: 'rev_' + Math.random().toString(36).substr(2, 9),
      author,
      avatarInitials: initials || 'G',
      rating,
      comment,
      stayDate: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
      propertyName
    };

    onAddReview(newReview);
    setSuccessMsg(true);
    
    // Reset fields
    setAuthor('');
    setPropertyName('');
    setRating(5);
    setComment('');

    setTimeout(() => {
      setSuccessMsg(false);
      setIsFormOpen(false);
    }, 2000);
  };

  return (
    <section id="reviews" className="py-24 bg-[#fcf9f8] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-16 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <span className="text-xs uppercase tracking-widest text-secondary font-semibold mb-2 block">
            GUEST STORIES
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-primary font-bold">
            Whispers of the Forest
          </h2>
          <p className="text-gray-500 text-sm mt-2 max-w-xl">
            Real stories from our guests who found their peaceful sanctuary amidst pristine, untouched landscapes.
          </p>
        </div>

        <div className="flex items-center space-x-6">
          {/* Average Rating Capsule */}
          <div className="flex items-center space-x-4 bg-white px-6 py-4 rounded-[24px] shadow-[0_10px_30px_rgba(53,94,59,0.05)] border border-gray-100">
            <span className="font-serif text-3xl font-bold text-[#cca730]">4.9</span>
            <div className="flex flex-col">
              <div className="flex text-[#cca730]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current shrink-0" />
                ))}
              </div>
              <span className="text-[10px] uppercase tracking-wider text-gray-400 mt-1">
                Based on 1,200+ stays
              </span>
            </div>
          </div>

          <button
            onClick={() => setIsFormOpen(true)}
            className="bg-primary hover:bg-primary-container text-white px-5 py-3.5 rounded-full text-xs font-sans uppercase font-semibold tracking-wider flex items-center space-x-2 transition duration-300 shadow-md"
          >
            <Plus className="w-4 h-4" />
            <span>Write Story</span>
          </button>
        </div>
      </div>

      {/* Horizontal reviews scroll list */}
      <div className="flex gap-6 px-6 md:px-12 overflow-x-auto pb-12 snap-x snap-mandatory scrollbar-hide">
        {reviews.map((rev) => (
          <div
            key={rev.id}
            className="min-w-[300px] md:min-w-[420px] bg-white rounded-[24px] p-8 shadow-[0_10px_30px_rgba(53,94,59,0.03)] border border-gray-100 snap-center shrink-0 flex flex-col justify-between"
          >
            <div>
              <div className="flex text-tertiary-container text-sm mb-6">
                {Array.from({ length: 5 }).map((_, i) => {
                  const fillValue = i < Math.floor(rev.rating) ? 'fill-current' : '';
                  return <Star key={i} className={`w-4 h-4 text-tertiary-container ${fillValue} shrink-0`} />;
                })}
              </div>
              <p className="font-sans text-sm text-gray-600 italic leading-relaxed mb-8">
                "{rev.comment}"
              </p>
            </div>
            
            <div className="flex items-center space-x-4 pt-4 border-t border-gray-50">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center font-serif text-primary font-bold text-base shadow-inner">
                {rev.avatarInitials}
              </div>
              <div>
                <h4 className="font-sans text-sm font-semibold text-primary">{rev.author}</h4>
                <span className="text-xs text-gray-400 block mt-0.5">
                  Stayed at {rev.propertyName} • {rev.stayDate}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Review Dialog */}
      <AnimatePresence>
        {isFormOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-[#fcf9f8] rounded-[28px] max-w-md w-full p-8 shadow-2xl relative border border-gray-100"
            >
              <button
                onClick={() => setIsFormOpen(false)}
                className="absolute top-6 right-6 p-2 rounded-full bg-white text-gray-500 hover:text-gray-800 shadow-sm border border-gray-100"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center space-x-2 text-tertiary-container mb-3">
                <Sparkles className="w-5 h-5" />
                <span className="text-[11px] uppercase tracking-widest font-semibold font-sans">Share Experience</span>
              </div>
              <h3 className="font-serif text-2xl text-primary font-semibold mb-6">
                Tell Your Story
              </h3>

              {successMsg ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center mx-auto shadow-md">
                    <Star className="w-6 h-6 fill-current" />
                  </div>
                  <h4 className="font-serif text-xl text-primary font-medium">Story Shared</h4>
                  <p className="text-gray-500 text-xs">
                    Your beautiful story has been added to Whispers of the Forest.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmitReview} className="space-y-4">
                  <div>
                    <label className="block text-[11px] font-semibold text-gray-500 uppercase tracking-wider mb-1">
                      Your Name
                    </label>
                    <input
                      type="text"
                      value={author}
                      onChange={(e) => setAuthor(e.target.value)}
                      placeholder="Your name"
                      required
                      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-1 focus:ring-primary focus:border-primary text-gray-800 text-sm outline-none transition"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-gray-500 uppercase tracking-wider mb-1">
                      Sanctuary Visited
                    </label>
                    <select
                      value={propertyName}
                      onChange={(e) => setPropertyName(e.target.value)}
                      required
                      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-1 focus:ring-primary focus:border-primary text-gray-800 text-sm outline-none transition"
                    >
                      <option value="">Select property</option>
                      {properties.map((p) => (
                        <option key={p.id} value={p.name}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-gray-500 uppercase tracking-wider mb-1">
                      Experience Rating
                    </label>
                    <div className="flex space-x-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          className="p-1 focus:outline-none transition hover:scale-110"
                        >
                          <Star
                            className={`w-6 h-6 ${
                              star <= rating ? 'text-[#cca730] fill-current' : 'text-gray-300'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-gray-500 uppercase tracking-wider mb-1">
                      Your Story / Review
                    </label>
                    <textarea
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      rows={4}
                      placeholder="Describe the stillness, service, and design..."
                      required
                      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-1 focus:ring-primary focus:border-primary text-gray-800 text-sm outline-none transition resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-primary hover:bg-primary-container text-white py-3.5 rounded-full font-sans text-xs uppercase tracking-widest font-semibold hover:scale-[1.01] transition shadow-md"
                  >
                    Publish Story
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
