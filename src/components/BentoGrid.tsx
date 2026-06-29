import React, { useState } from 'react';
import { Bed, Trees, PawPrint, Utensils, X, Check, Sparkles, Map, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function BentoGrid() {
  const [activePopup, setActivePopup] = useState<'luxury' | 'scenic' | 'pet' | 'dining' | null>(null);

  const detailInfo = {
    luxury: {
      title: 'Uncompromising Luxury',
      subtitle: 'The Art of Sleep & Stillness',
      description: 'Our spaces are crafted to provide deep sensory restoration. We have obsessed over every item so that your environment is a perfect sanctuary.',
      bullets: [
        '1,200 Thread-Count Egyptian Giza cotton linens',
        'Bespoke hand-tufted organic horsehair mattresses',
        'Intelligent sound-absorbing glass panels for ultimate silence',
        'Zoned climate and atmospheric humidity controls',
        'Locally-sourced cedar wood framing with low-VOC organic finishes'
      ]
    },
    scenic: {
      title: 'Scenic Locations',
      subtitle: 'Harmonious Integration with Nature',
      description: 'We do not build on nature; we build with nature. Each property is architecturally tailored to sit naturally in its ancient terrain.',
      bullets: [
        'Zermatt: Located at the highest silent mountain ridge looking at the Matterhorn',
        'Ubud: Integrated inside lush, sacred river valley terraced rice paddies',
        'Maldives: Floating over protected UNESCO Biosphere coral reserves',
        'Big Sur: Tucked 100 feet above floor level inside ancient coastal redwoods'
      ]
    },
    pet: {
      title: 'Bespoke Pet Amenities',
      subtitle: 'Because Family Includes Everyone',
      description: 'Your companions deserve the same standard of restorative luxury. Selected properties offer elite services for your loyal friends.',
      bullets: [
        'In-villa memory-foam beds designed by orthopedic pet specialists',
        'A la carte gourmet organic dining menu prepared by our estate chefs',
        'Professional pet-sitting and supervised forest/beach walking trails',
        'Exclusive natural herbal grooming and post-trail paw treatments'
      ]
    },
    dining: {
      title: 'Heritage Dining',
      subtitle: 'Honest Farm-to-Table Gastronomy',
      description: 'We believe cuisine is a celebration of place. Our menus are hyper-seasonal, relying strictly on our private estate organic gardens and hand-foraged local ingredients.',
      bullets: [
        'Zero-mile menu: 85% of ingredients sourced directly from estate gardens',
        'Private forager tours: Join our chefs to harvest forest herbs and mushrooms',
        'Historic custom cellars: Curated pairing with biodynamic regional wines',
        'Traditional cooking classes celebrating ancestral culinary wisdom'
      ]
    }
  };

  return (
    <section id="about" className="py-24 bg-gray-50 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <span className="text-xs uppercase tracking-widest text-secondary font-semibold mb-2 block">
            THE DIFFERENCE
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-primary font-bold">
            The Brown Tree Difference
          </h2>
          <p className="text-gray-500 text-sm mt-2 max-w-lg mx-auto">
            We reject standardized hotels in favor of handcrafted sanctuary environments designed to deliver ultimate quiet luxury.
          </p>
        </div>

        {/* Responsive Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[250px]">
          
          {/* Large Card: Uncompromising Luxury */}
          <div
            onClick={() => setActivePopup('luxury')}
            className="md:col-span-2 md:row-span-2 bg-white rounded-[24px] p-8 md:p-12 shadow-[0_15px_30px_rgba(53,94,59,0.02)] hover:shadow-[0_25px_50px_rgba(53,94,59,0.08)] transition-all duration-500 cursor-pointer relative overflow-hidden group flex flex-col justify-end border border-gray-100"
          >
            {/* Background Image */}
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105 opacity-40"
              style={{
                backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuDH5_SoDEclY-sPHgVWR8pRbZZbpKoBXCSaiXGVCghPv52jUOnDron1_7bO4dzWZxs3gtZVVoshnCLLbMjFZkdYlQHV8kXdHjl4mwQjr_AOifr90EKz9TmW9G0KNtwMSnLpmyssy7e2QSfJ3jiz5l-W6Uzr0Op9CAPGiVTuC3tP3mjLt3BnBSOd9MhnX-1e_2iZNBIMzq6r49kf5bY6ylo99KfBgu8WbcMyjAicpCqTr8Kqq-DNo5SbZsYQ4VhFFSbVySGifAjYZ2I')`,
              }}
            />
            {/* Fade Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#fcf9f8] via-[#fcf9f8]/90 to-transparent" />

            <div className="relative z-10">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-6 text-primary shadow-inner">
                <Bed className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-2xl md:text-3xl text-primary font-bold mb-3">
                Uncompromising Luxury
              </h3>
              <p className="font-sans text-sm text-gray-600 max-w-lg leading-relaxed">
                Every detail, from the thread count of our linens to the bespoke furnishings, is carefully selected to provide an unparalleled experience of comfort and quiet luxury.
              </p>
              <span className="text-xs font-semibold text-secondary mt-4 inline-flex items-center space-x-1 group-hover:underline">
                <span>Discover sleeping rituals</span>
                <span>→</span>
              </span>
            </div>
          </div>

          {/* Small Card 1: Scenic Locations */}
          <div
            onClick={() => setActivePopup('scenic')}
            className="bg-white rounded-[24px] p-8 shadow-[0_15px_30px_rgba(53,94,59,0.02)] hover:-translate-y-1.5 transition-all duration-300 cursor-pointer flex flex-col justify-between border border-gray-100 group"
          >
            <div className="w-12 h-12 bg-[#cca730]/10 rounded-full flex items-center justify-center text-[#cca730] shadow-inner">
              <Trees className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-lg md:text-xl text-primary font-semibold mb-2">
                Scenic Locations
              </h3>
              <p className="font-sans text-xs text-gray-500 leading-relaxed">
                Immersive environments situated in nature's most dramatic and pristine settings.
              </p>
              <span className="text-xs font-semibold text-secondary mt-3 inline-flex items-center space-x-1 group-hover:underline">
                <span>View locations</span>
                <span>→</span>
              </span>
            </div>
          </div>

          {/* Small Card 2: Pet Friendly (Primary Forest Green BG) */}
          <div
            onClick={() => setActivePopup('pet')}
            className="bg-primary text-white rounded-[24px] p-8 shadow-[0_15px_30px_rgba(53,94,59,0.05)] hover:-translate-y-1.5 transition-all duration-300 cursor-pointer flex flex-col justify-between relative overflow-hidden group"
          >
            {/* Decal background paw icon */}
            <div className="absolute -bottom-10 -right-10 opacity-10 pointer-events-none">
              <PawPrint className="w-36 h-36" />
            </div>

            <div className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-white relative z-10 shadow-md">
              <PawPrint className="w-5 h-5" />
            </div>
            <div className="relative z-10">
              <h3 className="font-serif text-lg md:text-xl text-white font-semibold mb-2">
                Pet Friendly
              </h3>
              <p className="font-sans text-xs text-white/85 leading-relaxed">
                We believe family includes everyone. Select properties offer bespoke amenities for your companions.
              </p>
              <span className="text-xs font-semibold text-tertiary-container mt-3 inline-flex items-center space-x-1 group-hover:underline">
                <span>Explore pet luxury</span>
                <span>→</span>
              </span>
            </div>
          </div>

          {/* Horizontal Card: Heritage Dining */}
          <div
            onClick={() => setActivePopup('dining')}
            className="md:col-span-3 bg-white rounded-[24px] p-8 flex flex-col md:flex-row items-start md:items-center justify-between shadow-[0_15px_30px_rgba(53,94,59,0.02)] hover:shadow-[0_25px_50px_rgba(53,94,59,0.06)] transition-all duration-500 cursor-pointer border border-gray-100 group gap-6"
          >
            <div className="flex items-center space-x-6">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center text-secondary shrink-0 shadow-inner">
                <Utensils className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif text-xl md:text-2xl text-primary font-semibold mb-1.5">
                  Heritage Dining
                </h3>
                <p className="font-sans text-sm text-gray-500 max-w-xl leading-relaxed">
                  Farm-to-table culinary experiences celebrating local traditions and organic ingredients.
                </p>
              </div>
            </div>
            <button className="flex items-center space-x-2 text-primary font-sans text-xs tracking-wider uppercase font-semibold group-hover:text-[#cca730] transition-colors shrink-0">
              <span>Explore Dining</span>
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </button>
          </div>

        </div>
      </div>

      {/* Popups & Drawers details */}
      <AnimatePresence>
        {activePopup && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#fcf9f8] rounded-[28px] max-w-lg w-full p-8 shadow-2xl relative border border-gray-100"
            >
              {/* Close */}
              <button
                onClick={() => setActivePopup(null)}
                className="absolute top-6 right-6 p-2 rounded-full bg-white text-gray-500 hover:text-gray-800 shadow-sm border border-gray-100"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center space-x-2 text-tertiary-container mb-3">
                <Sparkles className="w-5 h-5" />
                <span className="text-[10px] uppercase tracking-widest font-sans font-semibold">
                  {detailInfo[activePopup].subtitle}
                </span>
              </div>
              
              <h3 className="font-serif text-2xl md:text-3xl text-primary font-semibold mb-4">
                {detailInfo[activePopup].title}
              </h3>
              
              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                {detailInfo[activePopup].description}
              </p>

              <div className="space-y-3 bg-white p-5 rounded-2xl border border-gray-100">
                <span className="text-[10px] uppercase tracking-wider text-gray-400 block mb-2">
                  Bespoke Highlights
                </span>
                {detailInfo[activePopup].bullets.map((b, idx) => (
                  <div key={idx} className="flex items-start text-xs text-gray-700 leading-normal">
                    <Check className="w-4 h-4 text-primary mr-2.5 shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={() => setActivePopup(null)}
                className="w-full bg-primary hover:bg-primary-container text-white py-3 rounded-full font-sans text-xs uppercase tracking-widest font-semibold mt-6 transition"
              >
                Return to Exploration
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
