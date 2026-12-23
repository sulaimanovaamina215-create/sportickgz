"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";
import { ChevronLeft, ChevronRight, Search, X, Tag } from "lucide-react";
import { catalogKY, type CatalogProduct } from "@/data/catalogKY";
import { formatPrice } from "@/lib/currency";
import { buildIndex, buildSuggestions, highlightParts, searchProducts, suggestCorrection } from "@/lib/search";
import DemNetworkBackground from "@/components/DemNetworkBackground";
import AdidasProductCard from "@/components/AdidasProductCard";
import { shopCopy } from "@/lib/shopCopy";
import { collapseColorways } from "@/lib/productView";

type Translation = {
    addToCart: string;
    inCart: string;
    searchPlaceholder: string;
    noResults: string;
    searchResults: string;
    categories: string;
    products: string;
    didYouMean: string;
    clear: string;
    found: (count: number) => string;
    noResultsHint: string;
};

const translations: Record<string, Translation> = {
    ky: {
        addToCart: "Себетке",
        inCart: "✓ Кошулду",
        searchPlaceholder: "Товар, түс же категория издөө...",
        noResults: "Товар табылган жок",
        searchResults: "Издөө натыйжалары",
        categories: "Категориялар",
        products: "Товарлар",
        didYouMean: "Мүмкүн ушул керек:",
        clear: "Тазалоо",
        found: (count) => `${count} товар табылды`,
        noResultsHint: "Башка сөз менен аракет кылып көрүңүз",
    },
    ru: {
        addToCart: "В корзину",
        inCart: "✓ Добавлено",
        searchPlaceholder: "Поиск товара, цвета или категории...",
        noResults: "Товар не найден",
        searchResults: "Результаты поиска",
        categories: "Категории",
        products: "Товары",
        didYouMean: "Возможно, вы имели в виду:",
        clear: "Очистить",
        found: (count) => `Найдено товаров: ${count}`,
        noResultsHint: "Попробуйте другой запрос",
    },
    en: {
        addToCart: "Add to cart",
        inCart: "✓ Added",
        searchPlaceholder: "Search products, colours or categories...",
        noResults: "No products found",
        searchResults: "Search Results",
        categories: "Categories",
        products: "Products",
        didYouMean: "Did you mean:",
        clear: "Clear",
        found: (count) => `${count} products found`,
        noResultsHint: "Try a different search term",
    },
};

const Highlighted = ({ text, query }: { text: string; query: string }) => (
    <>
        {highlightParts(text, query).map((part, index) =>
            part.match ? (
                <mark key={index} className="bg-blue-100 font-bold text-blue-800">
                    {part.text}
                </mark>
            ) : (
                <span key={index}>{part.text}</span>
            ),
        )}
    </>
);

const FORMA_CATEGORIES = new Set(["Формалар", "Формы", "Uniforms"]);
const BAG_CATEGORIES = new Set(["Сумка", "Bag"]);
const RAINCOAT_CATEGORIES = new Set(["Шамал өткөрбөс күрмө", "Ветровка", "Windbreaker"]);
const TRACKSUIT_CATEGORIES = new Set(["Стилдүү спорттук костюм", "Стильный спортивный костюм", "Stylish sports suit"]);
const SCROLL_CATEGORIES = new Set([...FORMA_CATEGORIES, ...BAG_CATEGORIES, ...RAINCOAT_CATEGORIES, ...TRACKSUIT_CATEGORIES]);

