import React from 'react';
import { Home, Search, PlusSquare, ShoppingBag, User } from 'lucide-react';
import { cn } from '@/lib/utils';

interface NavItemProps {
  icon: React.ElementType;
  label: string;
  active?: boolean;
  onClick: () => void;
}

const NavItem = ({ icon: Icon, label, active, onClick }: NavItemProps) => (
  <button
    onClick={onClick}
    className={cn(
      "flex flex-col items-center justify-center gap-1 transition-colors",
      active ? "text-primary" : "text-muted-foreground hover:text-foreground"
    )}
  >
    <Icon className="h-6 w-6" />
    <span className="text-[10px] font-medium uppercase tracking-wider">{label}</span>
  </button>
);

export const BottomNav: React.FC<{ 
  activeTab: string; 
  setActiveTab: (tab: string) => void 
}> = ({ activeTab, setActiveTab }) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 flex h-16 items-center justify-around glass px-4 pb-safe border-t-0 rounded-t-[32px]">
      <NavItem 
        icon={Home} 
        label="Feed" 
        active={activeTab === 'feed'} 
        onClick={() => setActiveTab('feed')} 
      />
      <NavItem 
        icon={Search} 
        label="Explore" 
        active={activeTab === 'explore'} 
        onClick={() => setActiveTab('explore')} 
      />
      <NavItem 
        icon={PlusSquare} 
        label="Create" 
        active={activeTab === 'create'} 
        onClick={() => setActiveTab('create')} 
      />
      <NavItem 
        icon={ShoppingBag} 
        label="Shop" 
        active={activeTab === 'shop'} 
        onClick={() => setActiveTab('shop')} 
      />
      <NavItem 
        icon={User} 
        label="Profile" 
        active={activeTab === 'profile'} 
        onClick={() => setActiveTab('profile')} 
      />
    </nav>
  );
};
