import { useState, useEffect } from 'react';
import { apiClient } from '../api/client';
import type { Product } from '../types';
import ProductCard from '../components/ProductCard';
import FilterBar, { type FilterState } from '../components/FilterBar';
import './Products.css';

const Products = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 12;

  const fetchProducts = async () => {
    setLoading(true);
    const response = await apiClient.get<Product[]>('/products');
    
    if (response.error) {
      setError(response.error);
    } else if (response.data) {
      setProducts(response.data);
      setFilteredProducts(response.data);
    }
    
    setLoading(false);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleFilterChange = (filters: FilterState) => {
    let filtered = [...products];

    if (filters.category !== 'all') {
      filtered = filtered.filter(p => p.category === filters.category);
    }

    filtered = filtered.filter(
      p => p.price >= filters.minPrice && p.price <= filters.maxPrice
    );

    setFilteredProducts(filtered);
    setCurrentPage(1);
  };

  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  if (loading) {
    return <div className="products-loading">Chargement des produits...</div>;
  }

  if (error) {
    return <div className="products-error">Erreur: {error}</div>;
  }

  return (
    <div className="products-page">
      <div className="products-container">
        <aside className="products-sidebar">
          <FilterBar onFilterChange={handleFilterChange} />
        </aside>

        <main className="products-main">
          <div className="products-header">
            <h1>Nos Produits</h1>
            <p>{filteredProducts.length} produit(s) trouvé(s)</p>
          </div>

          {currentProducts.length === 0 ? (
            <div className="no-products">
              Aucun produit ne correspond à vos critères.
            </div>
          ) : (
            <>
              <div className="products-grid">
                {currentProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {totalPages > 1 && (
                <div className="pagination">
                  <button
                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                  >
                    Précédent
                  </button>
                  
                  <span>
                    Page {currentPage} sur {totalPages}
                  </span>
                  
                  <button
                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages}
                  >
                    Suivant
                  </button>
                </div>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
};

export default Products;
