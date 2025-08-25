import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { categories } from '@/data/products';

interface ProductFiltersProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  productCount: number;
}

export const ProductFilters = ({ selectedCategory, onCategoryChange, productCount }: ProductFiltersProps) => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">
          Our Products
        </h2>
        <Badge variant="secondary" className="text-sm">
          {productCount} products
        </Badge>
      </div>
      
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <Button
            key={category}
            variant={selectedCategory === category ? "default" : "outline"}
            onClick={() => onCategoryChange(category)}
            className={`transition-all duration-200 ${
              selectedCategory === category 
                ? 'bg-gradient-primary shadow-button' 
                : 'hover:border-primary/40 hover:bg-primary/5'
            }`}
          >
            {category}
          </Button>
        ))}
      </div>
    </div>
  );
};