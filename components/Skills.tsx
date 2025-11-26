import React from 'react';
import { SKILL_CATEGORIES } from '../constants';
import { Brain, Cloud, Database, Code, CheckCircle } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const iconMap: Record<string, React.ReactNode> = {
  'Brain': <Brain className="w-6 h-6" />,
  'Cloud': <Cloud className="w-6 h-6" />,
  'Database': <Database className="w-6 h-6" />,
  'Code': <Code className="w-6 h-6" />,
};

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal width="100%">
          <div className="text-center mb-16">
            <span className="text-brand-600 font-bold tracking-wider uppercase text-sm mb-2 block">My Stack</span>
            <h2 className="text-4xl font-bold text-slate-900 mb-6">Technical Expertise</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto font-medium">
              A robust toolkit designed for scalability, performance, and intelligent automation.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SKILL_CATEGORIES.map((category, idx) => (
            <ScrollReveal key={idx} delay={idx * 100} width="100%">
              <div className="h-full bg-white rounded-3xl p-8 border border-slate-100 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-brand-500/10 hover:-translate-y-1 transition-all duration-300">
                <div className="w-14 h-14 bg-brand-50 rounded-2xl flex items-center justify-center text-brand-600 mb-6 shadow-sm">
                  {iconMap[category.icon]}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">{category.category}</h3>
                <ul className="space-y-3">
                  {category.skills.map((skill, sIdx) => (
                    <li key={sIdx} className="flex items-center text-slate-600 font-medium text-sm">
                      <div className="w-1.5 h-1.5 bg-brand-400 rounded-full mr-3 flex-shrink-0" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Certifications Banner */}
        <ScrollReveal width="100%" delay={300}>
          <div className="mt-20 bg-meta-gradient rounded-3xl p-10 text-white shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-16 -mt-16" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent-500/20 rounded-full blur-3xl -ml-16 -mb-16" />
            
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="flex items-center gap-6">
                <div className="bg-white/20 p-4 rounded-2xl backdrop-blur-sm">
                  <Cloud className="w-10 h-10 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-1">Google Cloud Certified</h3>
                  <p className="text-blue-100 font-medium">Professional Data Engineer</p>
                </div>
              </div>
              <div className="flex items-center gap-2 bg-white text-brand-700 px-6 py-3 rounded-full font-bold shadow-lg">
                <CheckCircle className="w-5 h-5" />
                <span>Verified Active</span>
              </div>
            </div>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
};

export default Skills;