import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Sparkles, Code, PenTool, TrendingUp } from 'lucide-react';

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const skills = [
    { name: 'Content Writing', icon: PenTool, color: 'from-blue-500 to-cyan-500' },
    { name: 'SEO Optimization', icon: TrendingUp, color: 'from-green-500 to-emerald-500' },
    { name: 'Creative Copy', icon: Sparkles, color: 'from-purple-500 to-pink-500' },
    { name: 'Python Development', icon: Code, color: 'from-orange-500 to-red-500' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section id="about" ref={ref} className="py-32 bg-white/10 backdrop-blur-sm relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 drop-shadow-lg">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-pink-500 to-purple-500 mx-auto rounded-full animate-pulse-glow" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <motion.div
              animate={{
                y: [0, -20, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-400 to-purple-400 rounded-3xl blur-2xl opacity-20" />
              <div className="relative glass p-8 rounded-3xl shadow-2xl border border-white/20 animate-float">
                <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full flex items-center justify-center shadow-xl animate-pulse-glow">
                  <span className="text-5xl font-bold text-white">D</span>
                </div>
                <h3 className="text-2xl font-bold text-center text-white mb-2 drop-shadow-md">
                  Diksha
                </h3>
                <p className="text-center text-white/80 font-medium">
                  Words & Code Craftsperson
                </p>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="space-y-6"
          >
            <motion.p variants={itemVariants} className="text-lg text-white/90 leading-relaxed drop-shadow-sm">
              I'm a passionate professional who bridges the gap between technical complexity and human understanding through the power of words and code.
            </motion.p>

            <motion.p variants={itemVariants} className="text-lg text-white/90 leading-relaxed drop-shadow-sm">
              With expertise in <span className="font-semibold gradient-text">SEO-optimized content creation</span>,
              technical documentation, and persuasive copywriting, I craft narratives that not only engage audiences but drive measurable results.
            </motion.p>

            <motion.p variants={itemVariants} className="text-lg text-white/90 leading-relaxed drop-shadow-sm">
              On the technical side, I build intelligent <span className="font-semibold gradient-text">Python solutions</span>:
              from web scraping pipelines and data analysis tools to automation frameworks that streamline complex workflows.
            </motion.p>

            <motion.div variants={itemVariants} className="pt-6">
              <h4 className="text-sm font-semibold text-white/70 uppercase tracking-wide mb-6">
                Core Expertise
              </h4>
              <div className="grid grid-cols-2 gap-4">
                {skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="flex items-center gap-3 p-4 glass rounded-xl border border-white/20 hover:border-white/40 transition-all cursor-pointer group"
                  >
                    <div className={`p-2 bg-gradient-to-r ${skill.color} rounded-lg shadow-lg animate-pulse-glow`}>
                      <skill.icon size={20} className="text-white" />
                    </div>
                    <span className="font-medium text-white text-sm drop-shadow-sm">
                      {skill.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
