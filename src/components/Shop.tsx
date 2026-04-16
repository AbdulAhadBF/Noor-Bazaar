import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ShoppingCart, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ProductDetail } from './ProductDetail';

const PRODUCTS = [
  { id: '1', name: 'Luxe Silk Scarf', price: 45, rating: 4.8, category: 'Accessories', image: 'https://picsum.photos/seed/scarf/400/400', description: 'Hand-woven silk scarf with intricate patterns inspired by traditional motifs. Perfect for adding a touch of elegance to any outfit.' },
  { id: '2', name: 'Minimalist Watch', price: 120, rating: 4.9, category: 'Watches', image: 'https://picsum.photos/seed/watch/400/400', description: 'A timeless timepiece featuring a clean dial and premium leather strap. Precision movement meets modern aesthetics.' },
  { id: '3', name: 'Organic Cotton Tee', price: 30, rating: 4.5, category: 'Apparel', image: 'https://picsum.photos/seed/tee/400/400', description: 'Sustainable fashion at its best. Made from 100% organic cotton, this tee offers unparalleled comfort and durability.' },
  { id: '4', name: 'Leather Tote Bag', price: 85, rating: 4.7, category: 'Bags', image: 'https://picsum.photos/seed/bag/400/400', description: 'Spacious and stylish, this genuine leather tote is your perfect companion for work or weekend getaways.' },
];

export const Shop: React.FC = () => {
  const [selectedProduct, setSelectedProduct] = useState<any>(null);

  return (
    <div className="flex flex-col gap-6 p-4 pb-20">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tighter font-display">Noor<span>Shop</span></h1>
        <Button variant="ghost" size="icon" className="glass h-10 w-10 rounded-full">
          <ShoppingCart className="h-5 w-5" />
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {PRODUCTS.map((product) => (
          <Card 
            key={product.id} 
            className="overflow-hidden border-white/5 bg-white/5 backdrop-blur-sm shadow-none cursor-pointer rounded-[24px]"
            onClick={() => setSelectedProduct(product)}
          >
            <CardContent className="p-0">
              <div className="aspect-square w-full overflow-hidden relative">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="h-full w-full object-cover transition-transform hover:scale-105 opacity-90"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-2 left-2">
                  <Badge variant="secondary" className="bg-primary text-primary-foreground text-[8px] font-bold uppercase tracking-widest border-none">
                    AI Pick
                  </Badge>
                </div>
              </div>
              <div className="p-3">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground">{product.category}</span>
                  <div className="flex items-center gap-0.5">
                    <Star className="h-2.5 w-2.5 fill-primary text-primary" />
                    <span className="text-[9px] font-bold">{product.rating}</span>
                  </div>
                </div>
                <h3 className="text-xs font-semibold truncate">{product.name}</h3>
                <div className="mt-2 flex items-center justify-between">
                  <p className="text-sm font-bold text-primary">${product.price}</p>
                  <Button className="h-6 w-6 rounded-full p-0" variant="secondary">+</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <ProductDetail 
        product={selectedProduct} 
        open={!!selectedProduct} 
        onOpenChange={(open) => !open && setSelectedProduct(null)} 
      />
    </div>
  );
};
