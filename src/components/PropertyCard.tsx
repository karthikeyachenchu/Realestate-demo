import React from 'react';
import { Bed, Bath, Square, Car, Heart, MapPin } from 'lucide-react';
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
    <div className="property-card group cursor-pointer">
      <div className="relative overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {featured && (
          <div className="absolute top-4 left-4 bg-terracotta-500 text-white px-3 py-1.5 rounded-lg text-sm font-medium">
            Featured
          </div>
        )}
        <button
          className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-soft hover:bg-white transition-colors"
          aria-label="Save property"
        >
          <Heart className="w-5 h-5 text-stone-400 hover:text-terracotta-500 transition-colors" />
        </button>
        <div className="absolute bottom-4 left-4">
          <span className="bg-navy-900/90 backdrop-blur-sm text-white text-sm font-medium px-3 py-1.5 rounded-lg">
            {type}
          </span>
        </div>
      </div>

      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-semibold text-navy-900 line-clamp-1 group-hover:text-terracotta-600 transition-colors">
            {title}
          </h3>
        </div>

        <p className="text-2xl font-bold text-terracotta-500 mb-3">
          {formatPrice(price)}
        </p>

        <div className="flex items-center text-stone-500 mb-4">
          <MapPin className="w-4 h-4 mr-1.5 flex-shrink-0" />
          <span className="text-sm truncate">{location}</span>
        </div>

        <div className="flex items-center gap-4 py-4 border-t border-stone-100">
          <div className="flex items-center text-stone-500">
            <Bed className="w-4 h-4 mr-1" />
            <span className="text-sm">{bedrooms}</span>
          </div>
          <div className="flex items-center text-stone-500">
            <Bath className="w-4 h-4 mr-1" />
            <span className="text-sm">{bathrooms}</span>
          </div>
          <div className="flex items-center text-stone-500">
            <Square className="w-4 h-4 mr-1" />
            <span className="text-sm">{area.toLocaleString()} sqft</span>
          </div>
          <div className="flex items-center text-stone-500">
            <Car className="w-4 h-4 mr-1" />
            <span className="text-sm">{parking}</span>
          </div>
        </div>

        <Link
          to={`/property/${id}`}
          className="block w-full text-center btn-outline mt-2"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default PropertyCard;
