import { getUserEmail } from './auth';

const CART_KEY_BASE = 'yalynka_cart_v1';
const LAST_ORDER_KEY_BASE = 'yalynka_last_order_v1';

function keyForEmail(base, email) {
  const e = email && String(email).trim();
  return e ? `${base}::${e}` : `${base}::guest`;
}

export function saveCartForEmail(email, cart) {
  try {
    const k = keyForEmail(CART_KEY_BASE, email);
    localStorage.setItem(k, JSON.stringify(cart || { items: {} }));
  } catch (e) {
    console.error('saveCartForEmail error', e);
  }
}

export function loadCartForEmail(email) {
  try {
    const k = keyForEmail(CART_KEY_BASE, email);
    const raw = localStorage.getItem(k);
    if (!raw) return undefined;
    return JSON.parse(raw);
  } catch (e) {
    console.error('loadCartForEmail error', e);
    return undefined;
  }
}

export function saveLastOrderForEmail(email, order) {
  try {
    const k = keyForEmail(LAST_ORDER_KEY_BASE, email);
    localStorage.setItem(k, JSON.stringify(order || null));
  } catch (e) {
    console.error('saveLastOrderForEmail error', e);
  }
}

export function loadLastOrderForEmail(email) {
  try {
    const k = keyForEmail(LAST_ORDER_KEY_BASE, email);
    const raw = localStorage.getItem(k);
    if (!raw) return undefined;
    return JSON.parse(raw);
  } catch (e) {
    console.error('loadLastOrderForEmail error', e);
    return undefined;
  }
}

export function loadCartForCurrentUser() {
  return loadCartForEmail(getUserEmail());
}

export function saveCartForCurrentUser(cart) {
  return saveCartForEmail(getUserEmail(), cart);
}

export function saveLastOrderForCurrentUser(order) {
  return saveLastOrderForEmail(getUserEmail(), order);
}

export function loadLastOrderForCurrentUser() {
  return loadLastOrderForEmail(getUserEmail());
}

export default {
  saveCartForEmail,
  loadCartForEmail,
  saveLastOrderForEmail,
  loadLastOrderForEmail,
  loadCartForCurrentUser,
  saveCartForCurrentUser,
  saveLastOrderForCurrentUser,
  loadLastOrderForCurrentUser
};
