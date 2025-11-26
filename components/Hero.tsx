import React from 'react';
import { Mail, ArrowRight, CheckCircle2 } from 'lucide-react';

const Hero: React.FC = () => {

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const elementId = href.replace('#', '');
    const element = document.getElementById(elementId);
    if (element) {
      const offset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <section id="about" className="relative pt-32 pb-24 lg:pt-48 lg:pb-32 overflow-hidden scroll-mt-24">
      {/* Modern Soft Gradient Background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-brand-200/40 rounded-full blur-[120px] -z-10 opacity-60" />
      <div className="absolute bottom-0 right-0 w-[800px] h-[600px] bg-accent-200/30 rounded-full blur-[120px] -z-10 opacity-40" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Content */}
          <div className="flex-1 text-center lg:text-left space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-50 text-brand-700 rounded-full text-sm font-semibold border border-brand-100 shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
              </span>
              Google Certified Data Engineer
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">
              Building the Future of <br />
              <span className="text-transparent bg-clip-text bg-meta-gradient">Cloud & AI.</span>
            </h1>
            
            <p className="text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto lg:mx-0 font-medium">
              I'm <span className="text-slate-900 font-bold">Nimish</span>, a Cloud AI Engineer with 10+ years of experience architecting scalable data ecosystems on AWS & GCP.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a 
                href="#projects"
                onClick={(e) => handleNavClick(e, '#projects')}
                className="inline-flex items-center justify-center px-8 py-4 bg-meta-gradient text-white text-base font-bold rounded-full shadow-lg shadow-brand-500/25 hover:shadow-brand-500/40 hover:-translate-y-1 transition-all duration-300"
              >
                View My Work
                <ArrowRight className="w-5 h-5 ml-2" />
              </a>
              <a 
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact')}
                className="inline-flex items-center justify-center px-8 py-4 bg-brand-50 text-brand-700 text-base font-bold rounded-full hover:bg-brand-100 transition-all duration-300"
              >
                Contact Me
              </a>
            </div>

            <div className="pt-8 flex items-center justify-center lg:justify-start gap-6 text-sm font-semibold text-slate-500">
               <div className="flex items-center gap-2">
                 <CheckCircle2 className="w-5 h-5 text-brand-500" />
                 <span>AWS Expert</span>
               </div>
               <div className="flex items-center gap-2">
                 <CheckCircle2 className="w-5 h-5 text-brand-500" />
                 <span>GenAI Native</span>
               </div>
               <div className="flex items-center gap-2">
                 <CheckCircle2 className="w-5 h-5 text-brand-500" />
                 <span>Big Data</span>
               </div>
            </div>
          </div>

          {/* Modern Dashboard Graphic */}
          <div className="flex-1 w-full max-w-lg lg:max-w-full">
            <div className="relative group perspective-1000">
              <div className="relative z-10 bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden transform transition-transform duration-500 group-hover:rotate-1 group-hover:scale-[1.02]">
                {/* Modern Header */}
                <div className="bg-slate-50/80 backdrop-blur-sm px-6 py-4 border-b border-slate-100 flex items-center gap-4">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-400"></div>
                    <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                    <div className="w-3 h-3 rounded-full bg-green-400"></div>
                  </div>
                  <div className="flex-1 text-center bg-white px-3 py-1 rounded-full text-xs font-semibold text-slate-400 shadow-sm border border-slate-100">
                    nimish-portfolio.tsx
                  </div>
                </div>
                
                {/* Code Content */}
                <div className="p-8 space-y-4 font-mono text-sm">
                  <div className="flex items-center gap-4">
                     <span className="text-slate-300">01</span>
                     <span className="text-accent-600">const</span> 
                     <span className="text-brand-600">engineer</span> 
                     <span className="text-slate-500">=</span> 
                     <span className="text-slate-800">{`{`}</span>
                  </div>
                  <div className="flex items-center gap-4 pl-8">
                     <span className="text-slate-300">02</span>
                     <span className="text-slate-600">name:</span> 
                     <span className="text-green-600">'Nimish'</span>,
                  </div>
                  <div className="flex items-center gap-4 pl-8">
                     <span className="text-slate-300">03</span>
                     <span className="text-slate-600">role:</span> 
                     <span className="text-green-600">'Cloud AI Architect'</span>,
                  </div>
                  <div className="flex items-center gap-4 pl-8">
                     <span className="text-slate-300">04</span>
                     <span className="text-slate-600">stack:</span> 
                     <span className="text-brand-600">['AWS', 'GCP', 'Gemini']</span>,
                  </div>
                   <div className="flex items-center gap-4 pl-8">
                     <span className="text-slate-300">05</span>
                     <span className="text-slate-600">status:</span> 
                     <span className="px-2 py-0.5 rounded-md bg-green-100 text-green-700 text-xs font-bold">"Open to Work"</span>
                  </div>
                  <div className="flex items-center gap-4">
                     <span className="text-slate-300">06</span>
                     <span className="text-slate-800">{`}`}</span>;
                  </div>
                  
                  <div className="mt-6 p-4 bg-brand-50 rounded-2xl border border-brand-100 flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-brand-500 animate-pulse"></div>
                    <span className="text-brand-700 font-semibold text-xs">System Status: All Systems Operational</span>
                  </div>
                </div>
              </div>
              
              {/* Blur Glow behind */}
              <div className="absolute inset-0 bg-brand-500 blur-3xl opacity-20 -z-10 translate-y-8 scale-90"></div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;