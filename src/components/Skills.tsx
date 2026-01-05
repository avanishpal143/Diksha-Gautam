import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { PenTool, FileText, TrendingUp, MessageSquare, Code, Database, Zap, GitBranch } from 'lucide-react';

export function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const writingSkills = [
    { name: 'SEO Content Writing', level: 95, icon: TrendingUp },
    { name: 'Technical Documentation', level: 92, icon: FileText },
    { name: 'Copywriting', level: 90, icon: PenTool },
    { name: 'Blog Writing', level: 94, icon: MessageSquare },
  ];

  const pythonSkills = [
    { name: 'Python Development', level: 90, icon: Code },
    { name: 'Web Scraping', level: 88, icon: Zap },
    { name: 'Data Analysis', level: 85, icon: Database },
    { name: 'API Integration', level: 87, icon: GitBranch },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5 },
    },
  };

  const SkillBar = ({ skill, index }: { skill: typeof writingSkills[0]; index: number }) => (
    <motion.div
      variants={itemVariants}
      className="group"
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <motion.div
            whileHover={{ rotate: 360, scale: 1.1 }}
            transition={{ duration: 0.5 }}
            className="p-2 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg"
          >
            <skill.icon size={20} className="text-white" />
          </motion.div>
          <span className="font-medium text-white drop-shadow-sm">{skill.name}</span>
        </div>
        <span className="text-sm font-semibold gradient-text">{skill.level}%</span>
      </div>
      <div className="h-3 bg-white/20 rounded-full overflow-hidden backdrop-blur-sm">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
          transition={{ duration: 1, delay: index * 0.1, ease: 'easeOut' }}
          className="h-full bg-gradient-to-r from-pink-500 to-purple-600 rounded-full relative overflow-hidden animate-pulse-glow"
        >
          <motion.div
            animate={{
              x: ['0%', '100%'],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent"
          />
        </motion.div>
      </div>
    </motion.div>
  );

  return (
    <section id="skills" ref={ref} className="py-32 bg-white/10 backdrop-blur-sm relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 drop-shadow-lg">
            Skills & <span className="gradient-text">Expertise</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-pink-500 to-purple-500 mx-auto rounded-full mb-6 animate-pulse-glow" />
          <p className="text-lg text-white/80 max-w-2xl mx-auto drop-shadow-sm">
            A balanced blend of creative writing prowess and technical development skills.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="space-y-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="mb-8"
            >
              <h3 className="text-2xl font-bold text-white mb-2 flex items-center gap-3 drop-shadow-md">
                <div className="w-10 h-10 bg-gradient-to-r from-pink-500 to-purple-500 rounded-lg flex items-center justify-center animate-pulse-glow">
                  <PenTool className="text-white" size={20} />
                </div>
                Content Writing
              </h3>
              <p className="text-white/80 drop-shadow-sm">
                Crafting compelling narratives that engage and convert
              </p>
            </motion.div>

            <div className="space-y-6">
              {writingSkills.map((skill, index) => (
                <SkillBar key={skill.name} skill={skill} index={index} />
              ))}
            </div>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="space-y-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-8"
            >
              <h3 className="text-2xl font-bold text-white mb-2 flex items-center gap-3 drop-shadow-md">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center animate-pulse-glow">
                  <Code className="text-white" size={20} />
                </div>
                Python Development
              </h3>
              <p className="text-white/80 drop-shadow-sm">
                Building efficient solutions with clean, maintainable code
              </p>
            </motion.div>

            <div className="space-y-6">
              {pythonSkills.map((skill, index) => (
                <SkillBar key={skill.name} skill={skill} index={index} />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}