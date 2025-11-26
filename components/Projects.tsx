import React from 'react';
import { PROJECTS } from '../constants';
import { ArrowUpRight, BrainCircuit, Cloud, FileSearch, Activity, Folder } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const Projects: React.FC = () => {
  
  const getProjectIcon = (title: string) => {
    if (title.includes("AI") || title.includes("RAG")) return <BrainCircuit className="w-7 h-7" />;
    if (title.includes("Document")) return <FileSearch className="w-7 h-7" />;
    if (title.includes("Migration") || title.includes("Data Lake")) return <Cloud className="w-7 h-7" />;
    if (title.includes("Streaming") || title.includes("Analytics")) return <Activity className="w-7 h-7" />;
    return <Folder className="w-7 h-7" />;
  };

  return (
    <section id="projects" className="py-24 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal width="100%">
          <div className="text-center mb-16">
            <span className="text-brand-600 font-bold tracking-wider uppercase text-sm mb-2 block">Portfolio</span>
            <h2 className="text-4xl font-bold text-slate-900 mb-6">Featured Projects</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto font-medium">
              Real-world implementations of GenAI and Data Architecture.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROJECTS.map((project, idx) => (
            <ScrollReveal key={idx} delay={idx * 150} width="100%">
              <div className="group bg-white p-8 rounded-3xl border border-slate-100 shadow-lg shadow-slate-200/50 hover:shadow-2xl hover:shadow-brand-500/10 hover:-translate-y-2 transition-all duration-300 h-full flex flex-col relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-50 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-brand-100 transition-colors"></div>
                
                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex items-start justify-between mb-8">
                    <div className="p-3 bg-brand-50 rounded-2xl text-brand-600 group-hover:bg-brand-600 group-hover:text-white transition-all duration-300 shadow-sm">
                      {getProjectIcon(project.title)}
                    </div>
                    <div className="p-2 rounded-full hover:bg-slate-50 text-slate-400 group-hover:text-brand-600 transition-colors">
                       <ArrowUpRight className="w-5 h-5" />
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">
                    {project.title}
                  </h3>
                  
                  <p className="text-slate-600 leading-relaxed mb-8 font-medium">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.tags.map((tag, tIdx) => (
                      <span key={tIdx} className="px-3 py-1 bg-slate-50 text-slate-600 text-xs font-bold rounded-full border border-slate-100 group-hover:border-brand-200 group-hover:bg-brand-50 group-hover:text-brand-700 transition-colors">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;