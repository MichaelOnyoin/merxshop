import React, { useEffect, useState } from 'react';
import { collection, getDocs, query, where, limit } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Product } from '@/store/useCart';
import ProductCard from '@/components/ProductCard';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { ArrowRight, Zap, ShieldCheck, Globe } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Stealth Horizon Headphones',
    description: 'Noise-cancelling wireless headphones with 40-hour battery life.',
    price: 299,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&auto=format&fit=crop',
    category: 'Electronics',
    rating: 4.8,
    stock: 15,
    isFeatured: true
  },
  {
    id: '2',
    name: 'Urban Explorer Backpack',
    description: 'Weather-resistant backpack with dedicated laptop compartment.',
    price: 89,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=800&auto=format&fit=crop',
    category: 'Accessories',
    rating: 4.5,
    stock: 42
  },
  {
    id: '3',
    name: 'Titanium Edge Smartwatch',
    description: 'Next-gen smartwatch with health tracking and GPS.',
    price: 349,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800&auto=format&fit=crop',
    category: 'Electronics',
    rating: 4.9,
    stock: 8,
    isFeatured: true
  },
  {
    id: '4',
    name: 'Minimalist Walnut Desk',
    description: 'Handcrafted solid walnut desk for modern workspaces.',
    price: 599,
    image: 'https://images.unsplash.com/photo-1530099486328-e021101a494a?q=80&w=800&auto=format&fit=crop',
    category: 'Furniture',
    rating: 4.7,
    stock: 5
  },
  {
    id: '5',
    name: 'Nebula Pro Drone',
    description: '4K camera drone with advanced obstacle avoidance.',
    price: 899,
    image: 'https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?q=80&w=800&auto=format&fit=crop',
    category: 'Electronics',
    rating: 4.6,
    stock: 12
  },
  {
    id: '6',
    name: 'Core Training Shoes',
    description: 'Lightweight and durable training shoes for high performance.',
    price: 120,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800&auto=format&fit=crop',
    category: 'Fashion',
    rating: 4.4,
    stock: 25
  }
];

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, 'products'));
        const docs = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product));
        
        if (docs.length > 0) {
          setProducts(docs);
        } else {
          // If no products in DB, use mock data temporarily
          setProducts(MOCK_PRODUCTS);
        }
      } catch (error) {
        console.error("Error fetching products:", error);
        setProducts(MOCK_PRODUCTS);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative h-[100vh] flex items-center overflow-hidden bg-neutral-900 text-white">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2000&auto=format&fit=crop" 
            className="w-full h-full object-cover opacity-40"
            alt="Hero background"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl space-y-8"
          >
            <Badge className="bg-white/10 text-white border-white/20 px-4 py-1.5 backdrop-blur-sm text-sm">
              New Season Arrival 2026
            </Badge>
            <h1 className="text-5xl sm:text-7xl font-bold leading-[1.1] tracking-tight">
              Elevate Your <span className="text-neutral-400">Digital</span> Lifestyle.
            </h1>
            <p className="text-lg sm:text-xl text-neutral-300 max-w-lg leading-relaxed">
              Explore our curated collection of premium electronics, fashion, and home essentials. Quality meets modern design.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Button size="lg" className="h-14 px-8 text-base bg-white text-black hover:bg-neutral-200">
                Shop Collection
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-8 text-base border-white/20 bg-white/5 hover:bg-white/10 backdrop-blur-sm">
                View Lookbook
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex items-start gap-4 p-6 rounded-2xl bg-white border border-neutral-100 shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-neutral-100 flex items-center justify-center flex-shrink-0">
              <Zap className="w-6 h-6 text-black" />
            </div>
            <div>
              <h3 className="font-bold mb-1">Fast Delivery</h3>
              <p className="text-sm text-neutral-500">Free worldwide shipping on orders over $150. Tracked and insured.</p>
            </div>
          </div>
          <div className="flex items-start gap-4 p-6 rounded-2xl bg-white border border-neutral-100 shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-neutral-100 flex items-center justify-center flex-shrink-0">
              <ShieldCheck className="w-6 h-6 text-black" />
            </div>
            <div>
              <h3 className="font-bold mb-1">Secure Payment</h3>
              <p className="text-sm text-neutral-500">Your data is protected. SSL encrypted payments and fraud protection.</p>
            </div>
          </div>
          <div className="flex items-start gap-4 p-6 rounded-2xl bg-white border border-neutral-100 shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-neutral-100 flex items-center justify-center flex-shrink-0">
              <Globe className="w-6 h-6 text-black" />
            </div>
            <div>
              <h3 className="font-bold mb-1">Sustainable Choice</h3>
              <p className="text-sm text-neutral-500">Eco-friendly packaging and ethical sourcing for every product.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="container mx-auto px-4">
        <div className="flex justify-between items-end mb-12">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tight">Our Editor's Choice</h2>
            <p className="text-neutral-500">Selected products based on quality and innovation.</p>
          </div>
          <Button variant="link" className="text-black font-bold group">
            <Link to="/products">
            View All Products</Link>

            <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-12">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="space-y-4">
                <Skeleton className="aspect-square rounded-2xl w-full" />
                <div className="space-y-2">
                  <Skeleton className="h-5 w-2/3" />
                  <Skeleton className="h-4 w-1/3" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-12">
            {products.map(product=> (
              <div key={product.id}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Promo Banner */}
      <section className="container mx-auto px-4">
        <div className="relative rounded-[2.5rem] overflow-hidden aspect-[16/9] md:aspect-[21/9] bg-neutral-100">
          <img 
            src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?q=80&w=2000&auto=format&fit=crop" 
            className="w-full h-full object-cover"
            alt="Promotion"
          />
          <div className="absolute inset-0 bg-black/40 flex flex-col justify-center items-center text-center p-8 space-y-6">
            <h2 className="text-4xl sm:text-6xl font-bold text-white max-w-2xl leading-tight">
              Join Our Community & Get 15% Off Your First Order.
            </h2>
            <div className="flex gap-4 w-full max-w-md">
              <Input placeholder="Enter your email" className="h-12 bg-white/90 border-none px-6" />
              <Button size="lg" className="h-12 px-8 bg-black hover:bg-neutral-800">Subscribe</Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
