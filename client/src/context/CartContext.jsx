import { createContext, useContext, useState, useEffect } from "react";
import { ProductsContext } from "./ProductsContext";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { allProducts } = useContext(ProductsContext);
  const [cart, setCart] = useState(() => {
    try {
      const savedCart = JSON.parse(localStorage.getItem("cart_v2"));
      return Array.isArray(savedCart) ? savedCart : [];
    } catch {
      return [];
    }
  });
  useEffect(() => {
    localStorage.setItem("cart_v2", JSON.stringify(cart));
  }, [cart]);

  const isAvailable = (productId) =>
    allProducts.find((item) => item.id === Number(productId))?.inStock !==
    false;

  const addToCart = (productId) => {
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
      const product = allProducts.find((item) => item.id === Number(productId));
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const incrementQuantity = (productId) => {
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

  const decrementQuantity = (productId) => {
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

  const removeFromCart = (productId) => {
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
export const useCart = () => useContext(CartContext);
