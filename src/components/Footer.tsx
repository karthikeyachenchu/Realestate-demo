import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, MapPin, Phone, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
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
  ];

  return (
    <footer className="bg-navy-950 text-stone-300">
      <div className="container-premium py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-terracotta-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">E</span>
              </div>
              <span className="font-bold text-2xl font-display text-white">EstateHub</span>
            </div>
            <p className="text-stone-400 mb-6 leading-relaxed">
              Your trusted partner in finding the perfect property. We make real estate transactions simple and transparent.
            </p>
            <div className="flex space-x-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 bg-navy-800 rounded-lg flex items-center justify-center hover:bg-terracotta-500 transition-colors"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-stone-400 hover:text-terracotta-400 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Services</h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-stone-400 hover:text-terracotta-400 transition-colors cursor-pointer">
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-terracotta-400 flex-shrink-0 mt-0.5" />
                <span className="text-stone-400">123 Main Street, New York, NY 10001</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-terracotta-400" />
                <span className="text-stone-400">(234) 567-890</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-terracotta-400" />
                <span className="text-stone-400">hello@estatehub.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-navy-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-stone-500 text-sm">
            © 2024 EstateHub. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <button type="button" className="text-stone-500 hover:text-stone-300 text-sm transition-colors">
              Privacy Policy
            </button>
            <button type="button" className="text-stone-500 hover:text-stone-300 text-sm transition-colors">
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
