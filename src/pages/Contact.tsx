import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, ChevronDown, MessageSquare } from 'lucide-react';
import { Button, Input, Select, Card, Badge } from '../components/ui';
import { useForm } from '../hooks';
import { useToast } from '../context';
import { offices } from '../data/properties';
import api from '../services/api';

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

const Contact: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const { success, error: showError } = useToast();

  const formConfig = {
    name: {
      initialValue: '',
      rules: [
        { required: true, message: 'Name is required' },
        { minLength: 2, message: 'Name must be at least 2 characters' },
      ],
    },
    email: {
      initialValue: '',
      rules: [
        { required: true, message: 'Email is required' },
        { pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Please enter a valid email' },
      ],
    },
    phone: {
      initialValue: '',
      rules: [
        { pattern: /^[\d\s\-+()]*$/, message: 'Please enter a valid phone number' },
      ],
    },
    subject: {
      initialValue: '',
      rules: [
        { required: true, message: 'Please select a subject' },
      ],
    },
    message: {
      initialValue: '',
      rules: [
        { required: true, message: 'Message is required' },
        { minLength: 10, message: 'Message must be at least 10 characters' },
      ],
    },
  };

  const {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    validateAll,
    reset,
  } = useForm(formConfig);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateAll()) {
      showError('Please fix the errors in the form');
      return;
    }

    setIsSubmitting(true);
    const response = await api.submitContactForm(values);

    if (response.success) {
      success('Message sent successfully! We\'ll get back to you within 24 hours.');
      setSubmitted(true);
      reset();
    } else {
      showError(response.error || 'Failed to send message. Please try again.');
    }

    setIsSubmitting(false);
  }, [validateAll, values, success, showError, reset]);

  const subjectOptions = [
    { value: '', label: 'Select a subject' },
    { value: 'buy', label: 'I want to buy a property' },
    { value: 'sell', label: 'I want to sell a property' },
    { value: 'rent', label: 'I\'m looking for rentals' },
    { value: 'schedule', label: 'Schedule a viewing' },
    { value: 'other', label: 'Other' },
  ];

  const faqs = [
    {
      question: 'How do I schedule a property viewing?',
      answer: 'You can schedule a viewing by contacting us through the form above, calling our office, or directly contacting one of our agents. We\'ll arrange a convenient time for you to visit the property.',
    },
    {
      question: 'What documents do I need to buy a property?',
      answer: 'Typically, you\'ll need proof of income, bank statements, ID verification, and pre-approval from a lender. Our agents will guide you through the complete process and help you prepare all necessary documentation.',
    },
    {
      question: 'Do you charge for property consultations?',
      answer: 'Initial consultations are completely free. We believe in providing value first and helping you make informed decisions about your real estate investments.',
    },
    {
      question: 'How long does the buying process take?',
      answer: 'On average, it takes 30-45 days from offer acceptance to closing, though this can vary based on financing, inspections, and other factors. We work to make the process as smooth and quick as possible.',
    },
    {
      question: 'Can you help me sell my property?',
      answer: 'Absolutely! We offer comprehensive selling services including property valuation, marketing, staging advice, and negotiation support. Contact us for a free property assessment.',
    },
    {
      question: 'What areas do you serve?',
      answer: 'We have offices in New York, Los Angeles, Miami, and Chicago, and we serve the greater metropolitan areas of each city. We can also help with relocations to other regions.',
    },
  ];

  return (
    <div className="pt-24 pb-12 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Badge variant="secondary" className="mb-4">Contact Us</Badge>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-display text-gradient mb-6">
            Get in Touch
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Have questions? Want to schedule a viewing? We're here to help you every step of the way.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Card className="p-8">
              <h2 className="text-2xl font-bold text-white mb-6">Send us a Message</h2>

              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    className="text-center py-12"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle className="w-10 h-10 text-green-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-2">Message Sent!</h3>
                    <p className="text-gray-400 mb-6">We'll get back to you within 24 hours.</p>
                    <Button variant="outline" onClick={() => setSubmitted(false)}>
                      Send Another Message
                    </Button>
                  </motion.div>
                ) : (
                  <motion.form
                    onSubmit={handleSubmit}
                    className="space-y-6"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Input
                        label="Your Name"
                        name="name"
                        placeholder="John Doe"
                        value={values.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        onBlur={() => handleBlur('name')}
                        error={touched.name ? errors.name || undefined : undefined}
                        required
                      />
                      <Input
                        label="Email Address"
                        name="email"
                        type="email"
                        placeholder="john@example.com"
                        value={values.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        onBlur={() => handleBlur('email')}
                        error={touched.email ? errors.email || undefined : undefined}
                        required
                      />
                    </div>
                    <Input
                      label="Phone Number"
                      name="phone"
                      type="tel"
                      placeholder="+1 234 567 890"
                      value={values.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      onBlur={() => handleBlur('phone')}
                      error={touched.phone ? errors.phone || undefined : undefined}
                    />
                    <Select
                      label="Subject"
                      name="subject"
                      options={subjectOptions}
                      value={values.subject}
                      onChange={(value) => handleChange('subject', value)}
                      error={touched.subject ? errors.subject || undefined : undefined}
                      required
                    />
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Message <span className="text-red-400">*</span>
                      </label>
                      <textarea
                        name="message"
                        value={values.message}
                        onChange={(e) => handleChange('message', e.target.value)}
                        onBlur={() => handleBlur('message')}
                        rows={5}
                        placeholder="Tell us how we can help you..."
                        className={`w-full bg-dark-secondary-100/50 border rounded-xl px-4 py-3 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 transition-all resize-none ${touched.message && errors.message
                            ? 'border-red-500 focus:border-red-400 focus:ring-red-400/20'
                            : 'border-dark-secondary-300/30 focus:border-dark-primary-400 focus:ring-dark-primary-400/20'
                          }`}
                      />
                      {touched.message && errors.message && (
                        <p className="mt-1 text-sm text-red-400">{errors.message}</p>
                      )}
                    </div>
                    <Button
                      type="submit"
                      variant="primary"
                      fullWidth
                      isLoading={isSubmitting}
                      leftIcon={<Send className="w-5 h-5" />}
                    >
                      Send Message
                    </Button>
                  </motion.form>
                )}
              </AnimatePresence>
            </Card>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="p-8">
              <h2 className="text-2xl font-bold text-white mb-6">Contact Information</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-dark-primary-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-dark-primary-400" />
                  </div>
                  <div>
                    <p className="font-medium text-white mb-1">Phone</p>
                    <a href="tel:+1234567890" className="text-gray-400 hover:text-dark-primary-400 transition-colors">
                      +1 234 567 890
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-dark-primary-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-dark-primary-400" />
                  </div>
                  <div>
                    <p className="font-medium text-white mb-1">Email</p>
                    <a href="mailto:info@estatehub.com" className="text-gray-400 hover:text-dark-primary-400 transition-colors">
                      info@estatehub.com
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-dark-primary-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-dark-primary-400" />
                  </div>
                  <div>
                    <p className="font-medium text-white mb-1">Head Office</p>
                    <p className="text-gray-400">123 Main Street, New York, NY 10001</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-dark-primary-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-dark-primary-400" />
                  </div>
                  <div>
                    <p className="font-medium text-white mb-1">Business Hours</p>
                    <p className="text-gray-400">Monday - Friday: 9:00 AM - 6:00 PM</p>
                    <p className="text-gray-400">Saturday: 10:00 AM - 4:00 PM</p>
                    <p className="text-gray-400">Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Map Placeholder */}
            <Card className="overflow-hidden">
              <div className="h-64 bg-dark-secondary-100/50 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-dark-primary-400 mx-auto mb-3" />
                  <p className="text-gray-400">Interactive Map</p>
                  <p className="text-gray-500 text-sm">Coming Soon</p>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Office Locations */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold text-white text-center mb-12">Our Office Locations</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {offices.map((office, index) => (
              <motion.div
                key={office.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card hover className="h-full">
                  <h3 className="text-xl font-bold text-white mb-4">{office.city}</h3>
                  <div className="space-y-3">
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-dark-primary-400 mt-1 flex-shrink-0" />
                      <p className="text-gray-400 text-sm">{office.address}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-dark-primary-400 flex-shrink-0" />
                      <a href={`tel:${office.phone}`} className="text-gray-400 text-sm hover:text-dark-primary-400 transition-colors">
                        {office.phone}
                      </a>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-dark-primary-400 flex-shrink-0" />
                      <a href={`mailto:${office.email}`} className="text-gray-400 text-sm hover:text-dark-primary-400 transition-colors">
                        {office.email}
                      </a>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* FAQ Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-center mb-12">
            <Badge variant="primary" className="mb-4">FAQ</Badge>
            <h2 className="text-3xl font-bold text-white mb-4">Frequently Asked Questions</h2>
            <p className="text-gray-400">Find answers to common questions about our services</p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card
                  hover
                  className="cursor-pointer"
                  onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <MessageSquare className="w-5 h-5 text-dark-primary-400 mt-0.5 flex-shrink-0" />
                      <h3 className="font-semibold text-white">{faq.question}</h3>
                    </div>
                    <motion.div
                      animate={{ rotate: expandedFaq === index ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronDown className="w-5 h-5 text-gray-400" />
                    </motion.div>
                  </div>
                  <AnimatePresence>
                    {expandedFaq === index && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <p className="text-gray-400 mt-4 pl-8">{faq.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default Contact;
