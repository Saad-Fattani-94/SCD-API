import { useState, useEffect } from 'react';
import { fetchProducts } from '../services/apiService';
import Loader from '../components/Loader';
import ErrorAlert from '../components/ErrorAlert';
import ProductCard from '../components/ProductCard';

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        const data = await fetchProducts();
        setProducts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    loadProducts();
  }, []);

  if (loading) return <Loader message="Fetching products..." />;
  if (error) return <ErrorAlert message={error} />;

  return (
    <div>
      <h2 className="mb-4">Product Listing App</h2>
      <div className="row">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}