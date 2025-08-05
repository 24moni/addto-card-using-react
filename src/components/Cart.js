import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';

const Cart = () => {
  const { cartItems, removeFromCart } = useContext(CartContext);

  return (
    <div style={{ border: '2px solid green', padding: 10, marginTop: 20 }}>
      <h2>Cart 🛒 ({cartItems.length} items)</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        cartItems.map((item) => (
          <div key={item.id}>
            <span>{item.name} - ₹{item.price}</span>
            <button onClick={() => removeFromCart(item.id)} style={{ marginLeft: 10 }}>Remove ❌</button>
          </div>
        ))
      )}
    </div>
  );
};

export default Cart;
