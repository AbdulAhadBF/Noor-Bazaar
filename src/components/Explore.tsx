import React from 'react';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';

export const Explore: React.FC = () => {
  return (
    <div className="flex flex-col gap-6 p-4 pb-20">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input className="pl-10 h-12 rounded-xl bg-muted/50 border-none" placeholder="Search products, creators, trends..." />
      </div>

      <div className="flex flex-col gap-4">
        <h2 className="text-lg font-bold tracking-tight">Trending Now</h2>
        <div className="grid grid-cols-3 gap-1">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="aspect-square bg-muted overflow-hidden">
              <img 
                src={`https://picsum.photos/seed/explore${i}/400/400`} 
                alt="Trending content" 
                className="h-full w-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
