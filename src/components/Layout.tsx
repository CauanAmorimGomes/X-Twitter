import { ReactNode } from 'react';
import Sidebar from './Sidebar';
import RightSidebar from './RightSidebar';
import MobileNav from './MobileNav';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-white dark:bg-black text-x-light-text dark:text-x-dark-text">
      <div className="max-w-[1280px] mx-auto flex">
        {/* Desktop Sidebar */}
        <div className="hidden sm:flex w-[88px] xl:w-[275px] shrink-0">
          <Sidebar />
        </div>

        {/* Main Content */}
        <main className="flex-1 min-w-0 border-x border-x-light-border dark:border-x-dark-border min-h-screen max-w-[600px]">
          {children}
        </main>

        {/* Right Sidebar */}
        <div className="hidden lg:flex w-[350px] shrink-0">
          <RightSidebar />
        </div>
      </div>

      {/* Mobile Bottom Nav */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 z-50">
        <MobileNav />
      </div>
    </div>
  );
}
