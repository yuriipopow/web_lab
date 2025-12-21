import { combineReducers } from 'redux';
import {
  ADD_TO_CART,
  REMOVE_FROM_CART,
  INCREMENT_QTY,
  DECREMENT_QTY,
  CLEAR_CART,
  INCREMENT_ITEM_HEIGHT,
  DECREMENT_ITEM_HEIGHT,
  SET_ITEM_HEIGHT
  , SET_CART
} from './actions';

const initialCartState = {
  // items: { [cartItemKey]: { product, qty, customHeight } }
  items: {}
};

function makeKey(productId) {
  return `${productId}::${Date.now()}::${Math.random().toString(36).slice(2,7)}`;
}

function cartReducer(state = initialCartState, action) {
  switch (action.type) {
    case ADD_TO_CART: {
      const product = action.payload;
      const initialHeight = product.customHeight != null
        ? product.customHeight
        : (product.height_cm != null ? product.height_cm : null);

      // try to find existing cart item with same product id and same customHeight
      const existingKey = Object.keys(state.items).find(k => {
        const it = state.items[k];
        return it.product.id === product.id && (it.customHeight === initialHeight);
      });

      if (existingKey) {
        // increment qty on found entry
        const entry = state.items[existingKey];
        return {
          ...state,
          items: {
            ...state.items,
            [existingKey]: { ...entry, qty: entry.qty + 1 }
          }
        };
      }

      // create new unique cart item
      const cartKey = makeKey(product.id);
      return {
        ...state,
        items: {
          ...state.items,
          [cartKey]: { product, qty: 1, customHeight: initialHeight }
        }
      };
    }

    case INCREMENT_ITEM_HEIGHT: {
      const cartKey = action.payload;
      const entry = state.items[cartKey];
      if (!entry || entry.customHeight == null) return state;
      const max = entry.product.height_cm || entry.customHeight;
      const newH = Math.min(max, entry.customHeight + 10);
      if (newH === entry.customHeight) return state;
      return {
        ...state,
        items: { ...state.items, [cartKey]: { ...entry, customHeight: newH } }
      };
    }

    case DECREMENT_ITEM_HEIGHT: {
      const cartKey = action.payload;
      const entry = state.items[cartKey];
      if (!entry || entry.customHeight == null) return state;
      const min = 50;
      const newH = Math.max(min, entry.customHeight - 10);
      if (newH === entry.customHeight) return state;
      return {
        ...state,
        items: { ...state.items, [cartKey]: { ...entry, customHeight: newH } }
      };
    }

    case SET_ITEM_HEIGHT: {
      const { id: cartKey, height } = action.payload;
      const entry = state.items[cartKey];
      if (!entry || entry.customHeight == null) return state;
      const max = entry.product.height_cm || entry.customHeight;
      const min = 50;
      const parsed = Number(height);
      if (Number.isNaN(parsed)) return state;
      const newH = Math.min(max, Math.max(min, parsed));
      if (newH === entry.customHeight) return state;
      return {
        ...state,
        items: { ...state.items, [cartKey]: { ...entry, customHeight: newH } }
      };
    }

    case REMOVE_FROM_CART: {
      const cartKey = action.payload;
      const next = { ...state.items };
      delete next[cartKey];
      return { ...state, items: next };
    }

    case INCREMENT_QTY: {
      const cartKey = action.payload;
      const entry = state.items[cartKey];
      if (!entry) return state;
      return {
        ...state,
        items: { ...state.items, [cartKey]: { ...entry, qty: entry.qty + 1 } }
      };
    }

    case DECREMENT_QTY: {
      const cartKey = action.payload;
      const entry = state.items[cartKey];
      if (!entry) return state;
      if (entry.qty <= 1) {
        const next = { ...state.items };
        delete next[cartKey];
        return { ...state, items: next };
      }
      return {
        ...state,
        items: { ...state.items, [cartKey]: { ...entry, qty: entry.qty - 1 } }
      };
    }

    case CLEAR_CART:
      return initialCartState;

    case SET_CART: {
      const cart = action.payload || initialCartState;
      return { ...cart };
    }

    default:
      return state;
  }
}

const rootReducer = combineReducers({
  cart: cartReducer
});

export default rootReducer;
