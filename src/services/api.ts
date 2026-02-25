import { Property, PropertyFilters, PaginatedResponse, SortOption, Agent, ApiResponse } from '../types';
import { properties, agents } from '../data/properties';

// Simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Error simulation
const shouldSimulateError = () => Math.random() < 0.05; // 5% chance of error

class ApiService {
  // Properties
  async getProperties(
    filters?: PropertyFilters,
    sort?: SortOption,
    page: number = 1,
    limit: number = 9
  ): Promise<ApiResponse<PaginatedResponse<Property>>> {
    await delay(500 + Math.random() * 500);

    if (shouldSimulateError()) {
      return { success: false, error: 'Failed to fetch properties. Please try again.' };
    }

    let filteredProperties = [...properties];

    // Apply filters
    if (filters) {
      if (filters.type) {
        filteredProperties = filteredProperties.filter(
          p => p.type.toLowerCase() === filters.type.toLowerCase()
        );
      }

      if (filters.priceRange) {
        const [min, max] = parsePriceRange(filters.priceRange);
        filteredProperties = filteredProperties.filter(
          p => p.price >= min && (max === Infinity || p.price <= max)
        );
      }

      if (filters.bedrooms) {
        const minBeds = parseInt(filters.bedrooms);
        filteredProperties = filteredProperties.filter(p => p.bedrooms >= minBeds);
      }

      if (filters.bathrooms) {
        const minBaths = parseInt(filters.bathrooms);
        filteredProperties = filteredProperties.filter(p => p.bathrooms >= minBaths);
      }

      if (filters.location) {
        filteredProperties = filteredProperties.filter(
          p => p.location.toLowerCase().includes(filters.location!.toLowerCase())
        );
      }

      if (filters.status) {
        filteredProperties = filteredProperties.filter(p => p.status === filters.status);
      }
    }

    // Apply sorting
    if (sort) {
      switch (sort) {
        case 'price-asc':
          filteredProperties.sort((a, b) => a.price - b.price);
          break;
        case 'price-desc':
          filteredProperties.sort((a, b) => b.price - a.price);
          break;
        case 'newest':
          filteredProperties.sort((a, b) => 
            new Date(b.updatedAt || 0).getTime() - new Date(a.updatedAt || 0).getTime()
          );
          break;
        case 'size-desc':
          filteredProperties.sort((a, b) => b.area - a.area);
          break;
        case 'featured':
        default:
          filteredProperties.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
      }
    }

    // Pagination
    const total = filteredProperties.length;
    const totalPages = Math.ceil(total / limit);
    const startIndex = (page - 1) * limit;
    const paginatedData = filteredProperties.slice(startIndex, startIndex + limit);

    return {
      success: true,
      data: {
        data: paginatedData,
        total,
        page,
        limit,
        totalPages,
      },
    };
  }

  async getPropertyById(id: number): Promise<ApiResponse<Property>> {
    await delay(400 + Math.random() * 300);

    if (shouldSimulateError()) {
      return { success: false, error: 'Failed to fetch property details.' };
    }

    const property = properties.find(p => p.id === id);

    if (!property) {
      return { success: false, error: 'Property not found' };
    }

    return { success: true, data: property };
  }

  async getFeaturedProperties(): Promise<ApiResponse<Property[]>> {
    await delay(400);

    const featured = properties.filter(p => p.featured);
    return { success: true, data: featured };
  }

  async searchProperties(query: string): Promise<ApiResponse<Property[]>> {
    await delay(300);

    const results = properties.filter(
      p =>
        p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.location.toLowerCase().includes(query.toLowerCase()) ||
        p.type.toLowerCase().includes(query.toLowerCase())
    );

    return { success: true, data: results };
  }

  // Agents
  async getAgents(): Promise<ApiResponse<Agent[]>> {
    await delay(400);

    return { success: true, data: agents };
  }

  async getAgentById(id: number): Promise<ApiResponse<Agent>> {
    await delay(300);

    const agent = agents.find(a => a.id === id);

    if (!agent) {
      return { success: false, error: 'Agent not found' };
    }

    return { success: true, data: agent };
  }

  // Contact form
  async submitContactForm(data: {
    name: string;
    email: string;
    phone: string;
    subject: string;
    message: string;
  }): Promise<ApiResponse<{ message: string }>> {
    await delay(1000);

    if (shouldSimulateError()) {
      return { success: false, error: 'Failed to send message. Please try again.' };
    }

    console.log('Contact form submitted:', data);
    return { success: true, data: { message: 'Message sent successfully!' } };
  }

  // Schedule tour
  async scheduleTour(data: {
    name: string;
    email: string;
    phone: string;
    preferredDate: string;
    preferredTime: string;
    message?: string;
    propertyId: number;
  }): Promise<ApiResponse<{ message: string }>> {
    await delay(1000);

    if (shouldSimulateError()) {
      return { success: false, error: 'Failed to schedule tour. Please try again.' };
    }

    console.log('Tour scheduled:', data);
    return { success: true, data: { message: 'Tour scheduled successfully!' } };
  }
}

function parsePriceRange(range: string): [number, number] {
  switch (range) {
    case '0-500000':
      return [0, 500000];
    case '500000-1000000':
      return [500000, 1000000];
    case '1000000-2000000':
      return [1000000, 2000000];
    case '2000000+':
      return [2000000, Infinity];
    default:
      return [0, Infinity];
  }
}

export const api = new ApiService();
export default api;
