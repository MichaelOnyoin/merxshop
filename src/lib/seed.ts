import { collection, addDoc, getDocs, query, limit } from 'firebase/firestore';
import { db } from './firebase';

const PRODUCTS_SEED = [
  {
    name: 'Stealth Horizon Headphones',
    description: 'Developed for true audio enthusiasts, the Stealth Horizon Headphones deliver crystal clear sound with deep, immersive bass. Features a record-breaking 60-hour battery life and advanced noise cancellation tech.',
    price: 299,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&auto=format&fit=crop',
    category: 'Electronics',
    rating: 4.8,
    stock: 15,
    isFeatured: true
  },
  {
    name: 'Urban Explorer Backpack',
    description: 'Designed for the modern nomad, this backpack combines durability with style. Made from ballistic nylon with weather-proof zippers and a padded 16-inch laptop compartment.',
    price: 89,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=800&auto=format&fit=crop',
    category: 'Accessories',
    rating: 4.5,
    stock: 42
  },
  {
    name: 'Titanium Edge Smartwatch',
    description: 'The ultimate fitness companion. Tracking your heart rate, sleep, and workouts with precision. Water-resistant up to 50 meters and featuring a durable titanium frame.',
    price: 349,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800&auto=format&fit=crop',
    category: 'Electronics',
    rating: 4.9,
    stock: 8,
    isFeatured: true
  },
  {
    name: 'Minimalist Walnut Desk',
    description: 'Handcrafted solid walnut desk for modern workspaces. Sustainably sourced and built to last a lifetime.',
    price: 599,
    image: 'https://images.unsplash.com/photo-1530099486328-e021101a494a?q=80&w=800&auto=format&fit=crop',
    category: 'Furniture',
    rating: 4.7,
    stock: 5
  },
  {
    name: 'Nebula Pro Drone',
    description: '4K camera drone with advanced obstacle avoidance and 35-minute flight time. Perfect for creators.',
    price: 899,
    image: 'https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?q=80&w=800&auto=format&fit=crop',
    category: 'Electronics',
    rating: 4.6,
    stock: 12
  },
  {
    name: 'Core Training Shoes',
    description: 'Lightweight and durable training shoes for high performance. Designed for multidirectional movement.',
    price: 120,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800&auto=format&fit=crop',
    category: 'Fashion',
    rating: 4.4,
    stock: 25
  }
];

export const seedProducts = async () => {
  try {
    const q = query(collection(db, 'products'), limit(1));
    const snapshot = await getDocs(q);
    
    if (snapshot.empty) {
      console.log('Seeding products...');
      const promises = PRODUCTS_SEED.map(product => addDoc(collection(db, 'products'), product));
      await Promise.all(promises);
      console.log('Products seeded successfully');
    }
  } catch (error) {
    console.error('Error seeding products:', error);
  }
};
