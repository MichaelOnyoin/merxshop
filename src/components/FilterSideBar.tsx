
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { X, Filter } from 'lucide-react';

interface FilterSidebarProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  priceRange: [number, number];
  onPriceChange: (range: [number, number]) => void;
  categories: string[];
  onClear: () => void;
}

export default function FilterSidebar({
  selectedCategory,
  onCategoryChange,
  priceRange,
  onPriceChange,
  categories,
  onClear
}: FilterSidebarProps) {
  return (
    <div className="w-full space-y-8">
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-lg flex items-center gap-2">
          <Filter className="w-4 h-4" />
          Filter By
        </h3>
        {(selectedCategory || priceRange[0] > 0 || priceRange[1] < 1000) && (
          <Button variant="ghost" size="sm" onClick={onClear} className="text-neutral-400 hover:text-black">
            Clear
          </Button>
        )}
      </div>

      {/* Categories */}
      <div className="space-y-4">
        <p className="text-sm font-bold uppercase tracking-widest text-neutral-400">Categories</p>
        <div className="flex flex-col gap-2">
          {['All Products', ...categories].map((category) => (
            <button
              key={category}
              onClick={() => onCategoryChange(category === 'All Products' ? '' : category)}
              className={`text-left py-2 text-sm font-medium transition-all ${
                (category === 'All Products' && !selectedCategory) || selectedCategory === category
                  ? 'text-black translate-x-2 font-bold'
                  : 'text-neutral-500 hover:text-black hover:translate-x-1'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <Separator />

      {/* Price Range */}
      <div className="space-y-6">
        <div className="flex justify-between items-end">
          <p className="text-sm font-bold uppercase tracking-widest text-neutral-400">Price Range</p>
          <Badge variant="secondary" className="bg-neutral-100 text-neutral-900 font-mono">
            ${priceRange[0]} - ${priceRange[1]}
          </Badge>
        </div>
        <div className="px-2">
          <Slider
            defaultValue={[0, 1000]}
            max={1000}
            step={10}
            value={priceRange}
            onValueChange={(val) => onPriceChange(val as [number, number])}
            className="hover:cursor-pointer"
          />
        </div>
        <div className="flex justify-between text-[10px] font-bold text-neutral-400">
          <span>MIN: $0</span>
          <span>MAX: $1000+</span>
        </div>
      </div>

      <Separator />

      {/* Quick Filters */}
      <div className="space-y-4">
        <p className="text-sm font-bold uppercase tracking-widest text-neutral-400">Status</p>
        <div className="flex flex-wrap gap-2">
          <Badge variant="outline" className="cursor-pointer hover:bg-neutral-50">In Stock</Badge>
          <Badge variant="outline" className="cursor-pointer hover:bg-neutral-50">Promotion</Badge>
          <Badge variant="outline" className="cursor-pointer hover:bg-neutral-50">Top Rated</Badge>
        </div>
      </div>
    </div>
  );
}
