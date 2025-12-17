'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50 overflow-hidden">
      {/* Subtle marble texture overlay */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(0,0,0,0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(0,0,0,0.05),transparent_50%)]" />
      </div>

      {/* Refined accent elements */}
      <motion.div
        className="absolute top-20 right-0 w-96 h-96 rounded-full bg-gradient-to-br from-rose-100 to-rose-50 opacity-30 blur-3xl"
        animate={{ y: [0, 30, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -bottom-32 left-10 w-80 h-80 rounded-full bg-gradient-to-tr from-slate-100 to-slate-50 opacity-40 blur-3xl"
        animate={{ y: [0, -30, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Main content container */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 h-screen flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center w-full">
          {/* Left column - Text content */}
          <motion.div
            className="flex flex-col justify-center"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Overline */}
            <motion.div variants={itemVariants} className="mb-8">
              <span className="inline-block text-sm font-semibold tracking-widest text-rose-400 uppercase">
                Handpicked Elegance
              </span>
              <div className="w-12 h-1 bg-rose-400 mt-3 rounded-full" />
            </motion.div>

            {/* Main headline */}
            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-slate-900 leading-[1.1] mb-6"
            >
              Curated Fashion for the Discerning Woman
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              variants={itemVariants}
              className="text-lg md:text-xl text-slate-600 font-normal leading-relaxed mb-10 max-w-lg"
            >
              Discover our handpicked collection of contemporary pieces curated to elevate your personal style. Each item selected for its quality, craftsmanship, and timeless appeal.
            </motion.p>

            {/* Trust element */}
            <motion.div variants={itemVariants} className="flex items-center gap-2 mb-12">
              <div className="flex -space-x-2">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full bg-gradient-to-br from-slate-200 to-slate-300 border-2 border-white flex items-center justify-center text-xs font-semibold text-slate-600"
                  >
                    {i}
                  </div>
                ))}
              </div>
              <p className="text-sm text-slate-600 font-medium">
                Trusted by <span className="font-semibold text-slate-900">2,500+</span> style-conscious customers
              </p>
            </motion.div>

            {/* CTAs */}
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4">
              <Link
                href="#contact"
                className="inline-flex items-center justify-center bg-slate-900 hover:bg-slate-900 text-white font-semibold rounded-xl px-8 py-4 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 text-base"
              >
                Shop Collection
              </Link>
              <Link
                href="#testimonials"
                className="inline-flex items-center justify-center bg-white border-2 border-slate-900 text-slate-900 font-semibold rounded-xl px-8 py-4 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 text-base hover:bg-slate-50"
              >
                Book Consultation
              </Link>
            </motion.div>

            {/* Bottom stat */}
            <motion.div
              variants={itemVariants}
              className="mt-16 pt-12 border-t border-slate-200 flex gap-12"
            >
              <div>
                <p className="text-3xl md:text-4xl font-bold text-slate-900">500+</p>
                <p className="text-sm text-slate-600 font-medium mt-2">Premium pieces curated</p>
              </div>
              <div>
                <p className="text-3xl md:text-4xl font-bold text-slate-900">98%</p>
                <p className="text-sm text-slate-600 font-medium mt-2">Customer satisfaction rate</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right column - Image */}
          <motion.div
            className="hidden lg:flex justify-center items-center relative"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
          >
            <div className="relative w-full aspect-square max-w-md">
              {/* Image frame with subtle shadow */}
              <div className="absolute inset-0 bg-white rounded-2xl shadow-lg overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=600&fit=crop"
                  alt="Curated Fashion Collection"
                  fill
                  className="object-cover"
                  priority
                />
              </div>

              {/* Decorative accent card - top right */}
              <motion.div
                className="absolute -top-8 -right-8 bg-white rounded-2xl p-6 shadow-lg max-w-xs z-20"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <p className="text-sm font-semibold text-slate-900">New Collection</p>
                <p className="text-xs text-slate-600 mt-1">Spring 2024 arrivals</p>
                <div className="mt-3 flex gap-2">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="w-2 h-2 rounded-full bg-rose-400"
                    />
                  ))}
                </div>
              </motion.div>

              {/* Decorative accent card - bottom left */}
              <motion.div
                className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-4 shadow-lg max-w-xs z-20"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-rose-100 to-rose-50 flex items-center justify-center">
                    <span className="text-lg">✓</span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">Verified Quality</p>
                    <p className="text-xs text-slate-600">Authentic luxury pieces</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="flex flex-col items-center gap-2">
          <p className="text-xs text-slate-600 font-medium uppercase tracking-widest">Scroll to explore</p>
          <svg
            className="w-5 h-5 text-slate-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </motion.div>
    </section>
  );
}
