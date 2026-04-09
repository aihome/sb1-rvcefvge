import { Clock, DollarSign, ShieldCheck, TrendingUp, Heart, MapPin } from 'lucide-react';

const benefits = [
  {
    icon: DollarSign,
    title: 'Competitive Pay',
    description: 'Earn above-market rates with weekly direct deposits and performance bonuses.',
  },
  {
    icon: Clock,
    title: 'Flexible Scheduling',
    description: 'Work hours that fit your life — mornings, afternoons, weekdays, or weekends.',
  },
  {
    icon: ShieldCheck,
    title: 'Fully Insured',
    description: "All team members are covered. You're protected on every job, every day.",
  },
  {
    icon: TrendingUp,
    title: 'Career Growth',
    description: 'Clear advancement paths from cleaner to team lead to supervisor roles.',
  },
  {
    icon: Heart,
    title: 'Supportive Culture',
    description: 'A team that respects, celebrates, and looks out for one another.',
  },
  {
    icon: MapPin,
    title: 'Local Jobs',
    description: 'Work close to home — we match you with clients in your neighborhood.',
  },
];

export default function WhyJoin() {
  return (
    <section id="why-join" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-teal-600 font-semibold text-sm uppercase tracking-widest mb-3">Why SparkClean</p>
            <h2 className="text-4xl font-bold text-gray-900 mb-6 leading-tight">
              More Than a Job — <br />It's a Community
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed mb-8">
              We believe the people who make homes and businesses sparkle deserve to be treated with the same care they bring to their work. That's the SparkClean promise.
            </p>
            <div className="flex items-center gap-4 p-5 bg-teal-50 border border-teal-100 rounded-xl">
              <div className="w-12 h-12 bg-teal-600 rounded-xl flex items-center justify-center flex-shrink-0">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-semibold text-gray-900 mb-0.5">No experience required</p>
                <p className="text-gray-500 text-sm">We provide full paid training for all new team members.</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {benefits.map((benefit) => (
              <div
                key={benefit.title}
                className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md hover:border-teal-100 transition-all duration-200 group"
              >
                <div className="w-10 h-10 bg-teal-50 group-hover:bg-teal-600 rounded-xl flex items-center justify-center mb-4 transition-colors duration-200">
                  <benefit.icon className="w-5 h-5 text-teal-600 group-hover:text-white transition-colors duration-200" />
                </div>
                <h3 className="font-bold text-gray-900 mb-1.5">{benefit.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
