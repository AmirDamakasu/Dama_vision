import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { properties, formatPrice, getPropertyTypeLabel } from '@/lib/data';
import {
  MapPin,
  Bed,
  Bath,
  Square,
  Heart,
  Share2,
  Phone,
  Mail,
  MessageCircle,
  BadgeCheck,
  Star,
  ChevronLeft,
  ChevronRight,
  X,
  Calendar,
  Home,
} from 'lucide-react';

const PropertyDetails = () => {
  const { id } = useParams();
  const property = properties.find((p) => p.id === id);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  if (!property) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 pt-32 text-center">
          <h1 className="font-display text-3xl font-bold text-foreground mb-4">
            Property Not Found
          </h1>
          <p className="text-muted-foreground mb-8">
            The property you're looking for doesn't exist.
          </p>
          <Link to="/properties">
            <Button variant="hero">Browse All Properties</Button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % property.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) =>
      prev === 0 ? property.images.length - 1 : prev - 1
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Breadcrumb */}
      <section className="pt-24 pb-4 md:pt-28 bg-background">
        <div className="container mx-auto px-4">
          <nav className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-foreground transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link to="/properties" className="hover:text-foreground transition-colors">
              Properties
            </Link>
            <span>/</span>
            <span className="text-foreground line-clamp-1">{property.title}</span>
          </nav>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="pb-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Main Image */}
            <div
              className="relative aspect-[4/3] rounded-xl overflow-hidden cursor-pointer group"
              onClick={() => setIsGalleryOpen(true)}
            >
              <img
                src={property.images[0]}
                alt={property.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-4 left-4 text-primary-foreground opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-sm font-medium">View Gallery</span>
              </div>
            </div>

            {/* Thumbnail Grid */}
            <div className="grid grid-cols-2 gap-4">
              {property.images.slice(1, 5).map((image, index) => (
                <div
                  key={index}
                  className="relative aspect-[4/3] rounded-xl overflow-hidden cursor-pointer group"
                  onClick={() => {
                    setCurrentImageIndex(index + 1);
                    setIsGalleryOpen(true);
                  }}
                >
                  <img
                    src={image}
                    alt={`${property.title} ${index + 2}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {index === 3 && property.images.length > 5 && (
                    <div className="absolute inset-0 bg-primary/60 flex items-center justify-center">
                      <span className="text-primary-foreground font-semibold text-lg">
                        +{property.images.length - 5} more
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Property Info */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Header */}
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <Badge className="bg-secondary text-secondary-foreground">
                    {property.listingType === 'rent' ? 'For Rent' : 'For Sale'}
                  </Badge>
                  <Badge variant="outline">
                    {getPropertyTypeLabel(property.propertyType)}
                  </Badge>
                  {property.status === 'available' && (
                    <Badge className="bg-emerald-500 text-white">Available</Badge>
                  )}
                </div>

                <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-3">
                  {property.title}
                </h1>

                <div className="flex items-center gap-1 text-muted-foreground">
                  <MapPin className="w-5 h-5" />
                  <span>
                    {property.location.address}, {property.location.city},{' '}
                    {property.location.state}
                  </span>
                </div>

                <div className="flex items-center gap-4 mt-6">
                  <span className="font-display text-3xl md:text-4xl font-bold text-secondary">
                    {formatPrice(property.price, property.listingType)}
                  </span>

                  <div className="flex gap-2">
                    <button
                      onClick={() => setIsFavorite(!isFavorite)}
                      className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all ${
                        isFavorite
                          ? 'bg-destructive border-destructive text-destructive-foreground'
                          : 'border-border hover:border-destructive hover:text-destructive'
                      }`}
                    >
                      <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
                    </button>
                    <button className="w-10 h-10 rounded-full border border-border hover:border-foreground flex items-center justify-center transition-all">
                      <Share2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 bg-muted rounded-xl">
                {property.bedrooms > 0 && (
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-card rounded-lg flex items-center justify-center">
                      <Bed className="w-6 h-6 text-secondary" />
                    </div>
                    <div>
                      <span className="text-xl font-bold text-foreground">
                        {property.bedrooms}
                      </span>
                      <p className="text-sm text-muted-foreground">Bedrooms</p>
                    </div>
                  </div>
                )}
                {property.bathrooms > 0 && (
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-card rounded-lg flex items-center justify-center">
                      <Bath className="w-6 h-6 text-secondary" />
                    </div>
                    <div>
                      <span className="text-xl font-bold text-foreground">
                        {property.bathrooms}
                      </span>
                      <p className="text-sm text-muted-foreground">Bathrooms</p>
                    </div>
                  </div>
                )}
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-card rounded-lg flex items-center justify-center">
                    <Square className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <span className="text-xl font-bold text-foreground">
                      {property.area.toLocaleString()}
                    </span>
                    <p className="text-sm text-muted-foreground">Sq. Ft.</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-card rounded-lg flex items-center justify-center">
                    <Home className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <span className="text-xl font-bold text-foreground capitalize">
                      {property.propertyType}
                    </span>
                    <p className="text-sm text-muted-foreground">Type</p>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div>
                <h2 className="font-display text-xl font-semibold text-foreground mb-4">
                  About This Property
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  {property.description}
                </p>
              </div>

              {/* Features */}
              <div>
                <h2 className="font-display text-xl font-semibold text-foreground mb-4">
                  Features & Amenities
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {property.features.map((feature, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 p-3 bg-muted rounded-lg"
                    >
                      <div className="w-2 h-2 bg-secondary rounded-full" />
                      <span className="text-sm text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar - Agent Card */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 bg-card rounded-xl p-6 card-shadow">
                <h3 className="font-display text-lg font-semibold text-foreground mb-4">
                  Listed by Agent
                </h3>

                <div className="flex items-center gap-4 mb-6">
                  <img
                    src={property.agent.avatar}
                    alt={property.agent.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div>
                    <div className="flex items-center gap-1">
                      <span className="font-semibold text-foreground">
                        {property.agent.name}
                      </span>
                      {property.agent.verified && (
                        <BadgeCheck className="w-5 h-5 text-secondary" />
                      )}
                    </div>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Star className="w-4 h-4 fill-secondary text-secondary" />
                      <span>{property.agent.rating}</span>
                      <span className="mx-1">•</span>
                      <span>{property.agent.listingsCount} listings</span>
                    </div>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground mb-6">
                  {property.agent.bio}
                </p>

                <div className="space-y-3">
                  <Button variant="hero" className="w-full" size="lg">
                    <Phone className="w-4 h-4 mr-2" />
                    Call Agent
                  </Button>
                  <Button variant="outline" className="w-full" size="lg">
                    <Mail className="w-4 h-4 mr-2" />
                    Send Email
                  </Button>
                  <Button variant="subtle" className="w-full" size="lg">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    WhatsApp
                  </Button>
                </div>

                <div className="mt-6 pt-6 border-t border-border">
                  <Button variant="outline" className="w-full" size="lg">
                    <Calendar className="w-4 h-4 mr-2" />
                    Schedule Inspection
                  </Button>
                </div>

                <p className="text-xs text-muted-foreground text-center mt-4">
                  Listed on {new Date(property.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fullscreen Gallery */}
      {isGalleryOpen && (
        <div className="fixed inset-0 z-50 bg-primary/95 flex items-center justify-center">
          <button
            onClick={() => setIsGalleryOpen(false)}
            className="absolute top-4 right-4 w-12 h-12 bg-primary-foreground/10 rounded-full flex items-center justify-center text-primary-foreground hover:bg-primary-foreground/20 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            onClick={prevImage}
            className="absolute left-4 w-12 h-12 bg-primary-foreground/10 rounded-full flex items-center justify-center text-primary-foreground hover:bg-primary-foreground/20 transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={nextImage}
            className="absolute right-4 w-12 h-12 bg-primary-foreground/10 rounded-full flex items-center justify-center text-primary-foreground hover:bg-primary-foreground/20 transition-colors"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <img
            src={property.images[currentImageIndex]}
            alt={`${property.title} ${currentImageIndex + 1}`}
            className="max-w-[90vw] max-h-[85vh] object-contain rounded-lg"
          />

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {property.images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentImageIndex
                    ? 'bg-secondary w-6'
                    : 'bg-primary-foreground/30'
                }`}
              />
            ))}
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default PropertyDetails;
