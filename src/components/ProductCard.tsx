import { Link } from 'react-router-dom';
import type { Product } from '../types';
import './ProductCard.css';

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <div className="product-card">
      <Link to={`/products/${product.slug}`} className="product-card-link">
        <div className="product-image">
          {product.image_url ? (
            <img src={product.image_url} alt={product.name} />
          ) : (
            <div className="product-image-placeholder">
              <span>🖥️</span>
            </div>
          )}
        </div>
        
        <div className="product-info">
          <h3 className="product-name">{product.name}</h3>
          <p className="product-category">{product.category}</p>
          <p className="product-price">{product.price.toFixed(2)} TND</p>
          
          {product.stock > 0 ? (
            <span className="product-stock in-stock">En stock</span>
          ) : (
            <span className="product-stock out-of-stock">Rupture de stock</span>
          )}
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;
