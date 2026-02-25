import { useState, useEffect, useCallback } from 'react';
import { Property, PropertyFilters, PaginatedResponse, SortOption } from '../types';
import api from '../services/api';

interface UsePropertiesReturn {
  properties: Property[];
  loading: boolean;
  error: string | null;
  total: number;
  page: number;
  totalPages: number;
  refetch: () => void;
  setPage: (page: number) => void;
}

export const useProperties = (
  filters?: PropertyFilters,
  sort?: SortOption,
  initialPage: number = 1,
  limit: number = 9
): UsePropertiesReturn => {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState<Omit<PaginatedResponse<Property>, 'data'>>({
    total: 0,
    page: initialPage,
    limit,
    totalPages: 0,
  });

  const fetchProperties = useCallback(async () => {
    setLoading(true);
    setError(null);

    const response = await api.getProperties(filters, sort, pagination.page, limit);

    if (response.success && response.data) {
      setProperties(response.data.data);
      setPagination({
        total: response.data.total,
        page: response.data.page,
        limit: response.data.limit,
        totalPages: response.data.totalPages,
      });
    } else {
      setError(response.error || 'Failed to fetch properties');
    }

    setLoading(false);
  }, [filters, sort, pagination.page, limit]);

  useEffect(() => {
    fetchProperties();
  }, [fetchProperties]);

  const refetch = useCallback(() => {
    fetchProperties();
  }, [fetchProperties]);

  const setPage = useCallback((newPage: number) => {
    setPagination(prev => ({ ...prev, page: newPage }));
  }, []);

  return {
    properties,
    loading,
    error,
    total: pagination.total,
    page: pagination.page,
    totalPages: pagination.totalPages,
    refetch,
    setPage,
  };
};

interface UsePropertyReturn {
  property: Property | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export const useProperty = (id: number): UsePropertyReturn => {
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProperty = useCallback(async () => {
    if (!id) return;

    setLoading(true);
    setError(null);

    const response = await api.getPropertyById(id);

    if (response.success && response.data) {
      setProperty(response.data);
    } else {
      setError(response.error || 'Property not found');
    }

    setLoading(false);
  }, [id]);

  useEffect(() => {
    fetchProperty();
  }, [fetchProperty]);

  return {
    property,
    loading,
    error,
    refetch: fetchProperty,
  };
};

export default useProperties;
