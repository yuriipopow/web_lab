import { createStore } from 'redux';
import rootReducer from './reducers';

const LOCAL_STORAGE_KEY = 'yalynka_cart_v1';

function loadState() {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return undefined;
    const cart = JSON.parse(raw);
    return { cart };
  } catch (err) {
    console.error('loadState error', err);
    return undefined;
  }
}

function saveState(fullState) {
  try {
    const cart = fullState && fullState.cart ? fullState.cart : { items: {} };
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(cart));
  } catch (err) {
    console.error('saveState error', err);
  }
}

const preloadedState = loadState();

// create enhancer only if Redux DevTools extension available
const devtoolEnhancer = (typeof window === 'object' && window.__REDUX_DEVTOOLS_EXTENSION__)
  ? window.__REDUX_DEVTOOLS_EXTENSION__()
  : undefined;

// pass enhancer as third arg when preloadedState exists
const store = devtoolEnhancer
  ? createStore(rootReducer, preloadedState, devtoolEnhancer)
  : createStore(rootReducer, preloadedState);

// save cart slice on every change
store.subscribe(() => {
  try {
    saveState(store.getState());
  } catch (err) {
    // swallow to avoid breaking app
    console.error('store.subscribe save error', err);
  }
});

export default store;
