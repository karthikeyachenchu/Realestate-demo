import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, MapPin, Phone, Mail, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const Footer = () => {
  const socialLinks = [
    { icon: Facebook, href: '#' },
    { icon: Twitter, href: '#' },
    { icon: Instagram, href: '#' },
    { icon: Linkedin, href: '#' },
  ];

  const quickLinks = [
    { name: 'About Us', href: '/about' },
    { name: 'Properties', href: '/properties' },
    { name: 'Services', href: '#' },
    { name: 'Contact', href: '/contact' },
  ];

  const services = [
    'Buy Property',
    'Sell Property',
    'Rent Property',
    'Property Management',
    'Investment Consulting',
    'Market Analysis',
  ];

  return (
    <footer className="bg-dark-secondary-100/50 backdrop-blur-xl border-t border-dark-secondary-300/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center space-x-3 mb-6">
              <motion.div
                className="w-12 h-12 bg-gradient-to-br from-dark-primary-500 to-dark-primary-600 rounded-xl flex items-center justify-center shadow-glow"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                <Sparkles className="w-6 h-6 text-white" />
              </motion.div>
              <span className="font-bold text-2xl font-display text-white">EstateHub</span>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Your trusted partner in finding the perfect property. We make real estate transactions simple and transparent.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  className="w-12 h-12 glass-effect rounded-xl flex items-center justify-center hover:shadow-glow transition-all duration-300 group"
                  whileHover={{ scale: 1.1, y: -3 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <social.icon className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors duration-300" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-xl font-semibold text-white mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-all duration-300 relative group"
                  >
                    {link.name}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-dark-primary-400 to-dark-accent-400 group-hover:w-full transition-all duration-300"></span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-xl font-semibold text-white mb-6">Services</h3>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <span className="text-gray-400 hover:text-white transition-colors duration-300 cursor-pointer">
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="text-xl font-semibold text-white mb-6">Contact Info</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3 group">
                <div className="w-10 h-10 glass-effect rounded-lg flex items-center justify-center group-hover:shadow-glow transition-all duration-300">
                  <MapPin className="w-5 h-5 text-dark-primary-400" />
                </div>
                <span className="text-gray-400">123 Main Street, New York, NY 10001</span>
              </div>
              <div className="flex items-center space-x-3 group">
                <div className="w-10 h-10 glass-effect rounded-lg flex items-center justify-center group-hover:shadow-glow transition-all duration-300">
                  <Phone className="w-5 h-5 text-dark-primary-400" />
                </div>
                <span className="text-gray-400">+1 234 567 890</span>
              </div>
              <div className="flex items-center space-x-3 group">
                <div className="w-10 h-10 glass-effect rounded-lg flex items-center justify-center group-hover:shadow-glow transition-all duration-300">
                  <Mail className="w-5 h-5 text-dark-primary-400" />
                </div>
                <span className="text-gray-400">info@estatehub.com</span>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="border-t border-dark-secondary-300/30 mt-12 pt-8 text-center"
        >
          <p className="text-gray-400">
            © 2024 EstateHub. All rights reserved. |
            <a href="#" className="hover:text-white transition-colors duration-300 mx-1">Privacy Policy</a> |
            <a href="#" className="hover:text-white transition-colors duration-300 mx-1">Terms of Service</a>
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
