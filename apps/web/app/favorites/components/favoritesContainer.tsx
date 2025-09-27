"use client";
import { useState, useEffect } from "react";
import NFTCard from "@/components/NFTCard";

export default function FavouritesClient({ stats }: { stats: any }) {
  const [favorites, setFavorites] = useState<any[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("wishlist");
    if (stored) {
      const wishlistIds: string[] = JSON.parse(stored);
      const favs = stats.trendingNfts.filter((item) => wishlistIds.includes(item._id));
      setFavorites(favs);
    }
  }, [stats]);

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
      {favorites.length === 0 && <p>No favorites yet.</p>}
      {favorites.map((nft: any) => (
        <NFTCard key={nft._id} nft={nft} />
      ))}
    </div>
  );
}
