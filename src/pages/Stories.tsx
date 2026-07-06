import { Quote, MessageSquare, Coffee, BookOpen } from 'lucide-react';

export default function Stories() {
  const stories = [
    {
      author: "Clara Sinclair",
      role: "Novelist & Freelance Writer",
      story: "My writing ritual starts at exactly 6:15 AM on the corner ash-wood bench. The quiet clinking of ceramic espresso cups, the rich scent of rising butter, and their warm cardamom buns are better catalysts for my work than any creative writing prompt ever was. The staff has my double-shot flat white ready the second I sit down. That is raw human grace.",
      ritual: "6:15 AM • Flat White & Cardamom Bun",
      icon: <BookOpen className="w-5 h-5" />
    },
    {
      author: "David Kim",
      role: "Staff Software Engineer",
      story: "My team and I walk over for our 3:00 PM recess. In tech, everything feels virtual, but a freshly baked warm croissant—hearing that flaky rustle as you break it in half, feel the steam rising—is incredibly real and grounding. It is our daily afternoon anchor. We resolve more code problems sitting round Aarya’s rustic tables than in any sleek conference room.",
      ritual: "3:00 PM • Single-Origin Espresso & Almond Croissant",
      icon: <Coffee className="w-5 h-5" />
    },
    {
      author: "Robert & Lily Vance",
      role: "Father & Daughter Ritual",
      story: "My eight-year-old daughter Lily and I have a mandatory Saturday morning ritual. We ride our bikes to Aarya's, share a warm Pain au Chocolat, and draft crayon postcards to her grandparents. It's a sweet, cozy memory of her childhood that we will carry forever. The space feels safe, warm, and deeply generous with its spirit.",
      ritual: "Saturday 8:00 AM • Two Hot Chocolates & Pain au Chocolat",
      icon: <Quote className="w-5 h-5" />
    },
    {
      author: "Aisha Ndiaye",
      role: "Medical Resident",
      story: "I usually stop by after exhausting 24-hour overnight rotations. Aarya's is a serene sanctuary of silence. Sinking into their padded armchair, taking the first sip of their Rosemary sea-salt latte, and feeling the rich buttery layers crumble lets me shed the high stakes of the hospital and feel wonderfully, peacefully human again.",
      ritual: "Thursday 9:00 AM • Rosemary Sea Salt Latte & Classic Croissant",
      icon: <MessageSquare className="w-5 h-5" />
    }
  ];

  return (
    <div className="w-full min-h-screen pt-32 sm:pt-40 pb-24 px-5 sm:px-8 max-w-7xl mx-auto flex flex-col justify-start pointer-events-auto">
      
      {/* Page Header */}
      <div className="max-w-3xl text-left mb-16 sm:mb-24">
        <span className="text-xs uppercase font-bold text-[#4A6E35] tracking-widest block mb-4">The Cafe Journal</span>
        <h1 className="text-4xl sm:text-6xl font-bold text-stone-900 tracking-tight mb-8 font-serif" style={{ fontFamily: 'Georgia, serif' }}>
          Real Stories.
        </h1>
        <p className="text-stone-700 text-base sm:text-lg md:text-xl leading-relaxed font-sans">
          Aarya's Cafe is more than a room with coffee and ovens. It is a shared canvas of small, warm, daily human connection. Here are a few heartfelt notes and ritual chronicles shared by our wonderful community of regulars.
        </p>
      </div>

      {/* Stories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 mb-20">
        {stories.map((item, index) => (
          <div 
            key={index}
            className="p-8 sm:p-10 rounded-3xl bg-white/40 border border-stone-200/50 backdrop-blur-md flex flex-col justify-between hover:border-[#4A6E35]/30 transform hover:-translate-y-1 transition-all duration-300 text-left"
          >
            <div>
              <div className="flex items-center gap-3.5 mb-6">
                <div className="p-2.5 bg-emerald-50 text-[#4A6E35] border border-emerald-100 rounded-xl">
                  {item.icon}
                </div>
                <div className="flex flex-col">
                  <h4 className="font-bold text-stone-900 text-base sm:text-lg font-serif" style={{ fontFamily: 'Georgia, serif' }}>{item.author}</h4>
                  <span className="text-xs text-stone-500 font-medium font-sans">{item.role}</span>
                </div>
              </div>
              <p className="text-stone-700 text-sm sm:text-base leading-relaxed italic font-sans mb-8">
                "{item.story}"
              </p>
            </div>
            <div className="py-2.5 px-4 bg-stone-100/50 rounded-xl border border-stone-200/30 inline-flex items-center gap-2 self-start">
              <span className="w-2 h-2 rounded-full bg-[#4A6E35]"></span>
              <span className="text-xs font-bold text-stone-600 uppercase tracking-wider font-mono">{item.ritual}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Stories Footer */}
      <div className="text-center py-16 bg-stone-100/30 border border-stone-200/50 rounded-3xl backdrop-blur-sm p-6 max-w-4xl mx-auto w-full">
        <h3 className="text-2xl font-bold text-stone-900 mb-4 font-serif" style={{ fontFamily: 'Georgia, serif' }}>What's your Aarya's ritual?</h3>
        <p className="text-stone-600 max-w-lg mx-auto mb-6 text-sm sm:text-base">
          Next time you are at the counter, tell us how a warm coffee or crispy croissant fits into your day. We love documenting our community’s journey.
        </p>
        <span className="text-[#4A6E35] font-semibold text-sm sm:text-base cursor-default uppercase tracking-widest block mt-4">
          ♥ Baked with comfort, for readers and dreamers
        </span>
      </div>

    </div>
  );
}
