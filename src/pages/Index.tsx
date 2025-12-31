import { Link } from 'react-router-dom';
import { ArrowRight, Building2, Users, Shield, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import SearchFilters, { FilterState } from '@/components/SearchFilters';
import PropertyCard from '@/components/PropertyCard';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { properties } from '@/lib/data';
import heroImage from '@/assets/hero-home.jpg';

const Index = () => {
  const featuredProperties = properties.filter((p) => p.featured).slice(0, 4);

  const handleSearch = (filters: FilterState) => {
    console.log('Search filters:', filters);
  };

  const stats = [
    { value: '10K+', label: 'Properties Listed' },
    { value: '5K+', label: 'Happy Clients' },
    { value: '500+', label: 'Expert Agents' },
    { value: '50+', label: 'Cities Covered' },
  ];

  const features = [
    {
      icon: Building2,
      title: 'Extensive Listings',
      description: 'Browse thousands of verified properties across multiple cities and neighborhoods.',
    },
    {
      icon: Users,
      title: 'Trusted Agents',
      description: 'Connect with verified real estate professionals ready to guide you.',
    },
    {
      icon: Shield,
      title: 'Secure Transactions',
      description: 'Your data and transactions are protected with enterprise-grade security.',
    },
    {
      icon: Star,
      title: 'Premium Support',
      description: 'Get dedicated support throughout your property journey.',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center pt-20">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src={heroImage}
            alt="Luxury home"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-hero-gradient" />
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto mb-10">
            <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground mb-6 animate-fade-up opacity-0 delay-100">
              Find Your Dream{' '}
              <span className="text-gradient">Home</span>
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto animate-fade-up opacity-0 delay-200">
              Discover exceptional properties and connect with trusted agents. Your perfect home is just a search away.
            </p>
          </div>

          {/* Search Box */}
          <div className="animate-fade-up opacity-0 delay-300">
            <SearchFilters onSearch={handleSearch} />
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 max-w-4xl mx-auto animate-fade-up opacity-0 delay-400">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="font-display text-3xl md:text-4xl font-bold text-secondary">
                  {stat.value}
                </div>
                <div className="text-sm text-primary-foreground/70 mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-primary-foreground/30 flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-primary-foreground/50 rounded-full" />
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-20 md:py-28 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-12">
            <div>
              <span className="text-secondary font-medium text-sm uppercase tracking-wider">
                Featured Listings
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-2">
                Explore Premium Properties
              </h2>
            </div>
            <Link to="/properties">
              <Button variant="outline" size="lg">
                View All Properties
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 md:py-28 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-secondary font-medium text-sm uppercase tracking-wider">
              Why Choose Us
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-2">
              Your Trusted Real Estate Partner
            </h2>
            <p className="text-muted-foreground mt-4">
              We're committed to making your property journey seamless and successful.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-card rounded-xl p-6 card-shadow hover:card-shadow-hover transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-secondary" />
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-28 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-secondary rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6">
              Ready to Find Your Perfect Property?
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-8">
              Join thousands of happy clients who found their dream homes through Dama_vision. Start your journey today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/properties">
                <Button variant="hero" size="xl">
                  Browse Properties
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Button variant="heroOutline" size="xl">
                Become an Agent
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
