import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef, useState } from 'react';
import { X, ExternalLink } from 'lucide-react';
import { projects, Project } from '../data/projects';

type Category = 'All' | 'Blog' | 'Article' | 'Technical' | 'Python';

export function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories: Category[] = ['All', 'Blog', 'Article', 'Technical', 'Python'];

  const filteredProjects = selectedCategory === 'All'
    ? projects
    : projects.filter(p => p.category === selectedCategory);

  return (
    <section id="work" ref={ref} className="py-32 bg-black/10 backdrop-blur-sm relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 drop-shadow-lg">
            Featured <span className="gradient-text">Work</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-pink-500 to-purple-500 mx-auto rounded-full mb-6 animate-pulse-glow" />
          <p className="text-lg text-white/80 max-w-2xl mx-auto drop-shadow-sm">
            A collection of writing samples and development projects showcasing expertise in content creation and Python development.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setSelectedCategory(category)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-3 rounded-full font-medium transition-all ${selectedCategory === category
                ? 'glass text-white shadow-lg animate-pulse-glow'
                : 'bg-white/20 text-white border border-white/30 hover:border-white/50 hover:bg-white/30'
                }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        <motion.div
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                onClick={() => {
                  if (project.link) {
                    window.open(project.link, '_blank');
                  } else {
                    setSelectedProject(project);
                  }
                }}
                className="group cursor-pointer glass rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all border border-white/20 hover:border-white/40 animate-float"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="h-48 bg-gradient-to-br from-pink-400 to-purple-600 relative overflow-hidden animate-gradient">
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all" />
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 glass rounded-full text-xs font-semibold text-white">
                      {project.category}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-xl font-bold text-white mb-1 line-clamp-2">
                      {project.title}
                    </h3>
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-white/90 mb-4 line-clamp-3 drop-shadow-sm">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-white/20 text-white/90 rounded-full text-xs backdrop-blur-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gradient-text font-medium group-hover:gap-2 transition-all">
                    {project.link ? 'View Document' : 'Read More'}
                    <ExternalLink size={16} className="ml-1 opacity-0 group-hover:opacity-100 transition-opacity text-white" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', duration: 0.5 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl border border-slate-200"
            >
              <div className="h-64 bg-gradient-to-br from-indigo-400 to-purple-600 relative">
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 p-2 bg-white/90 rounded-full hover:bg-white transition-colors"
                >
                  <X size={24} />
                </button>
                <div className="absolute bottom-8 left-8 right-8">
                  <span className="inline-block px-3 py-1 bg-white/90 rounded-full text-xs font-semibold text-slate-900 mb-4">
                    {selectedProject.category}
                  </span>
                  <h2 className="text-4xl font-bold text-white">
                    {selectedProject.title}
                  </h2>
                </div>
              </div>

              <div className="p-8 overflow-y-auto max-h-[calc(90vh-16rem)]">
                <p className="text-xl text-slate-700 mb-6 font-medium">
                  {selectedProject.description}
                </p>

                <div className="prose max-w-none">
                  {selectedProject.fullContent.split('\n\n').map((paragraph, index) => (
                    <p key={index} className="text-slate-700 mb-4 leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2 mt-8 pt-8 border-t border-slate-200">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-4 py-2 bg-slate-100 text-slate-700 rounded-full text-sm font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}