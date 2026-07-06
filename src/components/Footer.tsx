import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="py-10 px-5 sm:px-8 max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 border-t border-stone-200/40 pointer-events-auto">
      <p className="text-sm text-stone-500 font-sans">© 2026 Aarya's Cafe. Soft crumbles & warm brews. All rights reserved.</p>
      <div className="flex items-center gap-6">
        <Link to="/about" className="text-sm text-stone-500 hover:text-emerald-800 transition-colors">About Our Craft</Link>
        <Link to="/stories" className="text-sm text-stone-500 hover:text-emerald-800 transition-colors">Stories</Link>
        <Link to="/contact" className="text-sm text-stone-500 hover:text-emerald-800 transition-colors">Contact</Link>
      </div>
    </footer>
  );
}
