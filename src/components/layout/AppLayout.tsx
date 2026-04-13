import React from 'react';
import Sidebar from './Sidebar';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      <Sidebar />
      {/* Desktop: offset for sidebar. Mobile: offset for top bar + bottom tab bar */}
      <main className="md:ml-64 pt-14 md:pt-0 pb-20 md:pb-0 px-4 md:px-8 py-4 md:py-8">
        {children}
      </main>
    </div>
  );
}
