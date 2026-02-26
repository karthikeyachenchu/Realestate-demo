import React, { useState, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Grid, List, SlidersHorizontal, MapPin, Bed, Bath, Square, Car, Heart, X, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button, Input, Select, Badge } from '../components/ui';
import { PropertyCardSkeleton } from '../components/ui/Skeleton';
import { useProperties, useDebounce } from '../hooks';
import { useFavorites, useCompare, useToast } from '../context';
import { PropertyFilters, SortOption, Property, CompareProperty } from '../types';

const PropertyList: React.FC = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [filters, setFilters] = useState<PropertyFilters>({
    type: '',
    priceRange: '',
    bedrooms: '',
    bathrooms: '',
  });

  const debouncedSearch = useDebounce(searchTerm, 300);
  const { success, error: showError } = useToast();
  const { toggleFavorite, isFavorite } = useFavorites();
  const { addToCompare, removeFromCompare, isInCompare, canAddMore } = useCompare();

  // Build filters object with search term
  const activeFilters = useMemo(() => ({
    ...filters,
    location: debouncedSearch,
  }), [filters, debouncedSearch]);

  const { properties, loading, error, total, page, totalPages, setPage, refetch } = useProperties(activeFilters, sortBy);

  // Handle favorite toggle
  const handleFavoriteToggle = useCallback((e: React.MouseEvent, propertyId: number) => {
    e?.preventDefault();
    e?.stopPropagation();
    toggleFavorite(propertyId);
    const property = properties.find(p => p.id === propertyId);
    if (property) {
      if (isFavorite(propertyId)) {
        success(`Removed "${property.title}" from favorites`);
      } else {
        success(`Added "${property.title}" to favorites`);
      }
    }
  }, [toggleFavorite, isFavorite, properties, success]);

  // Handle compare toggle
  const handleCompareToggle = useCallback((e: React.MouseEvent, property: Property) => {
    e.preventDefault();
    e.stopPropagation();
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
  }, [addToCompare, removeFromCompare, isInCompare, canAddMore, success, showError]);

  // Clear all filters
  const clearFilters = () => {
    setFilters({
      type: '',
      priceRange: '',
      bedrooms: '',
      bathrooms: '',
    });
    setSearchTerm('');
  };

  // Check if any filters are active
  const hasActiveFilters = filters.type || filters.priceRange || filters.bedrooms || filters.bathrooms || searchTerm;

  // Format price
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  // Filter options
  const typeOptions = [
    { value: '', label: 'All Types' },
    { value: 'House', label: 'House' },
    { value: 'Apartment', label: 'Apartment' },
    { value: 'Villa', label: 'Villa' },
    { value: 'Condo', label: 'Condo' },
    { value: 'Penthouse', label: 'Penthouse' },
    { value: 'Townhouse', label: 'Townhouse' },
    { value: 'Studio', label: 'Studio' },
  ];

  const priceOptions = [
    { value: '', label: 'Any Price' },
    { value: '0-500000', label: '$0 - $500k' },
    { value: '500000-1000000', label: '$500k - $1M' },
    { value: '1000000-2000000', label: '$1M - $2M' },
    { value: '2000000+', label: '$2M+' },
  ];

  const bedroomOptions = [
    { value: '', label: 'Any Beds' },
    { value: '1', label: '1+ Beds' },
    { value: '2', label: '2+ Beds' },
    { value: '3', label: '3+ Beds' },
    { value: '4', label: '4+ Beds' },
  ];

  const bathroomOptions = [
    { value: '', label: 'Any Baths' },
    { value: '1', label: '1+ Baths' },
    { value: '2', label: '2+ Baths' },
    { value: '3', label: '3+ Baths' },
    { value: '4', label: '4+ Baths' },
  ];

  const sortOptions = [
    { value: 'featured', label: 'Featured' },
    { value: 'price-asc', label: 'Price: Low to High' },
    { value: 'price-desc', label: 'Price: High to Low' },
    { value: 'newest', label: 'Newest First' },
    { value: 'size-desc', label: 'Size: Large to Small' },
  ];

  return (
    <div className="py-12">
      <div className="container-premium">
        {/* Header */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="section-title">
            Property Listings
          </h1>
          <p className="section-subtitle">Discover your perfect property from our extensive collection</p>
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          className="card mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="flex flex-col lg:flex-row gap-4 mb-4">
            <div className="flex-1">
              <Input
                placeholder="Search by location, property name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                leftIcon={<Search className="w-5 h-5" />}
              />
            </div>
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              leftIcon={<SlidersHorizontal className="w-5 h-5" />}
            >
              Filters
              {hasActiveFilters && (
                <span className="ml-2 w-2 h-2 bg-terracotta-500 rounded-full" />
              )}
            </Button>
            <div className="flex items-center bg-stone-100 rounded-xl overflow-hidden">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-3 transition-colors ${viewMode === 'grid' ? 'bg-navy-900 text-white' : 'text-stone-500 hover:text-navy-900'}`}
              >
                <Grid className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-3 transition-colors ${viewMode === 'list' ? 'bg-navy-900 text-white' : 'text-stone-500 hover:text-navy-900'}`}
              >
                <List className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Filter Options */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-4 border-t border-stone-200">
                  <Select
                    options={typeOptions}
                    value={filters.type}
                    onChange={(value) => setFilters({ ...filters, type: value })}
                    placeholder="Property Type"
                  />
                  <Select
                    options={priceOptions}
                    value={filters.priceRange}
                    onChange={(value) => setFilters({ ...filters, priceRange: value })}
                    placeholder="Price Range"
                  />
                  <Select
                    options={bedroomOptions}
                    value={filters.bedrooms}
                    onChange={(value) => setFilters({ ...filters, bedrooms: value })}
                    placeholder="Bedrooms"
                  />
                  <Select
                    options={bathroomOptions}
                    value={filters.bathrooms}
                    onChange={(value) => setFilters({ ...filters, bathrooms: value })}
                    placeholder="Bathrooms"
                  />
                </div>
                {hasActiveFilters && (
                  <div className="flex justify-end pt-4">
                    <Button variant="ghost" size="sm" onClick={clearFilters} leftIcon={<X className="w-4 h-4" />}>
                      Clear All Filters
                    </Button>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Results Count and Sort */}
        <motion.div
          className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <p className="text-stone-500">
            Showing <span className="font-semibold text-navy-900">{total}</span> properties
          </p>
          <Select
            options={sortOptions}
            value={sortBy}
            onChange={(value) => setSortBy(value as SortOption)}
            placeholder="Sort by"
          />
        </motion.div>

        {/* Error State */}
        {error && (
          <motion.div
            className="card text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <p className="text-red-500 mb-4">{error}</p>
            <Button variant="primary" onClick={refetch}>
              Try Again
            </Button>
          </motion.div>
        )}

        {/* Loading State */}
        {loading && (
          <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8' : 'space-y-6'}>
            {[...Array(6)].map((_, i) => (
              <PropertyCardSkeleton key={i} />
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && properties.length === 0 && (
          <motion.div
            className="card text-center py-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-stone-400" />
            </div>
            <h3 className="text-xl font-semibold text-navy-900 mb-2">No properties found</h3>
            <p className="text-stone-500 mb-6">Try adjusting your filters or search term</p>
            <Button variant="primary" onClick={clearFilters}>
              Clear Filters
            </Button>
          </motion.div>
        )}

        {/* Property Grid/List */}
        {!loading && !error && properties.length > 0 && (
          <motion.div
            className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8' : 'space-y-6'}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            {properties.map((property, index) => (
              viewMode === 'grid' ? (
                <motion.div
                  key={property.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <PropertyCardModern
                    property={property}
                    isFavorite={isFavorite(property.id)}
                    isInCompare={isInCompare(property.id)}
                    onFavoriteToggle={(e) => handleFavoriteToggle(e, property.id)}
                    onCompareToggle={(e) => handleCompareToggle(e, property)}
                  />
                </motion.div>
              ) : (
                <motion.div
                  key={property.id}
                  className="property-card flex flex-col md:flex-row overflow-hidden"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="relative md:w-80 flex-shrink-0">
                    <img
                      src={property.image}
                      alt={property.title}
                      className="w-full h-64 md:h-full object-cover"
                    />
                    {property.featured && (
                      <div className="absolute top-4 left-4 bg-terracotta-500 text-white px-3 py-1.5 rounded-lg text-sm font-medium">
                        Featured
                      </div>
                    )}
                  </div>
                  <div className="flex-1 p-6">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-xl font-semibold text-navy-900">
                        {property.title}
                      </h3>
                      <span className="text-2xl font-bold text-terracotta-500">
                        {formatPrice(property.price)}
                      </span>
                    </div>
                    <div className="flex items-center text-stone-500 mb-6">
                      <MapPin className="w-4 h-4 mr-2" />
                      <span>{property.location}</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-6 mb-6">
                      <div className="flex items-center gap-2 text-stone-500">
                        <Bed className="w-4 h-4" />
                        <span>{property.bedrooms} Beds</span>
                      </div>
                      <div className="flex items-center gap-2 text-stone-500">
                        <Bath className="w-4 h-4" />
                        <span>{property.bathrooms} Baths</span>
                      </div>
                      <div className="flex items-center gap-2 text-stone-500">
                        <Square className="w-4 h-4" />
                        <span>{property.area.toLocaleString()} sqft</span>
                      </div>
                      <div className="flex items-center gap-2 text-stone-500">
                        <Car className="w-4 h-4" />
                        <span>{property.parking} Parking</span>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <Link to={`/property/${property.id}`} className="flex-1">
                        <Button variant="primary" fullWidth>
                          View Details
                        </Button>
                      </Link>
                      <Button
                        variant={isFavorite(property.id) ? 'primary' : 'outline'}
                        onClick={() => handleFavoriteToggle({} as React.MouseEvent, property.id)}
                      >
                        <Heart className={`w-5 h-5 ${isFavorite(property.id) ? 'fill-current' : ''}`} />
                      </Button>
                    </div>
                  </div>
                </motion.div>
              )
            ))}
          </motion.div>
        )}

        {/* Pagination */}
        {!loading && !error && totalPages > 1 && (
          <motion.div
            className="flex justify-center items-center gap-2 mt-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Button
              variant="outline"
              size="sm"
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
              leftIcon={<ChevronLeft className="w-4 h-4" />}
            >
              Previous
            </Button>
            <div className="flex gap-1">
              {[...Array(Math.min(5, totalPages))].map((_, i) => {
                let pageNum: number;
                if (totalPages <= 5) {
                  pageNum = i + 1;
                } else if (page <= 3) {
                  pageNum = i + 1;
                } else if (page >= totalPages - 2) {
                  pageNum = totalPages - 4 + i;
                } else {
                  pageNum = page - 2 + i;
                }
                return (
                  <Button
                    key={pageNum}
                    variant={page === pageNum ? 'primary' : 'ghost'}
                    size="sm"
                    onClick={() => setPage(pageNum)}
                  >
                    {pageNum}
                  </Button>
                );
              })}
            </div>
            <Button
              variant="outline"
              size="sm"
              disabled={page === totalPages}
              onClick={() => setPage(page + 1)}
              rightIcon={<ChevronRight className="w-4 h-4" />}
            >
              Next
            </Button>
          </motion.div>
        )}
      </div>
    </div>
  );
};

// Modern Property Card Component
interface PropertyCardModernProps {
  property: Property;
  isFavorite: boolean;
  isInCompare: boolean;
  onFavoriteToggle: (e: React.MouseEvent) => void;
  onCompareToggle: (e: React.MouseEvent) => void;
}

const PropertyCardModern: React.FC<PropertyCardModernProps> = ({
  property,
  isFavorite,
  isInCompare,
  onFavoriteToggle,
  onCompareToggle,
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
      <Link to={`/property/${property.id}`}>
        <div className="relative overflow-hidden">
          <img
            src={property.image}
            alt={property.title}
            className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {property.featured && (
            <div className="absolute top-4 left-4 bg-terracotta-500 text-white px-3 py-1.5 rounded-lg text-sm font-medium">
              Featured
            </div>
          )}
          <div className="absolute bottom-4 left-4">
            <span className="bg-navy-900/90 backdrop-blur-sm text-white text-sm font-medium px-3 py-1.5 rounded-lg">
              {property.type}
            </span>
          </div>
        </div>
      </Link>

      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <Link to={`/property/${property.id}`}>
            <h3 className="text-lg font-semibold text-navy-900 line-clamp-1 group-hover:text-terracotta-600 transition-colors">
              {property.title}
            </h3>
          </Link>
        </div>

        <p className="text-2xl font-bold text-terracotta-500 mb-3">
          {formatPrice(property.price)}
        </p>

        <div className="flex items-center text-stone-500 mb-4">
          <MapPin className="w-4 h-4 mr-1.5 flex-shrink-0" />
          <span className="text-sm truncate">{property.location}</span>
        </div>

        <div className="flex items-center gap-4 py-4 border-t border-stone-100">
          <div className="flex items-center text-stone-500">
            <Bed className="w-4 h-4 mr-1" />
            <span className="text-sm">{property.bedrooms}</span>
          </div>
          <div className="flex items-center text-stone-500">
            <Bath className="w-4 h-4 mr-1" />
            <span className="text-sm">{property.bathrooms}</span>
          </div>
          <div className="flex items-center text-stone-500">
            <Square className="w-4 h-4 mr-1" />
            <span className="text-sm">{property.area.toLocaleString()} sqft</span>
          </div>
          <div className="flex items-center text-stone-500">
            <Car className="w-4 h-4 mr-1" />
            <span className="text-sm">{property.parking}</span>
          </div>
        </div>

        <div className="flex gap-3">
          <Link to={`/property/${property.id}`} className="flex-1">
            <Button variant="outline" fullWidth>
              View Details
            </Button>
          </Link>
          <Button
            variant={isFavorite ? 'primary' : 'outline'}
            onClick={() => onFavoriteToggle({} as React.MouseEvent)}
          >
            <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PropertyList;
