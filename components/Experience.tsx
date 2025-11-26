import React from 'react';
import { EXPERIENCES } from '../constants';
import { Briefcase, Calendar } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 bg-slate-50 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal width="100%">
          <div className="mb-20 text-center md:text-left">
            <span className="text-brand-600 font-bold tracking-wider uppercase text-sm mb-2 block">Career Path</span>
            <h2 className="text-4xl font-bold text-slate-900 mb-6">Experience</h2>
            <p className="text-lg text-slate-600 max-w-3xl font-medium">
              Proven track record at leading financial and technology firms.
            </p>
          </div>
        </ScrollReveal>

        <div className="relative space-y-8 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-slate-200">
          
          {EXPERIENCES.map((exp, idx) => (
            <ScrollReveal 
              key={exp.id} 
              delay={idx * 150} 
              width="100%" 
              className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group"
            >
              
              {/* Timeline Dot */}
              <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-brand-500 shadow-md shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 text-white">
                <Briefcase className="w-4 h-4" />
              </div>

              {/* Content Card */}
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="flex flex-col mb-4">
                  <h3 className="font-bold text-xl text-slate-900">{exp.role}</h3>
                  <span className="text-brand-600 font-semibold">{exp.company}</span>
                </div>
                
                <div className="flex items-center text-xs font-bold text-slate-400 uppercase tracking-wider mb-6">
                  <Calendar className="w-3 h-3 mr-2" />
                  {exp.period}
                </div>
                
                <ul className="space-y-3 mb-6">
                  {exp.description.slice(0, 3).map((desc, i) => (
                    <li key={i} className="text-slate-600 text-sm leading-relaxed flex items-start">
                      <span className="mr-3 mt-1.5 w-1.5 h-1.5 bg-brand-300 rounded-full flex-shrink-0"></span>
                      {desc}
                    </li>
                  ))}
                </ul>
                
                <div className="flex flex-wrap gap-2">
                  {exp.techStack.map((tech, i) => (
                    <span key={i} className="px-3 py-1 bg-slate-50 text-slate-600 text-xs font-semibold rounded-full border border-slate-100">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Experience;