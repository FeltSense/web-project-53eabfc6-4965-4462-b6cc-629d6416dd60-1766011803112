'use client';

import Image from 'next/image';

export default function BrandStory() {
  const items = [
    {
      title: 'Ethical Sourcing',
      description: 'We partner with designers who prioritize fair labor practices and sustainable materials',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=600&fit=crop',
    },
    {
      title: 'Personal Styling',
      description: 'Our experts help you build a wardrobe that reflects your unique personality and lifestyle',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=600&fit=crop',
    },
    {
      title: 'Quality Over Quantity',
      description: 'Each piece is selected for its exceptional quality, versatility, and enduring appeal',
      image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=600&h=600&fit=crop',
    },
  ];

  return (
    <section id="brand-story" className="py-24 md:py-32 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 md:mb-20">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-4 font-['Playfair_Display']">
            Our Curation Philosophy
          </h2>
          <p className="text-lg md:text-xl text-slate-600 font-['Lato'] leading-relaxed">
            Every piece tells a story of craftsmanship, sustainability, and timeless style
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {items.map((item, index) => (
            <div
              key={index}
              className="group rounded-2xl bg-white shadow-sm border border-slate-100 overflow-hidden hover:shadow-md hover:-translate-y-1 transition-all duration-300"
            >
              {/* Image Container */}
              <div className="relative h-64 md:h-72 overflow-hidden bg-slate-100">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-8 md:p-10">
                <h3 className="text-xl md:text-2xl font-semibold text-slate-900 mb-3 font-['Playfair_Display']">
                  {item.title}
                </h3>
                <p className="text-slate-600 font-['Lato'] leading-relaxed">
                  {item.description}
                </p>

                {/* Accent Line */}
                <div className="mt-6 h-1 w-12 bg-rose-400 group-hover:w-16 transition-all duration-300" />
              </div>
            </div>
          ))}
        </div>

        {/* Closing Statement */}
        <div className="mt-16 md:mt-20 text-center">
          <p className="text-slate-600 font-['Lato'] text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            We believe in building lasting relationships with our customers through transparency, quality, and genuine care for both people and planet.
          </p>
        </div>
      </div>
    </section>
  );
}