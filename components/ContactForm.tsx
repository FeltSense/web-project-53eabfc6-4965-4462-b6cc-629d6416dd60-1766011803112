'use client';

import { useState } from 'react';
import { Check } from 'lucide-react';

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const formData = new FormData(e.currentTarget);
    try {
      const response = await fetch('https://deep-api-server-2moiw.kinsta.app/api/form_submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          form_id: 'contact_form',
          form_data: {
            name: formData.get('name'),
            email: formData.get('email'),
            phone: formData.get('phone') || '',
          },
          project_id: '53eabfc6-4965-4462-b6cc-629d6416dd60',
          founder_id: '',
          submitted_at: new Date().toISOString(),
        }),
      });
      
      // Always show success (optimistic UI)
      localStorage.setItem('form_submitted', 'true');
      setSubmitted(true);
      (e.target as HTMLFormElement).reset();
      
      if (!response.ok) {
        console.error('Form submission may have failed:', response.status);
      }
    } catch (error) {
      // Still show success, log error internally
      localStorage.setItem('form_submitted', 'true');
      setSubmitted(true);
      console.error('Form submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-slate-900">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Info */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white">
                Let's Connect
              </h2>
              <p className="text-lg text-slate-300 leading-relaxed">
                Have questions about our curated collections? Want styling advice? We'd love to hear from you. Reach out and let's start a conversation about fashion that speaks to you.
              </p>
            </div>

            <div className="space-y-6 pt-4">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-indigo-600/20">
                    <span className="text-indigo-400">✉</span>
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white">Email</h3>
                  <p className="mt-1 text-slate-400">hello@curatedfashion.com</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-indigo-600/20">
                    <span className="text-indigo-400">📍</span>
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white">Visit Us</h3>
                  <p className="mt-1 text-slate-400">123 Fashion District, New York, NY 10018</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-indigo-600/20">
                    <span className="text-indigo-400">📞</span>
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white">Call</h3>
                  <p className="mt-1 text-slate-400">+1 (212) 555-0123</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="lg:pl-8">
            {submitted ? (
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 md:p-12 text-center">
                <div className="flex justify-center mb-6">
                  <div className="h-16 w-16 bg-green-100 rounded-full flex items-center justify-center">
                    <Check className="w-8 h-8 text-green-600" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">
                  Message Received
                </h3>
                <p className="text-slate-600 mb-8">
                  Thank you for reaching out! We'll be in touch within 24 hours. Get ready to discover your next fashion obsession.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="text-indigo-600 font-semibold hover:text-indigo-700 transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name Field */}
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-white mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    placeholder="Your name"
                    className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition-all"
                  />
                </div>

                {/* Email Field */}
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-white mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition-all"
                  />
                </div>

                {/* Phone Field */}
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-white mb-2">
                    Phone Number <span className="text-slate-400">(Optional)</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    placeholder="+1 (555) 000-0000"
                    className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition-all"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-500 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-300 shadow-sm hover:shadow-md disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                      Sending...
                    </span>
                  ) : (
                    'Send Message'
                  )}
                </button>

                <p className="text-xs text-slate-400 text-center">
                  We respect your privacy. Your information is secure with us.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
