import React from 'react';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star, MessageCircle, Heart, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';

interface Review {
  id: string;
  author: string;
  rating: number;
  content: string;
  date: string;
}

interface Product {
  id: string;
  name: string;
  price: number;
  rating: number;
  category: string;
  image: string;
  description: string;
}

const REVIEWS: Review[] = [
  { id: '1', author: 'Sarah J.', rating: 5, content: 'Absolutely love the quality! The fabric is so soft and the color is exactly like the photos. Highly recommend for anyone looking for a premium feel.', date: '2 days ago' },
  { id: '2', author: 'Mike R.', rating: 4, content: 'Great product, but shipping took a bit longer than expected. Still worth the wait though.', date: '1 week ago' },
  { id: '3', author: 'Elena P.', rating: 5, content: 'NoorBazaar never disappoints. This is my 3rd purchase and I am obsessed with the AI recommendations.', date: '3 days ago' },
];

export const ProductDetail: React.FC<{ 
  product: Product | null; 
  open: boolean; 
  onOpenChange: (open: boolean) => void 
}> = ({ product, open, onOpenChange }) => {
  if (!product) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md p-0 h-[90vh] flex flex-col overflow-hidden rounded-t-[40px] sm:rounded-[40px] bg-[#0A0A0A] border-white/10">
        <ScrollArea className="flex-1">
          <div className="aspect-square w-full relative">
            <img 
              src={product.image} 
              alt={product.name} 
              className="h-full w-full object-cover opacity-90"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-4 left-4">
              <Badge className="bg-primary text-primary-foreground font-bold tracking-tighter">✦ AI SMART PICK</Badge>
            </div>
            <div className="absolute bottom-4 right-4 flex gap-2">
              <Button variant="secondary" size="icon" className="rounded-full h-12 w-12 glass shadow-2xl">
                <Heart className="h-6 w-6" />
              </Button>
              <Button variant="secondary" size="icon" className="rounded-full h-12 w-12 glass shadow-2xl">
                <Share2 className="h-6 w-6" />
              </Button>
            </div>
          </div>

          <div className="p-8 flex flex-col gap-6">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">{product.category}</span>
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-primary text-primary" />
                <span className="text-sm font-bold">{product.rating}</span>
              </div>
            </div>

            <h2 className="text-3xl font-bold tracking-tight font-display leading-tight">{product.name}</h2>
            <p className="text-4xl font-bold text-primary">${product.price}</p>
            
            <p className="text-sm text-muted-foreground leading-relaxed font-light">
              {product.description || "Experience the pinnacle of craftsmanship with our latest collection. Designed for those who appreciate the finer details in life."}
            </p>

            <Separator className="my-2 bg-white/5" />

            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold uppercase tracking-widest">Community Reviews</h3>
              <span className="text-[10px] font-medium text-muted-foreground">{REVIEWS.length} reviews</span>
            </div>

            <div className="flex flex-col gap-8">
              {REVIEWS.map((review) => (
                <div key={review.id} className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-9 w-9 ring-1 ring-white/10">
                        <AvatarFallback className="bg-white/5">{review.author[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col">
                        <span className="text-sm font-bold">{review.author}</span>
                        <span className="text-[10px] text-muted-foreground">{review.date}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={cn("h-3 w-3", i < review.rating ? "fill-primary text-primary" : "text-white/10")} />
                    ))}
                  </div>
                  <p className="text-sm leading-relaxed text-white/80">{review.content}</p>
                </div>
              ))}
            </div>
          </div>
        </ScrollArea>

        <div className="p-6 border-t border-white/5 glass flex gap-4 rounded-t-[32px]">
          <Button variant="outline" size="lg" className="flex-1 h-14 rounded-2xl border-white/10 hover:bg-white/5">
            <MessageCircle className="h-5 w-5 mr-2" />
            Ask AI
          </Button>
          <Button size="lg" className="flex-1 h-14 rounded-2xl font-bold text-lg shadow-xl shadow-primary/20">
            Add to Cart
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
