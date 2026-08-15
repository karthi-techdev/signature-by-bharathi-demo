"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { Product } from "@/types";
import { PRODUCTS } from "@/data/products";

interface WishlistContextType {
  wishlistIds: string[];
  wishlistItems: Product[];
  addToWishlist: (product: Product) => void;
  removeFromWishlist: (productId: string) => void;
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;
  clearWishlist: () => void;
  totalCount: number;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("sbb_wishlist");
      if (saved) {
        setWishlistIds(JSON.parse(saved));
      }
    } catch {
      // ignore
    }
    setIsInitialized(true);
  }, []);

  const saveToStorage = (ids: string[]) => {
    try {
      localStorage.setItem("sbb_wishlist", JSON.stringify(ids));
    } catch {
      // ignore
    }
  };

  const addToWishlist = (product: Product) => {
    setWishlistIds((prev) => {
      if (prev.includes(product.id)) return prev;
      const next = [...prev, product.id];
      saveToStorage(next);
      return next;
    });
  };

  const removeFromWishlist = (productId: string) => {
    setWishlistIds((prev) => {
      const next = prev.filter((id) => id !== productId);
      saveToStorage(next);
      return next;
    });
  };

  const toggleWishlist = (product: Product) => {
    if (wishlistIds.includes(product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const isInWishlist = (productId: string) => wishlistIds.includes(productId);

  const clearWishlist = () => {
    setWishlistIds([]);
    saveToStorage([]);
  };

  const wishlistItems = isInitialized
    ? PRODUCTS.filter((p) => wishlistIds.includes(p.id))
    : [];

  return (
    <WishlistContext.Provider
      value={{
        wishlistIds,
        wishlistItems,
        addToWishlist,
        removeFromWishlist,
        toggleWishlist,
        isInWishlist,
        clearWishlist,
        totalCount: wishlistIds.length,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error("useWishlist must be used within a WishlistProvider");
  }
  return context;
}
