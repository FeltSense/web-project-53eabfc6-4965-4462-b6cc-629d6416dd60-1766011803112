'use client';

import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

interface LookbookItem {
  title: string;
  description: string;
  image: string;
}

const lookbookItems: LookbookItem[] = [
  {
    title: 'Effortless Elegance',
    description: 'Flowing silk dress paired with delicate gold jewelry',
    image: 'https://images.unsplash.com/photo-1595777707802-221557a9b0a5?w=600&h=700&fit=crop',
  },
  {
    title: 'Modern Professional',
    description: 'Tailored blazer with contemporary accessories for the office',
    image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=600&h=800&fit=crop',
  },
  {
    title: 'Weekend Luxe',
    description: 'Cashmere sweater and artisan leather boots for casual sophistication',
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&h=750&fit=crop',
  },
  {
    title: 'Evening Romance',
    description: 'Silk slip dress with vintage-inspired jewelry for special occasions',
    image: 'https://images.unsplash.com/photo-1595777707802-221557a9b0a5?w=600&h=850&fit=crop',
  },
];

export default function Lookbook() {
  return (
    <section id="lookbook" className="bg-slate-50 py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="mb-16 md:mb-24">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 mb-4" style={{ fontFamily: 'Playfair Display' }}>
            Style Inspiration
          </h2>
          <p className="text-lg md:text-xl text-slate-600 font-normal" style={{ fontFamily: 'Lato' }}>
            Complete looks styled by our fashion experts
          </p>
        </div>

        {/* Masonry Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          {lookbookItems.map((item, index) => (
            <div
              key={index}
              className="break-inside-avoid group cursor-pointer"
            >
              {/* Image Container */}
              <div className="relative overflow-hidden rounded-2xl mb-6 bg-white shadow-sm border border-slate-100 group-hover:shadow-md transition-all duration-300">
                <div className="relative h-[500px] md:h-[550px] lg:h-[600px]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>

                {/* Overlay on Hover */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 rounded-2xl" />
              </div>

              {/* Content */}
              <div className="px-1">
                <h3
                  className="text-xl md:text-2xl font-semibold text-slate-900 mb-2 group-hover:text-rose-400 transition-colors duration-300"
                  style={{ fontFamily: 'Playfair Display' }}
                >
                  {item.title}
                </h3>
                <p className="text-slate-600 font-normal mb-4" style={{ fontFamily: 'Lato' }}>
                  {item.description}
                </p>

                {/* View Look Link */}
                <div className="flex items-center gap-2 text-slate-900 font-semibold group-hover:text-rose-400 transition-colors duration-300">
                  <span style={{ fontFamily: 'Lato' }}>View Look</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-20 md:mt-28 text-center">
          <p className="text-slate-600 mb-8 text-lg" style={{ fontFamily: 'Lato' }}>
            Ready to explore more curated collections?
          </p>
          <a
            href="#contact"
            className="inline-block bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-xl px-8 py-4 shadow-sm transition-all duration-300 hover:shadow-md"
            style={{ fontFamily: 'Lato' }}
          >
            Get Personalized Styling
          </a>
        </div>
      </div>
    </section>
  );
}