import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Education from './components/Education';
import AIChat from './components/AIChat';
import { Mail, Phone, Linkedin, MapPin } from 'lucide-react';

const App: React.FC = () => {
  return (
    <div className="min-h-screen font-sans">
      <Navbar />
      
      <main>
        <Hero />
        <Skills />
        <Experience />
        <Education />
      </main>

      <footer id="contact" className="bg-slate-900 text-slate-300 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">Let's Connect</h2>
              <p className="mb-8 text-lg text-slate-400 max-w-md">
                Interested in collaboration or have an opportunity? I'm always open to discussing Data Engineering and Cloud AI challenges.
              </p>
              
              <div className="space-y-4">
                <a href="mailto:alex.morgan@example.com" className="flex items-center gap-3 hover:text-primary-400 transition">
                  <Mail className="w-5 h-5" />
                  <span>alex.morgan@example.com</span>
                </a>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5" />
                  <span>(555) 012-3456</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5" />
                  <span>San Francisco, CA</span>
                </div>
              </div>
            </div>

            <div className="bg-slate-800 p-8 rounded-2xl border border-slate-700">
               <div className="text-center">
                  <h3 className="text-xl font-semibold text-white mb-2">Alex Morgan</h3>
                  <p className="text-primary-400 mb-6">Cloud AI Engineer</p>
                  <div className="flex justify-center gap-4">
                     <button className="bg-white/10 hover:bg-white/20 p-3 rounded-full transition">
                        <Linkedin className="w-5 h-5" />
                     </button>
                     {/* Add other social links if available */}
                  </div>
                  <p className="mt-8 text-sm text-slate-500">
                    &copy; {new Date().getFullYear()} Alex Morgan. All rights reserved.
                  </p>
               </div>
            </div>

          </div>
        </div>
      </footer>

      {/* Floating AI Chat Widget */}
      <AIChat />
    </div>
  );
};

export default App;