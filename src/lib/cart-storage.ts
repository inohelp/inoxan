import { CartItem } from "@/types";

const CART_STORAGE_KEY = "inoksan_cart";

export const cartStorage = {
  getCart(): CartItem[] {
    try {
      const cart = localStorage.getItem(CART_STORAGE_KEY);
      return cart ? JSON.parse(cart) : [];
    } catch (error) {
      console.error("Error reading cart from localStorage:", error);
      return [];
    }
  },

  saveCart(cart: CartItem[]): void {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (error) {
      console.error("Error saving cart to localStorage:", error);
    }
  },

  addItem(item: CartItem): CartItem[] {
    const cart = this.getCart();
    const existingIndex = cart.findIndex(
      (i) => i.product.id === item.product.id
    );

    if (existingIndex >= 0) {
      cart[existingIndex].quantity += item.quantity;
    } else {
      cart.push(item);
    }

    this.saveCart(cart);
    return cart;
  },

  updateQuantity(productId: string, quantity: number): CartItem[] {
    const cart = this.getCart();
    const item = cart.find((i) => i.product.id === productId);

    if (item) {
      item.quantity = Math.max(1, quantity);
      this.saveCart(cart);
    }

    return cart;
  },

  removeItem(productId: string): CartItem[] {
    const cart = this.getCart().filter((i) => i.product.id !== productId);
    this.saveCart(cart);
    return cart;
  },

  clearCart(): void {
    localStorage.removeItem(CART_STORAGE_KEY);
  },

  getTotalItems(): number {
    return this.getCart().reduce((sum, item) => sum + item.quantity, 0);
  },

  getSubtotal(): number {
    return this.getCart().reduce(
      (sum, item) => sum + item.product.discount_price * item.quantity,
      0
    );
  },

  getRegularTotal(): number {
    return this.getCart().reduce(
      (sum, item) => sum + item.product.regular_price * item.quantity,
      0
    );
  },

  getSavings(): number {
    return this.getRegularTotal() - this.getSubtotal();
  },
};
