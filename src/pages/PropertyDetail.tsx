import React, { useState, useCallback } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bed,
  Bath,
  Square,
  Car,
  MapPin,
  Phone,
  Mail,
  Heart,
  Share2,
  Maximize2,
  ChevronLeft,
  ChevronRight,
  Check,
  X,
  Calendar,
  Clock,
  User,
  MessageSquare,
  ArrowLeft,
} from 'lucide-react';
import { Button, Input, Card, Badge, Modal } from '../components/ui';
import { PropertyDetailSkeleton } from '../components/ui/Skeleton';
import { useProperty } from '../hooks';
import { useFavorites, useCompare, useToast } from '../context';
import { Property, CompareProperty } from '../types';
import api from '../services/api';

const PropertyDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const propertyId = parseInt(id || '0');

  const [currentImage, setCurrentImage] = useState(0);
  const [showLightbox, setShowLightbox] = useState(false);
  const [showTourModal, setShowTourModal] = useState(false);
  const [tourForm, setTourForm] = useState({
    name: '',
    email: '',
    phone: '',
    preferredDate: '',
    preferredTime: '',
    message: '',
  });
  const [tourSubmitting, setTourSubmitting] = useState(false);

  const { property, loading, error, refetch } = useProperty(propertyId);
  const { toggleFavorite, isFavorite } = useFavorites();
  const { addToCompare, removeFromCompare, isInCompare, canAddMore } = useCompare();
  const { success, error: showError } = useToast();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const nextImage = () => {
    if (property?.images) {
      setCurrentImage((prev) => (prev + 1) % property.images!.length);
    }
  };

  const prevImage = () => {
    if (property?.images) {
      setCurrentImage((prev) => (prev - 1 + property.images!.length) % property.images!.length);
    }
  };

  const handleFavoriteToggle = useCallback(() => {
    if (!property) return;
    toggleFavorite(property.id);
    if (isFavorite(property.id)) {
      success(`Removed "${property.title}" from favorites`);
    } else {
      success(`Added "${property.title}" to favorites`);
    }
  }, [property, toggleFavorite, isFavorite, success]);

  const handleCompareToggle = useCallback(() => {
    if (!property) return;
    const compareProperty: CompareProperty = {
      id: property.id,
      title: property.title,
      type: property.type,
      price: property.price,
      bedrooms: property.bedrooms,
      bathrooms: property.bathrooms,
      area: property.area,
      location: property.location,
      image: property.image,
    };

    if (isInCompare(property.id)) {
      removeFromCompare(property.id);
      success(`Removed "${property.title}" from comparison`);
    } else {
      if (!canAddMore) {
        showError('Maximum 4 properties can be compared at once');
        return;
      }
      addToCompare(compareProperty);
      success(`Added "${property.title}" to comparison`);
    }
  }, [property, isInCompare, removeFromCompare, addToCompare, canAddMore, success, showError]);

  const handleShare = useCallback(async () => {
    if (!property) return;
    try {
      await navigator.share({
        title: property.title,
        text: `Check out this property: ${property.title}`,
        url: window.location.href,
      });
      success('Link copied to clipboard!');
    } catch {
      navigator.clipboard.writeText(window.location.href);
      success('Link copied to clipboard!');
    }
  }, [property, success]);

  const handleTourSubmit = async () => {
    if (!property) return;

    if (!tourForm.name || !tourForm.email || !tourForm.phone || !tourForm.preferredDate) {
      showError('Please fill in all required fields');
      return;
    }

    setTourSubmitting(true);
    const response = await api.scheduleTour({
      ...tourForm,
      propertyId: property.id,
    });

    if (response.success) {
      success('Tour scheduled successfully! Our agent will contact you soon.');
      setShowTourModal(false);
      setTourForm({
        name: '',
        email: '',
        phone: '',
        preferredDate: '',
        preferredTime: '',
        message: '',
      });
    } else {
      showError(response.error || 'Failed to schedule tour');
    }

    setTourSubmitting(false);
  };

  // Loading state
  if (loading) {
    return <PropertyDetailSkeleton />;
  }

  // Error state
  if (error || !property) {
    return (
      <div className="pt-24 pb-12 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-card p-12 text-center">
            <div className="w-20 h-20 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <X className="w-10 h-10 text-red-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Property not found</h3>
            <p className="text-gray-400 mb-6">{error || 'The property you\'re looking for doesn\'t exist.'}</p>
            <Link to="/properties">
              <Button variant="primary" leftIcon={<ArrowLeft className="w-4 h-4" />}>
                Back to Properties
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const images = property.images || [property.image];
  const amenities = property.amenities || [];
  const features = property.features || [];
  const agent = property.agent;

  return (
    <div className="pt-24 pb-12 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <motion.div
          className="flex items-center space-x-2 text-sm mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link to="/" className="text-gray-400 hover:text-white transition-colors">
            Home
          </Link>
          <span className="text-gray-600">/</span>
          <Link to="/properties" className="text-gray-400 hover:text-white transition-colors">
            Properties
          </Link>
          <span className="text-gray-600">/</span>
          <span className="text-white">{property.title}</span>
        </motion.div>

        {/* Image Gallery */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="relative rounded-2xl overflow-hidden">
            <img
              src={images[currentImage]}
              alt={property.title}
              className="w-full h-96 md:h-[600px] object-cover cursor-pointer"
              onClick={() => setShowLightbox(true)}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-primary-100/50 via-transparent to-transparent" />

            {/* Navigation Arrows */}
            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 glass-effect rounded-full flex items-center justify-center hover:shadow-glow transition-all duration-300"
            >
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 glass-effect rounded-full flex items-center justify-center hover:shadow-glow transition-all duration-300"
            >
              <ChevronRight className="w-6 h-6 text-white" />
            </button>

            {/* Action Buttons */}
            <div className="absolute top-4 right-4 flex space-x-2">
              <motion.button
                onClick={handleFavoriteToggle}
                className="w-10 h-10 glass-effect rounded-full flex items-center justify-center hover:shadow-glow transition-all duration-300"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Heart className={`w-5 h-5 ${isFavorite(property.id) ? 'text-red-400 fill-current' : 'text-white'}`} />
              </motion.button>
              <motion.button
                onClick={handleShare}
                className="w-10 h-10 glass-effect rounded-full flex items-center justify-center hover:shadow-glow transition-all duration-300"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Share2 className="w-5 h-5 text-white" />
              </motion.button>
              <motion.button
                onClick={() => setShowLightbox(true)}
                className="w-10 h-10 glass-effect rounded-full flex items-center justify-center hover:shadow-glow transition-all duration-300"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Maximize2 className="w-5 h-5 text-white" />
              </motion.button>
            </div>

            {/* Image Counter */}
            <div className="absolute bottom-4 left-4 glass-effect px-4 py-2 rounded-full">
              <span className="text-white text-sm font-medium">
                {currentImage + 1} / {images.length}
              </span>
            </div>
          </div>

          {/* Thumbnails */}
          <div className="flex gap-2 mt-4 overflow-x-auto pb-2">
            {images.map((image, index) => (
              <motion.button
                key={index}
                onClick={() => setCurrentImage(index)}
                className={`flex-shrink-0 w-24 h-24 rounded-xl overflow-hidden border-2 transition-all duration-300 ${currentImage === index ? 'border-dark-primary-500 shadow-glow' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <img
                  src={image}
                  alt={`${property.title} ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </motion.button>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Property Info */}
            <motion.div
              className="glass-card p-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-6">
                <div>
                  <Badge variant="primary" className="mb-3">
                    {property.type}
                  </Badge>
                  <h1 className="text-3xl md:text-4xl font-bold font-display text-gradient mb-2">
                    {property.title}
                  </h1>
                  <div className="flex items-center text-gray-400">
                    <MapPin className="w-5 h-5 mr-2" />
                    <span>{property.location}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl md:text-4xl font-bold text-gradient">
                    {formatPrice(property.price)}
                  </div>
                  <div className="text-gray-400">
                    ${Math.round(property.price / property.area).toLocaleString()}/sqft
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-6 border-y border-dark-secondary-300/30">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-dark-primary-500/20 rounded-xl flex items-center justify-center">
                    <Bed className="w-6 h-6 text-dark-primary-400" />
                  </div>
                  <div>
                    <div className="text-white font-semibold">{property.bedrooms}</div>
                    <div className="text-gray-500 text-sm">Bedrooms</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-dark-primary-500/20 rounded-xl flex items-center justify-center">
                    <Bath className="w-6 h-6 text-dark-primary-400" />
                  </div>
                  <div>
                    <div className="text-white font-semibold">{property.bathrooms}</div>
                    <div className="text-gray-500 text-sm">Bathrooms</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-dark-primary-500/20 rounded-xl flex items-center justify-center">
                    <Square className="w-6 h-6 text-dark-primary-400" />
                  </div>
                  <div>
                    <div className="text-white font-semibold">{property.area.toLocaleString()}</div>
                    <div className="text-gray-500 text-sm">Sqft</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-dark-primary-500/20 rounded-xl flex items-center justify-center">
                    <Car className="w-6 h-6 text-dark-primary-400" />
                  </div>
                  <div>
                    <div className="text-white font-semibold">{property.parking}</div>
                    <div className="text-gray-500 text-sm">Parking</div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Description */}
            {property.description && (
              <motion.div
                className="glass-card p-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <h2 className="text-2xl font-bold text-white mb-4">Description</h2>
                <p className="text-gray-300 leading-relaxed">{property.description}</p>
              </motion.div>
            )}

            {/* Features */}
            {features.length > 0 && (
              <motion.div
                className="glass-card p-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <h2 className="text-2xl font-bold text-white mb-6">Features & Amenities</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  {features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="w-6 h-6 bg-green-500/20 rounded-full flex items-center justify-center">
                        <Check className="w-4 h-4 text-green-400" />
                      </div>
                      <span className="text-gray-300">{feature}</span>
                    </div>
                  ))}
                </div>
                {amenities.length > 0 && (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-6 border-t border-dark-secondary-300/30">
                    {amenities.map((amenity, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-dark-primary-500/20 rounded-lg flex items-center justify-center">
                          <span className="text-dark-primary-400 text-sm">{amenity.icon}</span>
                        </div>
                        <span className="text-gray-300">{amenity.name}</span>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}

            {/* Location */}
            <motion.div
              className="glass-card p-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <h2 className="text-2xl font-bold text-white mb-4">Location</h2>
              <div className="rounded-xl overflow-hidden bg-dark-secondary-100/50 h-64 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-dark-primary-400 mx-auto mb-3" />
                  <p className="text-gray-400">{property.location}</p>
                  <p className="text-gray-500 text-sm mt-1">Interactive map coming soon</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Agent */}
            {agent && (
              <motion.div
                className="glass-card p-6 sticky top-24"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <h3 className="text-xl font-bold text-white mb-4">Contact Agent</h3>
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={agent.image}
                    alt={agent.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-semibold text-white">{agent.name}</div>
                    <div className="text-sm text-gray-400">{agent.role}</div>
                  </div>
                </div>
                <div className="space-y-3 mb-6">
                  <a
                    href={`tel:${agent.phone}`}
                    className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    <span>{agent.phone}</span>
                  </a>
                  <a
                    href={`mailto:${agent.email}`}
                    className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    <span>{agent.email}</span>
                  </a>
                </div>
                <div className="space-y-3">
                  <Button variant="primary" fullWidth onClick={() => setShowTourModal(true)}>
                    <Calendar className="w-4 h-4 mr-2" />
                    Schedule a Tour
                  </Button>
                  <a href={`mailto:${agent.email}`} className="block">
                    <Button variant="outline" fullWidth>
                      <MessageSquare className="w-4 h-4 mr-2" />
                      Send Message
                    </Button>
                  </a>
                </div>
              </motion.div>
            )}

            {/* Property Details */}
            <motion.div
              className="glass-card p-6"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <h3 className="text-xl font-bold text-white mb-4">Property Details</h3>
              <div className="space-y-4">
                <div className="flex justify-between py-2 border-b border-dark-secondary-300/30">
                  <span className="text-gray-400">Property ID</span>
                  <span className="font-medium text-white">#{property.id}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-dark-secondary-300/30">
                  <span className="text-gray-400">Property Type</span>
                  <span className="font-medium text-white">{property.type}</span>
                </div>
                {property.yearBuilt && (
                  <div className="flex justify-between py-2 border-b border-dark-secondary-300/30">
                    <span className="text-gray-400">Year Built</span>
                    <span className="font-medium text-white">{property.yearBuilt}</span>
                  </div>
                )}
                <div className="flex justify-between py-2 border-b border-dark-secondary-300/30">
                  <span className="text-gray-400">Price per sqft</span>
                  <span className="font-medium text-white">
                    ${Math.round(property.price / property.area).toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-gray-400">Status</span>
                  <Badge variant={property.status === 'For Sale' ? 'success' : 'info'}>
                    {property.status || 'For Sale'}
                  </Badge>
                </div>
              </div>
            </motion.div>

            {/* Compare Button */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <Button
                variant={isInCompare(property.id) ? 'primary' : 'outline'}
                fullWidth
                onClick={handleCompareToggle}
              >
                {isInCompare(property.id) ? 'Remove from Compare' : 'Add to Compare'}
              </Button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Image Lightbox */}
      <Modal
        isOpen={showLightbox}
        onClose={() => setShowLightbox(false)}
        size="full"
        showCloseButton
      >
        <div className="relative">
          <img
            src={images[currentImage]}
            alt={property.title}
            className="w-full max-h-[80vh] object-contain"
          />
          <button
            onClick={prevImage}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 glass-effect rounded-full flex items-center justify-center hover:shadow-glow transition-all"
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>
          <button
            onClick={nextImage}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 glass-effect rounded-full flex items-center justify-center hover:shadow-glow transition-all"
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </button>
        </div>
        <div className="flex gap-2 mt-4 overflow-x-auto">
          {images.map((image, index) => (
            <button
              key={index}
              onClick={() => setCurrentImage(index)}
              className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${currentImage === index ? 'border-dark-primary-500' : 'border-transparent opacity-50'
                }`}
            >
              <img src={image} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      </Modal>

      {/* Schedule Tour Modal */}
      <Modal
        isOpen={showTourModal}
        onClose={() => setShowTourModal(false)}
        title="Schedule a Tour"
        size="md"
      >
        <div className="space-y-4">
          <Input
            label="Full Name"
            placeholder="John Doe"
            value={tourForm.name}
            onChange={(e) => setTourForm({ ...tourForm, name: e.target.value })}
            leftIcon={<User className="w-5 h-5" />}
          />
          <Input
            label="Email"
            type="email"
            placeholder="john@example.com"
            value={tourForm.email}
            onChange={(e) => setTourForm({ ...tourForm, email: e.target.value })}
            leftIcon={<Mail className="w-5 h-5" />}
          />
          <Input
            label="Phone"
            type="tel"
            placeholder="+1 234 567 890"
            value={tourForm.phone}
            onChange={(e) => setTourForm({ ...tourForm, phone: e.target.value })}
            leftIcon={<Phone className="w-5 h-5" />}
          />
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Preferred Date"
              type="date"
              value={tourForm.preferredDate}
              onChange={(e) => setTourForm({ ...tourForm, preferredDate: e.target.value })}
              leftIcon={<Calendar className="w-5 h-5" />}
            />
            <Input
              label="Preferred Time"
              type="time"
              value={tourForm.preferredTime}
              onChange={(e) => setTourForm({ ...tourForm, preferredTime: e.target.value })}
              leftIcon={<Clock className="w-5 h-5" />}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Message (Optional)
            </label>
            <textarea
              placeholder="Any specific requirements..."
              value={tourForm.message}
              onChange={(e) => setTourForm({ ...tourForm, message: e.target.value })}
              className="w-full bg-dark-secondary-100/50 border border-dark-secondary-300/30 rounded-xl px-4 py-3 text-gray-100 placeholder-gray-500 focus:outline-none focus:border-dark-primary-400 focus:ring-2 focus:ring-dark-primary-400/20 transition-all resize-none"
              rows={3}
            />
          </div>
          <Button
            variant="primary"
            fullWidth
            isLoading={tourSubmitting}
            onClick={handleTourSubmit}
          >
            Schedule Tour
          </Button>
        </div>
      </Modal>
    </div>
  );
};

export default PropertyDetail;
