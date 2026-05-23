import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Star, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Product, useCart } from '@/store/useCart';
import { toast } from 'sonner';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product);
    toast.success(`${product.name} added to cart`, {
      description: "You've got great taste!",
      action: {
        label: "View Cart",
        onClick: () => console.log("Open cart drawer"),
      },
    });
  };

  return (
    <Link to={`/product/${product.id}`} className="block group">
      <Card className="border-none bg-transparent p-0 rounded-2xl shadow-none transition-transform duration-300">
        <CardContent className="p-0 space-y-4">
          {/* Image Container */}
          <div className="relative aspect-square overflow-hidden">
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover rounded-t-2xl group-hover:scale-110 transition-transform duration-500"
            />
            {product.isFeatured && (
              <Badge className="absolute top-4 left-4 bg-white/90 text-black border-none backdrop-blur-sm">
                Featured
              </Badge>
            )}
            <Button 
              variant="secondary" 
              size="icon" 
              className="absolute top-4 right-4 rounded-full bg-white/90 opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
              }}
            >
              <Heart className="w-4 h-4" role='button' />
            </Button>
            
            {/* Quick Add Overlay */}
            <div className="absolute inset-x-4 bottom-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
              <Button 
                className="w-full bg-red-500/80 text-white hover:bg-neutral-800 h-11"
                onClick={handleAddToCart}
              >
                <ShoppingCart className="w-4 h-4 mr-2" />
                Add to Cart
              </Button>
            </div>
          </div>

          {/* Details */}
          <div className="space-y-1.5 p-4">
            <div className="flex justify-between items-start">
              <h3 className="font-semibold text-neutral-900 line-clamp-1">{product.name}</h3>
              {product.discount ? (
                    <div className="relative ">
                        
                        <span className="text-red-500 text-lg font-bold">${product.price}</span>
                        <span className="text-gray-500 line-through">${product.originalPrice?.toFixed(2)}</span>
                        <span className="text-red-500 whitespace-nowrap">-{product.discount}%</span>
                        
                        
                    </div>
                ) : (
              <p className="font-bold text-lg">${product.price}</p>
                )}
              
            </div>
           
            <div className="flex items-center gap-4 text-xs font-medium text-neutral-500">
              <span className="flex items-center gap-1">
                <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                {product.rating}
              </span>
              <span>•</span>
              <span className="uppercase tracking-wider">{product.category}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
