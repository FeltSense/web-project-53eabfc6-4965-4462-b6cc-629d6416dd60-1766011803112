'use client';

import { motion } from 'framer-motion';
import { Check, Lock, Zap } from 'lucide-react';

export default function Pricing() {
  const features = [
    {
      icon: Zap,
      text: 'Exclusive early access to limited collections',
    },
    {
      icon: Check,
      text: 'VIP styling consultation (30 min session)',
    },
    {
      icon: Check,
      text: 'Free shipping on all pre-orders',
    },
    {
      icon: Check,
      text: 'Priority customer support & returns',
    },
    {
      icon: Check,
      text: '15% discount on future purchases',
    },
    {
      icon: Lock,
      text: 'Secure payment with encrypted checkout',
    },
  ];

  return (
    <section id="pricing" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16 md:mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 mb-6">
            Elevate Your Style Today
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Join our exclusive pre-order community and get first access to our most coveted pieces. Limited spots available.
          </p>
        </motion.div>

        {/* Pricing Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <div className="relative">
            {/* Gradient Border Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 rounded-3xl opacity-75 blur-xl"></div>

            {/* Card Content */}
            <div className="relative bg-white rounded-3xl p-8 md:p-12 shadow-2xl border border-slate-100">
              {/* Limited Time Badge */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-50 to-purple-50 px-4 py-2 rounded-full mb-8 border border-indigo-200"
              >
                <span className="w-2 h-2 bg-indigo-600 rounded-full animate-pulse"></span>
                <span className="text-sm font-semibold text-indigo-600">Limited Time Offer</span>
              </motion.div>

              {/* Price Section */}
              <div className="mb-8">
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-6xl md:text-7xl font-bold text-slate-900">$29</span>
                  <span className="text-xl text-slate-600">one-time</span>
                </div>
                <p className="text-slate-600 text-lg">
                  Your gateway to exclusive fashion experiences
                </p>
              </div>

              {/* Features List */}
              <div className="space-y-4 mb-10">
                {features.map((feature, index) => {
                  const Icon = feature.icon;
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 * index }}
                      viewport={{ once: true }}
                      className="flex items-start gap-4"
                    >
                      <div className="flex-shrink-0 mt-1">
                        <Icon className="w-5 h-5 text-indigo-600" />
                      </div>
                      <span className="text-slate-700 font-medium">{feature.text}</span>
                    </motion.div>
                  );
                })}
              </div>

              {/* CTA Button */}
              <motion.button
                onClick={() => (window.location.href = 'https://buy.stripe.com/test_cNicN778gcvQ2NZ3gV6Ri00')}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold rounded-xl transition-all shadow-lg hover:shadow-xl"
              >
                Pre-Order Now - $29
              </motion.button>

              {/* Trust Indicators */}
              <div className="mt-8 pt-8 border-t border-slate-100">
                <div className="flex items-center justify-center gap-6 text-sm text-slate-600">
                  <div className="flex items-center gap-2">
                    <Lock className="w-4 h-4 text-indigo-600" />
                    <span>Secure Payment</span>
                  </div>
                  <span className="text-slate-300">•</span>
                  <span>30-Day Money-Back Guarantee</span>
                </div>
              </div>

              {/* Social Proof */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                viewport={{ once: true }}
                className="mt-8 text-center"
              >
                <p className="text-slate-600 text-sm">
                  ✨ Join 2,847 fashion enthusiasts who've already secured their spot
                </p>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
