import { useState, useEffect } from "react"
import store from "./store"
import { addToCart, removeFromCart, calculateTotal } from "./action"

function App() {
  const products = [
    { id: 1, name: "Product A", price: 10 },
    { id: 2, name: "Product B", price: 20 },
    { id: 3, name: "Product C", price: 15 }
  ];

  const [cartState, setCartState] = useState(store.getState());

  useEffect(() => {
    const unsubscribe = store.subscribe(() => {
      setCartState(store.getState());
    });
    return () => unsubscribe();
  }, []);

  const handleAddToCart = (product) => {
    store.dispatch(addToCart(product));
    store.dispatch(calculateTotal());
  }

  const handleRemoveFromCart = (id) => {
    store.dispatch(removeFromCart(id));
    store.dispatch(calculateTotal());
  }

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Shopping Cart App</h1>
      
      <section>
        <h2>Products</h2>
        <ul>
          {products.map((product) => (
            <li key={product.id}>
              {product.name} - ${product.price}
              <button 
                onClick={() => handleAddToCart(product)}
                style={{ marginLeft: '10px' }}
              >
                Add to Cart
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Your Cart</h2>
        {cartState.carts.length === 0 ? (
          <p>Cart is empty</p>
        ) : (
          <ul>
            {cartState.carts.map((item, index) => (
              <li key={`${item.id}-${index}`}>
                {item.name} - ${item.price}
                <button 
                   onClick={() => handleRemoveFromCart(item.id)}
                   style={{ marginLeft: '10px', color: 'red' }}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section style={{ marginTop: '20px', borderTop: '1px solid #ccc', paddingTop: '10px' }}>
        <h3>Cart Stats</h3>
        <p><strong>Average Price per Item:</strong> ${cartState.cartsAvg}</p>
      </section>
    </div>
  )
}

export default App

