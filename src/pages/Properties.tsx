import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PropertyCard from '@/components/PropertyCard';
import SearchFilters, { FilterState } from '@/components/SearchFilters';
import { properties } from '@/lib/data';
import { Building2 } from 'lucide-react';

const Properties = () => {
  const [filters, setFilters] = useState<FilterState>({
    query: '',
    propertyType: 'all',
    listingType: 'all',
    minPrice: '',
    maxPrice: '',
    bedrooms: 'any',
  });

  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
      // Query filter
      if (filters.query) {
        const query = filters.query.toLowerCase();
        const matchesQuery =
          property.title.toLowerCase().includes(query) ||
          property.location.city.toLowerCase().includes(query) ||
          property.location.state.toLowerCase().includes(query) ||
          property.location.address.toLowerCase().includes(query);
        if (!matchesQuery) return false;
      }

      // Property type filter
      if (filters.propertyType !== 'all' && property.propertyType !== filters.propertyType) {
        return false;
      }

      // Listing type filter
      if (filters.listingType !== 'all' && property.listingType !== filters.listingType) {
        return false;
      }

      // Price filters
      if (filters.minPrice && property.price < parseInt(filters.minPrice)) {
        return false;
      }
      if (filters.maxPrice && property.price > parseInt(filters.maxPrice)) {
        return false;
      }

      // Bedrooms filter
      if (filters.bedrooms !== 'any' && property.bedrooms < parseInt(filters.bedrooms)) {
        return false;
      }

      return true;
    });
  }, [filters]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Header */}
      <section className="pt-24 pb-8 md:pt-32 md:pb-12 bg-muted">
        <div className="container mx-auto px-4">
          <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
            <Link to="/" className="hover:text-foreground transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-foreground">Properties</span>
          </nav>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground">
            Browse Properties
          </h1>
          <p className="text-muted-foreground mt-2">
            Discover your perfect property from our extensive listings
          </p>
        </div>
      </section>

      {/* Search & Results */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          {/* Filters */}
          <SearchFilters onSearch={setFilters} compact />

          {/* Results Count */}
          <div className="flex items-center justify-between mt-8 mb-6">
            <p className="text-muted-foreground">
              <span className="font-semibold text-foreground">{filteredProperties.length}</span>{' '}
              {filteredProperties.length === 1 ? 'property' : 'properties'} found
            </p>
          </div>

          {/* Property Grid */}
          {filteredProperties.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProperties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                <Building2 className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                No properties found
              </h3>
              <p className="text-muted-foreground">
                Try adjusting your search filters to find more properties.
              </p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Properties;
