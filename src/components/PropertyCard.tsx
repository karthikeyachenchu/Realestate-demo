import React from 'react';
import { Bed, Bath, Square, Car, Heart, MapPin, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

interface PropertyCardProps {
  id: number;
  title: string;
  type: string;
  price: number;
  location: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  parking: number;
  image: string;
  featured?: boolean;
}

const PropertyCard: React.FC<PropertyCardProps> = ({
  id,
  title,
  type,
  price,
  location,
  bedrooms,
  bathrooms,
  area,
  parking,
  image,
  featured = false,
}) => {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <motion.div
      className="property-card group cursor-pointer"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      whileHover={{ y: -10 }}
    >
      <div className="relative overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-primary-100/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        {featured && (
          <motion.div
            className="absolute top-4 left-4 bg-gradient-to-r from-dark-accent-400 to-dark-accent-500 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-glow"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Featured
          </motion.div>
        )}
        <motion.button
          className="absolute top-4 right-4 w-12 h-12 glass-effect rounded-xl flex items-center justify-center shadow-lg hover:shadow-glow transition-all duration-300 group"
          whileHover={{ scale: 1.1, rotate: 15 }}
          whileTap={{ scale: 0.9 }}
        >
          <Heart className="w-5 h-5 text-gray-300 group-hover:text-red-400 transition-colors duration-300" />
        </motion.button>
        <div className="absolute bottom-4 left-4">
          <span className="text-white text-sm font-bold bg-gradient-to-r from-dark-primary-500 to-dark-primary-600 px-4 py-2 rounded-xl backdrop-blur-sm border border-dark-primary-400/30">
            {type}
          </span>
        </div>
      </div>

      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-semibold text-white group-hover:text-gradient transition-all duration-300">
            {title}
          </h3>
          <span className="text-2xl font-bold text-gradient">
            {formatPrice(price)}
          </span>
        </div>

        <div className="flex items-center text-gray-400 mb-6">
          <MapPin className="w-4 h-4 mr-2" />
          <span className="text-sm">{location}</span>
        </div>

        <div className="flex items-center justify-between pb-6 mb-6 border-b border-dark-secondary-300/30">
          <div className="flex items-center space-x-2 text-gray-400">
            <Bed className="w-4 h-4" />
            <span className="text-sm">{bedrooms} Beds</span>
          </div>
          <div className="flex items-center space-x-2 text-gray-400">
            <Bath className="w-4 h-4" />
            <span className="text-sm">{bathrooms} Baths</span>
          </div>
          <div className="flex items-center space-x-2 text-gray-400">
            <Square className="w-4 h-4" />
            <span className="text-sm">{area} sqft</span>
          </div>
          <div className="flex items-center space-x-2 text-gray-400">
            <Car className="w-4 h-4" />
            <span className="text-sm">{parking}</span>
          </div>
        </div>

        <Link
          to={`/property/${id}`}
          className="block w-full text-center btn-primary"
        >
          View Details
        </Link>
      </div>
    </motion.div>
  );
};

export default PropertyCard;
