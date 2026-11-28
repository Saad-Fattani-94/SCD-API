import { useState } from 'react';
import ProductsPage from './pages/ProductsPage';
import UsersPage from './pages/UsersPage';

export default function App() {
  const [activeTab, setActiveTab] = useState('products');

  return (
    <div className="bg-light min-vh-100">
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark mb-4">
        <div className="container">
          <span className="navbar-brand fw-bold">React API Assignment</span>
          <div className="navbar-nav">
            <button
              className={`nav-link btn btn-link ${activeTab === 'products' ? 'active fw-bold' : ''}`}
              onClick={() => setActiveTab('products')}
            >
              Products
            </button>
            <button
              className={`nav-link btn btn-link ${activeTab === 'users' ? 'active fw-bold' : ''}`}
              onClick={() => setActiveTab('users')}
            >
              Users
            </button>
          </div>
        </div>
      </nav>

      <main className="container">
        {activeTab === 'products' && <ProductsPage />}
        {activeTab === 'users' && <UsersPage />}
      </main>
    </div>
  );
}