const ProductCatalog = () => {
    const { lang } = useLanguage();
    const { addToCart } = useCart();
    const [addedStates, setAddedStates] = useState<Record<string, boolean>>({});
    const [searchQuery, setSearchQuery] = useState("");
    const [isSuggestOpen, setIsSuggestOpen] = useState(false);
    const [activeSuggestion, setActiveSuggestion] = useState(-1);
    const rowRefs = useRef<Record<string, HTMLDivElement | null>>({});
    const searchBoxRef = useRef<HTMLDivElement>(null);

    const currentLang = lang && catalogKY[lang] ? lang : "ky";
    const t = translations[currentLang] || translations.ky;

    const products = catalogKY[currentLang] || catalogKY.ky;

    const index = useMemo(() => buildIndex(products), [products]);
    const trimmedQuery = searchQuery.trim();
    const isSearching = trimmedQuery !== "";

    const filteredProducts = useMemo(
        () => (isSearching ? searchProducts(index, trimmedQuery).map((hit) => hit.product) : []),
        [index, trimmedQuery, isSearching],
    );

    const suggestions = useMemo(
        () => (isSearching ? buildSuggestions(index, trimmedQuery) : []),
        [index, trimmedQuery, isSearching],
    );

    const correction = useMemo(
        () => (isSearching && filteredProducts.length === 0 ? suggestCorrection(products, trimmedQuery) : null),
        [products, trimmedQuery, isSearching, filteredProducts.length],
    );

    // Search results stay grouped under their category headings, like the browse view.
    const groupedResults = useMemo(() => {
        const groups: Array<{ category: string; items: CatalogProduct[] }> = [];
        const byCategory = new Map<string, CatalogProduct[]>();

        for (const product of filteredProducts) {
            const existing = byCategory.get(product.category);
            if (existing) {
                existing.push(product);
            } else {
                const items = [product];
                byCategory.set(product.category, items);
                groups.push({ category: product.category, items });
            }
        }

        return groups;
    }, [filteredProducts]);

    useEffect(() => {
        setActiveSuggestion(-1);
    }, [trimmedQuery]);

    useEffect(() => {
        const onPointerDown = (event: MouseEvent) => {
            if (!searchBoxRef.current?.contains(event.target as Node)) setIsSuggestOpen(false);
        };
        document.addEventListener("mousedown", onPointerDown);
        return () => document.removeEventListener("mousedown", onPointerDown);
    }, []);

    const applySuggestion = (label: string) => {
        setSearchQuery(label);
        setIsSuggestOpen(false);
        setActiveSuggestion(-1);
    };

    const onSearchKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === "Escape") {
            setIsSuggestOpen(false);
            return;
        }
        if (event.key === "Enter") {
            if (isSuggestOpen && activeSuggestion >= 0) {
                event.preventDefault();
                applySuggestion(suggestions[activeSuggestion].label);
            } else {
                setIsSuggestOpen(false);
            }
            return;
        }
        if (!suggestions.length) return;

        if (event.key === "ArrowDown") {
            event.preventDefault();
            setIsSuggestOpen(true);
            setActiveSuggestion((prev) => (prev + 1) % suggestions.length);
        } else if (event.key === "ArrowUp") {
            event.preventDefault();
            setIsSuggestOpen(true);
            setActiveSuggestion((prev) => (prev <= 0 ? suggestions.length - 1 : prev - 1));
        }
    };

    const handleAddToCart = (item: any) => {
        addToCart(item);
        const uniqueKey = `${item.id}-${item.selectedSize || 'nosize'}`;
        setAddedStates((prev) => ({ ...prev, [uniqueKey]: true }));
    };

    const checkIsAdded = (cardKey: string) => {
        return !!addedStates[cardKey];
    };

    const scrollRow = (key: string, direction: number) => {
        const row = rowRefs.current[key];
        if (!row) return;
        const card = row.firstElementChild as HTMLElement | null;
        const gap = parseFloat(window.getComputedStyle(row).columnGap || "12") || 12;
        const amount = card ? card.getBoundingClientRect().width + gap : 260;
        row.scrollBy({ left: direction * amount, behavior: "smooth" });
    };

    const categories: string[] = Array.from(new Set(products.map((p: any) => p.category).filter(Boolean)));

    const arrowClass =
        "flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0a192f] text-white shadow-[0_8px_22px_rgba(10,25,47,0.4)] ring-2 ring-red-600 transition hover:scale-110 hover:bg-red-600 active:scale-95";

    return (
        <section className="relative min-h-screen bg-white">
            {/* The video is clipped by its own wrapper so the suggestion list can overflow the banner. */}
            <div className="relative isolate z-20 h-[220px] w-full md:h-[320px]">
                <div className="absolute inset-0 overflow-hidden bg-black">
                    <DemNetworkBackground />
                </div>

                <div className="absolute inset-0 z-10 flex items-end pb-6 md:items-center md:pb-0">
                    <div className="w-full max-w-7xl mx-auto px-4">
                        <div ref={searchBoxRef} className="relative mx-auto max-w-2xl">
                            <div className="flex items-center gap-1 rounded-full border border-gray-200 bg-white p-1.5 pl-4 shadow-[0_10px_30px_rgba(0,0,0,0.25)]">
                                <Search size={18} className="shrink-0 text-gray-400" />
                                <input
                                    type="text"
                                    role="combobox"
                                    aria-expanded={isSuggestOpen && suggestions.length > 0}
                                    aria-controls="catalog-search-suggestions"
                                    aria-autocomplete="list"
                                    autoComplete="off"
                                    placeholder={t.searchPlaceholder}
                                    value={searchQuery}
                                    onChange={(e) => {
                                        setSearchQuery(e.target.value);
                                        setIsSuggestOpen(true);
                                    }}
                                    onFocus={() => setIsSuggestOpen(true)}
                                    onKeyDown={onSearchKeyDown}
                                    className="w-full bg-transparent px-2 py-2 text-gray-800 outline-none placeholder:text-gray-400"
                                />
                                {isSearching && (
                                    <button
                                        type="button"
                                        aria-label={t.clear}
                                        onClick={() => {
                                            setSearchQuery("");
                                            setIsSuggestOpen(false);
                                        }}
                                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
                                    >
                                        <X size={18} />
                                    </button>
                                )}
                                <button
                                    type="button"
                                    aria-label={t.searchResults}
                                    onClick={() => setIsSuggestOpen(false)}
                                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white transition hover:bg-blue-700"
                                >
                                    <Search size={18} />
                                </button>
                            </div>

                            {isSuggestOpen && suggestions.length > 0 && (
                                <ul
                                    id="catalog-search-suggestions"
                                    role="listbox"
                                    className="absolute left-0 right-0 top-full z-30 mt-2 max-h-[22rem] overflow-y-auto rounded-2xl border border-gray-200 bg-white py-2 shadow-[0_20px_50px_rgba(0,0,0,0.25)]"
                                >
                                    {suggestions.map((suggestion, position) => {
                                        const isActive = position === activeSuggestion;
                                        const isFirstProduct =
                                            suggestion.type === "product" &&
                                            suggestions.findIndex((entry) => entry.type === "product") === position;

                                        return (
                                            <React.Fragment key={`${suggestion.type}-${suggestion.label}`}>
                                                {position === 0 && suggestion.type === "category" && (
                                                    <li className="px-4 pb-1 pt-1 text-[10px] font-black uppercase tracking-[0.18em] text-gray-400">
                                                        {t.categories}
                                                    </li>
                                                )}
                                                {isFirstProduct && (
                                                    <li className="mt-1 border-t border-gray-100 px-4 pb-1 pt-2 text-[10px] font-black uppercase tracking-[0.18em] text-gray-400">
                                                        {t.products}
                                                    </li>
                                                )}
                                                <li role="option" aria-selected={isActive}>
                                                    <button
                                                        type="button"
                                                        onMouseEnter={() => setActiveSuggestion(position)}
                                                        onClick={() => applySuggestion(suggestion.label)}
                                                        className={`flex w-full items-center gap-3 px-4 py-2 text-left transition ${
                                                            isActive ? "bg-blue-50" : "hover:bg-gray-50"
                                                        }`}
                                                    >
                                                        {suggestion.type === "category" ? (
                                                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                                                                <Tag size={16} />
                                                            </span>
                                                        ) : (
                                                            <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-lg bg-gray-100">
                                                                <Image
                                                                    src={suggestion.photo}
                                                                    alt=""
                                                                    fill
                                                                    sizes="36px"
                                                                    className="object-contain"
                                                                />
                                                            </span>
                                                        )}
                                                        <span className="min-w-0 flex-1">
                                                            <span className="block truncate text-sm text-gray-800">
                                                                <Highlighted text={suggestion.label} query={trimmedQuery} />
                                                            </span>
                                                            {suggestion.type === "product" && (
                                                                <span className="block truncate text-xs text-gray-400">
                                                                    {suggestion.category} · {formatPrice(suggestion.price, currentLang, "")}
                                                                </span>
                                                            )}
                                                        </span>
                                                        <span className="shrink-0 text-xs font-bold text-gray-400">{suggestion.count}</span>
                                                    </button>
                                                </li>
                                            </React.Fragment>
                                        );
                                    })}
                                </ul>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <div className="relative z-10 mx-auto max-w-7xl bg-white px-0 py-8 sm:px-4 sm:py-12">
                {isSearching ? (
                    <div>
                        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2 px-4 sm:px-0">
                            <h3 className="text-xl font-bold text-gray-900">{t.searchResults}</h3>
                            {filteredProducts.length > 0 && (
                                <span className="text-sm text-gray-500">{t.found(filteredProducts.length)}</span>
                            )}
                        </div>

                        {filteredProducts.length > 0 ? (
                            groupedResults.map((group) => (
                                <div key={group.category} className="mb-12">
                                    <div className="mb-4 flex items-baseline gap-2 px-4 sm:px-0">
                                        <h4 className="text-base font-bold text-gray-900">{group.category}</h4>
                                        <span className="text-xs text-gray-400">{group.items.length}</span>
                                    </div>
                                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-px bg-white">
                                        {collapseColorways(group.items).map((item) => (
                                            <AdidasProductCard
                                                key={item.id}
                                                item={item}
                                                allItems={item.colorVariants || group.items}
                                                onAdd={handleAddToCart}
                                                isAdded={checkIsAdded}
                                                lang={currentLang}
                                                copy={shopCopy[currentLang] || shopCopy.ru}
                                                line={item.line}
                                            />
                                        ))}
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="py-10 text-center">
                                <p className="text-lg font-bold text-gray-800">{t.noResults}</p>

                                {correction ? (
                                    <p className="mt-3 text-sm text-gray-500">
                                        {t.didYouMean}{" "}
                                        <button
                                            type="button"
                                            onClick={() => applySuggestion(correction)}
                                            className="font-bold text-blue-600 underline decoration-dotted hover:text-blue-700"
                                        >
                                            {correction}
                                        </button>
                                    </p>
                                ) : (
                                    <p className="mt-3 text-sm text-gray-500">{t.noResultsHint}</p>
                                )}

                                <div className="mt-6 flex flex-wrap justify-center gap-2">
                                    {categories.map((cat) => (
                                        <button
                                            key={cat}
                                            type="button"
                                            onClick={() => applySuggestion(cat)}
                                            className="rounded-full border border-gray-200 bg-gray-50 px-4 py-1.5 text-xs font-bold text-gray-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
                                        >
                                            {cat}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                ) : (
                    categories.map((cat: string) => {
                        const isScrollRow = SCROLL_CATEGORIES.has(cat);
                        const catItems = products.filter((p: any) => p.category === cat);
                        const visible = collapseColorways(catItems);

                        return (
                            <div key={cat} className="relative mb-16">
                                <div className="mb-4 flex items-center justify-between gap-3 px-4 sm:mb-6 sm:px-0">
                                    <h3 className="text-xl font-bold text-gray-900">{cat}</h3>
                                    {visible.length > 1 && (
                                        <div className={`flex items-center gap-2 ${isScrollRow ? "" : "md:hidden"}`}>
                                            <button
                                                type="button"
                                                onClick={() => scrollRow(cat, -1)}
                                                className={arrowClass}
                                                aria-label="Previous"
                                            >
                                                <ChevronLeft size={20} />
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => scrollRow(cat, 1)}
                                                className={arrowClass}
                                                aria-label="Next"
                                            >
                                                <ChevronRight size={20} />
                                            </button>
                                        </div>
                                    )}
                                </div>
                                <div
                                    ref={(el) => { rowRefs.current[cat] = el; }}
                                    className={
                                        isScrollRow
                                            ? "flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth px-4 pb-2 [-ms-overflow-style:none] [scrollbar-width:none] sm:px-0 md:gap-4 [&::-webkit-scrollbar]:hidden"
                                            : "flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth px-4 pb-2 [-ms-overflow-style:none] [scrollbar-width:none] sm:px-0 md:grid md:grid-cols-4 md:gap-px md:overflow-visible md:pb-0 lg:grid-cols-6 [&::-webkit-scrollbar]:hidden"
                                    }
                                >
                                    {visible.map((item: any) => (
                                        <div
                                            key={item.id}
                                            className={
                                                isScrollRow
                                                    ? "w-[78%] max-w-[280px] shrink-0 snap-start sm:w-[220px] sm:min-w-[220px] sm:max-w-[220px]"
                                                    : "w-[78%] max-w-[280px] shrink-0 snap-start md:h-full md:w-auto md:max-w-none md:min-w-0 md:shrink"
                                            }
                                        >
                                            <AdidasProductCard
                                                item={item}
                                                allItems={item.colorVariants || catItems}
                                                onAdd={handleAddToCart}
                                                isAdded={checkIsAdded}
                                                lang={currentLang}
                                                copy={shopCopy[currentLang] || shopCopy.ru}
                                                line={item.line}
                                                compact={isScrollRow}
                                            />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        );
                    })
                )}
            </div>
        </section>
    );
};

export default ProductCatalog;