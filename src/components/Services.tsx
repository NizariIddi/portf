import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  Globe, Brain, Smartphone, BarChart3, 
  Cloud, Shield, Rocket, Users
} from 'lucide-react';

const services = [
  {
    icon: Globe,
    title: 'Web Development',
    description: 'Custom websites and web applications built with modern frameworks. From landing pages to complex SaaS platforms.',
    features: ['React / Next.js', 'Full-Stack Solutions', 'E-Commerce', 'API Development'],
    gradient: 'from-blue-500 to-cyan-500',
    bgGradient: 'from-blue-500/10 to-cyan-500/10',
  },
  {
    icon: Brain,
    title: 'AI & ML Solutions',
    description: 'Intelligent systems powered by machine learning. From predictive models to computer vision and NLP.',
    features: ['Deep Learning', 'Natural Language Processing', 'Computer Vision', 'Model Deployment'],
    gradient: 'from-purple-500 to-violet-500',
    bgGradient: 'from-purple-500/10 to-violet-500/10',
  },
  {
    icon: Smartphone,
    title: 'Mobile Apps',
    description: 'Cross-platform mobile applications with native performance. Beautiful UI/UX that users love.',
    features: ['React Native', 'Flutter', 'iOS & Android', 'App Store Launch'],
    gradient: 'from-pink-500 to-rose-500',
    bgGradient: 'from-pink-500/10 to-rose-500/10',
  },
  {
    icon: BarChart3,
    title: 'Data Analytics',
    description: 'Transform raw data into actionable insights. Custom dashboards, reports, and data pipelines.',
    features: ['Data Visualization', 'Statistical Analysis', 'ETL Pipelines', 'BI Dashboards'],
    gradient: 'from-orange-500 to-amber-500',
    bgGradient: 'from-orange-500/10 to-amber-500/10',
  },
  {
    icon: Cloud,
    title: 'Cloud & DevOps',
    description: 'Scalable cloud infrastructure and automated deployment pipelines for reliable applications.',
    features: ['AWS / GCP', 'Docker & K8s', 'CI/CD', 'Monitoring'],
    gradient: 'from-teal-500 to-emerald-500',
    bgGradient: 'from-teal-500/10 to-emerald-500/10',
  },
  {
    icon: Shield,
    title: 'Consulting',
    description: 'Technical consulting and architecture reviews. Help teams make the right technology decisions.',
    features: ['Tech Strategy', 'Code Reviews', 'Architecture', 'Team Training'],
    gradient: 'from-indigo-500 to-blue-500',
    bgGradient: 'from-indigo-500/10 to-blue-500/10',
  },
];

const processSteps = [
  { icon: Users, title: 'Discovery', desc: 'Understanding your needs and goals' },
  { icon: BarChart3, title: 'Planning', desc: 'Creating a detailed roadmap' },
  { icon: Rocket, title: 'Development', desc: 'Building with best practices' },
  { icon: Shield, title: 'Delivery', desc: 'Testing, deploying, and support' },
];

export default function Services() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section className="relative py-24 md:py-32">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-neon-purple/5 rounded-full blur-[150px]" />
      </div>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon-pink/20 to-transparent" />

      <div ref={ref} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full glass text-xs font-mono text-neon-pink tracking-wider uppercase mb-4">
            What I Offer
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white">
            Services &{' '}
            <span className="text-gradient-warm">Solutions</span>
          </h2>
          <p className="mt-4 text-slate-400 max-w-2xl mx-auto">
            End-to-end development services to bring your ideas to life
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className="group relative p-7 rounded-2xl glass overflow-hidden transition-all duration-300 hover-glow"
            >
              {/* Hover gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              <div className="relative z-10">
                {/* Icon */}
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className="w-7 h-7 text-white" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-display font-bold text-white mb-3">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-slate-400 leading-relaxed mb-5">
                  {service.description}
                </p>

                {/* Features */}
                <div className="space-y-2">
                  {service.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-2 text-sm text-slate-500">
                      <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${service.gradient}`} />
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Process Steps */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
        >
          <h3 className="text-center text-2xl font-display font-bold text-white mb-10">
            My <span className="text-gradient">Process</span>
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {processSteps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.8 + i * 0.1 }}
                className="text-center p-6 rounded-2xl glass hover:bg-white/5 transition-all group"
              >
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500/20 to-accent-500/20 flex items-center justify-center mx-auto mb-4 group-hover:from-primary-500/30 group-hover:to-accent-500/30 transition-all">
                  <step.icon className="w-5 h-5 text-primary-400" />
                </div>
                <div className="text-xs font-mono text-primary-400 mb-1">0{i + 1}</div>
                <h4 className="text-sm font-display font-bold text-white mb-1">{step.title}</h4>
                <p className="text-xs text-slate-500">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
