import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Briefcase, GraduationCap, Award, Calendar } from 'lucide-react';
import { ExperienceItem } from '../store/portfolioStore';

const iconMap = { work: Briefcase, education: GraduationCap, achievement: Award };
const colorMap = { work: 'from-primary-500 to-accent-500', education: 'from-neon-green to-emerald-500', achievement: 'from-amber-400 to-orange-500' };

interface Props { data: ExperienceItem[]; }

export default function Experience({ data }: Props) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section id="experience" className="relative py-24 md:py-32">
      <div className="absolute inset-0 bg-dots opacity-10" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon-purple/20 to-transparent" />

      <div ref={ref} className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full glass text-xs font-mono text-neon-purple tracking-wider uppercase mb-4">Journey</span>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white">Experience & <span className="text-gradient-warm">Education</span></h2>
          <p className="mt-4 text-slate-400 max-w-2xl mx-auto">My professional journey and the milestones that shaped my career</p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary-500/50 via-accent-500/50 to-neon-purple/50 md:-translate-x-px" />
          <div className="space-y-12">
            {data.map((item, i) => {
              const Icon = iconMap[item.type];
              const isLeft = i % 2 === 0;
              return (
                <motion.div key={item.id} initial={{ opacity: 0, x: isLeft ? -50 : 50 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: i * 0.15 }} className={`relative flex items-start gap-8 ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'} flex-row`}>
                  <div className={`flex-1 ml-12 md:ml-0 ${isLeft ? 'md:text-right' : 'md:text-left'}`}>
                    <div className="p-6 rounded-2xl glass hover:bg-white/5 transition-all group">
                      <div className={`flex items-center gap-2 mb-3 ${isLeft ? 'md:justify-end' : ''}`}>
                        <Calendar className="w-3.5 h-3.5 text-slate-500" /><span className="text-xs font-mono text-slate-500">{item.period}</span>
                      </div>
                      <h3 className="text-lg font-display font-bold text-white group-hover:text-primary-400 transition-colors">{item.title}</h3>
                      <p className={`text-sm font-medium bg-gradient-to-r ${colorMap[item.type]} bg-clip-text text-transparent mt-1`}>{item.organization}</p>
                      <p className="mt-3 text-sm text-slate-400 leading-relaxed">{item.description}</p>
                      {item.skills.length > 0 && (
                        <div className={`flex flex-wrap gap-2 mt-4 ${isLeft ? 'md:justify-end' : ''}`}>
                          {item.skills.map((skill) => (<span key={skill} className="px-2.5 py-1 rounded-md bg-white/5 text-[11px] font-mono text-slate-400 border border-white/5">{skill}</span>))}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 flex-shrink-0">
                    <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${colorMap[item.type]} flex items-center justify-center ring-4 ring-dark-950`}>
                      <Icon className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <div className="flex-1 hidden md:block" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
