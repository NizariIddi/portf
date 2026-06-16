import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Globe, Brain, Smartphone, Database, Cloud, Wrench, Code2, BarChart3, Shield } from 'lucide-react';
import { SkillCategory as SkillCategoryType } from '../store/portfolioStore';

const iconMap: Record<string, React.ElementType> = {
  Globe, Brain, Smartphone, Database, Cloud, Wrench, Code2, BarChart3, Shield,
};

interface Props { data: SkillCategoryType[]; }

export default function Skills({ data }: Props) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

  // Build tech logos from all skill names for the marquee
  const techLogos = data.flatMap(cat => cat.skills.map(s => s.name)).slice(0, 20);

  return (
    <section id="skills" className="relative py-24 md:py-32">
      <div className="absolute inset-0">
        <div className="absolute top-1/3 right-0 w-96 h-96 bg-primary-500/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-1/3 left-0 w-96 h-96 bg-accent-500/5 rounded-full blur-[150px]" />
      </div>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/20 to-transparent" />

      <div ref={ref} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full glass text-xs font-mono text-accent-400 tracking-wider uppercase mb-4">Skills & Expertise</span>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white">My <span className="text-gradient">Tech Arsenal</span></h2>
          <p className="mt-4 text-slate-400 max-w-2xl mx-auto">A comprehensive toolkit spanning web, AI, and mobile — crafted through years of hands-on experience</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {data.map((cat, catIndex) => {
            const Icon = iconMap[cat.iconName] || Code2;
            return (
              <motion.div key={cat.id} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: catIndex * 0.1 }} className="group relative p-6 rounded-2xl glass hover:bg-white/5 transition-all duration-300 hover-glow">
                <div className="flex items-center gap-3 mb-6">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${cat.bgColor} flex items-center justify-center border border-white/5`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-display font-semibold text-white">{cat.title}</h3>
                </div>
                <div className="space-y-4">
                  {cat.skills.map((skill, skillIndex) => (
                    <div key={skill.name}>
                      <div className="flex justify-between items-center mb-1.5">
                        <span className="text-sm text-slate-300">{skill.name}</span>
                        <span className="text-xs font-mono text-slate-500">{skill.level}%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                        <motion.div initial={{ width: 0 }} animate={inView ? { width: `${skill.level}%` } : { width: 0 }} transition={{ duration: 1, delay: catIndex * 0.1 + skillIndex * 0.1 + 0.3 }} className={`h-full rounded-full bg-gradient-to-r ${cat.color}`} />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {techLogos.length > 0 && (
          <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.8 }} className="relative overflow-hidden py-8">
            <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-dark-950 to-transparent z-10" />
            <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-dark-950 to-transparent z-10" />
            <div className="flex animate-scroll-x gap-8" style={{ width: 'max-content' }}>
              {[...techLogos, ...techLogos].map((tech, i) => (
                <div key={`${tech}-${i}`} className="flex-shrink-0 px-6 py-3 rounded-xl glass text-sm font-mono text-slate-400 whitespace-nowrap hover:text-white hover:bg-white/5 transition-colors">{tech}</div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
