import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import products from "../products";
import type { Product } from "../types";

interface ProductsContextValue {
  allProducts: Product[];
  addProduct: (newProduct: Product) => void;
  deleteProduct: (id: number) => void;
  updateProduct: (updatedProduct: Product) => void;
}

// Контекст замінить Redux, тому окремий файл заради Fast Refresh не створюємо
// eslint-disable-next-line react-refresh/only-export-components
export const ProductsContext = createContext<ProductsContextValue | null>(null);

export default function ProductsProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [allProducts, setAllProducts] = useState<Product[]>(() => {
    try {
      const saveProducts: unknown = JSON.parse(
        localStorage.getItem("online_store_products_v7") ?? "null",
      );
      return Array.isArray(saveProducts)
        ? (saveProducts as Product[])
        : products;
    } catch {
      return products;
    }
  });

  useEffect(() => {
    localStorage.setItem(
      "online_store_products_v7",
      JSON.stringify(allProducts),
    );
  }, [allProducts]);

  const deleteProduct = (id: number) => {
    setAllProducts((prev) => prev.filter((prod) => prod.id !== id));
  };

  const addProduct = (newProduct: Product) => {
    setAllProducts((prev) => [...prev, newProduct]);
  };
  const updateProduct = (updatedProduct: Product) => {
    setAllProducts((prev) =>
      prev.map((prod) =>
        prod.id === updatedProduct.id ? updatedProduct : prod,
      ),
    );
  };
  return (
    <ProductsContext.Provider
      value={{ allProducts, addProduct, deleteProduct, updateProduct }}
    >
      {children}
    </ProductsContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useProducts = (): ProductsContextValue => {
  const context = useContext(ProductsContext);
  if (!context) {
    throw new Error("useProducts має бути всередині ProductsProvider");
  }
  return context;
};
