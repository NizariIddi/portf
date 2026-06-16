import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ExternalLink, ArrowUpRight, Layers } from 'lucide-react';
import { ProjectItem } from '../store/portfolioStore';

interface Props { data: ProjectItem[]; }

export default function Projects({ data }: Props) {
  const allCategories = Array.from(new Set(data.flatMap(p => p.category)));
  const categories = ['All', ...allCategories];

  const [activeCategory, setActiveCategory] = useState('All');
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

  const filtered = activeCategory === 'All' ? data : data.filter(p => p.category.includes(activeCategory));

  return (
    <section id="projects" className="relative py-24 md:py-32">
      <div className="absolute inset-0"><div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary-500/3 rounded-full blur-[200px]" /></div>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent-500/20 to-transparent" />

      <div ref={ref} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full glass text-xs font-mono text-neon-green tracking-wider uppercase mb-4">Portfolio</span>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white">Featured <span className="text-gradient">Projects</span></h2>
          <p className="mt-4 text-slate-400 max-w-2xl mx-auto">A showcase of my best work across web, AI, and mobile development</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.2 }} className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button key={cat} onClick={() => setActiveCategory(cat)} className={`relative px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${activeCategory === cat ? 'text-white' : 'text-slate-400 hover:text-white glass hover:bg-white/5'}`}>
              {activeCategory === cat && (<motion.div layoutId="activeFilter" className="absolute inset-0 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />)}
              <span className="relative z-10">{cat}</span>
            </button>
          ))}
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div key={activeCategory} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.3 }} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project, i) => (
              <motion.div key={project.id} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="group relative rounded-2xl overflow-hidden glass hover-glow transition-all duration-500">
                <div className="relative h-52 overflow-hidden">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/50 to-transparent" />
                  {project.featured && (<div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 text-[10px] font-bold text-white uppercase tracking-wider">Featured</div>)}
                  <div className="absolute inset-0 bg-primary-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"><ArrowUpRight className="w-6 h-6 text-white" /></div>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-lg font-display font-bold text-white group-hover:text-primary-400 transition-colors">{project.title}</h3>
                    <a href={project.link} className="text-slate-500 hover:text-white transition-colors flex-shrink-0 ml-2"><ExternalLink className="w-4 h-4" /></a>
                  </div>
                  <p className="text-sm text-slate-400 leading-relaxed mb-4 line-clamp-3">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (<span key={tag} className="px-2.5 py-1 rounded-md bg-white/5 text-[11px] font-mono text-slate-400 border border-white/5">{tag}</span>))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 1 }} className="text-center mt-12">
          <motion.a href="#" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="inline-flex items-center gap-2 px-8 py-3 rounded-full glass text-sm font-semibold text-white hover:bg-white/10 transition-colors">
            <Layers className="w-4 h-4" /> View All Projects
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
