'use client';

import Image from 'next/image';
import { Heart, MessageCircle, Share2 } from 'lucide-react';

export default function SocialFeed() {
  const feedItems = [
    {
      id: 1,
      title: '@stylecurator',
      description: 'Behind the scenes of our styling sessions',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=600&fit=crop',
      likes: 2847,
      comments: 156,
    },
    {
      id: 2,
      title: 'Client Spotlight',
      description: 'Sarah wearing our silk wrap dress to gallery opening',
      image: 'https://images.unsplash.com/photo-1595777707802-221658b62e2b?w=600&h=600&fit=crop',
      likes: 3421,
      comments: 289,
    },
    {
      id: 3,
      title: 'New Arrivals',
      description: 'Just in: handcrafted leather boots from Italian artisans',
      image: 'https://images.unsplash.com/photo-1543163521-9efcc06814ee?w=600&h=600&fit=crop',
      likes: 4156,
      comments: 342,
    },
    {
      id: 4,
      title: 'Seasonal Edit',
      description: 'Our favorite transitional pieces for fall',
      image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=600&h=600&fit=crop',
      likes: 3892,
      comments: 267,
    },
  ];

  return (
    <section className="bg-slate-50 py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="mb-16 md:mb-20">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-4 font-playfair">
            Style Community
          </h2>
          <p className="text-lg text-slate-600 font-lato max-w-2xl">
            See how our clients style their curated pieces
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {feedItems.map((item) => (
            <div
              key={item.id}
              className="group rounded-2xl bg-white overflow-hidden shadow-sm border border-slate-100 hover:shadow-md hover:-translate-y-1 transition-all duration-300"
            >
              {/* Image Container */}
              <div className="relative h-80 md:h-96 overflow-hidden bg-slate-100">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />

                {/* Overlay on Hover */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-end justify-start p-4 md:p-6">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <p className="text-white text-sm font-lato line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-4 md:p-6">
                <h3 className="text-base md:text-lg font-semibold text-slate-900 mb-2 font-playfair">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 font-lato mb-4 line-clamp-2">
                  {item.description}
                </p>

                {/* Social Stats */}
                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <div className="flex items-center gap-4">
                    <button className="flex items-center gap-1.5 text-slate-600 hover:text-rose-400 transition-colors">
                      <Heart size={16} className="group-hover:fill-rose-400" />
                      <span className="text-xs text-slate-600">{item.likes.toLocaleString()}</span>
                    </button>
                    <button className="flex items-center gap-1.5 text-slate-600 hover:text-slate-900 transition-colors">
                      <MessageCircle size={16} />
                      <span className="text-xs text-slate-600">{item.comments}</span>
                    </button>
                  </div>
                  <button className="text-slate-600 hover:text-slate-900 transition-colors">
                    <Share2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 md:mt-20 text-center">
          <p className="text-slate-600 font-lato mb-6">
            Share your style with us <span className="text-rose-400 font-semibold">@stylecommunity</span>
          </p>
          <a
            href="#contact"
            className="inline-block bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-xl px-8 py-4 shadow-sm transition-all duration-300 hover:shadow-md"
          >
            Join the Community
          </a>
        </div>
      </div>
    </section>
  );
}
