import { Sparkles } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-teal-600 rounded-lg flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <span className="text-xl font-bold text-gray-900 tracking-tight">SparkClean</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <a href="#services" className="text-sm text-gray-600 hover:text-teal-600 transition-colors font-medium">Services</a>
          <a href="#why-join" className="text-sm text-gray-600 hover:text-teal-600 transition-colors font-medium">Why Join</a>
          <a href="#apply" className="text-sm text-gray-600 hover:text-teal-600 transition-colors font-medium">Apply Now</a>
        </div>
        <a
          href="#apply"
          className="bg-teal-600 text-white text-sm font-semibold px-5 py-2.5 rounded-lg hover:bg-teal-700 transition-colors"
        >
          Join Our Team
        </a>
      </div>
    </nav>
  );
}
