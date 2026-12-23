import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import { useProducts } from "./ProductsContext";
import type { CartItem } from "../types";

interface CartContextValue {
  cart: CartItem[];
  addToCart: (productId: number) => void;
  removeFromCart: (productId: number) => void;
  incrementQuantity: (productId: number) => void;
  decrementQuantity: (productId: number) => void;
  clearCart: () => void;
  isAvailable: (productId: number) => boolean;
}

const CartContext = createContext<CartContextValue | null>(null);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const { allProducts } = useProducts();
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const savedCart: unknown = JSON.parse(
        localStorage.getItem("cart_v2") ?? "null",
      );
      return Array.isArray(savedCart) ? (savedCart as CartItem[]) : [];
    } catch {
      return [];
    }
  });
  useEffect(() => {
    localStorage.setItem("cart_v2", JSON.stringify(cart));
  }, [cart]);

  const isAvailable = (productId: number) =>
    allProducts.find((item) => item.id === productId)?.inStock !== false;

  const addToCart = (productId: number) => {
    if (!isAvailable(productId)) return;
    const existInCart = cart.find((item) => item.id === productId);
    if (existInCart) {
      setCart(
        cart.map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        ),
      );
    } else {
      const product = allProducts.find((item) => item.id === productId);
      if (!product) return;
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const incrementQuantity = (productId: number) => {
    if (!isAvailable(productId)) return;
    const existInCart = cart.find((item) => item.id === productId);
    if (existInCart) {
      setCart(
        cart.map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        ),
      );
    } else {
      addToCart(productId);
    }
  };

  const decrementQuantity = (productId: number) => {
    const existInCart = cart.find((item) => item.id === productId);
    if (existInCart && existInCart.quantity === 1) {
      removeFromCart(productId);
    } else {
      setCart(
        cart.map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item,
        ),
      );
    }
  };

  const removeFromCart = (productId: number) => {
    setCart(cart.filter((item) => item.id !== productId));
  };

  const clearCart = () => setCart([]);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        incrementQuantity,
        decrementQuantity,
        clearCart,
        isAvailable,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

// Контекст замінить Redux, тому окремий файл заради Fast Refresh не створюємо
// eslint-disable-next-line react-refresh/only-export-components
export const useCart = (): CartContextValue => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart має бути всередині CartProvider");
  }
  return context;
};
