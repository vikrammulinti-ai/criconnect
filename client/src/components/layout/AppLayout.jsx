import { Outlet } from 'react-router-dom';
import Navbar from '../common/Navbar';
import Footer from '../common/Footer';

export default function AppLayout() {
  return (
    <div className="flex min-h-screen min-w-0 flex-col overflow-x-hidden">
      <Navbar />
      <main className="mx-auto w-full min-w-0 max-w-7xl flex-1 px-4 py-6 sm:py-8 lg:px-6">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
