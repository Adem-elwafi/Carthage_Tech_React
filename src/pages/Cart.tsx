import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import CartItem from '../components/CartItem';
import './Cart.css';

const Cart = () => {
  const navigate = useNavigate();
  const { cart, updateQuantity, removeFromCart, getCartTotal, clearCart } = useCart();

  if (cart.length === 0) {
    return (
      <div className="cart-empty">
        <h2>Votre panier est vide</h2>
        <p>Découvrez nos produits et ajoutez-les à votre panier</p>
        <Link to="/products" className="btn-continue-shopping">
          Voir les produits
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-container">
        <h1>Votre Panier</h1>

        <div className="cart-content">
          <div className="cart-items">
            {cart.map((item) => (
              <CartItem
                key={item.product.id}
                item={item}
                onUpdateQuantity={updateQuantity}
                onRemove={removeFromCart}
              />
            ))}
          </div>

          <div className="cart-summary">
            <h2>Résumé de la commande</h2>
            
            <div className="cart-summary-row">
              <span>Sous-total:</span>
              <span>{getCartTotal().toFixed(2)} TND</span>
            </div>
            
            <div className="cart-summary-row">
              <span>Livraison:</span>
              <span>À calculer</span>
            </div>
            
            <div className="cart-summary-total">
              <span>Total:</span>
              <span>{getCartTotal().toFixed(2)} TND</span>
            </div>

            <button
              onClick={() => navigate('/checkout')}
              className="btn-checkout"
            >
              Procéder au paiement
            </button>

            <button
              onClick={clearCart}
              className="btn-clear-cart"
            >
              Vider le panier
            </button>

            <Link to="/products" className="btn-continue">
              Continuer mes achats
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
