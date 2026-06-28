import { Link } from "react-router-dom";
import ProductImage from "./ProductImage";

const DELIVERY_FEE = 25;

function CartDrawer({ isOpen, onClose, cartItems, onAdd, onRemove }) {
  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const deliveryFee = cartItems.length > 0 ? DELIVERY_FEE : 0;
  const grandTotal = subtotal + deliveryFee;

  return (
    <>
      {isOpen && <div className="cart-overlay" onClick={onClose} />}

      <div className={`cart-drawer ${isOpen ? "cart-drawer-open" : ""}`}>
        <div className="cart-drawer-header">
          <h3>My Cart {itemCount > 0 ? `(${itemCount})` : ""}</h3>
          <button className="cart-close-btn" onClick={onClose}>
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        <div className="cart-drawer-body">
          {cartItems.length === 0 ? (
            <p className="cart-empty">Your cart is empty</p>
          ) : (
            cartItems.map(({ product, quantity }) => (
              <div className="cart-drawer-item" key={product.id}>
                <Link to={`/product/${product.id}`} className="cart-drawer-item-image" onClick={onClose}>
                  <ProductImage filename={product.image} alt={product.name} />
                </Link>
                <div className="cart-drawer-item-info">
                  <Link
                    to={`/product/${product.id}`}
                    className="cart-drawer-item-name"
                    onClick={onClose}
                    style={{ color: "inherit" }}
                  >
                    {product.name}
                  </Link>
                  <p className="cart-drawer-item-qty">{product.quantity}</p>
                  <b>₹{product.price}</b>
                </div>
                <div className="cart-drawer-item-controls">
                  <button onClick={() => onRemove(product)}>-</button>
                  <span>{quantity}</span>
                  <button onClick={() => onAdd(product)}>+</button>
                </div>
              </div>
            ))
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="cart-drawer-summary">
            <div className="cart-summary-row">
              <span>Item Total</span>
              <span>₹{subtotal}</span>
            </div>
            <div className="cart-summary-row">
              <span>Delivery Fee</span>
              <span>₹{deliveryFee}</span>
            </div>
            <div className="cart-summary-row cart-summary-total">
              <span>Grand Total</span>
              <b>₹{grandTotal}</b>
            </div>
            <button className="checkout-btn">Proceed to Checkout</button>
          </div>
        )}
      </div>
    </>
  );
}

export default CartDrawer;
