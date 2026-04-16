import React from 'react';
import { useAuth } from '../lib/AuthContext';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Settings, Grid, Bookmark, User as UserIcon } from 'lucide-react';
import { auth } from '../lib/firebase';

export const Profile: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="flex flex-col gap-6 p-4 pb-20">
      <header className="flex items-center justify-between">
        <h1 className="text-xl font-bold tracking-tight">{user?.displayName || 'Profile'}</h1>
        <Button variant="ghost" size="icon" onClick={() => auth.signOut()}>
          <Settings className="h-6 w-6" />
        </Button>
      </header>

      <div className="flex items-center gap-6">
        <Avatar className="h-20 w-20 border-2 border-background ring-2 ring-primary/10">
          <AvatarImage src={user?.photoURL || ''} />
          <AvatarFallback>{user?.displayName?.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="flex flex-1 justify-around text-center">
          <div>
            <p className="text-lg font-bold leading-none">12</p>
            <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mt-1">Posts</p>
          </div>
          <div>
            <p className="text-lg font-bold leading-none">1.2k</p>
            <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mt-1">Followers</p>
          </div>
          <div>
            <p className="text-lg font-bold leading-none">450</p>
            <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mt-1">Following</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <p className="text-sm font-bold">{user?.displayName}</p>
        <p className="text-sm text-muted-foreground">Digital Creator | Fashion Enthusiast | AI Explorer</p>
      </div>

      <div className="flex gap-2">
        <Button className="flex-1 h-9 text-xs font-bold" variant="secondary">Edit Profile</Button>
        <Button className="flex-1 h-9 text-xs font-bold" variant="secondary">Share Profile</Button>
      </div>

      <div className="flex border-t pt-4">
        <div className="flex flex-1 justify-around">
          <Button variant="ghost" size="icon" className="text-primary border-b-2 border-primary rounded-none h-10 w-10">
            <Grid className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" className="text-muted-foreground h-10 w-10">
            <Bookmark className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" className="text-muted-foreground h-10 w-10">
            <UserIcon className="h-5 w-5" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-1">
        {[...Array(9)].map((_, i) => (
          <div key={i} className="aspect-square bg-muted overflow-hidden">
            <img 
              src={`https://picsum.photos/seed/profile${i}/400/400`} 
              alt="User post" 
              className="h-full w-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        ))}
      </div>
    </div>
  );
};
