'use client';

import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

export default function Collections() {
  const collections = [
    {
      title: "Women's Ready-to-Wear",
      description: "Contemporary dresses, separates, and statement pieces",
      image: "https://images.unsplash.com/photo-1595777712802-8d8f1b1d8c6c?w=800&h=600&fit=crop",
      price: "from $180",
    },
    {
      title: "Designer Accessories",
      description: "Handcrafted jewelry, scarves, and luxury finishing touches",
      image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&h=600&fit=crop",
      price: "from $45",
    },
    {
      title: "Artisan Shoes",
      description: "Italian leather boots, heels, and comfortable luxury flats",
      image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&h=600&fit=crop",
      price: "from $295",
    },
    {
      title: "Luxury Handbags",
      description: "Statement bags and everyday essentials from independent makers",
      image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&h=600&fit=crop",
      price: "from $220",
    },
  ];

  return (
    <section id="collections" className="py-24 md:py-32 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="mb-16 md:mb-20">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-4 font-playfair">
            Current Collections
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl font-lato">
            Thoughtfully curated pieces from our favorite designers this season
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {collections.map((collection, index) => (
            <div
              key={index}
              className="group cursor-pointer"
            >
              {/* Image Container */}
              <div className="relative overflow-hidden rounded-2xl bg-slate-100 mb-6 aspect-square">
                <Image
                  src={collection.image}
                  alt={collection.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Overlay on Hover */}
                <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/20 transition-colors duration-300" />
              </div>

              {/* Content */}
              <div className="space-y-3">
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-2 font-playfair group-hover:text-rose-400 transition-colors duration-300">
                    {collection.title}
                  </h3>
                  <p className="text-sm text-slate-600 font-lato leading-relaxed">
                    {collection.description}
                  </p>
                </div>

                {/* Price & Arrow */}
                <div className="flex items-center justify-between pt-2">
                  <span className="text-sm font-semibold text-slate-900 font-lato">
                    {collection.price}
                  </span>
                  <ArrowRight className="w-4 h-4 text-slate-900 group-hover:text-rose-400 group-hover:translate-x-1 transition-all duration-300" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="mt-16 md:mt-20 flex justify-center">
          <a
            href="#contact"
            className="bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-xl px-8 py-4 shadow-sm transition-all duration-300 hover:shadow-md inline-flex items-center gap-2 group font-lato"
          >
            Explore All Collections
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
          </a>
        </div>
      </div>
    </section>
  );
}