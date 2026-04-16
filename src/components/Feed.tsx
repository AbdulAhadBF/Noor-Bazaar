import React from 'react';
import { Heart, MessageCircle, Share2, Bookmark, MoreHorizontal } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';

const POSTS = [
  {
    id: '1',
    author: { name: 'Amina_Style', photo: 'https://i.pravatar.cc/150?u=amina' },
    media: 'https://picsum.photos/seed/fashion1/800/1000',
    likes: '1.2k',
    comments: '45',
    caption: 'Loving this new silk collection from Noor Shop! The quality is unmatched. ✨ #NoorBazaar #Fashion #Silk',
  },
  {
    id: '2',
    author: { name: 'TechExplorer', photo: 'https://i.pravatar.cc/150?u=tech' },
    media: 'https://picsum.photos/seed/tech1/800/1000',
    likes: '850',
    comments: '12',
    caption: 'Just got my hands on the new AI-powered watch. The interface is so smooth! ⌚️ #Tech #Innovation #NoorBazaar',
  },
];

export const Feed: React.FC = () => {
  return (
    <div className="flex flex-col gap-6 p-4 pb-20">
      <header className="flex items-center justify-between py-2 sticky top-0 bg-background/50 backdrop-blur-xl z-10">
        <h1 className="text-2xl font-bold tracking-tighter font-display">Noor<span>Bazaar</span></h1>
        <div className="flex gap-4">
          <button className="text-muted-foreground text-sm font-bold">Reels</button>
          <button className="font-bold text-sm border-b-2 border-primary text-primary">Following</button>
        </div>
      </header>

      {POSTS.map((post) => (
        <div key={post.id} className="flex flex-col gap-3 card-gradient rounded-[32px] p-4 border border-white/5 shadow-2xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Avatar className="h-8 w-8 ring-1 ring-white/10">
                <AvatarImage src={post.author.photo} />
                <AvatarFallback>{post.author.name[0]}</AvatarFallback>
              </Avatar>
              <span className="text-sm font-bold">{post.author.name}</span>
            </div>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </div>

          <div className="aspect-[4/5] w-full rounded-2xl bg-muted overflow-hidden shadow-inner relative">
            <img 
              src={post.media} 
              alt="Post content" 
              className="h-full w-full object-cover opacity-90"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-4 left-4">
              <div className="bg-primary text-primary-foreground text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-tighter shadow-lg">
                Influencer Review
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button className="flex items-center gap-1.5 hover:text-primary transition-colors">
                <Heart className="h-6 w-6" />
                <span className="text-xs font-bold">{post.likes}</span>
              </button>
              <button className="flex items-center gap-1.5 hover:text-primary transition-colors">
                <MessageCircle className="h-6 w-6" />
                <span className="text-xs font-bold">{post.comments}</span>
              </button>
              <button className="hover:text-primary transition-colors">
                <Share2 className="h-6 w-6" />
              </button>
            </div>
            <button className="hover:text-primary transition-colors">
              <Bookmark className="h-6 w-6" />
            </button>
          </div>

          <p className="text-sm leading-relaxed">
            <span className="font-bold mr-2">{post.author.name}</span>
            {post.caption}
          </p>
          
          <button className="text-xs text-muted-foreground font-medium text-left">
            View all {post.comments} comments
          </button>
        </div>
      ))}
    </div>
  );
};
