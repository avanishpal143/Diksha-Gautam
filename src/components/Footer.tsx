import { motion } from 'framer-motion';
import { ArrowUp, Heart, Mail, Phone, MapPin, Github, Linkedin, Twitter } from 'lucide-react';
import { useState, useEffect } from 'react';

export function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const contactDetails = [
    { icon: Mail, label: 'Email', value: 'dikshagautam7055@gmail.com', href: 'mailto:dikshagautam7055@gmail.com' },
    { icon: Phone, label: 'Phone', value: '+91 8929052193', href: 'tel:+918929052193' },
    { icon: Phone, label: 'Alt Phone', value: '+91 6397598885', href: 'tel:+916397598885' },
    { icon: MapPin, label: 'Location', value: 'India', href: '#' },
  ];

  const socialLinks = [
    { icon: Github, href: 'https://github.com/diksha018', label: 'GitHub' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/diksha-gautam-291940317/', label: 'LinkedIn' },
    { icon: Twitter, href: '#', label: 'Twitter' },
  ];

  const quickLinks = [
    { name: 'About', href: '#about' },
    { name: 'Work', href: '#work' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="bg-black/20 backdrop-blur-sm border-t border-white/20 relative">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full flex items-center justify-center animate-pulse-glow">
                <span className="text-xl font-bold text-white">D</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white drop-shadow-md">
                  Diksha
                </h3>
                <p className="text-sm text-white/80">
                  Content Writer & Python Developer
                </p>
              </div>
            </div>
            <p className="text-white/80 text-sm leading-relaxed mb-4 drop-shadow-sm">
              Crafting compelling narratives and building intelligent solutions with clean, efficient code.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="p-2 glass rounded-lg hover:bg-white/20 transition-colors animate-float"
                  aria-label={social.label}
                >
                  <social.icon size={18} className="text-white" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-slate-900 mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-slate-600 hover:text-indigo-600 transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-2">
            <h4 className="text-lg font-semibold text-slate-900 mb-4">
              Contact Information
            </h4>
            <div className="grid sm:grid-cols-2 gap-4">
              {contactDetails.map((contact) => (
                <motion.a
                  key={contact.label}
                  href={contact.href}
                  target={contact.href.startsWith('mailto:') || contact.href.startsWith('tel:') ? '_self' : '_blank'}
                  rel={contact.href.startsWith('mailto:') || contact.href.startsWith('tel:') || contact.href === '#' ? '' : 'noopener noreferrer'}
                  whileHover={{ scale: 1.02 }}
                  className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors"
                >
                  <div className="p-2 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg">
                    <contact.icon size={16} className="text-white" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500">{contact.label}</div>
                    <div className="text-sm font-medium text-slate-900">{contact.value}</div>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="pt-8 border-t border-slate-200">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2 text-slate-600 text-sm">
              <span>Made with</span>
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              >
                <Heart size={16} className="text-red-500 fill-red-500" />
              </motion.div>
              <span>& React</span>
            </div>

            <div className="text-slate-600 text-sm">
              © {new Date().getFullYear()} Diksha. All rights reserved.
            </div>

            <div className="text-slate-600 text-sm">
              Available for freelance projects
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            onClick={scrollToTop}
            whileHover={{ scale: 1.1, y: -5 }}
            whileTap={{ scale: 0.9 }}
            className="fixed bottom-8 right-8 p-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-full shadow-lg z-40 transition-all"
            aria-label="Scroll to top"
          >
            <ArrowUp size={24} />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
}

function AnimatePresence({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}