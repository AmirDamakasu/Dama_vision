import { useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface SearchFiltersProps {
  onSearch: (filters: FilterState) => void;
  compact?: boolean;
}

export interface FilterState {
  query: string;
  propertyType: string;
  listingType: string;
  minPrice: string;
  maxPrice: string;
  bedrooms: string;
}

const initialFilters: FilterState = {
  query: '',
  propertyType: 'all',
  listingType: 'all',
  minPrice: '',
  maxPrice: '',
  bedrooms: 'any',
};

const SearchFilters = ({ onSearch, compact = false }: SearchFiltersProps) => {
  const [filters, setFilters] = useState<FilterState>(initialFilters);
  const [showAdvanced, setShowAdvanced] = useState(false);

  const updateFilter = (key: keyof FilterState, value: string) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onSearch(newFilters);
  };

  const resetFilters = () => {
    setFilters(initialFilters);
    onSearch(initialFilters);
  };

  const hasActiveFilters = Object.entries(filters).some(
    ([key, value]) => value !== '' && value !== 'all' && value !== 'any'
  );

  if (compact) {
    return (
      <div className="bg-card rounded-xl p-4 card-shadow">
        <div className="flex flex-col md:flex-row gap-3">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search by location, property name..."
              value={filters.query}
              onChange={(e) => updateFilter('query', e.target.value)}
              className="pl-10 h-12"
            />
          </div>

          {/* Property Type */}
          <Select
            value={filters.propertyType}
            onValueChange={(value) => updateFilter('propertyType', value)}
          >
            <SelectTrigger className="w-full md:w-40 h-12">
              <SelectValue placeholder="Property Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="house">House</SelectItem>
              <SelectItem value="apartment">Apartment</SelectItem>
              <SelectItem value="land">Land</SelectItem>
              <SelectItem value="shop">Commercial</SelectItem>
            </SelectContent>
          </Select>

          {/* Listing Type */}
          <Select
            value={filters.listingType}
            onValueChange={(value) => updateFilter('listingType', value)}
          >
            <SelectTrigger className="w-full md:w-32 h-12">
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="sale">For Sale</SelectItem>
              <SelectItem value="rent">For Rent</SelectItem>
            </SelectContent>
          </Select>

          {/* Toggle Advanced */}
          <Button
            variant={showAdvanced ? 'secondary' : 'outline'}
            size="lg"
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="h-12"
          >
            <SlidersHorizontal className="w-4 h-4 mr-2" />
            Filters
          </Button>

          {hasActiveFilters && (
            <Button variant="ghost" size="lg" onClick={resetFilters} className="h-12">
              <X className="w-4 h-4 mr-2" />
              Clear
            </Button>
          )}
        </div>

        {/* Advanced Filters */}
        {showAdvanced && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-4 pt-4 border-t border-border animate-fade-in">
            <div className="flex gap-2">
              <Input
                type="number"
                placeholder="Min Price"
                value={filters.minPrice}
                onChange={(e) => updateFilter('minPrice', e.target.value)}
                className="h-10"
              />
              <Input
                type="number"
                placeholder="Max Price"
                value={filters.maxPrice}
                onChange={(e) => updateFilter('maxPrice', e.target.value)}
                className="h-10"
              />
            </div>

            <Select
              value={filters.bedrooms}
              onValueChange={(value) => updateFilter('bedrooms', value)}
            >
              <SelectTrigger className="h-10">
                <SelectValue placeholder="Bedrooms" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="any">Any Bedrooms</SelectItem>
                <SelectItem value="1">1+ Bedroom</SelectItem>
                <SelectItem value="2">2+ Bedrooms</SelectItem>
                <SelectItem value="3">3+ Bedrooms</SelectItem>
                <SelectItem value="4">4+ Bedrooms</SelectItem>
                <SelectItem value="5">5+ Bedrooms</SelectItem>
              </SelectContent>
            </Select>
          </div>
        )}
      </div>
    );
  }

  // Hero Search (Full Size)
  return (
    <div className="bg-card/95 backdrop-blur-lg rounded-2xl p-6 md:p-8 card-shadow max-w-4xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Search Input */}
        <div className="md:col-span-2 relative">
          <label className="text-xs font-medium text-muted-foreground mb-2 block">
            Location
          </label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="City, neighborhood, or address"
              value={filters.query}
              onChange={(e) => updateFilter('query', e.target.value)}
              className="pl-10 h-12 text-base"
            />
          </div>
        </div>

        {/* Property Type */}
        <div>
          <label className="text-xs font-medium text-muted-foreground mb-2 block">
            Property Type
          </label>
          <Select
            value={filters.propertyType}
            onValueChange={(value) => updateFilter('propertyType', value)}
          >
            <SelectTrigger className="h-12">
              <SelectValue placeholder="All Types" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="house">House</SelectItem>
              <SelectItem value="apartment">Apartment</SelectItem>
              <SelectItem value="land">Land</SelectItem>
              <SelectItem value="shop">Commercial</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Listing Type */}
        <div>
          <label className="text-xs font-medium text-muted-foreground mb-2 block">
            Listing Type
          </label>
          <Select
            value={filters.listingType}
            onValueChange={(value) => updateFilter('listingType', value)}
          >
            <SelectTrigger className="h-12">
              <SelectValue placeholder="Buy or Rent" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Buy or Rent</SelectItem>
              <SelectItem value="sale">For Sale</SelectItem>
              <SelectItem value="rent">For Rent</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="mt-6 flex justify-center">
        <Button variant="hero" size="xl" className="min-w-[200px]">
          <Search className="w-5 h-5 mr-2" />
          Search Properties
        </Button>
      </div>
    </div>
  );
};

export default SearchFilters;
