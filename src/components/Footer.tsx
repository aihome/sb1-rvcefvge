import { Sparkles, Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-teal-600 rounded-lg flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="text-xl font-bold text-white">SparkClean</span>
            </div>
            <p className="text-sm leading-relaxed max-w-sm mb-6">
              Delivering exceptional cleaning services since 2012. We're proud to be trusted by thousands of homes and businesses — and we're always looking for dedicated people to grow with us.
            </p>
            <a
              href="#apply"
              className="inline-block bg-teal-600 hover:bg-teal-500 text-white text-sm font-semibold px-6 py-3 rounded-xl transition-colors"
            >
              Join Our Team
            </a>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-5">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              {['Services', 'Why Join Us', 'Apply Now', 'About Us', 'Contact'].map((link) => (
                <li key={link}>
                  <a href="#" className="hover:text-teal-400 transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

         
        </div>
      </div>
    </footer>
  );
}
