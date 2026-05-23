import React, { useEffect, useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Product } from '@/store/useCart';
import ProductCard from '@/components/ProductCard';
import FilterSidebar from '@/components/FilterSideBar';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Search, SlidersHorizontal, ArrowUpDown, LayoutGrid, List as ListIcon } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000]);
  
  const query = searchParams.get('q') || '';
  const selectedCategory = searchParams.get('category') || '';

  // Get unique categories
  const categories = useMemo(() => {
    return Array.from(new Set(products.map(p => p.category)));
  }, [products]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, 'products'));
        const docs = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product));
        setProducts(docs);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(query.toLowerCase()) || 
                           p.description.toLowerCase().includes(query.toLowerCase()) ||
                           p.category.toLowerCase().includes(query.toLowerCase());
      const matchesCategory = !selectedCategory || p.category === selectedCategory;
      const matchesPrice = p.price >= priceRange[0] && p.price <= priceRange[1];
      
      return matchesSearch && matchesCategory && matchesPrice;
    });
  }, [products, query, selectedCategory, priceRange]);

  const handleCategoryChange = (cat: string) => {
    const newParams = new URLSearchParams(searchParams);
    if (cat) newParams.set('category', cat);
    else newParams.delete('category');
    setSearchParams(newParams);
  };

  const clearFilters = () => {
    setSearchParams({});
    setPriceRange([0, 1000]);
  };

  return (
    <div className="container mx-auto px-4 py-8 lg:py-16">
      <div className="flex flex-col lg:flex-row gap-12">
        
        {/* Desktop Sidebar
        <div className="hidden lg:block w-72 flex-shrink-0">
          <FilterSidebar 
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={handleCategoryChange}
            priceRange={priceRange}
            onPriceChange={setPriceRange}
            onClear={clearFilters}
          />
        </div> */}

        {/* Main Content */}
        <div className="flex-grow space-y-8">
          
          {/* Header & Controls */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="space-y-1">
              <h1 className="text-3xl font-bold tracking-tight">
                {query ? `Results for "${query}"` : selectedCategory || 'All Products'}
              </h1>
              <p className="text-neutral-500 text-sm">Showing {filteredProducts.length} items</p>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              {/* <Sheet>
                <SheetTrigger>
                  <Button variant="outline" size="sm" className="lg:hidden flex-1 h-10 border-neutral-200">
                    <SlidersHorizontal className="w-4 h-4 mr-2" />
                    Filters
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-[300px]">
                  <SheetHeader>
                    <SheetTitle className="text-left font-bold text-xl">Filters</SheetTitle>
                  </SheetHeader>
                  <div className="mt-8">
                    <FilterSidebar 
                      categories={categories}
                      selectedCategory={selectedCategory}
                      onCategoryChange={handleCategoryChange}
                      priceRange={priceRange}
                      onPriceChange={setPriceRange}
                      onClear={clearFilters}
                    />
                  </div>
                </SheetContent>
              </Sheet> */}

              <Button variant="outline" size="sm" className="h-10 border-neutral-200 px-4">
                <ArrowUpDown className="w-4 h-4 mr-2" />
                Sort By
              </Button>
            </div>
          </div>

          {/* Results Grid */}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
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
          ) : filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8 pb-20">
              {filteredProducts.map(product => (
                <div key={product.id}>
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-32 text-center space-y-4">
              <div className="w-20 h-20 bg-neutral-100 rounded-full flex items-center justify-center">
                <Search className="w-10 h-10 text-neutral-400" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold">No products found</h3>
                <p className="text-neutral-500 max-w-xs mx-auto">
                  Try adjusting your filters or search query to find what you're looking for.
                </p>
              </div>
              <Button variant="outline" onClick={clearFilters}>Clear All Filters</Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
