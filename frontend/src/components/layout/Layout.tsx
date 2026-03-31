import { Outlet } from 'react-router-dom';
import NavBar from './NavBar';
import Footer from './Footer';
import MockBanner from '@/components/ui/MockBanner';

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <MockBanner />
      <NavBar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
