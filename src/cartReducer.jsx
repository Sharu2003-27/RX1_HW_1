import { ADD_TO_CART, REMOVE_FROM_CART, CALCULATE_TOTAL } from './action';

const initialState = { 
    carts: [], 
    cartsAvg: 0 
};

const cartReducer = (state = initialState, action) => {
    switch(action.type) {
        case ADD_TO_CART:
            return { 
                ...state, 
                carts: [...state.carts, action.payload]
            };
        case REMOVE_FROM_CART: 
            return { 
                ...state, 
                carts: state.carts.filter((cart) => cart.id !== action.payload)
            };
        case CALCULATE_TOTAL: { 
            const total = state.carts.reduce((acc, curr) => acc + curr.price, 0);
            const count = state.carts.length;
            const avg = count > 0 ? total / count : 0;
            return { 
                ...state, 
                cartsAvg: avg.toFixed(2) 
            };
        }
        default:
            return state;
    }
}

export default cartReducer;
