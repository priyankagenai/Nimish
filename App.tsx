import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Education from './components/Education';
import AIChat from './components/AIChat';
import { Mail, Phone, Linkedin, MapPin, Github } from 'lucide-react';

const App: React.FC = () => {
  return (
    <div className="min-h-screen font-sans bg-slate-50">
      <Navbar />
      
      <main>
        <Hero />
        <Skills />
        <Experience />
        <Projects />
        <Education />
      </main>

      <footer id="contact" className="bg-white border-t border-slate-100 py-16 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">Let's Connect</h2>
              <p className="mb-8 text-lg text-slate-600 max-w-md">
                Always open to discussing new opportunities in Cloud Architecture and Generative AI.
              </p>
              
              <div className="space-y-4">
                <button className="flex items-center gap-3 text-slate-600 hover:text-brand-600 transition-colors w-full text-left font-medium">
                  <div className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center text-brand-600">
                    <Mail className="w-5 h-5" />
                  </div>
                  <span>nimish@example.com</span>
                </button>
                <button className="flex items-center gap-3 text-slate-600 hover:text-brand-600 transition-colors cursor-pointer w-full text-left font-medium">
                   <div className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center text-brand-600">
                    <Phone className="w-5 h-5" />
                   </div>
                  <span>(555) 012-3456</span>
                </button>
                <div className="flex items-center gap-3 text-slate-600 font-medium">
                   <div className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center text-brand-600">
                    <MapPin className="w-5 h-5" />
                   </div>
                  <span>San Francisco, CA</span>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
               <div className="text-center">
                  <h3 className="text-xl font-bold text-slate-900 mb-1">Nimish</h3>
                  <p className="text-brand-600 font-medium mb-6">Cloud AI Engineer</p>
                  <div className="flex justify-center gap-4">
                     <button className="bg-white p-3 rounded-full shadow-sm hover:shadow-md hover:text-brand-600 transition-all text-slate-500 border border-slate-100" aria-label="LinkedIn">
                        <Linkedin className="w-5 h-5" />
                     </button>
                     <button className="bg-white p-3 rounded-full shadow-sm hover:shadow-md hover:text-brand-600 transition-all text-slate-500 border border-slate-100" aria-label="GitHub">
                        <Github className="w-5 h-5" />
                     </button>
                  </div>
                  <p className="mt-8 text-sm text-slate-400 font-medium">
                    &copy; {new Date().getFullYear()} Nimish. All rights reserved.
                  </p>
               </div>
            </div>

          </div>
        </div>
      </footer>

      <AIChat />
    </div>
  );
};

export default App;