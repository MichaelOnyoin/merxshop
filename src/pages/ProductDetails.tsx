import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Product, useCart } from '@/store/useCart';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import { Star, ShieldCheck, Truck, RotateCcw, ShoppingCart, ArrowLeft, Heart } from 'lucide-react';
import { toast } from 'sonner';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) return;
      try {
        const docRef = doc(db, 'products', id);
        const docSnap = await getDoc(docRef);
        
        if (docSnap.exists()) {
          setProduct({ id: docSnap.id, ...docSnap.data() } as Product);
        } else {
          // Fallback searching in mock if DB is empty / for demo purposes
          const mockItem = MOCK_PRODUCTS.find(p => p.id === id);
          if (mockItem) setProduct(mockItem);
        }
      } catch (error) {
        console.error("Error fetching product:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (product) {
      // Loop quantity if we added a quantity selector, but for now just add the item
      addItem(product);
      toast.success(`${product.name} added to cart`, {
        description: "Great choice!",
      });
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-12 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          <Skeleton className="aspect-square rounded-3xl" />
          <div className="space-y-8">
            <div className="space-y-4">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-10 w-3/4" />
              <Skeleton className="h-6 w-32" />
            </div>
            <Skeleton className="h-32 w-full" />
            <Skeleton className="h-12 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-24 text-center space-y-4">
        <h2 className="text-2xl font-bold">Product not found</h2>
        <Button onClick={() => navigate('/')}>Back to Shop</Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 lg:py-24">
      <Button 
        variant="ghost" 
        className="mb-8 pl-0 text-neutral-500 hover:text-black group"
        onClick={() => navigate('/')}
      >
        <ArrowLeft className="mr-2 w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        Back to Results
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start">
        {/* Gallery */}
        <div className="space-y-4">
          <div className="aspect-square rounded-[2rem] overflow-hidden bg-neutral-100 border border-neutral-200">
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          </div>
          <div className="grid grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-square rounded-xl bg-neutral-100 border border-neutral-200 overflow-hidden opacity-50 hover:opacity-100 transition-opacity cursor-pointer">
                <img src={product.image} alt="" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="space-y-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Badge variant="secondary" className="bg-neutral-100 text-neutral-600 border-none font-semibold">
                {product.category}
              </Badge>
              <div className="flex items-center gap-1.5 text-sm font-medium">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span>{product.rating}</span>
                <span className="text-neutral-400 font-normal">(124 Reviews)</span>
              </div>
            </div>
            
            <h1 className="text-4xl lg:text-5xl font-bold tracking-tight text-neutral-900 leading-tight">
              {product.name}
            </h1>
            {product.discount ? (
                    <div className="relative ">
                        
                        <span className="text-red-500 text-3xl font-bold">${product.price} </span>
                        <span className="text-gray-600 text-lg font-md">from </span>
                        <span className="text-gray-900 line-through">${product.originalPrice?.toFixed(2)} </span>
                        <span className="text-gray-600 text-lg font-md">&nbsp; a</span>
                        <span className="text-red-500 whitespace-nowrap"> {product.discount}% discount</span>
                        
                        
                    </div>
                ) : (
            <p className="text-3xl font-bold text-neutral-900">
              ${product.price}
            </p>
                )}
          </div>

          <p className="text-lg text-neutral-600 leading-relaxed max-w-xl">
            {product.description}
          </p>

          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="flex-1 h-16 text-lg font-bold bg-black shadow-2xl shadow-blue-500/10" onClick={handleAddToCart}>
                <ShoppingCart className="mr-2 w-5 h-5" />
                Add to Cart
              </Button>
              <Button variant="outline" size="lg" className="h-16 px-8 border-neutral-200 hover:bg-neutral-50">
                <Heart className="w-6 h-6" />
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8 pt-4">
              <div className="flex items-center gap-3 text-sm font-medium text-neutral-700">
                <div className="w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600">
                  <Truck className="w-4 h-4" />
                </div>
                Free Express Shipping
              </div>
              <div className="flex items-center gap-3 text-sm font-medium text-neutral-700">
                <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                  <RotateCcw className="w-4 h-4" />
                </div>
                30-Day Easy Returns
              </div>
              <div className="flex items-center gap-3 text-sm font-medium text-neutral-700">
                <div className="w-8 h-8 rounded-full bg-purple-50 flex items-center justify-center text-purple-600">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                2-Year Global Warranty
              </div>
            </div>
          </div>

          <Separator className="my-8" />

          {/* Details Tabs placeholder */}
          <div className="space-y-4">
            <h4 className="font-bold">Specifications</h4>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="p-4 rounded-xl bg-neutral-50 space-y-1">
                <p className="text-neutral-500">Material</p>
                <p className="font-semibold">Recycled Marine Plastic</p>
              </div>
              <div className="p-4 rounded-xl bg-neutral-50 space-y-1">
                <p className="text-neutral-500">Weight</p>
                <p className="font-semibold">0.45 lbs</p>
              </div>
              <div className="p-4 rounded-xl bg-neutral-50 space-y-1">
                <p className="text-neutral-500">Dimensions</p>
                <p className="font-semibold">12 x 8 x 4 inches</p>
              </div>
              <div className="p-4 rounded-xl bg-neutral-50 space-y-1">
                <p className="text-neutral-500">Warranty</p>
                <p className="font-semibold">Lifetime Replacement</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Stealth Horizon Headphones',
    description: 'Developed for true audio enthusiasts, the Stealth Horizon Headphones deliver crystal clear sound with deep, immersive bass. Features a record-breaking 60-hour battery life and advanced noise cancellation tech that adapts to your environment in real-time.',
    price: 299,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&auto=format&fit=crop',
    category: 'Electronics',
    rating: 4.8,
    stock: 15,
  },
  {
    id: '2',
    name: 'Urban Explorer Backpack',
    description: 'Designed for the modern nomad, this backpack combines durability with style. Made from ballistic nylon with weather-proof zippers and a padded 16-inch laptop compartment.',
    price: 89,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=800&auto=format&fit=crop',
    category: 'Accessories',
    rating: 4.5,
    stock: 42
  },
  {
     id: '3',
    name: 'Titanium Edge Smartwatch',
    description: 'The ultimate fitness companion. Tracking your heart rate, sleep, and workouts with precision. Water-resistant up to 50 meters and featuring a durable titanium frame and sapphire glass.',
    price: 349,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800&auto=format&fit=crop',
    category: 'Electronics',
    rating: 4.9,
    stock: 8,
  }
];
