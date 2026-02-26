import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Users, Award, TrendingUp, Shield, ArrowRight, MapPin, Mail, Phone } from 'lucide-react';
import { Button, Card, Badge } from '../components/ui';
import { teamMembers, milestones, offices } from '../data/properties';

const About: React.FC = () => {
  const values = [
    {
      icon: Shield,
      title: 'Trust & Integrity',
      description: 'We believe in building lasting relationships based on trust, transparency, and ethical business practices.',
    },
    {
      icon: Users,
      title: 'Client First',
      description: 'Our clients\' needs are at the heart of everything we do. We go above and beyond to exceed expectations.',
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'We strive for excellence in every aspect of our service, from property selection to closing deals.',
    },
    {
      icon: TrendingUp,
      title: 'Innovation',
      description: 'We embrace technology and innovative approaches to make real estate transactions seamless and efficient.',
    },
  ];

  const stats = [
    { number: '15+', label: 'Years in Business' },
    { number: '2500+', label: 'Properties Sold' },
    { number: '1800+', label: 'Happy Clients' },
    { number: '50+', label: 'Expert Agents' },
  ];

  return (
    <div className="py-12">
      <div className="container-premium">
        {/* Hero Section */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Badge variant="secondary" className="mb-4">About Us</Badge>
          <h1 className="section-title mb-6">
            About EstateHub
          </h1>
          <p className="text-xl text-stone-500 max-w-3xl mx-auto leading-relaxed">
            Your trusted partner in real estate since 2009. We transform property dreams into reality through expertise, innovation, and unwavering commitment.
          </p>
        </motion.div>

        {/* Story Section */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16 items-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <h2 className="text-3xl font-bold text-navy-900 mb-6">Our Story</h2>
            <div className="space-y-4 text-stone-600">
              <p>
                Founded in 2009, EstateHub began as a small team of passionate real estate professionals with a simple mission: to make buying, selling, and renting properties a transparent and enjoyable experience for everyone.
              </p>
              <p>
                Over the years, we've grown into one of the most trusted real estate agencies, helping thousands of families find their dream homes and investors make smart property decisions. Our success is built on a foundation of integrity, expertise, and genuine care for our clients.
              </p>
              <p>
                Today, with offices across the country and a team of 50+ certified agents, we continue to push the boundaries of what's possible in real estate, leveraging technology and innovation to serve our clients better.
              </p>
            </div>
            <div className="mt-8">
              <Link to="/properties">
                <Button variant="primary" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Explore Properties
                </Button>
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600"
                alt="Modern Office"
                className="w-full h-80 object-cover"
              />
            </div>
            {/* Floating Stats */}
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-lg shadow-soft-lg">
              <div className="text-2xl font-bold text-terracotta-500">15+</div>
              <div className="text-sm text-stone-500">Years Experience</div>
            </div>
            <div className="absolute -top-6 -right-6 bg-white p-4 rounded-lg shadow-soft-lg">
              <div className="text-2xl font-bold text-terracotta-500">2500+</div>
              <div className="text-sm text-stone-500">Properties Sold</div>
            </div>
          </div>
        </motion.div>

        {/* Values Section */}
        <section className="mb-16">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl font-bold text-navy-900 mb-4">Our Values</h2>
            <p className="text-xl text-stone-500">The principles that guide everything we do</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card hover className="h-full">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-cream-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                      <value.icon className="w-8 h-8 text-navy-700" />
                    </div>
                    <h3 className="text-xl font-semibold text-navy-900 mb-2">{value.title}</h3>
                    <p className="text-stone-500 text-sm">{value.description}</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Stats Section */}
        <motion.section
          className="bg-navy-900 p-12 rounded-2xl mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="text-4xl md:text-5xl font-bold text-terracotta-400 mb-2">{stat.number}</div>
                <div className="text-cream-100">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Team Section */}
        <section className="mb-16">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl font-bold text-navy-900 mb-4">Meet Our Team</h2>
            <p className="text-xl text-stone-500">The experts behind your success</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card hover className="text-center">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h3 className="text-xl font-semibold text-navy-900 mb-1">{member.name}</h3>
                  <p className="text-terracotta-500 mb-2">{member.role}</p>
                  <p className="text-stone-500 text-sm">{member.experience} experience</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Milestones */}
        <section className="mb-16">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl font-bold text-navy-900 mb-4">Our Journey</h2>
            <p className="text-xl text-stone-500">Key milestones in our growth story</p>
          </motion.div>
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-stone-200 hidden lg:block" />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card hover className="h-full">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0">
                        <div className="w-14 h-14 bg-cream-100 rounded-lg flex items-center justify-center">
                          <span className="text-navy-900 font-bold text-sm">{milestone.year}</span>
                        </div>
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-navy-900 mb-1">{milestone.title}</h3>
                        <p className="text-stone-500 text-sm">{milestone.description}</p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Offices Section */}
        <section className="mb-16">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl font-bold text-navy-900 mb-4">Our Offices</h2>
            <p className="text-xl text-stone-500">Visit us at any of our locations</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {offices.map((office, index) => (
              <motion.div
                key={office.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card hover className="h-full">
                  <div className="flex items-start gap-3 mb-3">
                    <MapPin className="w-5 h-5 text-terracotta-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-navy-900">{office.city}</h3>
                      <p className="text-stone-500 text-sm">{office.address}</p>
                    </div>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-stone-500">
                      <Phone className="w-4 h-4" />
                      <span>{office.phone}</span>
                    </div>
                    <div className="flex items-center gap-2 text-stone-500">
                      <Mail className="w-4 h-4" />
                      <span>{office.email}</span>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <motion.div
          className="bg-cream-50 p-12 rounded-2xl text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold text-navy-900 mb-4">Ready to Work With Us?</h2>
          <p className="text-xl text-stone-500 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied clients who have found their perfect property with EstateHub
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/properties">
              <Button variant="primary" size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
                Get Started
              </Button>
            </Link>
            <Link to="/contact">
              <Button variant="outline" size="lg">
                Contact Us
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
