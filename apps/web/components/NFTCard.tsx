"use client";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { API_URL } from "@/lib/env";
import { useWishlist } from "@/hooks/wishListHook";

export default function NFTCard({ nft }: { nft: any }) {
  const img = useMemo(() => {
    if (nft.imageUrl) return nft.imageUrl;
    return `${API_URL}/image/${encodeURIComponent(nft.imageSeed || nft.name)}.svg?size=800`;
  }, [nft]);

  const { wishlist, toggle, isInWishlist, hasMounted } = useWishlist();

  if (!hasMounted) return null;

  return (
    <Link
      href={`/nft/${nft._id}`}
      className="group card p-2 hover:scale-[1.01] transition tilt sheen"
    >
      <div className="relative w-full aspect-square rounded-xl overflow-hidden">
        <Image
          src={img}
          alt={nft.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, (max-width: 1280px) 25vw, 16vw"
          className="object-cover transition-transform group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/15 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition" />
      </div>
      <div className="px-2 py-3">
        <div className="text-sm font-medium truncate text-default">
          {nft.name}
        </div>
        <div className="flex items-center justify-between mt-1">
          {nft.onSale && nft.price ? (
            <div className="text-gold text-sm">{nft.price} ETH</div>
          ) : (
            <div className="text-muted text-xs">Not for sale</div>
          )}
          <div className="text-xs text-muted">
            {nft.collection?.name || nft.collectionId?.name || "--"}
          </div>
        </div>
        <button onClick={() => toggle(nft._id)} className="bg-transparent cursor-pointer mt-2">
          {isInWishlist(nft._id) ? (
            <svg
              width="18"
              height="18"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="#fff"
            >
              <path
                d="M15.7 4C18.87 4 21 6.98 21 9.76C21 15.39 12.16 20 12 20C11.84 20 3 15.39 3 9.76C3 6.98 5.13 4 8.3 4C10.12 4 11.31 4.91 12 5.71C12.69 4.91 13.88 4 15.7 4Z"
                stroke="#fff"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          ) : (
            <svg
              width="18"
              height="18"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                d="M15.7 4C18.87 4 21 6.98 21 9.76C21 15.39 12.16 20 12 20C11.84 20 3 15.39 3 9.76C3 6.98 5.13 4 8.3 4C10.12 4 11.31 4.91 12 5.71C12.69 4.91 13.88 4 15.7 4Z"
                stroke="#fff"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          )}
        </button>
      </div>
    </Link>
  );
}
