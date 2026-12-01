import type { ProductDetailCopy } from "@/components/ProductDetailModal";

export const shopCopy: Record<string, ProductDetailCopy> = {
    ky: {
        addToCart: "Себетке кошуу",
        inCart: "Себетте",
        chooseSize: "Өлчөм тандоо",
        sizeChart: "Өлчөм таблицасы",
        availableColors: "Жеткиликтүү түстөр",
        colorsCount: (n) => `Түстөр: ${n}`,
        shipping: "10 000 с баштап заказдар үчүн жеткирүү акысыз",
        close: "Жабуу",
        priceOnRequest: "Баасы суроо боюнча",
    },
    ru: {
        addToCart: "Добавить в корзину",
        inCart: "В корзине",
        chooseSize: "Выбрать размер",
        sizeChart: "Таблица размеров",
        availableColors: "Доступные цвета",
        colorsCount: (n) => `Цветов: ${n}`,
        shipping: "Бесплатная доставка заказов от 10 000 с",
        close: "Закрыть",
        priceOnRequest: "Цена по запросу",
    },
    en: {
        addToCart: "Add to cart",
        inCart: "In cart",
        chooseSize: "Select size",
        sizeChart: "Size chart",
        availableColors: "Available colours",
        colorsCount: (n) => `Colours: ${n}`,
        shipping: "Free delivery on orders from 10 000 с",
        close: "Close",
        priceOnRequest: "Price on request",
    },
};
