import React from 'react';
import { motion } from 'framer-motion';
import { Search, TrendingUp, Home as HomeIcon, Shield, Users, ArrowRight, Star, Check, Building } from 'lucide-react';
import PropertyCard from '../components/PropertyCard';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
    const featuredProperties = [
        {
            id: 1,
            title: 'Luxury Villa with Ocean View',
            type: 'Villa',
            price: 2500000,
            location: 'Miami Beach, FL',
            bedrooms: 5,
            bathrooms: 4,
            area: 4500,
            parking: 3,
            image: 'https://images.unsplash.com/photo-1613977257363-707ba9348557?w=800',
            featured: true,
        },
        {
            id: 2,
            title: 'Modern Downtown Apartment',
            type: 'Apartment',
            price: 850000,
            location: 'Manhattan, NY',
            bedrooms: 2,
            bathrooms: 2,
            area: 1200,
            parking: 1,
            image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800',
            featured: true,
        },
        {
            id: 3,
            title: 'Suburban Family Home',
            type: 'House',
            price: 650000,
            location: 'Westchester, NY',
            bedrooms: 4,
            bathrooms: 3,
            area: 2800,
            parking: 2,
            image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800',
            featured: true,
        },
    ];

    const stats = [
        { icon: HomeIcon, label: 'Properties Sold', value: '2,500+' },
        { icon: Users, label: 'Happy Clients', value: '1,800+' },
        { icon: TrendingUp, label: 'Years of Experience', value: '15+' },
        { icon: Shield, label: 'Certified Agents', value: '50+' },
    ];

    const testimonials = [
        {
            name: 'Sarah Johnson',
            role: 'Home Buyer',
            content: 'EstateHub made finding our dream home incredibly easy. Their agents are professional and truly care about their clients.',
            rating: 5,
            image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150',
        },
        {
            name: 'Michael Chen',
            role: 'Investor',
            content: 'I\'ve worked with many real estate agencies, but EstateHub stands out for their market knowledge and transparency.',
            rating: 5,
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
        },
        {
            name: 'Emily Rodriguez',
            role: 'Property Seller',
            content: 'They sold my property above market value in just two weeks! Exceptional service and marketing strategy.',
            rating: 5,
            image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
        },
    ];

    return (
        <div>
            {/* Hero Section */}
            <section className="relative min-h-[100vh] flex items-center overflow-hidden">
                {/* Background Image with Parallax Effect */}
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&auto=format&fit=crop&q=80"
                        alt="Luxury Modern Home"
                        className="w-full h-full object-cover scale-105 animate-pulse-slow"
                    />
                    {/* Multi-layer Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-r from-navy-950/90 via-navy-900/70 to-navy-900/50" />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-navy-900/30" />
                    {/* Decorative Gradient Accent */}
                    <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-cream-50 to-transparent" />
                </div>

                {/* Decorative Elements */}
                <div className="absolute top-20 right-10 w-64 h-64 bg-terracotta-500/10 rounded-full blur-3xl" />
                <div className="absolute bottom-20 left-10 w-96 h-96 bg-navy-500/10 rounded-full blur-3xl" />

                <div className="relative container-premium py-20">
                    <div className="max-w-3xl">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6"
                        >
                            <span className="w-2 h-2 bg-terracotta-400 rounded-full mr-2 animate-pulse" />
                            <span className="text-cream-100 text-sm font-medium">Trusted by 1,800+ Happy Clients</span>
                        </motion.div>

                        <motion.h1
                            className="text-4xl md:text-5xl lg:text-7xl font-bold font-display text-white mb-6 leading-tight"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                        >
                            Find Your
                            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-terracotta-400 to-terracotta-300">
                                Dream Home
                            </span>
                        </motion.h1>

                        <motion.p
                            className="text-lg md:text-xl text-stone-300 mb-10 max-w-2xl leading-relaxed"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                        >
                            Discover exclusive properties in prime locations. From luxury villas to modern apartments, your perfect home awaits.
                        </motion.p>

                        <motion.div
                            className="bg-white/95 backdrop-blur-md rounded-2xl p-6 shadow-2xl max-w-4xl border border-white/20"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                        >
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                <div className="relative">
                                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-stone-400 w-5 h-5" />
                                    <input
                                        type="text"
                                        placeholder="Enter location..."
                                        className="input-field w-full pl-12"
                                    />
                                </div>
                                <select className="input-field">
                                    <option>Property Type</option>
                                    <option>House</option>
                                    <option>Apartment</option>
                                    <option>Villa</option>
                                    <option>Condo</option>
                                </select>
                                <select className="input-field">
                                    <option>Price Range</option>
                                    <option>$0 - $500k</option>
                                    <option>$500k - $1M</option>
                                    <option>$1M - $2M</option>
                                    <option>$2M+</option>
                                </select>
                                <button className="btn-primary flex items-center justify-center">
                                    <Search className="w-5 h-5 mr-2" />
                                    Search
                                </button>
                            </div>
                        </motion.div>

                        {/* Quick Stats */}
                        <motion.div
                            className="flex flex-wrap gap-8 mt-10"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.4 }}
                        >
                            <div className="flex items-center gap-2">
                                <div className="w-10 h-10 bg-terracotta-500/20 rounded-lg flex items-center justify-center">
                                    <HomeIcon className="w-5 h-5 text-terracotta-400" />
                                </div>
                                <div>
                                    <div className="text-white font-semibold">2,500+</div>
                                    <div className="text-stone-400 text-sm">Properties</div>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-10 h-10 bg-sage-500/20 rounded-lg flex items-center justify-center">
                                    <Users className="w-5 h-5 text-sage-400" />
                                </div>
                                <div>
                                    <div className="text-white font-semibold">1,800+</div>
                                    <div className="text-stone-400 text-sm">Happy Clients</div>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-10 h-10 bg-amber-500/20 rounded-lg flex items-center justify-center">
                                    <Star className="w-5 h-5 text-amber-400" />
                                </div>
                                <div>
                                    <div className="text-white font-semibold">4.9</div>
                                    <div className="text-stone-400 text-sm">Rating</div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* Scroll Indicator */}
                <motion.div
                    className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                >
                    <div className="flex flex-col items-center">
                        <span className="text-stone-400 text-sm mb-2">Scroll to explore</span>
                        <div className="w-6 h-10 border-2 border-stone-400 rounded-full flex justify-center">
                            <div className="w-1.5 h-3 bg-stone-400 rounded-full mt-2 animate-bounce" />
                        </div>
                    </div>
                </motion.div>
            </section>

            {/* Stats Section */}
            <section className="py-16 bg-white">
                <div className="container-premium">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={index}
                                className="text-center"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                viewport={{ once: true }}
                            >
                                <div className="w-14 h-14 bg-navy-50 rounded-xl flex items-center justify-center mx-auto mb-4">
                                    <stat.icon className="w-7 h-7 text-navy-600" />
                                </div>
                                <div className="text-3xl font-bold text-navy-900 mb-1">{stat.value}</div>
                                <div className="text-stone-500 text-sm">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Properties */}
            <section className="py-20 bg-cream-100">
                <div className="container-premium">
                    <div className="text-center mb-12">
                        <motion.h2
                            className="section-title"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            Featured Properties
                        </motion.h2>
                        <motion.p
                            className="section-subtitle mx-auto"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            viewport={{ once: true }}
                        >
                            Explore our handpicked selection of premium properties in the most desirable locations
                        </motion.p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {featuredProperties.map((property, index) => (
                            <motion.div
                                key={property.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                viewport={{ once: true }}
                            >
                                <PropertyCard {...property} />
                            </motion.div>
                        ))}
                    </div>

                    <motion.div
                        className="text-center mt-12"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                    >
                        <Link
                            to="/properties"
                            className="inline-flex items-center btn-secondary group"
                        >
                            View All Properties
                            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* Services Section */}
            <section className="py-20 bg-white">
                <div className="container-premium">
                    <div className="text-center mb-12">
                        <motion.h2
                            className="section-title"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            Our Services
                        </motion.h2>
                        <motion.p
                            className="section-subtitle mx-auto"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            viewport={{ once: true }}
                        >
                            We provide comprehensive real estate solutions tailored to your needs
                        </motion.p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                title: 'Buy Property',
                                description: 'Find your perfect home from our extensive collection of verified properties',
                                features: ['Expert guidance', 'Best deals', 'Legal support'],
                                icon: Building,
                            },
                            {
                                title: 'Sell Property',
                                description: 'Get the best value for your property with our marketing expertise',
                                features: ['Free valuation', 'Quick sale', 'Best price'],
                                icon: TrendingUp,
                            },
                            {
                                title: 'Rent Property',
                                description: 'Discover rental properties that match your lifestyle and budget',
                                features: ['Verified listings', 'Negotiation support', 'Paperwork help'],
                                icon: HomeIcon,
                            },
                        ].map((service, index) => (
                            <motion.div
                                key={index}
                                className="card hover:shadow-card-hover transition-shadow"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                viewport={{ once: true }}
                            >
                                <div className="w-12 h-12 bg-terracotta-50 rounded-xl flex items-center justify-center mb-6">
                                    <service.icon className="w-6 h-6 text-terracotta-500" />
                                </div>
                                <h3 className="text-xl font-semibold text-navy-900 mb-3">{service.title}</h3>
                                <p className="text-stone-500 mb-6">{service.description}</p>
                                <ul className="space-y-2">
                                    {service.features.map((feature, idx) => (
                                        <li key={idx} className="flex items-center text-stone-600">
                                            <Check className="w-4 h-4 text-sage-500 mr-2" />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-20 bg-cream-100">
                <div className="container-premium">
                    <div className="text-center mb-12">
                        <motion.h2
                            className="section-title"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            What Our Clients Say
                        </motion.h2>
                        <motion.p
                            className="section-subtitle mx-auto"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            viewport={{ once: true }}
                        >
                            Don't just take our word for it — hear from our satisfied clients
                        </motion.p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {testimonials.map((testimonial, index) => (
                            <motion.div
                                key={index}
                                className="card"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                viewport={{ once: true }}
                            >
                                <div className="flex items-center mb-4">
                                    {[...Array(testimonial.rating)].map((_, i) => (
                                        <Star key={i} className="w-4 h-4 text-terracotta-400 fill-current" />
                                    ))}
                                </div>
                                <p className="text-stone-600 mb-6 leading-relaxed">"{testimonial.content}"</p>
                                <div className="flex items-center">
                                    <img
                                        src={testimonial.image}
                                        alt={testimonial.name}
                                        className="w-12 h-12 rounded-full mr-4 object-cover"
                                    />
                                    <div>
                                        <div className="font-semibold text-navy-900">{testimonial.name}</div>
                                        <div className="text-sm text-stone-500">{testimonial.role}</div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-navy-900">
                <div className="container-premium text-center">
                    <motion.h2
                        className="text-3xl md:text-4xl font-bold text-white mb-4"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        Ready to Find Your Dream Home?
                    </motion.h2>
                    <motion.p
                        className="text-lg text-stone-300 mb-8 max-w-2xl mx-auto"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        viewport={{ once: true }}
                    >
                        Join thousands of happy clients who found their perfect property with us.
                    </motion.p>
                    <motion.div
                        className="flex flex-col sm:flex-row gap-4 justify-center"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        viewport={{ once: true }}
                    >
                        <Link to="/properties" className="btn-secondary">
                            Browse Properties
                        </Link>
                        <Link to="/contact" className="btn-outline border-white text-white hover:bg-white hover:text-navy-900">
                            Contact Us
                        </Link>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default Home;