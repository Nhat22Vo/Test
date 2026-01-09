
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServicesSection from './components/ServicesSection';
import AIConsultant from './components/AIConsultant';

const App: React.FC = () => {
  return (
    <div className="relative">
      <Navbar />
      
      <main>
        <Hero />
        
        {/* Statistics Section */}
        <section className="py-20 border-y border-white/5 bg-[#050505]">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { label: 'Partnerships', val: '250+' },
                { label: 'Revenue Growth', val: '42%' },
                { label: 'AI Models Deployed', val: '1.2k' },
                { label: 'Markets Covered', val: '14' }
              ].map((stat, i) => (
                <div key={i} className="text-center group">
                  <div className="text-4xl lg:text-5xl font-serif text-white mb-2 group-hover:text-indigo-500 transition-colors">{stat.val}</div>
                  <div className="text-[10px] uppercase tracking-[0.2em] text-white/40">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ServicesSection />

        {/* Methodology Section */}
        <section id="methodology" className="py-24 relative">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-16">
            <div className="flex-1 space-y-8">
              <h2 className="text-sm uppercase tracking-[0.3em] text-indigo-500 font-bold">Methodology</h2>
              <h3 className="text-4xl lg:text-6xl font-serif">A Synergetic <br /> Framework.</h3>
              <p className="text-white/50 text-lg leading-relaxed">
                We combine human intuition with algorithmic precision. Our proprietary framework, <b>Minerva Core</b>, integrates recursive search-grounded learning with strategic long-term planning.
              </p>
              <ul className="space-y-6">
                {[
                  'Deep Context Retrieval & Synthesis',
                  'Strategic Alignment Assessment',
                  'Autonomous Execution Modules',
                  'Predictive Risk Mitigation'
                ].map((item, i) => (
                  <li key={i} className="flex items-center space-x-4">
                    <div className="w-6 h-6 rounded-full bg-indigo-600/20 flex items-center justify-center text-indigo-500">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="font-medium text-white/80">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex-1 relative">
               <div className="aspect-square glass rounded-[3rem] border border-white/10 overflow-hidden group">
                  <img src="https://picsum.photos/seed/abstract-1/800/800" className="w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000 scale-110 group-hover:scale-100" alt="Abstract Strategy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
               </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-20 bg-[#030303] border-t border-white/5">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-16">
              <div className="col-span-2 space-y-6">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-indigo-600 rounded flex items-center justify-center font-bold">M</div>
                  <span className="font-serif text-2xl tracking-tight">Minerva</span>
                </div>
                <p className="text-white/40 max-w-sm">
                  Redefining the boundaries of business through ethical, powerful, and search-grounded artificial intelligence.
                </p>
              </div>
              <div className="space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-widest text-indigo-500">Links</h4>
                <ul className="space-y-2 text-sm text-white/50">
                  <li className="hover:text-white cursor-pointer transition-colors">Career</li>
                  <li className="hover:text-white cursor-pointer transition-colors">Terms</li>
                  <li className="hover:text-white cursor-pointer transition-colors">Privacy</li>
                </ul>
              </div>
              <div className="space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-widest text-indigo-500">Newsletter</h4>
                <div className="flex">
                  <input type="text" placeholder="Your email" className="bg-white/5 border border-white/10 rounded-l-lg px-4 py-2 w-full focus:outline-none focus:border-indigo-500 transition-colors" />
                  <button className="bg-indigo-600 px-4 py-2 rounded-r-lg font-bold">Join</button>
                </div>
              </div>
            </div>
            <div className="text-center pt-8 border-t border-white/5 text-[10px] uppercase tracking-widest text-white/20">
              © 2025 Minerva Solutions Global. All rights reserved.
            </div>
          </div>
        </footer>
      </main>

      <AIConsultant />
    </div>
  );
};

export default App;
