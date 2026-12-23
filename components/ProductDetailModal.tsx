"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { Check, ChevronLeft, ChevronRight, Heart, Maximize2, Ruler, X } from "lucide-react";
import { discountPercent, formatAdidasPrice, productGallery, variantColorName } from "@/lib/productView";
import { useWishlist } from "@/context/WishlistContext";

export type ProductDetailCopy = {
    addToCart: string;
    inCart: string;
    chooseSize: string;
    sizeChart: string;
    availableColors: string;
    colorsCount: (n: number) => string;
    shipping: string;
    close: string;
    priceOnRequest: string;
};

type ProductDetailModalProps = {
    open: boolean;
    item: any;
    variants: any[];
    lang: string;
    copy: ProductDetailCopy;
    onClose: () => void;
    onAdd: (payload: any) => void;
    isAdded: (key: string) => boolean;
    line?: string;
};

export default function ProductDetailModal({
    open,
    item,
    variants,
    lang,
    copy,
    onClose,
    onAdd,
    isAdded,
    line,
}: ProductDetailModalProps) {
    const { isSaved, toggle } = useWishlist();
    const [active, setActive] = useState(item);
    const [photoIndex, setPhotoIndex] = useState(0);
    const [selectedSize, setSelectedSize] = useState<string | null>(
        item?.sizes?.length ? item.sizes[0] : null,
    );
    const [chartOpen, setChartOpen] = useState(false);
    const [fullscreen, setFullscreen] = useState(false);
    const touchX = useRef<number | null>(null);

    useEffect(() => {
        if (!open) return;
        setActive(item);
        setPhotoIndex(0);
        setSelectedSize(item?.sizes?.length ? item.sizes[0] : null);
        setChartOpen(false);
        setFullscreen(false);
    }, [open, item]);

    const gallery = useMemo(() => productGallery(active || {}), [active]);
    const currentSrc = gallery[photoIndex] || active?.photo;
    const colorList = variants.length ? variants : active ? [active] : [];

    const stepPhoto = (dir: 1 | -1) => {
        if (gallery.length < 2) return;
        setPhotoIndex((i) => (i + dir + gallery.length) % gallery.length);
    };

    useEffect(() => {
        if (!open) return;
        const prev = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                if (fullscreen) setFullscreen(false);
                else onClose();
            }
            if (e.key === "ArrowLeft") stepPhoto(-1);
            if (e.key === "ArrowRight") stepPhoto(1);
        };
        window.addEventListener("keydown", onKey);
        return () => {
            document.body.style.overflow = prev;
            window.removeEventListener("keydown", onKey);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [open, fullscreen, gallery.length, onClose]);

    const activePrice =
        selectedSize && active?.priceBySize && active.priceBySize[selectedSize]
            ? active.priceBySize[selectedSize]
            : active?.price;
    const sale = discountPercent(active?.oldPrice, activePrice);
    const cardKey = `${active?.id}-${selectedSize || "nosize"}`;
    const added = isAdded(cardKey);
    const saved = active ? isSaved(active.id) : false;
    const colorLabel = active
        ? variantColorName(
              active,
              Math.max(0, colorList.findIndex((v) => String(v.id) === String(active.id))),
              lang,
          )
        : "";

    const pickVariant = (variant: any) => {
        setActive(variant);
        setPhotoIndex(0);
        setSelectedSize(variant?.sizes?.length ? variant.sizes[0] : null);
    };

    if (!open || typeof document === "undefined" || !active) return null;

    const addBar = (
        <div className="flex gap-2">
            <button
                type="button"
                onClick={() => onAdd({ ...active, price: activePrice, selectedSize })}
                className="flex min-h-[48px] flex-1 items-center justify-between bg-[#123a5f] px-4 text-[13px] font-bold uppercase tracking-wide text-white hover:bg-[#0d2c48] sm:min-h-[52px] sm:px-5 sm:text-sm"
            >
                <span>{added ? copy.inCart : copy.addToCart}</span>
                <span>→</span>
            </button>
            <button
                type="button"
                onClick={() => toggle(active.id)}
                className="flex h-12 w-12 shrink-0 items-center justify-center border border-black sm:h-[52px] sm:w-[52px]"
                aria-label="Wishlist"
            >
                <Heart size={20} className={saved ? "fill-black" : ""} />
            </button>
        </div>
    );

    const priceBlock = sale && active.oldPrice ? (
        <>
            <span className="text-slate-400 line-through">
                {formatAdidasPrice(active.oldPrice, lang, copy.priceOnRequest)}
            </span>
            <span className="text-lg font-bold text-[#e32b2b]">
                {formatAdidasPrice(activePrice, lang, copy.priceOnRequest)}
            </span>
        </>
    ) : (
        <span className="text-lg font-bold text-[#123a5f]">{formatAdidasPrice(activePrice, lang, copy.priceOnRequest)}</span>
    );

    return createPortal(
        <div className="fixed inset-0 z-[95] flex items-stretch justify-center bg-white lg:bg-black/55 lg:p-4 lg:items-center">
            <div
                className="relative flex h-full w-full max-w-6xl flex-col bg-white text-slate-900 lg:h-[min(92vh,860px)] lg:shadow-2xl"
                role="dialog"
                aria-modal="true"
                aria-label={active.title}
            >
                <button
                    type="button"
                    onClick={onClose}
                    className="absolute right-2 top-2 z-20 flex h-10 w-10 items-center justify-center bg-white/90 text-slate-900 lg:right-3 lg:top-3 lg:h-9 lg:w-9 lg:hover:bg-black lg:hover:text-white"
                    aria-label={copy.close}
                >
                    <X size={18} />
                </button>

                <div className="flex min-h-0 w-full flex-1 flex-col overflow-y-auto lg:grid lg:grid-cols-[minmax(0,1.15fr)_minmax(320px,0.85fr)] lg:overflow-hidden">
                    <div className="flex w-full shrink-0 flex-col bg-[#eceff1] lg:min-h-0 lg:shrink lg:overflow-y-auto">
                        <div
                            className="relative flex aspect-square w-full items-center justify-center lg:aspect-auto lg:min-h-[420px] lg:flex-1 lg:p-10"
                            onTouchStart={(e) => {
                                touchX.current = e.touches[0].clientX;
                            }}
                            onTouchEnd={(e) => {
                                if (touchX.current == null) return;
                                const dx = e.changedTouches[0].clientX - touchX.current;
                                if (dx > 40) stepPhoto(-1);
                                if (dx < -40) stepPhoto(1);
                                touchX.current = null;
                            }}
                        >
                            {currentSrc && (
                                <Image
                                    key={currentSrc}
                                    src={currentSrc}
                                    alt={active.title || "product"}
                                    fill
                                    className="object-contain p-4 lg:p-8"
                                    sizes="(max-width: 1024px) 100vw, 55vw"
                                    priority
                                />
                            )}
                            {gallery.length > 1 && (
                                <>
                                    <button
                                        type="button"
                                        onClick={() => stepPhoto(-1)}
                                        className="absolute left-2 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center border border-black bg-white text-black lg:left-3 lg:h-10 lg:w-10"
                                        aria-label="Previous"
                                    >
                                        <ChevronLeft size={18} />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => stepPhoto(1)}
                                        className="absolute right-2 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center border border-black bg-white text-black lg:right-3 lg:h-10 lg:w-10"
                                        aria-label="Next"
                                    >
                                        <ChevronRight size={18} />
                                    </button>
                                    <div className="absolute bottom-3 left-1/2 z-10 -translate-x-1/2 rounded-full bg-black/70 px-2 py-0.5 text-[11px] font-bold text-white lg:hidden">
                                        {photoIndex + 1} / {gallery.length}
                                    </div>
                                </>
                            )}
                            <button
                                type="button"
                                onClick={() => setFullscreen(true)}
                                className="absolute bottom-3 right-3 z-10 hidden h-10 w-10 items-center justify-center border border-black bg-white text-black lg:flex"
                                aria-label="Fullscreen"
                            >
                                <Maximize2 size={16} />
                            </button>
                        </div>

                        {gallery.length > 1 && (
                            <div className="flex justify-start gap-1 overflow-x-auto bg-[#eceff1] px-3 py-2 lg:justify-center lg:pb-3">
                                {gallery.map((src, index) => (
                                    <button
                                        key={src}
                                        type="button"
                                        onClick={() => setPhotoIndex(index)}
                                        className={`relative h-14 w-14 shrink-0 overflow-hidden border lg:h-12 lg:w-12 ${
                                            index === photoIndex ? "border-black" : "border-transparent"
                                        }`}
                                    >
                                        <Image src={src} alt="" fill className="object-contain p-0.5" sizes="56px" />
                                    </button>
                                ))}
                            </div>
                        )}

                        {colorList.length > 0 && (
                            <div className="border-t border-black/5 bg-white px-4 py-4">
                                <p className="mb-3 text-sm text-slate-700">
                                    {copy.availableColors}: <span className="font-semibold">{colorList.length}</span>
                                </p>
                                <div className="flex gap-2 overflow-x-auto pb-1 lg:flex-wrap lg:overflow-visible">
                                    {colorList.map((variant, index) => {
                                        const selected = String(variant.id) === String(active.id);
                                        return (
                                            <button
                                                key={variant.id}
                                                type="button"
                                                onClick={() => pickVariant(variant)}
                                                className={`relative h-16 w-16 shrink-0 overflow-hidden border ${
                                                    selected ? "border-black" : "border-slate-200"
                                                }`}
                                                title={variantColorName(variant, index, lang)}
                                            >
                                                <Image
                                                    src={variant.photo}
                                                    alt={variantColorName(variant, index, lang)}
                                                    fill
                                                    className="object-contain p-1"
                                                    sizes="64px"
                                                />
                                                {selected && (
                                                    <span className="absolute right-0.5 top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#123a5f] text-white">
                                                        <Check size={10} strokeWidth={3} />
                                                    </span>
                                                )}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="flex w-full shrink-0 flex-col bg-white px-4 pb-28 pt-5 text-[#123a5f] sm:px-8 sm:py-8 lg:min-h-0 lg:shrink lg:overflow-y-auto lg:pb-8">
                        {(line || active.category) && (
                            <p className="text-sm text-[#123a5f]">{line || active.category}</p>
                        )}
                        <h2 className="mt-1 text-[22px] font-black uppercase leading-tight tracking-tight text-[#123a5f] sm:text-[28px]">
                            {active.title}
                        </h2>

                        <div className="mt-3 flex flex-wrap items-baseline gap-2">{priceBlock}</div>

                        {(active.colorName || colorLabel) && (
                            <p className="mt-2 text-sm font-medium text-[#123a5f]">{active.colorName || colorLabel}</p>
                        )}

                        {active.description && (
                            <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-[#123a5f]">{active.description}</p>
                        )}

                        {active.sizes?.length > 0 && (
                            <div className="mt-6 lg:mt-8">
                                <p className="mb-3 text-sm font-medium">{copy.chooseSize}</p>
                                <div className="grid grid-cols-3 gap-0 border-t border-l border-slate-200 sm:grid-cols-4">
                                    {active.sizes.map((size: string) => {
                                        const on = selectedSize === size;
                                        return (
                                            <button
                                                key={size}
                                                type="button"
                                                onClick={() => setSelectedSize(size)}
                                                className={`min-h-[48px] border-b border-r border-slate-200 px-2 py-3 text-sm text-[#123a5f] ${
                                                    on ? "bg-[#123a5f] text-white" : "bg-white"
                                                }`}
                                            >
                                                {size}
                                            </button>
                                        );
                                    })}
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setChartOpen((v) => !v)}
                                    className="mt-3 inline-flex min-h-[44px] items-center gap-2 text-xs font-bold uppercase tracking-wide underline-offset-4"
                                >
                                    <Ruler size={14} />
                                    {copy.sizeChart}
                                </button>
                                {chartOpen && (
                                    <div className="mt-3 border border-slate-200 bg-slate-50 p-3 text-sm">
                                        <table className="w-full text-left">
                                            <thead>
                                                <tr className="text-xs uppercase text-slate-500">
                                                    <th className="py-1">{copy.chooseSize}</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {active.sizes.map((size: string) => (
                                                    <tr key={size} className="border-t border-slate-200">
                                                        <td className="py-1.5 font-medium">{size}</td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                )}
                            </div>
                        )}

                        <div className="mt-8 hidden lg:block">{addBar}</div>

                        <p className="mt-4 flex items-start gap-2 text-sm text-slate-600">
                            <span className="mt-0.5 inline-block h-4 w-4 rounded-full border border-slate-400" />
                            {copy.shipping}
                        </p>
                    </div>
                </div>

                <div
                    className="absolute inset-x-0 bottom-0 z-20 border-t border-slate-200 bg-white px-4 py-3 lg:hidden"
                    style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
                >
                    {addBar}
                </div>
            </div>

            {fullscreen && currentSrc && (
                <div
                    className="absolute inset-0 z-30 flex items-center justify-center bg-black/90 p-4"
                    onClick={() => setFullscreen(false)}
                >
                    <Image
                        src={currentSrc}
                        alt={active.title || "product"}
                        width={1200}
                        height={1200}
                        className="max-h-full max-w-full object-contain"
                        onClick={(e) => e.stopPropagation()}
                    />
                    <button
                        type="button"
                        onClick={() => setFullscreen(false)}
                        className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center bg-white text-black"
                    >
                        <X size={18} />
                    </button>
                </div>
            )}
        </div>,
        document.body,
    );
}
