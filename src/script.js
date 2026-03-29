 import { createStore } from 'redux';

// Exercise 2: Action Constants
const ADD_TO_CART = 'cart/added';
const REMOVE_FROM_CART = 'cart/removed';
const CALCULATE_TOTAL = 'cart/calculateTotal';

// Exercise 1: Cart Reducer
const initialState = {
  cartItems: [],
  total: 0
};

const cartReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_TO_CART: {
      const existingProduct = state.cartItems.find(item => item.id === action.payload.id);
      if (existingProduct) {
        return {
          ...state,
          cartItems: state.cartItems.map(item =>
            item.id === action.payload.id
              ? { ...item, quantity: (item.quantity || 1) + 1 }
              : item
          )
        };
      } else {
        return {
          ...state,
          cartItems: [...state.cartItems, { ...action.payload, quantity: 1 }]
        };
      }
    }
    case REMOVE_FROM_CART:
      return {
        ...state,
        cartItems: state.cartItems.filter(item => item.id !== action.payload)
      };
    case CALCULATE_TOTAL:
      return {
        ...state,
        total: state.cartItems.reduce((acc, current) => acc + (current.price * (current.quantity || 1)), 0)
      };
    default:
      return state;
  }
};

// Exercise 2: Action Creators
const addToCart = (product) => ({
  type: ADD_TO_CART,
  payload: product
});

const removeFromCart = (productId) => ({
  type: REMOVE_FROM_CART,
  payload: productId
});

const calculateTotal = () => ({
  type: CALCULATE_TOTAL
});

// Exercise 3: Create and subscribe to the cart store
const store = createStore(cartReducer);

// Exercise 4: Render product list
const products = [
  { id: 1, name: "Product A", price: 10 },
  { id: 2, name: "Product B", price: 20 },
  { id: 3, name: "Product C", price: 15 }
];

const renderProducts = () => {
  const productList = document.getElementById('productList');
  productList.innerHTML = '';
  products.forEach(product => {
    const li = document.createElement('li');
    li.innerHTML = `
      ${product.name} - Rs.${product.price} 
      <button id="add-to-cart-${product.id}">Add to Cart</button>
    `;
    productList.appendChild(li);

    // Exercise 7: Add event listener to dispatch ADD_TO_CART
    document.getElementById(`add-to-cart-${product.id}`).addEventListener('click', () => {
      store.dispatch(addToCart(product));
      store.dispatch(calculateTotal());
    });
  });
};

// Exercise 5: Render cart
const updateCart = () => {
  const state = store.getState();
  const cartList = document.getElementById('cartList');
  const totalPrice = document.getElementById('totalPrice');

  cartList.innerHTML = '';
  state.cartItems.forEach(item => {
    const li = document.createElement('li');
    li.innerHTML = `
      ${item.name} - Rs.${item.price} - Quantity: ${item.quantity} 
      <button id="remove-from-cart-${item.id}">Remove</button>
    `;
    cartList.appendChild(li);

    // Exercise 7: Add event listener to dispatch REMOVE_FROM_CART
    document.getElementById(`remove-from-cart-${item.id}`).addEventListener('click', () => {
      store.dispatch(removeFromCart(item.id));
      store.dispatch(calculateTotal());
    });
  });

  totalPrice.innerText = `Total: Rs.${state.total}`;
};

// Exercise 3 & 5: Subscribe to the store
store.subscribe(updateCart);

// Initial Call to render products and cart
renderProducts();
updateCart();

// Exercise 6: Play with dispatch actions
console.log('--- Exercise 6 Dispatches ---');
// 1. Dispatch addToCart for Product A
store.dispatch(addToCart(products[0]));
// 2. Dispatch calculateTotal
store.dispatch(calculateTotal());
// 3. Dispatch addToCart for Product B
store.dispatch(addToCart(products[1]));
// 4. Dispatch calculateTotal
store.dispatch(calculateTotal());
// 5. Dispatch addToCart for Product A again
store.dispatch(addToCart(products[0]));
// 6. Dispatch calculateTotal
store.dispatch(calculateTotal());
// 7. Dispatch removeFromCart for Product A
store.dispatch(removeFromCart(1));
// 8. Dispatch calculateTotal
store.dispatch(calculateTotal());
