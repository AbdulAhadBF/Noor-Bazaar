/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AuthProvider } from './lib/AuthContext';
import { AuthGuard } from './components/AuthGuard';
import { BottomNav } from './components/BottomNav';
import { Toaster } from '@/components/ui/sonner';
import { CreatePost } from './components/CreatePost';
import { Shop } from './components/Shop';
import { Explore } from './components/Explore';
import { Profile } from './components/Profile';
import { Feed } from './components/Feed';

export default function App() {
  const [activeTab, setActiveTab] = useState('feed');

  const renderContent = () => {
    switch (activeTab) {
      case 'feed': return <Feed />;
      case 'explore': return <Explore />;
      case 'create': return <CreatePost />;
      case 'shop': return <Shop />;
      case 'profile': return <Profile />;
      default: return <Feed />;
    }
  };

  return (
    <AuthProvider>
      <AuthGuard>
        <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/20">
          <main className="mx-auto max-w-md">
            {renderContent()}
          </main>
          <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
          <Toaster position="top-center" />
        </div>
      </AuthGuard>
    </AuthProvider>
  );
}

