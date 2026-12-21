
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './Cart.css';

function Cart() {

  // LOAD CART FROM LOCAL STORAGE
  const [cart, setCart] = useState(() => {
    try {
      const savedCart = localStorage.getItem('zelivyaCart');
      return savedCart ? JSON.parse(savedCart) : [];
    } catch {
      return [];
    }
  });

  const [coupon, setCoupon] = useState('');
  const [discount, setDiscount] = useState(0);
  const [couponMessage, setCouponMessage] = useState('');

  // SAVE CART WHENEVER IT CHANGES
  useEffect(() => {
    localStorage.setItem('zelivyaCart', JSON.stringify(cart));
  }, [cart]);

  // INCREASE QUANTITY
  function increaseQuantity(id) {
    setCart(previousCart =>
      previousCart.map(item =>
        item.id === id
          ? { ...item, quantity: (Number(item.quantity) || 1) + 1 }
          : item
      )
    );
  }

  // DECREASE QUANTITY
  function decreaseQuantity(id) {
    setCart(previousCart =>
      previousCart.map(item =>
        item.id === id
          ? {
              ...item,
              quantity: Math.max(1, (Number(item.quantity) || 1) - 1)
            }
          : item
      )
    );
  }

  // REMOVE PRODUCT
  function removeProduct(id) {
    setCart(previousCart =>
      previousCart.filter(item => item.id !== id)
    );
    setDiscount(0);
    setCoupon('');
    setCouponMessage('');
  }

  // CLEAR CART
  function clearCart() {
    setCart([]);
    setDiscount(0);
    setCoupon('');
    setCouponMessage('');
  }

  // CALCULATE BILL
  const subtotal = cart.reduce(
    (total, item) =>
      total + Number(item.price) * (Number(item.quantity) || 1),
    0
  );

  const discountAmount = subtotal * (discount / 100);
  const total = subtotal - discountAmount;

  // APPLY COUPON
  function applyCoupon(event) {
    event.preventDefault();

    if (coupon.trim().toUpperCase() === 'WELCOME10') {
      if (cart.length === 0) {
        setCouponMessage('Add products before applying a coupon.');
        return;
      }

      setDiscount(10);
      setCouponMessage('Congratulations! 10% discount applied.');
    } else {
      setDiscount(0);
      setCouponMessage('Invalid coupon code. Please try WELCOME10.');
    }
  }

  // FORMAT PRICE
  function formatPrice(price) {
    return Number(price).toLocaleString('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 2
    });
  }

  return (
    <div className="cart-page">

      {/* HERO */}
      <section className="cart-hero">
        <p>YOUR BEAUTY COLLECTION</p>
        <h1>Shopping <span>Cart.</span></h1>
        <p>Every little beauty discovery starts here.</p>
      </section>

      {/* CART CONTENT */}
      <section className="cart-container">

        <div className="cart-heading">
          <div>
            <p className="cart-label">YOUR SELECTION</p>
            <h2>Your Shopping Bag</h2>
            <p>
              {cart.reduce(
                (count, item) => count + (Number(item.quantity) || 1),
                0
              )} item(s) in your cart
            </p>
          </div>

          {cart.length > 0 && (
            <button className="clear-cart-btn" onClick={clearCart}>
              CLEAR CART
            </button>
          )}
        </div>

        {cart.length === 0 ? (

          /* EMPTY CART */
          <div className="empty-cart">
            <span className="empty-cart-icon">♡</span>
            <h2>Your Cart is Empty</h2>
            <p>
              Looks like you haven't discovered your beauty favourites yet.
            </p>
            <Link to="/shop" className="cart-shop-btn">
              CONTINUE SHOPPING →
            </Link>
          </div>

        ) : (

          <div className="cart-layout">

            {/* PRODUCT LIST */}
            <div className="cart-products">

              {cart.map(item => (
                <div className="cart-product" key={item.id}>

                  <div className="cart-product-image">
                    <img
                      src={item.image}
                      alt={item.name}
                    />
                  </div>

                  <div className="cart-product-details">
                    <span className="cart-product-category">
                      {item.category || 'BEAUTY'}
                    </span>

                    <h3>{item.name}</h3>

                    <p className="cart-product-price">
                      {formatPrice(item.price)}
                    </p>

                    <div className="cart-product-actions">

                      <div className="quantity-control">
                        <button
                          type="button"
                          onClick={() => decreaseQuantity(item.id)}
                          aria-label={`Decrease quantity of ${item.name}`}
                        >
                          −
                        </button>

                        <span>{Number(item.quantity) || 1}</span>

                        <button
                          type="button"
                          onClick={() => increaseQuantity(item.id)}
                          aria-label={`Increase quantity of ${item.name}`}
                        >
                          +
                        </button>
                      </div>

                      <button
                        type="button"
                        className="remove-product-btn"
                        onClick={() => removeProduct(item.id)}
                      >
                        REMOVE
                      </button>

                    </div>
                  </div>

                  <div className="cart-product-total">
                    {formatPrice(
                      Number(item.price) * (Number(item.quantity) || 1)
                    )}
                  </div>

                </div>
              ))}

              <Link to="/shop" className="continue-shopping">
                ← CONTINUE SHOPPING
              </Link>

            </div>

            {/* BILL SUMMARY */}
            <div className="cart-summary">

              <p className="cart-label">ORDER SUMMARY</p>
              <h2>Your Bill</h2>

              <div className="bill-row">
                <span>Subtotal</span>
                <strong>{formatPrice(subtotal)}</strong>
              </div>

              <div className="bill-row">
                <span>Discount</span>
                <strong className="discount-value">
                  - {formatPrice(discountAmount)}
                </strong>
              </div>

              <div className="bill-row">
                <span>Shipping</span>
                <strong>Calculated at checkout</strong>
              </div>

              <div className="coupon-section">
                <label htmlFor="cart-coupon">PROMO CODE</label>

                <form onSubmit={applyCoupon}>
                  <input
                    id="cart-coupon"
                    type="text"
                    placeholder="Enter coupon code"
                    value={coupon}
                    onChange={event => {
                      setCoupon(event.target.value);
                      setCouponMessage('');
                    }}
                  />

                  <button type="submit">APPLY</button>
                </form>

                {couponMessage && (
                  <p className="coupon-message" role="status">
                    {couponMessage}
                  </p>
                )}

                <p className="coupon-hint">
                  Try code WELCOME10 for 10% off.
                </p>
              </div>

              <div className="bill-total">
                <span>Estimated Total</span>
                <strong>{formatPrice(total)}</strong>
              </div>

              <p className="cart-disclaimer">
                Shipping charges, if applicable, will be confirmed
                during checkout.
              </p>

              <button
                type="button"
                className="checkout-btn"
                onClick={() => {
                  alert('Checkout functionality will be added next!');
                }}
              >
                PROCEED TO CHECKOUT →
              </button>

              <div className="cart-secure">
                <span>♡</span>
                <p>Thank you for shopping with ZELIVYA.</p>
              </div>

            </div>

          </div>
        )}

      </section>

      {/* BOTTOM BANNER */}
      <section className="cart-bottom">
        <p>GLOW • BLOOM • SHINE • REPEAT</p>
        <h2>A Little Beauty Goes a Long Way.</h2>
        <Link to="/shop">DISCOVER MORE →</Link>
      </section>

      {/* FOOTER */}
      <footer className="cart-footer">
        <h2>ZELIVYA</h2>
        <p>Where Beauty Meets Confidence.</p>
        <p className="cart-footer-tagline">
          GLOW • BLOOM • SHINE • REPEAT
        </p>

        <div className="cart-footer-links">
          <Link to="/">Home</Link>
          <Link to="/categories">Categories</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <small>© 2026 ZELIVYA. All Rights Reserved.</small>
      </footer>

    </div>
  );
}

export default Cart;
