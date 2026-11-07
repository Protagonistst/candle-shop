import type { Order } from '../../shared/types';

type PublicOrder = Omit<Order, 'accessToken'>;

// Keeps the orders placed in this browser tab so the confirmation page survives a reload,
// even when the server that created the order is no longer the one answering.
const key = (id: string) => `amber_glow_order_${id}`;

export function rememberOrder(order: PublicOrder) {
  try {
    sessionStorage.setItem(key(order.id), JSON.stringify(order));
  } catch {
    /* storage unavailable: the page falls back to the API */
  }
}

export function recallOrder(id: string): PublicOrder | null {
  try {
    const raw = sessionStorage.getItem(key(id));
    return raw ? (JSON.parse(raw) as PublicOrder) : null;
  } catch {
    return null;
  }
}
