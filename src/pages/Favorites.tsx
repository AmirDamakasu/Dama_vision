import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PropertyCard from '@/components/PropertyCard';
import { Button } from '@/components/ui/button';
import { properties } from '@/lib/data';
import { Heart, Trash2 } from 'lucide-react';

const Favorites = () => {
  // In a real app, this would come from a global state or backend
  const [favoriteIds, setFavoriteIds] = useState<string[]>(['1', '2', '4']);

  const favoriteProperties = properties.filter((p) => favoriteIds.includes(p.id));

  const removeFavorite = (id: string) => {
    setFavoriteIds((prev) => prev.filter((fId) => fId !== id));
  };

  const clearAll = () => {
    setFavoriteIds([]);
  };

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
            <span className="text-foreground">Favorites</span>
          </nav>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground">
                Saved Properties
              </h1>
              <p className="text-muted-foreground mt-2">
                {favoriteProperties.length}{' '}
                {favoriteProperties.length === 1 ? 'property' : 'properties'} saved
              </p>
            </div>
            {favoriteProperties.length > 0 && (
              <Button variant="outline" onClick={clearAll}>
                <Trash2 className="w-4 h-4 mr-2" />
                Clear All
              </Button>
            )}
          </div>
        </div>
      </section>

      {/* Favorites Grid */}
      <section className="py-8 pb-20">
        <div className="container mx-auto px-4">
          {favoriteProperties.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {favoriteProperties.map((property) => (
                <div key={property.id} className="relative">
                  <PropertyCard property={property} />
                  <button
                    onClick={() => removeFavorite(property.id)}
                    className="absolute top-3 right-3 z-10 w-10 h-10 bg-destructive text-destructive-foreground rounded-full flex items-center justify-center hover:bg-destructive/90 transition-colors"
                  >
                    <Heart className="w-5 h-5 fill-current" />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="w-10 h-10 text-muted-foreground" />
              </div>
              <h3 className="font-display text-2xl font-semibold text-foreground mb-3">
                No saved properties yet
              </h3>
              <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                Start exploring and save properties you're interested in. They'll appear here for easy access.
              </p>
              <Link to="/properties">
                <Button variant="hero" size="lg">
                  Browse Properties
                </Button>
              </Link>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Favorites;
