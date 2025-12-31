import { Link } from 'react-router-dom';
import { Heart, MapPin, Bed, Bath, Square, BadgeCheck } from 'lucide-react';
import { Property, formatPrice, getPropertyTypeLabel } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useState } from 'react';

interface PropertyCardProps {
  property: Property;
}

const PropertyCard = ({ property }: PropertyCardProps) => {
  const [isFavorite, setIsFavorite] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <Link
      to={`/property/${property.id}`}
      className="group block bg-card rounded-xl overflow-hidden card-shadow hover:card-shadow-hover transition-all duration-300 hover:-translate-y-1"
    >
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden">
        {!imageLoaded && (
          <div className="absolute inset-0 bg-muted animate-pulse" />
        )}
        <img
          src={property.images[0]}
          alt={property.title}
          className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          onLoad={() => setImageLoaded(true)}
        />
        
        {/* Overlay Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          <Badge className="bg-secondary text-secondary-foreground font-semibold px-3 py-1">
            {property.listingType === 'rent' ? 'For Rent' : 'For Sale'}
          </Badge>
          {property.featured && (
            <Badge className="bg-primary text-primary-foreground px-3 py-1">
              Featured
            </Badge>
          )}
        </div>

        {/* Favorite Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            setIsFavorite(!isFavorite);
          }}
          className={`absolute top-3 right-3 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 ${
            isFavorite
              ? 'bg-destructive text-destructive-foreground'
              : 'bg-card/80 backdrop-blur-sm text-muted-foreground hover:text-destructive'
          }`}
        >
          <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
        </button>

        {/* Price Tag */}
        <div className="absolute bottom-3 left-3 bg-card/90 backdrop-blur-sm rounded-lg px-4 py-2">
          <span className="font-display text-xl font-bold text-foreground">
            {formatPrice(property.price, property.listingType)}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Property Type */}
        <span className="text-sm text-secondary font-medium">
          {getPropertyTypeLabel(property.propertyType)}
        </span>

        {/* Title */}
        <h3 className="font-display text-lg font-semibold text-foreground mt-1 line-clamp-1 group-hover:text-secondary transition-colors">
          {property.title}
        </h3>

        {/* Location */}
        <div className="flex items-center gap-1 text-muted-foreground mt-2">
          <MapPin className="w-4 h-4" />
          <span className="text-sm line-clamp-1">
            {property.location.city}, {property.location.state}
          </span>
        </div>

        {/* Stats */}
        <div className="flex items-center gap-4 mt-4 pt-4 border-t border-border">
          {property.bedrooms > 0 && (
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Bed className="w-4 h-4" />
              <span className="text-sm">{property.bedrooms} Beds</span>
            </div>
          )}
          {property.bathrooms > 0 && (
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Bath className="w-4 h-4" />
              <span className="text-sm">{property.bathrooms} Baths</span>
            </div>
          )}
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Square className="w-4 h-4" />
            <span className="text-sm">{property.area.toLocaleString()} sqft</span>
          </div>
        </div>

        {/* Agent */}
        <div className="flex items-center gap-3 mt-4 pt-4 border-t border-border">
          <img
            src={property.agent.avatar}
            alt={property.agent.name}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1">
              <span className="text-sm font-medium text-foreground truncate">
                {property.agent.name}
              </span>
              {property.agent.verified && (
                <BadgeCheck className="w-4 h-4 text-secondary flex-shrink-0" />
              )}
            </div>
            <span className="text-xs text-muted-foreground">Agent</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default PropertyCard;
