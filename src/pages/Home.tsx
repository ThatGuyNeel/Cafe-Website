import { useState } from 'react';
import { Play, Coffee, Sparkles, Clock, Heart, ArrowRight, X } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  const [showMenuPopup, setShowMenuPopup] = useState(false);

  const menuCategories = [
    {
      title: "Signature Pastries",
      items: [
        { name: "Classic French Croissant", price: "₹80", desc: "Our pride. 27 layers of delicate slow-laminated sourdough pastry made with organic Normandy butter.", tags: ["Best Seller", "Freshly Baked"] },
        { name: "Almond Frangipane Croissant", price: "₹120", desc: "Double-baked classic filled with sweet almond cream, topped with toasted flaked almonds and powdered sugar.", tags: ["Indulgent"] },
        { name: "Pain au Chocolat", price: "₹100", desc: "Flaky, buttery pastry rolled with two bars of dark Valrhona chocolate. Golden on top, soft and rich in the center.", tags: ["Daily Favorite"] },
        { name: "Pistachio Rose Cruffin", price: "₹110", desc: "Our signature croissant-muffin hybrid filled with rich Sicilian pistachio pastry cream and a kiss of rosewater.", tags: ["Seasonal"] }
      ]
    },
    {
      title: "Artisanal Brews",
      items: [
        { name: "Aarya's Signature Espresso", price: "₹130", desc: "Ethically resourced double shot with bright notes of stone fruit, caramelized brown sugar, and a velvety finish.", tags: ["Single-Origin"] },
        { name: "Velvet Flat White", price: "₹150", desc: "Ristretto espresso poured with micro-foamed organic milk to create a harmonious silk-like texture.", tags: ["Classic"] },
        { name: "Rosemary Sea Salt Latte", price: "₹175", desc: "Freshly pulled espresso with organic milk infused with fresh steeped rosemary and a pinch of hand-crystallized sea salt.", tags: ["House Specialty"] },
        { name: "Ceremonial Uji Matcha", price: "₹200", desc: "Stoneground ceremonial Japanese matcha whisked with oat milk and lightly sweetened with organic wildflower honey.", tags: ["Sugar-Free"] }
      ]
    }
  ];

  return (
    <>
      {/* Hero section */}
      <section className="relative w-full h-screen flex flex-col pl-0 pr-0 items-center justify-start pt-32 sm:pt-40 md:pt-44 text-center overflow-hidden pointer-events-auto">
        <div className="px-5 z-10 flex flex-col items-center max-w-4xl">
          <p className="text-[10px] sm:text-[11px] font-bold tracking-[0.25em] text-[#4A6E35] uppercase mb-4 py-1.5 px-4 bg-emerald-50 rounded-full border border-emerald-100">
            Coffee · Cravings · Comfort
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-stone-900 leading-[1.1] mb-6 sm:mb-8 tracking-tight font-serif" style={{ fontFamily: 'Georgia, serif' }}>
            Handcrafted Layers.<br className="hidden sm:block" /> Perfect Mornings.
          </h1>
          <p className="text-stone-700 text-sm sm:text-base md:text-lg max-w-xl mb-8 leading-relaxed font-sans">
            Step into a cozy sanctuary where time slows down. Discover our legendary 3-day slow fermented croissants, baked fresh every single dawn, paired with hand-roasted single-origin coffees.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 justify-center w-full sm:w-auto">
            <button 
              id="explore-menu-btn"
              onClick={() => setShowMenuPopup(true)}
              className="w-full sm:w-auto bg-[#4A6E35] text-white text-sm sm:text-base font-semibold px-8 py-3.5 rounded-full hover:bg-emerald-900 shadow-lg shadow-emerald-800/20 hover:scale-[1.02] transform transition-all"
            >
              Explore Our Menu
            </button>
            <Link 
              id="about-us-link"
              to="/about"
              className="flex items-center gap-2 text-stone-700 text-sm sm:text-base font-semibold hover:text-[#4A6E35] transition-colors group"
            >
              Learn Our Craft <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Crafted Philosophy Section */}
      <section id="philosophy-section" className="min-h-screen py-24 sm:py-32 px-5 sm:px-8 max-w-7xl mx-auto flex flex-col justify-center w-full pointer-events-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="bg-stone-100/40 border border-stone-200/50 backdrop-blur-md p-8 sm:p-12 rounded-3xl">
            <span className="text-[10px] uppercase font-bold text-[#4A6E35] tracking-widest block mb-4">Baked with Patience</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 mb-6 tracking-tight font-serif" style={{ fontFamily: 'Georgia, serif' }}>Our Golden Rule.</h2>
            <p className="text-base sm:text-lg text-stone-700 mb-6 leading-relaxed">
              We believe a great croissant cannot be rushed. It takes exactly three days of meticulous slow cold fermentation, temperature-controlled dough lamination, and patient craftsmanship to produce the deep, complex wheat flavors and the crisp, golden honeycomb structure our guests adore.
            </p>
            <p className="text-base sm:text-lg text-stone-700 leading-relaxed font-sans">
              We source our flour from local heritage stone-mills and import organic sweet butter from pasture-raised Normandy farms. No shortcuts, no artificial additives. Just flour, water, salt, yeast, butter, and time.
            </p>
          </div>
          <div className="relative flex flex-col items-start gap-6 border-l-2 border-emerald-100 pl-6 lg:pl-12">
            <div className="flex gap-4 items-start">
              <div className="p-3 bg-emerald-50 text-emerald-800 rounded-xl shrink-0 mt-1">
                <Coffee size={20} />
              </div>
              <div>
                <h4 className="font-bold text-stone-900 text-lg mb-2">Micro-Lot Coffee Roasts</h4>
                <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
                  We partner directly with family farms in Guatemala and Ethiopia to purchase green beans ethically at premium prices. Roasted in small, custom batches to highlight regional terroir.
                </p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <div className="p-3 bg-emerald-50 text-emerald-800 rounded-xl shrink-0 mt-1">
                <Sparkles size={20} />
              </div>
              <div>
                <h4 className="font-bold text-stone-900 text-lg mb-2">Signature Comfort</h4>
                <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
                  Soft amber lighting, hand-built reclaimed ash wood tables, gentle jazz crackling from vinyl records, and the unmatched warmth of freshly pulled espresso. A true home away from home.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Section */}
      <section id="features-section" className="min-h-screen py-24 sm:py-32 px-5 sm:px-8 flex flex-col justify-center w-full pointer-events-auto">
        <div className="max-w-7xl mx-auto w-full">
          <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-24">
            <p className="text-[10px] font-bold tracking-widest text-[#4A6E35] uppercase mb-4 bg-emerald-50 inline-block px-3.5 py-1 rounded-full border border-emerald-100">The Comfort Experience</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-stone-900 mb-6 tracking-tight font-serif" style={{ fontFamily: 'Georgia, serif' }}>Crafted for mornings.<br/>Perfected for you.</h2>
            <p className="text-base sm:text-lg text-stone-700 leading-relaxed font-sans">
              From our ovens to your tables, every touchpoint at Aarya's Cafe is designed with warmth and intention to ground your day.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {/* Card 1 */}
            <div className="bg-white/40 backdrop-blur-md rounded-3xl p-8 sm:p-12 border border-stone-200/50 flex flex-col justify-between hover:border-[#4A6E35]/30 transition-all duration-300">
              <div>
                <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center mb-8 border border-emerald-100 text-[#4A6E35]">
                  <Clock size={24} />
                </div>
                <h3 className="text-2xl font-bold text-stone-900 mb-4 font-serif" style={{ fontFamily: 'Georgia, serif' }}>Baked Fresh at Dawn</h3>
                <p className="text-stone-700 leading-relaxed font-sans">
                  Our professional bakers arrive at exactly 3:00 AM every single morning to pull golden tray after golden tray out of our deck ovens, filling the neighborhood with the irresistible perfume of sweet caramelized butter.
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white/40 backdrop-blur-md rounded-3xl p-8 sm:p-12 border border-stone-200/50 flex flex-col justify-between hover:border-[#4A6E35]/30 transition-all duration-300">
              <div>
                <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center mb-8 border border-emerald-100 text-[#4A6E35]">
                  <Heart size={24} />
                </div>
                <h3 className="text-2xl font-bold text-stone-900 mb-4 font-serif" style={{ fontFamily: 'Georgia, serif' }}>Direct Fair Trade</h3>
                <p className="text-stone-700 leading-relaxed font-sans">
                  We cut out all corporate middlemen. We purchase weaved bags of farm-fresh specialty beans directly from micro-lot families in Huehuetenango, paying up to fifty percent above Fair Trade minimums to sustain local farmers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section id="stats-section" className="min-h-screen py-24 sm:py-32 px-5 sm:px-8 max-w-7xl mx-auto border-b border-stone-200/50 flex flex-col justify-center w-full pointer-events-auto">
        <div className="w-full">
          <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-24">
            <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 mb-6 tracking-tight font-serif" style={{ fontFamily: 'Georgia, serif' }}>Our Craft by the Numbers.</h2>
            <p className="text-base sm:text-lg text-stone-700 leading-relaxed">
              Every detail is meticulously refined so that you can enjoy absolute quality in every single bite and sip.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-12">
            <div className="flex flex-col items-center text-center">
              <span className="text-4xl sm:text-5xl font-bold text-stone-900 mb-2 font-serif" style={{ color: '#4A6E35' }}>72 hrs</span>
              <span className="text-[10px] font-bold text-stone-500 uppercase tracking-widest leading-normal">Slow Lamination</span>
            </div>
            <div className="flex flex-col items-center text-center">
              <span className="text-4xl sm:text-5xl font-bold text-stone-900 mb-2 font-serif" style={{ color: '#4A6E35' }}>27</span>
              <span className="text-[10px] font-bold text-stone-500 uppercase tracking-widest leading-normal">Crisp Flaky Layers</span>
            </div>
            <div className="flex flex-col items-center text-center">
              <span className="text-4xl sm:text-5xl font-bold text-stone-900 mb-2 font-serif" style={{ color: '#4A6E35' }}>100%</span>
              <span className="text-[10px] font-bold text-stone-500 uppercase tracking-widest leading-normal">Normandy Butter</span>
            </div>
            <div className="flex flex-col items-center text-center">
              <span className="text-4xl sm:text-5xl font-bold text-stone-900 mb-2 font-serif" style={{ color: '#4A6E35' }}>6 am</span>
              <span className="text-[10px] font-bold text-stone-500 uppercase tracking-widest leading-normal">Oven Fresh Daily</span>
            </div>
            <div className="flex flex-col items-center text-center col-span-2 lg:col-span-1">
              <span className="text-4xl sm:text-5xl font-bold text-stone-900 mb-2 font-serif" style={{ color: '#4A6E35' }}>85°C</span>
              <span className="text-[10px] font-bold text-stone-500 uppercase tracking-widest leading-normal">Perfect Extraction</span>
            </div>
          </div>
        </div>
      </section>

      {/* Artisanal Interactive Menu Overlay Popup */}
      {showMenuPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/60 backdrop-blur-xl p-4 sm:p-6 overflow-y-auto">
          <div className="bg-stone-50 rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl border border-stone-200 relative pointer-events-auto flex flex-col">
            {/* Menu Header */}
            <div className="sticky top-0 bg-stone-50 px-6 py-5 border-b border-stone-200 flex items-center justify-between z-10">
              <div className="flex flex-col text-left">
                <p className="text-[10px] font-bold text-[#4A6E35] uppercase tracking-widest">Our Offerings</p>
                <h3 className="text-2xl font-bold text-stone-900 font-serif" style={{ fontFamily: 'Georgia, serif' }}>Aarya's Daily Menu</h3>
              </div>
              <button 
                id="close-menu-popup" 
                onClick={() => setShowMenuPopup(false)}
                className="text-stone-500 hover:text-stone-900 hover:bg-stone-200/50 p-2.5 rounded-full transition-all"
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>

            {/* Menu Body */}
            <div className="p-6 overflow-y-auto space-y-10 text-left">
              {menuCategories.map((category, catIndex) => (
                <div key={catIndex} className="space-y-6">
                  <h4 className="text-lg font-bold text-[#4A6E35] border-b border-emerald-100 pb-2 uppercase tracking-wide font-sans">
                    {category.title}
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {category.items.map((item, itemIndex) => (
                      <div key={itemIndex} className="p-4 rounded-xl hover:bg-stone-200/20 border border-stone-200/25 transition-all">
                        <div className="flex justify-between items-baseline gap-2 mb-2">
                          <h5 className="font-bold text-stone-900 font-sans">{item.name}</h5>
                          <span className="text-sm font-semibold text-emerald-800 shrink-0 font-mono">{item.price}</span>
                        </div>
                        <p className="text-stone-600 text-xs sm:text-sm leading-relaxed mb-3">
                          {item.desc}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {item.tags.map((tag, tagIndex) => (
                            <span key={tagIndex} className="text-[9px] font-bold px-2 py-0.5 bg-emerald-50 text-emerald-800 rounded-md border border-emerald-100 uppercase tracking-wide">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Menu Footer */}
            <div className="bg-[#4A6E35] text-stone-50 px-6 py-4 rounded-b-3xl flex flex-col sm:flex-row justify-between items-center gap-3">
              <span className="text-xs sm:text-sm font-medium">Baking fresh micro-batches daily. Flavors change with seasons.</span>
              <button 
                onClick={() => setShowMenuPopup(false)}
                className="bg-stone-50 text-[#4A6E35] hover:bg-stone-100 text-xs font-bold px-5 py-2.5 rounded-full transition-colors shrink-0"
              >
                Close Menu
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
