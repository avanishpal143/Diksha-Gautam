import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Mail, Phone, MapPin, Github, Linkedin, Twitter } from 'lucide-react';

export function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'dikshagautam7055@gmail.com',
      href: 'mailto:dikshagautam7055@gmail.com',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+91 8929052193',
      href: 'tel:+918929052193',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: Phone,
      label: 'Alternate Phone',
      value: '+91 6397598885',
      href: 'tel:+916397598885',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'India',
      href: '#',
      color: 'from-orange-500 to-red-500'
    },
  ];

  const socialLinks = [
    { icon: Github, href: 'https://github.com/diksha018', label: 'GitHub', color: 'hover:text-gray-900' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/diksha-gautam-291940317/', label: 'LinkedIn', color: 'hover:text-blue-600' },
    { icon: Twitter, href: '#', label: 'Twitter', color: 'hover:text-blue-400' },
    { icon: Mail, href: 'mailto:dikshagautam7055@gmail.com', label: 'Email', color: 'hover:text-red-500' },
  ];

  return (
    <section id="contact" ref={ref} className="py-32 bg-black/10 backdrop-blur-sm relative overflow-hidden">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={isInView ? { opacity: 0.1, scale: 1 } : {}}
        transition={{ duration: 2 }}
        className="absolute -top-32 -right-32 w-96 h-96 bg-gradient-to-r from-pink-400/30 to-purple-500/30 rounded-full blur-3xl animate-blob"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={isInView ? { opacity: 0.1, scale: 1 } : {}}
        transition={{ duration: 2, delay: 0.3 }}
        className="absolute -bottom-32 -left-32 w-96 h-96 bg-gradient-to-r from-blue-400/30 to-cyan-500/30 rounded-full blur-3xl animate-blob"
        style={{ animationDelay: '2s' }}
      />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 drop-shadow-lg">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-pink-500 to-purple-500 mx-auto rounded-full mb-6 animate-pulse-glow" />
          <p className="text-lg text-white/80 max-w-2xl mx-auto drop-shadow-sm">
            Have a project in mind? Let's discuss how I can help bring your ideas to life through words and code.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center mb-12"
          >
            <div className="relative inline-block mb-8">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full blur-xl opacity-30"
              />
              <div className="relative w-24 h-24 mx-auto bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center shadow-2xl">
                <span className="text-3xl font-bold text-white">D</span>
              </div>
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-4">
              Let's Connect & Create Something Amazing
            </h3>
            <p className="text-slate-600 mb-8 leading-relaxed max-w-2xl mx-auto">
              Whether you need compelling content that converts, technical documentation that clarifies,
              or Python solutions that streamline your workflow—I'm here to help turn your vision into reality.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {contactInfo.map((info, index) => (
              <motion.a
                key={info.label}
                href={info.href}
                target={info.href.startsWith('mailto:') ? '_self' : '_blank'}
                rel={info.href.startsWith('mailto:') ? '' : 'noopener noreferrer'}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                whileHover={{ scale: 1.02, y: -5 }}
                className="flex items-center gap-4 p-6 bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200/50 hover:border-indigo-300 transition-all group shadow-lg hover:shadow-xl"
              >
                <div className={`p-3 bg-gradient-to-r ${info.color} rounded-xl shadow-lg`}>
                  <info.icon size={24} className="text-white" />
                </div>
                <div>
                  <div className="text-sm text-slate-500 mb-1">{info.label}</div>
                  <div className="font-medium text-slate-900">{info.value}</div>
                </div>
              </motion.a>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="text-center"
          >
            <h4 className="text-lg font-semibold text-slate-900 mb-6">
              Follow Me On Social Media
            </h4>
            <div className="flex justify-center gap-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, y: -5 }}
                  whileTap={{ scale: 0.9 }}
                  className={`p-4 bg-white/80 backdrop-blur-sm rounded-full shadow-lg hover:shadow-xl border border-slate-200 hover:border-indigo-300 transition-all text-slate-600 ${social.color}`}
                  aria-label={social.label}
                >
                  <social.icon size={24} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1, duration: 0.8 }}
            className="text-center mt-12 p-8 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl border border-indigo-200"
          >
            <h4 className="text-xl font-bold text-slate-900 mb-4">
              Ready to Start Your Project?
            </h4>
            <p className="text-slate-600 mb-6">
              I'm always excited to work on new projects and collaborate with amazing people.
              Drop me a message and let's discuss how we can bring your ideas to life!
            </p>
            <motion.a
              href="mailto:dikshagautam7055@gmail.com"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-full font-medium shadow-xl hover:shadow-2xl transition-all"
            >
              <Mail size={20} />
              Send Me an Email
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}