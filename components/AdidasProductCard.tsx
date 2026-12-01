"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { Heart } from "lucide-react";
import ProductDetailModal, { type ProductDetailCopy } from "@/components/ProductDetailModal";
import { useWishlist } from "@/context/WishlistContext";
import {
    colorSiblings,
    discountPercent,
    formatAdidasPrice,
    productGallery,
    variantColorName,
} from "@/lib/productView";

type AdidasProductCardProps = {
    item: any;
    allItems?: any[];
    onAdd: (payload: any) => void;
    isAdded: (key: string) => boolean;
    lang: string;
    copy: ProductDetailCopy;
    line?: string;
    compact?: boolean;
};

export default function AdidasProductCard({
    item,
    allItems = [],
    onAdd,
    isAdded,
    lang,
    copy,
    line,
    compact = false,
}: AdidasProductCardProps) {
    const { isSaved, toggle } = useWishlist();
    const variants = useMemo(() => colorSiblings(item, allItems.length ? allItems : [item]), [item, allItems]);
    const [active, setActive] = useState(item);
    const [hovered, setHovered] = useState(false);
    const [detailOpen, setDetailOpen] = useState(false);
    const [shotIndex, setShotIndex] = useState<number | null>(null);

    useEffect(() => {
        setActive(item);
        setShotIndex(null);
    }, [item]);

    const gallery = productGallery(active);
    const showShots = variants.length < 2 && gallery.length > 1;
    const shownShot = shotIndex ?? (hovered && gallery.length > 1 ? 1 : 0);
    const hoverSrc = gallery[shownShot] || active.photo;
    const price =
        active.priceBySize && active.sizes?.[0] ? active.priceBySize[active.sizes[0]] : active.price;
    const sale = discountPercent(active.oldPrice, price);
    const saved = isSaved(active.id);
    const lineLabel = line || active.line || active.subCategory || active.category;
    const showColors = variants.length > 1;

    return (
        <>
            <article
                className={`group flex h-full flex-col bg-white ${
                    hovered ? "outline outline-1 outline-black" : ""
                }`}
                onMouseEnter={() => {
                    setHovered(true);
                    if (variants.length > 1 && productGallery(item).length < 2) {
                        setActive(variants.find((variant) => String(variant.id) !== String(item.id)) || item);
                    }
                }}
                onMouseLeave={(e) => {
                    setHovered(false);
                    if (e.relatedTarget) {
                        setShotIndex(null);
                        setActive(item);
                    }
                }}
            >
                <div className="relative bg-[#eceff1]">
                <div
                    role="button"
                    tabIndex={0}
                    onClick={() => setDetailOpen(true)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setDetailOpen(true);
                        }
                    }}
                    className="relative block w-full cursor-pointer text-left"
                >
                    <div className={`relative w-full overflow-hidden ${compact ? "aspect-square" : "aspect-square"}`}>
                        <Image
                            key={hoverSrc || active.photo}
                            src={hoverSrc || active.photo}
                            alt={active.title || "product"}
                            fill
                            className={`${active.photoFit === "cover" ? "object-cover" : "object-contain"} p-2`}
                            sizes={compact ? "180px" : "(max-width: 768px) 50vw, 20vw"}
                        />
                    </div>

                    {(sale || price) && (
                        <div className="absolute bottom-2 left-2">
                            {sale ? (
                                <span className="mb-1 inline-block bg-white px-1.5 py-0.5 text-[11px] font-bold text-[#e32b2b]">
                                    -{sale} %
                                </span>
                            ) : null}
                            <div className="flex flex-wrap items-baseline gap-1.5 bg-white/90 px-1.5 py-0.5">
                                {sale && active.oldPrice ? (
                                    <span className="text-[11px] text-slate-400 line-through">
                                        {formatAdidasPrice(active.oldPrice, lang, copy.priceOnRequest)}
                                    </span>
                                ) : null}
                                <span className={`text-sm font-bold ${sale ? "text-[#e32b2b]" : "text-slate-900"}`}>
                                    {formatAdidasPrice(price, lang, copy.priceOnRequest)}
                                </span>
                            </div>
                        </div>
                    )}
                </div>
                    <button
                        type="button"
                        onClick={(e) => {
                            e.stopPropagation();
                            toggle(active.id);
                        }}
                        className="absolute right-2 top-2 z-10 flex h-9 w-9 items-center justify-center text-slate-700 hover:text-black"
                        aria-label="Wishlist"
                    >
                        <Heart size={20} className={saved ? "fill-black text-black" : ""} />
                    </button>
                </div>

                {showColors && (
                    <div className={`flex gap-1 overflow-x-auto border-t border-black/5 px-2 py-2 ${hovered ? "" : "md:hidden"}`}>
                        {variants.map((variant, index) => {
                            const selected = String(variant.id) === String(active.id);
                            return (
                                <button
                                    key={variant.id}
                                    type="button"
                                    onMouseEnter={() => {
                                        setShotIndex(0);
                                        setActive(variant);
                                    }}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setShotIndex(0);
                                        setActive(variant);
                                    }}
                                    className={`relative h-10 w-10 shrink-0 overflow-hidden border ${
                                        selected ? "border-black" : "border-transparent hover:border-slate-300"
                                    }`}
                                    title={variantColorName(variant, index, lang)}
                                >
                                    <Image src={variant.photo} alt="" fill className="object-contain p-0.5" sizes="40px" />
                                </button>
                            );
                        })}
                    </div>
                )}

                {showShots && (
                    <div className={`flex gap-1 overflow-x-auto border-t border-black/5 px-2 py-2 ${hovered ? "" : "md:hidden"}`}>
                        {gallery.map((photo, index) => (
                            <button
                                key={photo}
                                type="button"
                                onMouseEnter={() => setShotIndex(index)}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setShotIndex(index);
                                }}
                                className={`relative h-10 w-10 shrink-0 overflow-hidden border ${
                                    index === shownShot ? "border-black" : "border-transparent hover:border-slate-300"
                                }`}
                                aria-label={`${active.title} ${index + 1}`}
                            >
                                <Image src={photo} alt="" fill className="object-contain p-0.5" sizes="40px" />
                            </button>
                        ))}
                    </div>
                )}

                <div
                    role="button"
                    tabIndex={0}
                    onClick={() => setDetailOpen(true)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setDetailOpen(true);
                        }
                    }}
                    className="cursor-pointer px-1.5 pb-3 pt-2 text-left sm:px-2"
                >
                    <h3 className="line-clamp-2 text-[12px] font-bold uppercase leading-snug tracking-tight text-slate-900 sm:text-[13px]">
                        {active.title}
                    </h3>
                    {lineLabel && <p className="mt-0.5 text-[11px] text-slate-500 sm:text-[12px]">{lineLabel}</p>}
                    {showColors && (
                        <p className="mt-0.5 text-[11px] text-slate-600 sm:text-[12px]">{copy.colorsCount(variants.length)}</p>
                    )}
                </div>
            </article>

            <ProductDetailModal
                open={detailOpen}
                item={active}
                variants={variants}
                lang={lang}
                copy={copy}
                line={lineLabel}
                onClose={() => setDetailOpen(false)}
                onAdd={onAdd}
                isAdded={isAdded}
            />
        </>
    );
}
