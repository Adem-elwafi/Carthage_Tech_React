import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { apiClient } from '../api/client';
import type { Product } from '../types';
import { useCart } from '../context/CartContext';
import './ProductDetails.css';

const ProductDetails = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      const response = await apiClient.get<Product>(`/products/${slug}`);
      
      if (response.error) {
        setError(response.error);
      } else if (response.data) {
        setProduct(response.data);
      }
      
      setLoading(false);
    };

    if (slug) {
      fetchProduct();
    }
  }, [slug]);

  const handleAddToCart = () => {
    if (product) {
      addToCart(product, quantity);
      setAddedToCart(true);
      setTimeout(() => setAddedToCart(false), 2000);
    }
  };

  if (loading) {
    return <div className="product-details-loading">Chargement...</div>;
  }

  if (error || !product) {
    return <div className="product-details-error">Produit non trouvé</div>;
  }

  return (
    <div className="product-details">
      <div className="product-details-container">
        <button onClick={() => navigate(-1)} className="back-button">
          ← Retour
        </button>

        <div className="product-details-content">
          <div className="product-details-image">
            {product.image_url ? (
              <img src={product.image_url} alt={product.name} />
            ) : (
              <div className="product-details-placeholder">🖥️</div>
            )}
          </div>

          <div className="product-details-info">
            <h1>{product.name}</h1>
            <p className="product-details-category">{product.category}</p>
            
            <div className="product-details-price">
              {product.price.toFixed(2)} TND
            </div>

            <div className="product-details-stock">
              {product.stock > 0 ? (
                <span className="in-stock">✓ En stock ({product.stock} disponible(s))</span>
              ) : (
                <span className="out-of-stock">✗ Rupture de stock</span>
              )}
            </div>

            <div className="product-details-description">
              <h3>Description</h3>
              <p>{product.description}</p>
            </div>

            {product.stock > 0 && (
              <div className="product-details-actions">
                <div className="quantity-selector">
                  <label>Quantité:</label>
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                  >
                    -
                  </button>
                  <span>{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    disabled={quantity >= product.stock}
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={handleAddToCart}
                  className="add-to-cart-button"
                  disabled={addedToCart}
                >
                  {addedToCart ? '✓ Ajouté au panier' : 'Ajouter au panier'}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
