import { Home, Building2, Sparkles, Wind } from 'lucide-react';

const services = [
  {
    icon: Home,
    title: 'Residential Cleaning',
    description: 'Thorough top-to-bottom home cleaning for families who deserve a spotless living space.',
    image: 'https://images.pexels.com/photos/3665354/pexels-photo-3665354.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    icon: Building2,
    title: 'Commercial Cleaning',
    description: 'Professional office and business cleaning services that keep workplaces productive.',
    image: 'https://images.pexels.com/photos/35203642/pexels-photo-35203642.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    icon: Sparkles,
    title: 'Deep Cleaning',
    description: 'Intensive detail-oriented cleaning for move-ins, move-outs, or seasonal refreshes.',
    image: 'https://images.pexels.com/photos/9462638/pexels-photo-9462638.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    icon: Wind,
    title: 'Post-Construction',
    description: 'Specialized clean-up after renovations to remove dust, debris, and construction residue.',
    image: 'https://images.pexels.com/photos/36121791/pexels-photo-36121791.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-teal-600 font-semibold text-sm uppercase tracking-widest mb-3">What We Do</p>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Services You'll Be Part Of</h2>
          <p className="text-gray-500 max-w-xl mx-auto text-lg leading-relaxed">
            From cozy homes to busy offices, our team delivers exceptional results every single day.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="group relative rounded-2xl overflow-hidden cursor-default shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="h-52 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <div className="flex items-center gap-2 mb-2">
                  <service.icon className="w-4 h-4 text-teal-400" />
                  <h3 className="text-white font-bold text-base">{service.title}</h3>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
