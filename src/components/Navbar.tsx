import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

export function Logo() {
  return (
    <div className="flex items-center gap-3">
      <img 
        src="https://res.cloudinary.com/dblytmqv4/image/upload/f_auto,q_auto/604358631_17847712758612304_8373553377106168824_n_bomzdn" 
        alt="Aarya's Cafe Logo"
        className="h-10 w-auto shrink-0 object-contain rounded-md"
      />
    </div>
  );
}

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const currentPath = location.pathname;

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Real Stories', path: '/stories' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-5 sm:px-8 py-4 sm:py-5 bg-stone-50/70 backdrop-blur-md border-b border-stone-200/50 pointer-events-auto">
        <Link id="navbar-brand" to="/" className="flex items-center gap-2">
          <Logo />
        </Link>

        {/* Minimal Centered Navigation Header */}
        <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 bg-stone-200/40 backdrop-blur-lg border border-stone-300/30 rounded-full p-1 items-center gap-1">
          {navItems.map((item) => {
            const isActive = currentPath === item.path;
            return (
              <Link
                key={item.name}
                id={`nav-${item.name.toLowerCase().replace(' ', '-')}`}
                to={item.path}
                className={`text-sm font-medium px-5 py-2 rounded-full transition-all duration-300 ${
                  isActive
                    ? 'bg-[#4A6E35] text-white shadow-sm'
                    : 'text-stone-700 hover:text-emerald-800 hover:bg-stone-200/30'
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </div>

        {/* Decorative elements - Simple Open Hours Indicator on the Right */}
        <div className="hidden md:flex items-center gap-2 py-1.5 px-3.5 bg-emerald-50 text-emerald-800 text-xs font-semibold rounded-full border border-emerald-100 uppercase tracking-wider">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
          Freshly Baked
        </div>

        {/* Hamburger Menu Icon */}
        <button
          id="navbar-hamburger"
          className="md:hidden text-stone-800 p-2 hover:bg-stone-200/50 rounded-full transition-colors pointer-events-auto"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="fixed top-0 left-0 right-0 z-40 bg-stone-50/95 backdrop-blur-xl pt-24 pb-8 px-6 shadow-xl flex flex-col gap-2 md:hidden pointer-events-auto border-b border-stone-200">
          {navItems.map((item) => {
            const isActive = currentPath === item.path;
            return (
              <Link
                key={item.name}
                id={`mobile-nav-${item.name.toLowerCase().replace(' ', '-')}`}
                to={item.path}
                onClick={() => setMenuOpen(false)}
                className={`text-lg font-medium py-3 px-4 rounded-xl text-left transition-colors ${
                  isActive
                    ? 'bg-emerald-50 text-emerald-800 font-semibold border-l-4 border-[#4A6E35]'
                    : 'text-stone-700 hover:text-emerald-800 hover:bg-stone-100'
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </div>
      )}
    </>
  );
}
