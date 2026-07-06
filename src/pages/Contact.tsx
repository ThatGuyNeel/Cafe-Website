import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    setLoading(true);
    // Simulate API delay
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <div className="w-full min-h-screen pt-32 sm:pt-40 pb-24 px-5 sm:px-8 max-w-7xl mx-auto flex flex-col justify-start pointer-events-auto">
      
      {/* Page Header */}
      <div className="max-w-3xl text-left mb-16 sm:mb-24">
        <span className="text-xs uppercase font-bold text-[#4A6E35] tracking-widest block mb-4">Visit Our Hearth</span>
        <h1 className="text-4xl sm:text-6xl font-bold text-stone-900 tracking-tight mb-8 font-serif" style={{ fontFamily: 'Georgia, serif' }}>
          Reach Out.
        </h1>
        <p className="text-stone-700 text-base sm:text-lg md:text-xl leading-relaxed font-sans">
          Whether you want to inquire about custom catering boxes, suggest a new croissant filling, or simply say a warm hello, we are always happy to hear from you. Stop by in person or write down a fast note below.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Contact info cards */}
        <div className="lg:col-span-5 space-y-6 text-left">
          <div className="p-6 rounded-2xl bg-white/40 border border-stone-200/50 backdrop-blur-md flex gap-4 items-start">
            <div className="p-3 bg-emerald-50 text-[#4A6E35] border border-emerald-100 rounded-xl shrink-0">
              <MapPin size={20} />
            </div>
            <div>
              <h4 className="font-bold text-stone-900 text-base font-serif" style={{ fontFamily: 'Georgia, serif' }}>Our Hearth Address</h4>
              <p className="text-stone-700 text-sm mt-1 leading-relaxed">
                124 Baker's Lane, Sweetwater District<br />
                San Francisco, CA 94107
              </p>
              <a 
                href="https://maps.google.com" 
                target="_blank" 
                rel="noreferrer"
                className="text-xs font-semibold text-[#4A6E35] hover:text-[#3d5a2d] transition-colors mt-2 inline-block uppercase tracking-wider"
              >
                Inquire on Maps &rarr;
              </a>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white/40 border border-stone-200/50 backdrop-blur-md flex gap-4 items-start">
            <div className="p-3 bg-emerald-50 text-[#4A6E35] border border-emerald-100 rounded-xl shrink-0">
              <Clock size={20} />
            </div>
            <div>
              <h4 className="font-bold text-stone-900 text-base font-serif" style={{ fontFamily: 'Georgia, serif' }}>Baking & Brewing Hours</h4>
              <div className="text-stone-700 text-sm mt-2 space-y-1">
                <p className="flex justify-between gap-12"><span className="font-medium">Monday — Friday</span> <span>6:00 AM — 6:00 PM</span></p>
                <p className="flex justify-between gap-12"><span className="font-medium">Saturday — Sunday</span> <span>7:00 AM — 5:00 PM</span></p>
              </div>
              <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50/50 border border-emerald-100/50 rounded px-2 py-0.5 mt-3 inline-block uppercase tracking-widest">
                Our Ovens open at dawn
              </span>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white/40 border border-stone-200/50 backdrop-blur-md flex gap-4 items-start font-sans">
            <div className="p-3 bg-emerald-50 text-[#4A6E35] border border-emerald-100 rounded-xl shrink-0">
              <Mail size={20} />
            </div>
            <div>
              <h4 className="font-bold text-stone-900 text-base font-serif" style={{ fontFamily: 'Georgia, serif' }}>Electronic Correspondence</h4>
              <p className="text-stone-700 text-sm mt-1">hello@aaryascafe.com</p>
              <p className="text-stone-700 text-sm">+1 (415) 555-0142</p>
            </div>
          </div>
        </div>

        {/* Contact Form card */}
        <div className="lg:col-span-7 bg-white/45 border border-stone-200/55 backdrop-blur-md rounded-3xl p-8 sm:p-10 shadow-lg text-left">
          {submitted ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="w-16 h-16 bg-emerald-50 text-[#4A6E35] border border-emerald-100 rounded-full flex items-center justify-center mb-6 animate-bounce">
                <CheckCircle2 size={32} />
              </div>
              <h3 className="text-2xl font-bold text-stone-900 font-serif mb-3" style={{ fontFamily: 'Georgia, serif' }}>Whisper Received!</h3>
              <p className="text-stone-700 max-w-md mx-auto leading-relaxed mb-6 font-sans">
                Thank you so much, <span className="font-semibold text-emerald-800">{formData.name}</span>. We've captured your note in our message jar and we are brewing up a thoughtful reply soon.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setFormData({ name: '', email: '', subject: '', message: '' });
                }}
                className="bg-[#4A6E35] text-white text-sm font-semibold px-6 py-2.5 rounded-full hover:bg-emerald-950 transition-colors"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="text-left">
                <h3 className="text-2xl font-bold text-stone-900 font-serif mb-1" style={{ fontFamily: 'Georgia, serif' }}>Drop Us a Note</h3>
                <p className="text-xs text-stone-500 font-medium">We usually respond within 24 hours over some fresh tea or coffee.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name-input" className="block text-xs font-bold text-stone-600 uppercase tracking-wider mb-2">My Name</label>
                  <input 
                    id="name-input"
                    type="text" 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Christopher" 
                    className="w-full px-4 py-3 bg-white/60 border border-stone-200 rounded-xl focus:border-[#4A6E35] focus:ring-1 focus:ring-[#4A6E35] outline-none text-stone-900 text-sm transition-all shadow-inner"
                  />
                </div>
                <div>
                  <label htmlFor="email-input" className="block text-xs font-bold text-stone-600 uppercase tracking-wider mb-2">My Email Address</label>
                  <input 
                    id="email-input"
                    type="email" 
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. name@domain.com" 
                    className="w-full px-4 py-3 bg-white/60 border border-stone-200 rounded-xl focus:border-[#4A6E35] focus:ring-1 focus:ring-[#4A6E35] outline-none text-stone-900 text-sm transition-all shadow-inner"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject-input" className="block text-xs font-bold text-stone-600 uppercase tracking-wider mb-2">Topic</label>
                <input 
                  id="subject-input"
                  type="text" 
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="e.g. Micro-lot catering or flour specification" 
                  className="w-full px-4 py-3 bg-white/60 border border-stone-200 rounded-xl focus:border-[#4A6E35] focus:ring-1 focus:ring-[#4A6E35] outline-none text-stone-900 text-sm transition-all shadow-inner"
                />
              </div>

              <div>
                <label htmlFor="message-input" className="block text-xs font-bold text-stone-600 uppercase tracking-wider mb-2">Message Content</label>
                <textarea 
                  id="message-input"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Write down your cravings or thoughts..." 
                  className="w-full px-4 py-3 bg-white/60 border border-stone-200 rounded-xl focus:border-[#4A6E35] focus:ring-1 focus:ring-[#4A6E35] outline-none text-stone-900 text-sm transition-all shadow-inner resize-none"
                />
              </div>

              <button
                id="submit-contact"
                type="submit"
                disabled={loading}
                className="w-full bg-[#4A6E35] text-white text-sm sm:text-base font-semibold py-3.5 rounded-full hover:bg-emerald-900 transition-colors shadow-md shadow-emerald-800/10 flex items-center justify-center gap-2 select-none"
              >
                {loading ? (
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                ) : (
                  <>
                    <Send size={16} /> Send Conversation Starter
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>

    </div>
  );
}
