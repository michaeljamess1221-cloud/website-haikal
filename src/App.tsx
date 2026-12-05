/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useState} from 'react';
import {HomeView} from './components/HomeView';
import {LoginView} from './components/LoginView';
import {Navbar, PageRoute} from './components/Navbar';
import {ProductsView} from './components/ProductsView';
import {ProfileView} from './components/ProfileView';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activePage, setActivePage] = useState<PageRoute>('home');
  const [productsResetKey, setProductsResetKey] = useState(0);

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    setActivePage('home');
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleNavigate = (page: PageRoute) => {
    if (page === 'products') {
      setProductsResetKey((prev) => prev + 1);
    }
    setActivePage(page);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setActivePage('home');
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  if (!isLoggedIn) {
    return <LoginView onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#f9fafb] text-neutral-950">
      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
        onLogout={handleLogout}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomeView onGoToProducts={() => handleNavigate('products')} />
        )}
        {activePage === 'products' && (
          <ProductsView resetKey={productsResetKey} />
        )}
        {activePage === 'profile' && <ProfileView />}
      </main>

      <footer className="border-t border-neutral-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-neutral-500">
          <span>TOKO SEPATU JAMES</span>
          <span>Desain Minimalis &amp; Nyaman Dipakai</span>
        </div>
      </footer>
    </div>
  );
}
