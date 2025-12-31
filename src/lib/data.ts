export interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  location: {
    city: string;
    state: string;
    address: string;
  };
  propertyType: 'house' | 'apartment' | 'land' | 'shop';
  listingType: 'sale' | 'rent';
  bedrooms: number;
  bathrooms: number;
  area: number;
  images: string[];
  status: 'available' | 'sold' | 'rented';
  features: string[];
  agent: Agent;
  createdAt: string;
  featured?: boolean;
}

export interface Agent {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  verified: boolean;
  rating: number;
  listingsCount: number;
  bio: string;
}

export const agents: Agent[] = [
  {
    id: '1',
    name: 'Sarah Mitchell',
    email: 'sarah@realconnect.com',
    phone: '+1 (555) 123-4567',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
    verified: true,
    rating: 4.9,
    listingsCount: 45,
    bio: 'Luxury real estate specialist with 10+ years of experience in premium properties.',
  },
  {
    id: '2',
    name: 'James Wilson',
    email: 'james@realconnect.com',
    phone: '+1 (555) 234-5678',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop',
    verified: true,
    rating: 4.8,
    listingsCount: 32,
    bio: 'Expert in commercial and residential properties across metropolitan areas.',
  },
  {
    id: '3',
    name: 'Emily Chen',
    email: 'emily@realconnect.com',
    phone: '+1 (555) 345-6789',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop',
    verified: true,
    rating: 4.7,
    listingsCount: 28,
    bio: 'First-time homebuyer specialist dedicated to making dreams come true.',
  },
];

export const properties: Property[] = [
  {
    id: '1',
    title: 'Modern Luxury Villa with Ocean View',
    description: 'Experience coastal living at its finest in this stunning modern villa. Floor-to-ceiling windows offer breathtaking ocean views, while the open-concept design creates a seamless flow between indoor and outdoor spaces. The gourmet kitchen features top-of-the-line appliances, and the master suite includes a private balcony overlooking the water.',
    price: 2850000,
    location: {
      city: 'Malibu',
      state: 'California',
      address: '2847 Pacific Coast Highway',
    },
    propertyType: 'house',
    listingType: 'sale',
    bedrooms: 5,
    bathrooms: 4,
    area: 4500,
    images: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop',
    ],
    status: 'available',
    features: ['Ocean View', 'Pool', 'Smart Home', 'Wine Cellar', 'Home Theater'],
    agent: agents[0],
    createdAt: '2024-01-15',
    featured: true,
  },
  {
    id: '2',
    title: 'Penthouse Suite in Downtown',
    description: 'Live above the city in this spectacular penthouse offering 360-degree skyline views. This ultra-modern residence features a private elevator, expansive terraces, and floor-to-ceiling windows throughout. The chef\'s kitchen opens to a grand living area perfect for entertaining.',
    price: 4500000,
    location: {
      city: 'New York',
      state: 'New York',
      address: '432 Park Avenue, PH',
    },
    propertyType: 'apartment',
    listingType: 'sale',
    bedrooms: 4,
    bathrooms: 5,
    area: 5200,
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop',
    ],
    status: 'available',
    features: ['Skyline Views', 'Private Elevator', 'Concierge', 'Gym', 'Rooftop Access'],
    agent: agents[1],
    createdAt: '2024-01-20',
    featured: true,
  },
  {
    id: '3',
    title: 'Charming Craftsman Bungalow',
    description: 'This beautifully restored craftsman bungalow blends original architectural details with modern updates. Hardwood floors, built-in cabinetry, and a stunning fireplace create warmth throughout. The updated kitchen and baths maintain period-appropriate aesthetics while offering contemporary functionality.',
    price: 875000,
    location: {
      city: 'Portland',
      state: 'Oregon',
      address: '1234 NE Alberta Street',
    },
    propertyType: 'house',
    listingType: 'sale',
    bedrooms: 3,
    bathrooms: 2,
    area: 2100,
    images: [
      'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=800&h=600&fit=crop',
    ],
    status: 'available',
    features: ['Original Details', 'Updated Kitchen', 'Garden', 'Garage', 'Near Parks'],
    agent: agents[2],
    createdAt: '2024-02-01',
    featured: false,
  },
  {
    id: '4',
    title: 'Contemporary Loft in Arts District',
    description: 'Industrial chic meets modern luxury in this stunning loft conversion. Soaring 16-foot ceilings, exposed brick walls, and oversized factory windows create an inspiring living space. The open floor plan offers flexibility for living and working, with a private bedroom suite tucked away for tranquility.',
    price: 5500,
    location: {
      city: 'Los Angeles',
      state: 'California',
      address: '789 Traction Avenue, Unit 4',
    },
    propertyType: 'apartment',
    listingType: 'rent',
    bedrooms: 2,
    bathrooms: 2,
    area: 1800,
    images: [
      'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?w=800&h=600&fit=crop',
    ],
    status: 'available',
    features: ['High Ceilings', 'Exposed Brick', 'In-unit Laundry', 'Parking', 'Rooftop'],
    agent: agents[0],
    createdAt: '2024-02-05',
    featured: true,
  },
  {
    id: '5',
    title: 'Mediterranean Estate with Vineyard',
    description: 'A rare opportunity to own a piece of wine country paradise. This magnificent Mediterranean estate sits on 10 acres of producing vineyards with stunning valley views. The main residence features authentic details imported from Italy, while the guest house and wine cave complete this extraordinary property.',
    price: 8750000,
    location: {
      city: 'Napa',
      state: 'California',
      address: '5678 Silverado Trail',
    },
    propertyType: 'house',
    listingType: 'sale',
    bedrooms: 6,
    bathrooms: 7,
    area: 8500,
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&h=600&fit=crop',
    ],
    status: 'available',
    features: ['Vineyard', 'Wine Cave', 'Guest House', 'Pool', 'Valley Views'],
    agent: agents[1],
    createdAt: '2024-02-10',
    featured: true,
  },
  {
    id: '6',
    title: 'Prime Commercial Space',
    description: 'High-visibility retail or office space in the heart of downtown. This corner location offers excellent foot traffic and proximity to public transit. The flexible floor plan can accommodate various business types, with options for build-out assistance.',
    price: 12000,
    location: {
      city: 'Seattle',
      state: 'Washington',
      address: '100 Pike Street, Ground Floor',
    },
    propertyType: 'shop',
    listingType: 'rent',
    bedrooms: 0,
    bathrooms: 2,
    area: 3500,
    images: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1604328698692-f76ea9498e76?w=800&h=600&fit=crop',
    ],
    status: 'available',
    features: ['Corner Location', 'High Visibility', 'Transit Access', 'Storage', 'Loading Dock'],
    agent: agents[2],
    createdAt: '2024-02-15',
    featured: false,
  },
];

export const formatPrice = (price: number, listingType: 'sale' | 'rent'): string => {
  if (listingType === 'rent') {
    return `$${price.toLocaleString()}/mo`;
  }
  return `$${price.toLocaleString()}`;
};

export const getPropertyTypeLabel = (type: Property['propertyType']): string => {
  const labels = {
    house: 'House',
    apartment: 'Apartment',
    land: 'Land',
    shop: 'Commercial',
  };
  return labels[type];
};
