import { useState, useEffect } from "react";

const WISHLIST_KEY = "wishlist";

export function useWishlist() {
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem(WISHLIST_KEY);
      if (stored) setWishlist(JSON.parse(stored));
      setHasMounted(true);
    }
  }, []);

  useEffect(() => {
    if (hasMounted) {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
    }
  }, [wishlist, hasMounted]);

  const add = (id: string) => {
    setWishlist((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };
  const remove = (id: string) => {
    setWishlist((prev) => prev.filter((item) => item !== id));
  };
  const toggle = (id: string) => {
    if (wishlist.includes(id)) remove(id);
    else add(id);
  };
  const isInWishlist = (id: string) => wishlist.includes(id);

  return { wishlist, add, remove, toggle, isInWishlist, hasMounted };
}
