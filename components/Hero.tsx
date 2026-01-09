
import React from 'react';
import { ICONS } from '../constants';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
        <div className="space-y-8">
          <div className="inline-flex items-center px-3 py-1 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-400 text-xs font-semibold tracking-wider uppercase">
            AI-Driven Strategic Excellence
          </div>
          <h1 className="text-5xl lg:text-7xl font-serif leading-[1.1]">
            Wisdom through <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-500 italic">
              Applied Intelligence
            </span>
          </h1>
          <p className="text-xl text-white/60 leading-relaxed max-w-lg">
            Minerva Solutions bridges the gap between traditional corporate wisdom and the next frontier of artificial intelligence. We don't just consult; we evolve.
          </p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 pt-4">
            <button className="px-8 py-4 bg-indigo-600 rounded-full font-bold hover:bg-indigo-500 transition-all flex items-center justify-center space-x-2 group">
              <span>Explore Solutions</span>
              <span className="group-hover:translate-x-1 transition-transform">
                <ICONS.ArrowRight />
              </span>
            </button>
            <button className="px-8 py-4 glass rounded-full font-bold hover:bg-white/10 transition-all border border-white/20">
              Our Methodology
            </button>
          </div>
        </div>

        <div className="relative hidden md:block">
          <div className="relative z-10 glass p-8 rounded-3xl border border-white/20 float">
            <img 
              src="https://picsum.photos/seed/minerva/600/800" 
              alt="Strategy" 
              className="rounded-2xl grayscale hover:grayscale-0 transition-all duration-700 aspect-[4/5] object-cover"
            />
            <div className="absolute -bottom-6 -left-6 glass p-6 rounded-2xl border border-white/20">
              <div className="text-4xl font-serif text-indigo-400">98%</div>
              <div className="text-xs uppercase tracking-tighter text-white/50">Efficiency Gain</div>
            </div>
            <div className="absolute -top-6 -right-6 glass p-6 rounded-2xl border border-white/20">
              <div className="flex -space-x-3">
                {[1,2,3].map(i => (
                  <img key={i} src={`https://picsum.photos/seed/${i+10}/40/40`} className="w-10 h-10 rounded-full border-2 border-black" alt="client" />
                ))}
              </div>
              <div className="text-xs mt-2 font-medium">Trusted by Fortune 500</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
