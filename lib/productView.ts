import { KGS_PER_USD, parseKgsPrice } from "@/lib/currency";

const GENERIC_TITLE =
    /^(форма|формы|kit|uniforms?|обувь|footwear|мяч|мячи|ball|сумка|рюкзак|аксессуар|формасы|формалар)$/i;

export type ColorVariant = {
    id: string | number;
    title: string;
    photo: string;
    hoverPhoto?: string;
    gallery?: string[];
    price?: unknown;
    oldPrice?: unknown;
    sizes?: string[];
    priceBySize?: Record<string, unknown>;
    colorName?: string;
    [key: string]: unknown;
};

export function uniquePhotos(urls: Array<string | undefined | null>): string[] {
    const seen = new Set<string>();
    const out: string[] = [];
    for (const url of urls) {
        if (!url || seen.has(url)) continue;
        seen.add(url);
        out.push(url);
    }
    return out;
}

/** Ordered gallery: explicit `gallery`/`photos` first, then main and hover shots. */
export function productGallery(item: {
    photo?: string;
    hoverPhoto?: string;
    gallery?: string[];
    photos?: string[];
}): string[] {
    const listed = Array.isArray(item.gallery) && item.gallery.length
        ? item.gallery
        : Array.isArray(item.photos) && item.photos.length
            ? item.photos
            : [];
    return uniquePhotos([...listed, item.photo, item.hoverPhoto && item.hoverPhoto !== item.photo ? item.hoverPhoto : undefined]);
}

export function formatAdidasPrice(price: unknown, lang: string, emptyText = ""): string {
    const numeric = parseKgsPrice(price);
    if (!numeric) {
        const raw = String(price ?? "").trim();
        if (raw && /[A-Za-zА-Яа-яЁё]/.test(raw) && !/\d/.test(raw)) return raw;
        return emptyText;
    }
    if (lang === "en") return `$${(numeric / KGS_PER_USD).toFixed(1)}`;
    const grouped = numeric.toLocaleString("ru-RU").replace(/\u00A0/g, " ");
    return `${grouped} с`;
}

export function discountPercent(oldPrice: unknown, price: unknown): number | null {
    const oldN = parseKgsPrice(oldPrice);
    const newN = parseKgsPrice(price);
    if (!oldN || !newN || newN >= oldN) return null;
    return Math.round(((oldN - newN) / oldN) * 100);
}

function looksGenericTitle(title: string, subCategory?: string) {
    const t = title.trim();
    if (!t) return true;
    if (subCategory && t.toLowerCase() === String(subCategory).toLowerCase()) return true;
    if (GENERIC_TITLE.test(t)) return true;
    if (/(формасы|формалар|клубдук форма)/i.test(t) && t.split(/\s+/).length <= 3) return true;
    return false;
}

export function colorSiblings(item: any, allItems: any[]): any[] {
    if (Array.isArray(item?.colorVariants) && item.colorVariants.length) {
        return item.colorVariants;
    }
    if (item?.groupId && allItems?.length) {
        const grouped = allItems.filter((p) => p && p.groupId === item.groupId);
        if (grouped.length) return grouped;
    }
    const title = String(item?.title || "").trim();
    if (!allItems?.length || looksGenericTitle(title, item?.subCategory)) return [item];

    const siblings = allItems.filter(
        (p) =>
            p &&
            p.category === item.category &&
            p.subCategory === item.subCategory &&
            String(p.title).trim() === title &&
            String(p.price) === String(item.price),
    );
    return siblings.length ? siblings : [item];
}

export function collapseColorways(products: any[]): any[] {
    const seen = new Set<string>();
    const out: any[] = [];
    for (const product of products) {
        const variants = colorSiblings(product, products);
        if (variants.length < 2) {
            out.push(product);
            continue;
        }
        const key = product.groupId
            ? `group:${product.groupId}`
            : `${product.category}|${product.subCategory}|${String(product.title).trim()}|${product.price}`;
        if (seen.has(key)) continue;
        seen.add(key);
        out.push({ ...product, colorVariants: variants });
    }
    return out;
}

export function variantColorName(item: any, index: number, lang: string): string {
    if (item?.colorName) return String(item.colorName);
    const title = String(item?.title || "");
    const inParens = title.match(/\(([^)]+)\)\s*$/);
    if (inParens?.[1]) return inParens[1];
    const fallback = { ky: `Түс ${index + 1}`, ru: `Цвет ${index + 1}`, en: `Colour ${index + 1}` };
    return fallback[lang as keyof typeof fallback] || fallback.ru;
}
