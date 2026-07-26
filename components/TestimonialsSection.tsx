import React from 'react';
import { Star, MessageSquare, CheckCircle2 } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const reviews = [
    {
      id: 't1',
      name: 'CYBER_HUNTER_99',
      role: 'RANK #1 ARENA LEADER',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
      comment:
        'The immersion in Cyber of X is on a completely different level. Zero lag during 100v100 guild raids, and spatial audio makes tactical combat insane!',
      rating: 5,
      guild: 'NEON RUNNERS',
    },
    {
      id: 't2',
      name: 'VALKYRIE_NEURAL',
      role: 'VIRTUAL ARCHITECT',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
      comment:
        'Building Sector-7 estates and monetizing custom avatar gear in the marketplace has been a game changer. The economy is smooth and instant.',
      rating: 5,
      guild: 'MATRIX BUILDERS',
    },
    {
      id: 't3',
      name: 'ZERO_COOL',
      role: 'METAVEERSE STREAMER',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=200&auto=format&fit=crop',
      comment:
        'I stream Cyber of X in 4K VR every night to 50k viewers. The graphics engine literally looks like a live action sci-fi film.',
      rating: 5,
      guild: 'CYBER BROADCAST',
    },
  ];

  return (
    <section className="relative py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto select-none">
      {/* Section Header */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center space-x-2 text-red-500 mb-2">
          <MessageSquare className="w-4 h-4" />
          <span className="font-tech-mono text-xs tracking-[0.3em] uppercase">
            NEURAL FEEDBACK
          </span>
        </div>
        <h2 className="font-orbitron font-extrabold text-2xl sm:text-4xl text-white tracking-wide">
          WHAT CYBER CITIZENS SAY
        </h2>
        <p className="font-chakra text-xs sm:text-sm text-gray-400 max-w-lg mx-auto mt-2">
          Real reviews from verified metaverse explorers, esports champions, and digital creators.
        </p>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {reviews.map((rev) => (
          <div
            key={rev.id}
            className="relative bg-[#08080f]/90 border border-red-900/30 hover:border-red-500/70 p-6 rounded-2xl flex flex-col justify-between shadow-[0_0_20px_rgba(0,0,0,0.8)] transition-all duration-300 hover:-translate-y-1 group"
          >
            {/* Top Stars & Guild Badge */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-1">
                {[...Array(rev.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-red-500 text-red-500 shadow-[0_0_8px_#ff003c]"
                  />
                ))}
              </div>

              <span className="text-[9px] font-tech-mono text-red-400 bg-red-950/40 border border-red-900/40 px-2 py-0.5 rounded tracking-wider uppercase">
                {rev.guild}
              </span>
            </div>

            {/* Comment */}
            <p className="font-chakra text-xs sm:text-sm text-gray-300 italic leading-relaxed mb-6">
              "{rev.comment}"
            </p>

            {/* Author Row */}
            <div className="flex items-center space-x-3 pt-4 border-t border-red-900/20">
              <img
                src={rev.avatar}
                alt={rev.name}
                className="w-10 h-10 rounded-full object-cover border border-red-500/60 shadow-[0_0_10px_rgba(255,0,60,0.4)]"
              />
              <div>
                <div className="flex items-center space-x-1">
                  <span className="font-orbitron font-bold text-xs text-white group-hover:text-red-400 transition-colors">
                    {rev.name}
                  </span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-red-500 fill-red-500/20" />
                </div>
                <span className="text-[10px] font-tech-mono text-gray-500 uppercase tracking-wider block">
                  {rev.role}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
