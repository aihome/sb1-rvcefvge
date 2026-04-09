import { Star, Users, Award } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gray-50">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/4440608/pexels-photo-4440608.jpeg?auto=compress&cs=tinysrgb&w=1600)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/85 via-gray-900/60 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 w-full">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-teal-500/20 border border-teal-400/30 rounded-full px-4 py-1.5 mb-6">
            <span className="w-2 h-2 bg-teal-400 rounded-full animate-pulse" />
            <span className="text-teal-300 text-sm font-medium">Hiring Across All South Florida</span>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight mb-6">
            Start a Job <br />
            <span className="text-teal-400">You're Proud Of</span>
          </h1>

          <p className="text-lg text-gray-300 leading-relaxed mb-10 max-w-xl">
            Join the SparkClean family and enjoy flexible hours, competitive pay, and a team that truly values your work. We make homes shine — and we take care of our people. "Hablamos Español."
          </p>

          <div className="flex flex-wrap gap-4 mb-14">
            <a
              href="#apply"
              className="bg-teal-600 hover:bg-teal-500 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-teal-500/25 hover:-translate-y-0.5"
            >
              Apply Now — It's Free
            </a>
            <a
              href="#why-join"
              className="bg-white/10 hover:bg-white/20 text-white font-semibold px-8 py-4 rounded-xl border border-white/20 transition-all duration-200 backdrop-blur-sm"
            >
              Learn More
            </a>
          </div>

          <div className="flex flex-wrap gap-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-teal-500/20 border border-teal-400/20 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-teal-400" />
              </div>
              <div>
                <p className="text-white font-bold text-lg leading-none">500+</p>
                <p className="text-gray-400 text-sm">Team Members</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-teal-500/20 border border-teal-400/20 rounded-lg flex items-center justify-center">
                <Star className="w-5 h-5 text-teal-400" />
              </div>
              <div>
                <p className="text-white font-bold text-lg leading-none">4.9/5</p>
                <p className="text-gray-400 text-sm">Employee Rating</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-teal-500/20 border border-teal-400/20 rounded-lg flex items-center justify-center">
                <Award className="w-5 h-5 text-teal-400" />
              </div>
              <div>
                <p className="text-white font-bold text-lg leading-none">12 Yrs</p>
                <p className="text-gray-400 text-sm">In Business</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
