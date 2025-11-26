import React from 'react';
import { EDUCATION } from '../constants';
import { GraduationCap } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const Education: React.FC = () => {
  return (
    <section id="education" className="py-24 bg-slate-50 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row gap-16">
          
          <div className="md:w-1/3">
            <ScrollReveal width="100%">
              <span className="text-brand-600 font-bold tracking-wider uppercase text-sm mb-2 block">Academic</span>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">Education</h2>
              <p className="text-slate-600 leading-relaxed font-medium">
                Strong foundation in Electronics combined with advanced studies in IT Management.
              </p>
            </ScrollReveal>
          </div>

          <div className="md:w-2/3 space-y-4">
            {EDUCATION.map((edu, idx) => (
              <ScrollReveal key={idx} width="100%" delay={idx * 150}>
                <div className="flex gap-6 p-6 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300">
                  <div className="w-12 h-12 bg-brand-50 rounded-xl flex items-center justify-center text-brand-600 shrink-0">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">{edu.degree}</h3>
                    <p className="text-slate-600 font-medium">{edu.school}</p>
                    <p className="text-sm text-slate-400 mt-1 font-semibold">{edu.year}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Education;