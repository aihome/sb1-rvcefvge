import { useState } from 'react';
import { User, Phone, Mail, MapPin, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { supabase, WorkerRegistration } from '../lib/supabase';

const initialForm: WorkerRegistration = {
  name: '',
  phone: '',
  email: '',
  address: '',
};

type Status = 'idle' | 'loading' | 'success' | 'error';

export default function RegistrationForm() {
  const [form, setForm] = useState<WorkerRegistration>(initialForm);
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');

    const { error } = await supabase.from('worker_registrations').insert([form]);

    if (error) {
      if (error.code === '23505') {
        setErrorMsg('This email address is already registered. Please use a different email.');
      } else {
        setErrorMsg('Something went wrong. Please try again.');
      }
      setStatus('error');
    } else {
      setStatus('success');
      setForm(initialForm);
    }
  };

  if (status === 'success') {
    return (
      <section id="apply" className="py-24 bg-white">
        <div className="max-w-xl mx-auto px-6 text-center">
          <div className="w-20 h-20 bg-teal-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-teal-600" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Application Received!</h2>
          <p className="text-gray-500 text-lg leading-relaxed mb-8">
            Thank you for applying to join the SparkClean team! We'll review your information and reach out within 1–2 business days.
          </p>
          <button
            onClick={() => setStatus('idle')}
            className="bg-teal-600 hover:bg-teal-700 text-white font-semibold px-8 py-3 rounded-xl transition-colors"
          >
            Submit Another Application
          </button>
        </div>
      </section>
    );
  }

  return (
    <section id="apply" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-teal-600 font-semibold text-sm uppercase tracking-widest mb-3">Join the Team</p>
            <h2 className="text-4xl font-bold text-gray-900 mb-6 leading-tight">
              Ready to Start? <br />Apply in Minutes
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed mb-8">
              Fill out the form and one of our team coordinators will reach out to schedule your onboarding. No resume needed — just show up ready to work.
            </p>

            <div className="space-y-4">
              {[
                { step: '01', title: 'Submit your application', desc: 'Fill in your basic details below' },
                { step: '02', title: 'We reach out', desc: 'Hear from us within 1–2 business days' },
                { step: '03', title: 'Complete onboarding', desc: 'Quick paid training before your first job' },
                { step: '04', title: 'Start earning', desc: 'Begin working and get paid weekly' },
              ].map((item) => (
                <div key={item.step} className="flex items-start gap-4">
                  <span className="w-8 h-8 bg-teal-50 text-teal-600 font-bold text-sm rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                    {item.step}
                  </span>
                  <div>
                    <p className="font-semibold text-gray-900">{item.title}</p>
                    <p className="text-gray-500 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gray-50 rounded-3xl p-8 border border-gray-100 shadow-sm">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Your Application</h3>
            <p className="text-gray-500 text-sm mb-8">All fields are required. Your information is kept private.</p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="name">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Jane Smith"
                    className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="phone">
                  Phone Number
                </label>
                <div className="relative">
                  <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="(555) 000-0000"
                    className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="email">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="jane@example.com"
                    className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="address">
                  Home Address
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    id="address"
                    name="address"
                    type="text"
                    required
                    value={form.address}
                    onChange={handleChange}
                    placeholder="123 Main St, City, State, ZIP"
                    className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                  />
                </div>
              </div>

              {status === 'error' && (
                <div className="flex items-start gap-3 bg-red-50 border border-red-100 rounded-xl px-4 py-3">
                  <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                  <p className="text-red-700 text-sm">{errorMsg}</p>
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full bg-teal-600 hover:bg-teal-700 disabled:bg-teal-400 text-white font-semibold py-3.5 rounded-xl transition-colors flex items-center justify-center gap-2 mt-2"
              >
                {status === 'loading' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  'Submit Application'
                )}
              </button>

              <p className="text-center text-gray-400 text-xs">
                By applying, you agree to be contacted by our team. We respect your privacy.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
