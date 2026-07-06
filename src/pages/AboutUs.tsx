import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { User, ChevronDown, Award, Coffee, Heart } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function AboutUs() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const sliderContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      const container = sliderContainerRef.current;
      const slider = sliderRef.current;
      
      if (container && slider) {
        const scrollAmount = slider.scrollWidth - window.innerWidth;
        
        if (scrollAmount > 0) {
          gsap.to(slider, {
            x: -scrollAmount,
            ease: "none",
            scrollTrigger: {
              trigger: container,
              start: "top top",
              end: `+=${scrollAmount}`,
              pin: true,
              scrub: 1,
              invalidateOnRefresh: true,
            }
          });
        }
      }
    });

    return () => ctx.revert();
  }, []);

  const timelineData = [
    { year: "2021", text: "Aarya starts testing flaky lamination of sourdough puff pastries in her home kitchen, baking small batches for friends." },
    { year: "2022", text: "Perfected our 27-layer honeycomb core structure using sweet grass-fed Normandy butter and heritage flour." },
    { year: "2023", text: "Secured a warm, brick-walled corner storefront on Baker's Lane and welcomed our very first neighborhood guests." },
    { year: "2024", text: "Voted Best Artisanal Bakery in the city, with lines winding around the block under the crisp morning air." },
    { year: "2025", text: "Expanded our craft by establishing in-house micro-lot coffee roasting to source single-origin specialty beans." },
    { year: "2026", text: "Celebrating 5 years of baking, brewing, and sharing warmth. Ready to serve you coffee, cravings, and comfort daily." },
  ];

  const teamData = [
    { name: "Aarya Patel", role: "Founder & Master Baker", desc: "Crafting flaky sourdough pastry recipes for over a decade. Enjoys deep espresso ratios and 3:00 AM baking hours." },
    { name: "Leo Martinez", role: "Head Coffee Roaster", desc: "Expert on micro-lot sourcing. Travels to ethical organic farms in Central America to find our single-origin terroirs." },
    { name: "Dr. Clara Vance", role: "Pastry Food Scientist", desc: "Atmospheric and food science graduate. Fine-tunes proofing moisture and heat lamination ratios for consistent peak rises." },
    { name: "Maya Lin", role: "Space & Experience Lead", desc: "Reclaimed woodwork designer who custom crafted our tables, cozy bench acoustics, and amber ambient lights." },
  ];

  return (
    <div className="w-full pointer-events-auto bg-transparent">
      
      {/* Hero + Horizontal timeline slider */}
      <section ref={sliderContainerRef} className="w-full h-screen flex flex-col justify-between pt-32 sm:pt-40 pb-5 overflow-hidden">
        <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full text-left">
          <span className="text-xs uppercase font-bold text-[#4A6E35] tracking-widest block mb-4">Our Backstory</span>
          <h1 className="text-4xl sm:text-6xl font-bold text-stone-900 tracking-tight mb-8 font-serif" style={{ fontFamily: 'Georgia, serif' }}>
            About Aarya's.
          </h1>
          <p className="text-stone-700 text-base sm:text-lg md:text-xl leading-relaxed max-w-3xl font-sans">
            We are a collective of passionate bakers, passionate coffee roasters, and local artists dedicated to a humble and beautiful daily purpose: sharing Coffee, Cravings, and Comfort. This is how we rose from a small home oven to the favorite cozy corner of our neighborhood.
          </p>
        </div>

        <div className="w-full translate-y-12">
          <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full mb-12 text-left">
            <h2 className="text-2xl font-bold text-stone-900 tracking-tight font-serif" style={{ fontFamily: 'Georgia, serif' }}>The Raising Timeline</h2>
          </div>
          
          <div ref={sliderRef} className="flex gap-12 px-5 sm:px-8 pl-5 sm:pl-8 pr-[50vw]">
            {timelineData.map((item, i) => (
              <div key={i} className="flex flex-col min-w-[300px] w-[300px] text-left">
                <span className="text-6xl font-bold text-[#4A6E35]/15 mb-4 font-mono">{item.year}</span>
                <p className="text-stone-800 font-medium text-base border-t-2 border-[#4A6E35] pt-4 leading-relaxed font-sans">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-5 sm:px-8 max-w-7xl mx-auto w-full text-left">
        <div className="mb-24">
          <p className="text-base sm:text-lg text-stone-700 leading-relaxed max-w-xl font-sans">
            Since our beginnings, our guiding principle has always been to prioritize premium organic ingredients and direct fair-trade partnerships over all shortcuts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          <div className="p-8 rounded-3xl bg-white/40 border border-stone-200/50 backdrop-blur-md">
            <div className="flex gap-1 mb-4 text-[#4A6E35]">
              {'★★★★★'}
            </div>
            <p className="text-lg text-stone-850 font-medium font-serif mb-6 leading-relaxed" style={{ fontFamily: 'Georgia, serif' }}>
              "Aarya's isn't just a cafe; it is a ritual. Coming in at 6:30 AM to read on the ash wood bench, smell the baking yeast, and sip their flat white is the ultimate highlight of my day."
            </p>
            <p className="text-xs text-stone-600 font-bold uppercase tracking-wider font-sans">— Christopher L., regulars since 2023</p>
          </div>
          
          <div className="p-8 rounded-3xl bg-white/40 border border-stone-200/50 backdrop-blur-md">
            <div className="flex gap-1 mb-4 text-[#4A6E35]">
              {'★★★★★'}
            </div>
            <p className="text-lg text-stone-850 font-medium font-serif mb-6 leading-relaxed" style={{ fontFamily: 'Georgia, serif' }}>
              "The crunch of their croissant is literally unmatched—you can count all 27 crisp buttery layers. It brings an elegant European comfort right into our Sweetwater neighborhood."
            </p>
            <p className="text-xs text-stone-600 font-bold uppercase tracking-wider font-sans">— Gabriella V., Food Journalist</p>
          </div>
        </div>

        <div className="text-center py-12 border-t border-b border-stone-200/50">
          <h3 className="text-2xl sm:text-3xl font-bold text-stone-900 mb-6 font-serif" style={{ fontFamily: 'Georgia, serif' }}>Want to order a custom baking batch?</h3>
          <p className="text-stone-600 max-w-lg mx-auto mb-6 text-sm sm:text-base">
            Planning an event? We offer customized micro-batch catering including our mini-croissants, pain au chocolats, and complete coffee carafes.
          </p>
          <button className="bg-[#4A6E35] text-white font-semibold px-8 py-4 rounded-full hover:bg-emerald-900 transition-colors inline-flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block animate-pulse"></span>
            Catering Inquiry
          </button>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 px-5 sm:px-8 max-w-7xl mx-auto w-full text-left">
        <h2 className="text-3xl font-bold text-stone-900 mb-16 tracking-tight font-serif" style={{ fontFamily: 'Georgia, serif' }}>Bakehouse Stewards</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {teamData.map((member, i) => (
              <div key={i} className="p-6 rounded-2xl bg-white/30 border border-stone-200/40 backdrop-blur-sm flex flex-col items-start text-left">
                <div className="w-12 h-12 bg-emerald-50 text-[#4A6E35] border border-emerald-100 rounded-full flex items-center justify-center mb-4">
                  <User size={20} />
                </div>
                <h4 className="font-bold text-stone-900 text-lg mb-1 font-serif" style={{ fontFamily: 'Georgia, serif' }}>{member.name}</h4>
                <p className="text-[10px] font-bold text-[#4A6E35] uppercase tracking-wider mb-4 font-sans">{member.role}</p>
                <p className="text-stone-700 text-sm leading-relaxed font-sans">{member.desc}</p>
              </div>
            ))}
          </div>
          <div className="hidden md:block"></div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 px-5 sm:px-8 max-w-3xl mx-auto w-full mb-32 text-left">
        <h2 className="text-3xl font-bold text-stone-900 mb-12 tracking-tight text-center font-serif" style={{ fontFamily: 'Georgia, serif' }}>Frequently Answered</h2>
        
        <div className="space-y-4">
          {[
            { q: "What makes your croissants special?", a: "We slow-ferment our sourdough lamination for 72 hours and use organic high-fat butter. This slow craftsmanship creates unmatched golden crispy exterior and melt-in-the-mouth honeycomb interiors." },
            { q: "Are there vegan-friendly pastries available?", a: "While our signature croissants rely heavily on organic dairy butter to achieve their legendary lamination, we bake delicious plant-based cardamom rolls and oat cookies daily." },
            { q: "Can I workspace / study in the cafe?", a: "Absolutely! We built Aarya's as a community sanctuary. We have cozy seating with high speed internet, power outlets, and a spacious quiet ambient environment." },
            { q: "What is your ethical sourcing policy?", a: "We trade directly with specialty coffee growers, paying premium prices far above fair-trade baselines to support ecological sustainable agriculture." },
          ].map((faq, i) => (
            <div key={i} className="rounded-2xl p-6 bg-white/20 border border-stone-200/40 backdrop-blur-sm">
              <div className="flex justify-between items-center cursor-pointer group">
                <h4 className="font-bold text-stone-900 text-base sm:text-lg font-serif" style={{ fontFamily: 'Georgia, serif' }}>{faq.q}</h4>
                <ChevronDown className="text-stone-500 group-hover:text-stone-900 transition-colors shrink-0 mL-2" size={18} />
              </div>
              <p className="text-stone-700 mt-4 leading-relaxed text-sm sm:text-base font-sans">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
