import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Code2, Brain, Smartphone, Target, Zap, Coffee, Award } from 'lucide-react';
import { getPortfolioData } from '../store/portfolioStore';

const statIcons = [Target, Zap, Coffee, Code2, Award, Brain];

const highlights = [
  {
    icon: Code2,
    title: 'Web Development',
    desc: 'Building responsive, performant web applications with modern frameworks and best practices.',
    color: 'from-primary-500 to-primary-600',
    textColor: 'text-primary-400',
  },
  {
    icon: Brain,
    title: 'Machine Learning',
    desc: 'Developing intelligent systems using deep learning, NLP, and computer vision technologies.',
    color: 'from-accent-500 to-accent-600',
    textColor: 'text-accent-400',
  },
  {
    icon: Smartphone,
    title: 'App Development',
    desc: 'Creating cross-platform mobile applications with intuitive UX and native performance.',
    color: 'from-neon-purple to-primary-500',
    textColor: 'text-neon-purple',
  },
];

export default function About() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const aboutData = getPortfolioData().about;
  const stats = aboutData.stats.map((s, i) => ({ ...s, icon: statIcons[i % statIcons.length] }));

  // Use first two stats for floating cards, fallback if < 2
  const floatingCard1 = stats[0] || { value: '3+', label: 'Years Experience' };
  const floatingCard2 = stats[1] || { value: '50+', label: 'Projects Completed' };

  return (
    <section id="about" className="relative py-24 md:py-32">
      {/* Section BG */}
      <div className="absolute inset-0 bg-dots opacity-20" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/20 to-transparent" />

      <div ref={ref} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full glass text-xs font-mono text-primary-400 tracking-wider uppercase mb-4">
            About Me
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white">
            Passionate About{' '}
            <span className="text-gradient">Technology</span>
          </h2>
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Image / Visual */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden aspect-square max-w-md mx-auto">
              {/* Profile Image */}
              <img
                src={aboutData.profileImage}
                alt="Profile"
                className="w-full h-full object-cover"
              />
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-transparent to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-r from-primary-500/10 to-accent-500/10" />
              
              {/* Decorative Border */}
              <div className="absolute inset-0 rounded-2xl border border-white/10" />
            </div>
            
            {/* Floating Card — Top Right (1st stat) */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-4 -right-4 md:right-4 px-4 py-3 rounded-xl glass-strong"
            >
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-neon-green to-emerald-500 flex items-center justify-center">
                  <Code2 className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-xs text-slate-400">{floatingCard1.label}</p>
                  <p className="text-sm font-bold text-white">{floatingCard1.value}</p>
                </div>
              </div>
            </motion.div>
            
            {/* Floating Card — Bottom Left (2nd stat) */}
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="absolute -bottom-4 -left-4 md:left-4 px-4 py-3 rounded-xl glass-strong"
            >
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                  <Zap className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-xs text-slate-400">{floatingCard2.label}</p>
                  <p className="text-sm font-bold text-white">{floatingCard2.value}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            <h3 className="text-2xl md:text-3xl font-display font-bold text-white">
              {aboutData.heading}<br />
              <span className="text-gradient">{aboutData.headingHighlight}</span>
            </h3>
            
            <div className="space-y-4 text-slate-400 leading-relaxed">
              {aboutData.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            {/* Quick highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              {highlights.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.6 + i * 0.1 }}
                  className="group p-4 rounded-xl glass hover:bg-white/5 transition-all cursor-default"
                >
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${item.color} flex items-center justify-center mb-3`}>
                    <item.icon className="w-5 h-5 text-white" />
                  </div>
                  <h4 className={`text-sm font-semibold ${item.textColor} mb-1`}>{item.title}</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              whileHover={{ scale: 1.05, y: -5 }}
              className="relative p-6 rounded-2xl glass text-center group hover-glow transition-all"
            >
              <stat.icon className="w-6 h-6 text-primary-400 mx-auto mb-3 group-hover:text-accent-400 transition-colors" />
              <div className="text-3xl md:text-4xl font-display font-bold text-white mb-1">{stat.value}</div>
              <div className="text-xs text-slate-500 uppercase tracking-wider">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
