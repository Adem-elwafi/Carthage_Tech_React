import type { CartItem as CartItemType } from '../types';
import './CartItem.css';

interface CartItemProps {
  item: CartItemType;
  onUpdateQuantity: (productId: number, quantity: number) => void;
  onRemove: (productId: number) => void;
}

const CartItem = ({ item, onUpdateQuantity, onRemove }: CartItemProps) => {
  const { product, quantity } = item;
  const subtotal = product.price * quantity;

  return (
    <div className="cart-item">
      <div className="cart-item-image">
        {product.image_url ? (
          <img src={product.image_url} alt={product.name} />
        ) : (
          <div className="cart-item-placeholder">🖥️</div>
        )}
      </div>
      
      <div className="cart-item-details">
        <h3>{product.name}</h3>
        <p className="cart-item-price">{product.price.toFixed(2)} TND</p>
      </div>
      
      <div className="cart-item-quantity">
        <button
          onClick={() => onUpdateQuantity(product.id, quantity - 1)}
          disabled={quantity <= 1}
        >
          -
        </button>
        <span>{quantity}</span>
        <button
          onClick={() => onUpdateQuantity(product.id, quantity + 1)}
          disabled={quantity >= product.stock}
        >
          +
        </button>
      </div>
      
      <div className="cart-item-subtotal">
        <p>{subtotal.toFixed(2)} TND</p>
      </div>
      
      <button
        className="cart-item-remove"
        onClick={() => onRemove(product.id)}
      >
        ✕
      </button>
    </div>
  );
};

export default CartItem;
