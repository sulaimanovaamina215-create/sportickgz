import { generateFootballKits, generateVolleyballKits } from "@/data/footballKits";

const FORMA_FRONT_BACK = new Set([
    2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25,
]);

// 3 окшош майка + шорт гана 1200 сом, калган футболка/үстү форма — 800
const FORMA_MAIKA_SHORTS = new Set([29, 30, 31]);

const formaCatalogPrice = (folderName: string, imgNum: number, fallback: string) => {
    if (folderName !== "fudbol/forma") return fallback;
    return FORMA_MAIKA_SHORTS.has(imgNum) ? "1200" : "800";
};

// Формалар жана катардагы товарлар үчүн функция
const generateSimpleItems = (categoryName: string, subCat: string, folderName: string, startId: number, count: number = 40, price: string = "800", sizes: string[] = ["S", "M", "L", "XL", "2XL"], ext: string = "png", displayTitle?: string) => {
    if (folderName === "fudbol/forma/klubforma") {
        const pairCount = Math.floor(count / 2);
        const items = Array.from({ length: pairCount }, (_, index) => {
            const first = index * 2 + 1;
            const second = first + 1;
            const frontNum = index === 0 ? second : first;
            const backNum = index === 0 ? first : second;
            return {
                id: startId + index,
                title: displayTitle || `${subCat}`,
                price,
                sizes,
                photo: `/catalog/${folderName}/${frontNum}.${ext}`,
                hoverPhoto: `/catalog/${folderName}/${backNum}.${ext}`,
                category: categoryName,
                subCategory: subCat,
                photoFit: "contain" as const,
            };
        });
        if (count % 2 === 1) {
            items.push({
                id: startId + pairCount,
                title: displayTitle || `${subCat}`,
                price,
                sizes,
                photo: `/catalog/${folderName}/${count}.${ext}`,
                hoverPhoto: `/catalog/${folderName}/${count}.${ext}`,
                category: categoryName,
                subCategory: subCat,
                photoFit: "contain" as const,
            });
        }
        return items;
    }

    return Array.from({ length: count }, (_, index) => {
        const id = startId + index;
        const imgNum = index + 1;
        const photoPath = `/catalog/${folderName}/${imgNum}.${ext}`;
        const isKitSheet = folderName === "fudbol/forma" && FORMA_FRONT_BACK.has(imgNum);

        return {
            id,
            title: displayTitle || `${subCat}`,
            price: formaCatalogPrice(folderName, imgNum, price),
            sizes: sizes,
            photo: isKitSheet ? `/catalog/fudbol/forma/hover/${imgNum}-front.jpg` : photoPath,
            hoverPhoto: isKitSheet ? `/catalog/fudbol/forma/hover/${imgNum}-back.jpg` : photoPath,
            category: categoryName,
            subCategory: subCat,
            ...(folderName === "fudbol/forma" ? { photoFit: "contain" as const } : {}),
        };
    });
};

// Топтор үчүн функция
const generateBalls = (categoryName: string, subCat: string, folderName: string, startId: number, items: { img: string, price: string, title?: string, ext?: string, sizes?: string[] }[]) => {
    return items.map((item, index) => {
        const id = startId + index;
        const ext = item.ext || "png";
        const photoPath = `/catalog/${folderName}/${item.img}.${ext}`;

        const isVolleyballBall = categoryName === "Волейбол";
        return {
            id: id,
            title: item.title || subCat,
            price: item.price,
            sizes: item.sizes || ["Standard"],
            photo: photoPath,
            hoverPhoto: photoPath,
            category: categoryName,
            subCategory: subCat,
            photoFit: isVolleyballBall ? undefined : ("contain" as const),
            ...(isVolleyballBall ? { photoSides: true, openModal: true } : {}),
        };
    });
};

// Рюкзактар үчүн функция
const generateRugs = (categoryName: string, subCat: string, folderName: string, startId: number, items: { img: string, price: string, ext?: string }[]) => {
    return items.map((item, index) => {
        const id = startId + index;
        const ext = item.ext || "png";
        const photoPath = `/catalog/rugzak/${folderName}/${item.img}.${ext}`;

        return {
            id: id,
            title: subCat,
            price: item.price,
            sizes: ["Standard"],
            photo: photoPath,
            hoverPhoto: photoPath,
            category: categoryName,
            subCategory: subCat
        };
    }).map((product, index, arr) => {
        const samePrice = arr.filter((p) => p.price === product.price);
        if (samePrice.length < 2) return product;
        const pos = samePrice.findIndex((p) => p.id === product.id);
        const partner = samePrice[(pos + 1) % samePrice.length];
        return { ...product, hoverPhoto: partner.photo };
    });
};

type CatalogLang = "ky" | "ru" | "en";

const makeFeaturedBall = (
    lang: CatalogLang,
    id: number,
    photos: string[],
    titles: Record<CatalogLang, string>,
    descriptions: Record<CatalogLang, string>,
) => ({
    id,
    title: titles[lang],
    price: "1000",
    sizes: ["5"],
    photo: photos[0],
    hoverPhoto: photos[1],
    gallery: photos,
    category: "Футбол",
    subCategory: "Мяч",
    description: descriptions[lang],
    photoFit: "contain" as const,
    openModal: true,
    photoSides: true,
});

const kipstaWhiteBall = (lang: CatalogLang) => makeFeaturedBall(
    lang,
    9323,
    ["/catalog/fudbol/top/m49.jpg", "/catalog/fudbol/top/m49-2.jpg", "/catalog/fudbol/top/m49-3.jpg"],
    {
        ky: "Футбол тобу Kipsta — ак",
        ru: "Футбольный мяч Kipsta — белый",
        en: "Kipsta football — white",
    },
    {
        ky: "Ак панелдер, капталдарында кичинекей кызгылт сары кыстармалар. Логотипдин астынан кызгылт көк штрихтери бар караңгы тилке өтөт.\n\nБир топтун баасы — 1 000 сом.",
        ru: "Белые панели с небольшими оранжевыми вставками по бокам. Тёмная полоса с фиолетовыми штрихами проходит под логотипом.\n\nЦена за 1 мяч — 1 000 сом.",
        en: "White panels with small orange inserts on the sides. A dark band with purple strokes runs under the logo.\n\nPrice per ball — 1,000 som.",
    },
);

const nikeYellowBall = (lang: CatalogLang) => makeFeaturedBall(
    lang,
    9324,
    ["/catalog/fudbol/top/m50.jpg", "/catalog/fudbol/top/m50-2.jpg", "/catalog/fudbol/top/m50-3.jpg"],
    {
        ky: "Футбол тобу Nike — сары",
        ru: "Футбольный мяч Nike — жёлтый",
        en: "Nike football — yellow",
    },
    {
        ky: "Бир түстүү сары негиз, чоң кочкул көк логотип. Жакындан кайталануучу бурчтуу сызыктардын рельефи байкалат.\n\nБир топтун баасы — 1 000 сом.",
        ru: "Однотонная жёлтая основа с крупным тёмно-синим логотипом. Вблизи заметен рельеф из повторяющихся угловатых линий.\n\nЦена за 1 мяч — 1 000 сом.",
        en: "A solid yellow base with a large dark-blue logo. Up close, a relief of repeating angular lines is visible.\n\nPrice per ball — 1,000 som.",
    },
);

const uclSilverStarsBall = (lang: CatalogLang) => makeFeaturedBall(
    lang,
    9325,
    ["/catalog/fudbol/top/m51.jpg", "/catalog/fudbol/top/m51-2.jpg", "/catalog/fudbol/top/m51-3.jpg"],
    {
        ky: "Футбол тобу Лига чемпионов — күмүш жылдыздар",
        ru: "Футбольный мяч Лига чемпионов — серебристые звёзды",
        en: "Champions League football — silver stars",
    },
    {
        ky: "Ак фондо чачыранды оймолуу күмүш-боз жылдыздар биригет. Контурлар ичке караңгы сызыктар менен баса белгиленген.\n\nБир топтун баасы — 1 000 сом.",
        ru: "Серебристо-серые звёзды с крапчатым узором соединяются на белом фоне. Контуры подчёркнуты тонкими тёмными линиями.\n\nЦена за 1 мяч — 1 000 сом.",
        en: "Silver-grey stars with a speckled pattern join on a white background. The outlines are picked out with thin dark lines.\n\nPrice per ball — 1,000 som.",
    },
);

const starsBlackLimeBall = (lang: CatalogLang) => makeFeaturedBall(
    lang,
    9326,
    ["/catalog/fudbol/top/m52.jpg", "/catalog/fudbol/top/m52-2.jpg", "/catalog/fudbol/top/m52-3.jpg"],
    {
        ky: "Футбол тобу Жылдыздар — кара лайм менен",
        ru: "Футбольный мяч Звёзды — чёрный с лаймом",
        en: "Stars football — black with lime",
    },
    {
        ky: "Ачык панелдерде ичке ачык жашыл контурлуу караңгы жылдыздар көрүнөт. Коңшу жылдыздардын нурлары кошулган жерде биригет.\n\nБир топтун баасы — 1 000 сом.",
        ru: "Тёмные звёзды с тонким салатовым контуром выделяются на светлых панелях. Лучи соседних звёзд соединяются на стыках.\n\nЦена за 1 мяч — 1 000 сом.",
        en: "Dark stars with a thin lime outline stand out on light panels. The rays of neighbouring stars meet at the joins.\n\nPrice per ball — 1,000 som.",
    },
);

const bronzeArcsBall = (lang: CatalogLang) => makeFeaturedBall(
    lang,
    9327,
    ["/catalog/fudbol/top/m53.jpg", "/catalog/fudbol/top/m53-2.jpg", "/catalog/fudbol/top/m53-3.jpg"],
    {
        ky: "Футбол тобу Ак коло дугалар менен",
        ru: "Футбольный мяч Белый с бронзовыми дугами",
        en: "White football with bronze arcs",
    },
    {
        ky: "Алтын кырлуу тегерек кара-коло элементтер ак бөлүктөрдү курчайт. Дугалардын боюнда майда үч бурчтуу оймо бар.\n\nБир топтун баасы — 1 000 сом.",
        ru: "Округлые чёрно-бронзовые элементы с золотистой окантовкой окружают белые участки. Вдоль дуг проходит мелкий треугольный узор.\n\nЦена за 1 мяч — 1 000 сом.",
        en: "Rounded black-bronze elements with a gold edge surround the white areas. A small triangular pattern runs along the arcs.\n\nPrice per ball — 1,000 som.",
    },
);

const redGreenOrnamentBall = (lang: CatalogLang) => makeFeaturedBall(
    lang,
    9328,
    ["/catalog/fudbol/top/m54.jpg", "/catalog/fudbol/top/m54-2.jpg", "/catalog/fudbol/top/m54-3.jpg"],
    {
        ky: "Футбол тобу Кызыл-жашыл оймо",
        ru: "Футбольный мяч Красно-зелёный орнамент",
        en: "Football — red-green ornament",
    },
    {
        ky: "Ак бетинде өрүлгөн кызыл сызыктар жашыл деталдар менен оймо түзөт. Ортодо кубок эмблемасы бар ачык панел калат.\n\nБир топтун баасы — 1 000 сом.",
        ru: "Переплетённые красные линии образуют на белой поверхности узор с зелёными деталями. В центре остаётся светлая панель с эмблемой кубка.\n\nЦена за 1 мяч — 1 000 сом.",
        en: "Interwoven red lines form a pattern with green details on the white surface. A light panel with the trophy emblem stays at the centre.\n\nPrice per ball — 1,000 som.",
    },
);

const redGreenBlueBall = (lang: CatalogLang) => makeFeaturedBall(
    lang,
    9329,
    ["/catalog/fudbol/top/m55.jpg", "/catalog/fudbol/top/m55-2.jpg", "/catalog/fudbol/top/m55-3.jpg"],
    {
        ky: "Футбол тобу Кызыл, жашыл жана көк",
        ru: "Футбольный мяч Красный, зелёный и синий",
        en: "Football — red, green and blue",
    },
    {
        ky: "Ак фондо жылмакай ийилген түстүү блоктор кезектешет. Кызыл бөлүктөрдүн ичинде караңгы бурчтуу штрихтер көрүнөт.\n\nБир топтун баасы — 1 000 сом.",
        ru: "На белом фоне чередуются плавно изогнутые цветные блоки. Внутри красных участков видны тёмные угловатые штрихи.\n\nЦена за 1 мяч — 1 000 сом.",
        en: "Smoothly curved colour blocks alternate on a white background. Dark angular strokes show inside the red areas.\n\nPrice per ball — 1,000 som.",
    },
);

const givovaPurpleYellowBall = (lang: CatalogLang) => makeFeaturedBall(
    lang,
    9318,
    ["/catalog/fudbol/top/m44.jpg", "/catalog/fudbol/top/m44-2.jpg", "/catalog/fudbol/top/m44-3.jpg"],
    {
        ky: "Футбол тобу Givova — кызгылт көк сары менен",
        ru: "Футбольный мяч Givova — фиолетовый с жёлтым",
        en: "Givova football — purple with yellow",
    },
    {
        ky: "Кочкул кызгылт көк кыстармалар ичке кызыл кыр менен жылдыз болуп биригет. Жаркыраган сары штрихтер панелдердин кырларын бөлүп көрсөтөт.\n\nБир топтун баасы — 1 000 сом.",
        ru: "Тёмно-фиолетовые вставки с тонкой красной обводкой соединяются в звёзды. Яркие жёлтые штрихи выделяют края панелей.\n\nЦена за 1 мяч — 1 000 сом.",
        en: "Dark-purple inserts with a thin red outline join into stars. Bright yellow strokes pick out the panel edges.\n\nPrice per ball — 1,000 som.",
    },
);

const givovaLimeBall = (lang: CatalogLang) => makeFeaturedBall(
    lang,
    9319,
    ["/catalog/fudbol/top/m45.jpg", "/catalog/fudbol/top/m45-2.jpg", "/catalog/fudbol/top/m45-3.jpg"],
    {
        ky: "Футбол тобу Givova — лайм",
        ru: "Футбольный мяч Givova — лайм",
        en: "Givova football — lime",
    },
    {
        ky: "Кара жана боз бурчтуу тилкелер жаркыраган лайм кыстармалардан тарайт. Givova жазуусу ак панелде жайгашкан.\n\nБир топтун баасы — 1 000 сом.",
        ru: "Чёрные и серые угловатые полосы расходятся от ярких лаймовых вставок. Надпись Givova расположена на белой панели.\n\nЦена за 1 мяч — 1 000 сом.",
        en: "Black and grey angular stripes spread out from bright lime inserts. The Givova wordmark sits on a white panel.\n\nPrice per ball — 1,000 som.",
    },
);

const givovaBlueBall = (lang: CatalogLang) => makeFeaturedBall(
    lang,
    9320,
    ["/catalog/fudbol/top/m46.jpg", "/catalog/fudbol/top/m46-2.jpg", "/catalog/fudbol/top/m46-3.jpg"],
    {
        ky: "Футбол тобу Givova — көк",
        ru: "Футбольный мяч Givova — синий",
        en: "Givova football — blue",
    },
    {
        ky: "Ак негизде жылдыз формасындагы кочкул көк элементтер бар. Көк бөлүктөрдүн ичинде майда чекиттүү рисунок көрүнөт.\n\nБир топтун баасы — 1 000 сом.",
        ru: "Белая основа с тёмно-синими элементами в форме звёзд. Внутри синих участков виден мелкий точечный рисунок.\n\nЦена за 1 мяч — 1 000 сом.",
        en: "A white base with dark-blue star-shaped elements. A fine dotted pattern shows inside the blue areas.\n\nPrice per ball — 1,000 som.",
    },
);

const kipstaNeonYellowBall = (lang: CatalogLang) => makeFeaturedBall(
    lang,
    9321,
    ["/catalog/fudbol/top/m47.jpg", "/catalog/fudbol/top/m47-2.jpg", "/catalog/fudbol/top/m47-3.jpg"],
    {
        ky: "Футбол тобу Kipsta — неон сары",
        ru: "Футбольный мяч Kipsta — неоново-жёлтый",
        en: "Kipsta football — neon yellow",
    },
    {
        ky: "Жаркыраган сары топ, кара мазок тилкеси жана капталдарында көк кыстармалар. Мындай түс жашыл талаада оңой көрүнөт.\n\nБир топтун баасы — 1 000 сом.",
        ru: "Ярко-жёлтый мяч с чёрной полосой в виде мазка и синими вставками по бокам. Такой цвет легко заметить на зелёном поле.\n\nЦена за 1 мяч — 1 000 сом.",
        en: "A bright yellow ball with a brush-stroke black band and blue inserts on the sides. The colour stands out on a green pitch.\n\nPrice per ball — 1,000 som.",
    },
);

const kipstaRedOrangeBall = (lang: CatalogLang) => makeFeaturedBall(
    lang,
    9322,
    ["/catalog/fudbol/top/m48.jpg", "/catalog/fudbol/top/m48-2.jpg", "/catalog/fudbol/top/m48-3.jpg"],
    {
        ky: "Футбол тобу Kipsta — кызыл-кызгылт сары",
        ru: "Футбольный мяч Kipsta — красно-оранжевый",
        en: "Kipsta football — red-orange",
    },
    {
        ky: "Каныккан кызыл-кызгылт сары фонду ичке ачык штрихтери бар кең кара тилке кесип өтөт.\n\nБир топтун баасы — 1 000 сом.",
        ru: "Насыщенный красно-оранжевый фон пересекает широкая чёрная полоса с тонкими светлыми штрихами.\n\nЦена за 1 мяч — 1 000 сом.",
        en: "A deep red-orange background is crossed by a wide black band with thin light strokes.\n\nPrice per ball — 1,000 som.",
    },
);

const moltenVantaggioBlueBall = (lang: CatalogLang) => makeFeaturedBall(
    lang,
    9313,
    ["/catalog/fudbol/top/m39.jpg", "/catalog/fudbol/top/m39-2.jpg", "/catalog/fudbol/top/m39-3.jpg"],
    {
        ky: "Футбол тобу Molten Vantaggio 5000 — көгүлтүр",
        ru: "Футбольный мяч Molten Vantaggio 5000 — голубой",
        en: "Molten Vantaggio 5000 football — light blue",
    },
    {
        ky: "№ 5 топ ак фондо көгүлтүр жана көк блоктор менен. Түстүү панелдерде ичке сызыктар жана кичинекей кызгылт сары акценттер көрүнөт.\n\nБир топтун баасы — 1 000 сом.",
        ru: "Мяч № 5 с голубыми и синими блоками на белом фоне. На цветных панелях видны тонкие линии и небольшие оранжевые акценты.\n\nЦена за 1 мяч — 1 000 сом.",
        en: "A size 5 ball with light-blue and blue blocks on a white background. Thin lines and small orange accents appear on the coloured panels.\n\nPrice per ball — 1,000 som.",
    },
);

const triondaProBall = (lang: CatalogLang) => makeFeaturedBall(
    lang,
    9314,
    ["/catalog/fudbol/top/m40.jpg", "/catalog/fudbol/top/m40-2.jpg", "/catalog/fudbol/top/m40-3.jpg"],
    {
        ky: "Футбол тобу Trionda Pro",
        ru: "Футбольный мяч Trionda Pro",
        en: "Trionda Pro football",
    },
    {
        ky: "Кең ак тилкелер кызыл, жашыл жана көк бөлүктөрдү бөлөт. Биринде Trionda Pro жазуусу, экинчисинде кубоктун сүрөтү бар.\n\nБир топтун баасы — 1 000 сом.",
        ru: "Широкие белые полосы разделяют красные, зелёные и синие участки. На одном из них расположена надпись Trionda Pro, на другом — рисунок кубка.\n\nЦена за 1 мяч — 1 000 сом.",
        en: "Wide white bands separate red, green and blue areas. One panel has the Trionda Pro wordmark, another shows the trophy graphic.\n\nPrice per ball — 1,000 som.",
    },
);

const nikeBluePurpleBall = (lang: CatalogLang) => makeFeaturedBall(
    lang,
    9315,
    ["/catalog/fudbol/top/m41.jpg", "/catalog/fudbol/top/m41-2.jpg", "/catalog/fudbol/top/m41-3.jpg"],
    {
        ky: "Футбол тобу Nike — көк-кызгылт көк",
        ru: "Футбольный мяч Nike — сине-фиолетовый",
        en: "Nike football — blue and purple",
    },
    {
        ky: "Кара логотип көктөн кызгылт көккө өткөн шакектер менен курчалган. Ак бетинде рельефтик сызыктар байкалат.\n\nБир топтун баасы — 1 000 сом.",
        ru: "Чёрный логотип окружён кольцами с переходом от синего к фиолетовому. На белой поверхности заметны рельефные линии.\n\nЦена за 1 мяч — 1 000 сом.",
        en: "The black logo is ringed with a fade from blue to purple. Raised lines run across the white surface.\n\nPrice per ball — 1,000 som.",
    },
);

const fussballliebeFinaleBall = (lang: CatalogLang) => makeFeaturedBall(
    lang,
    9316,
    ["/catalog/fudbol/top/m42.jpg", "/catalog/fudbol/top/m42-2.jpg", "/catalog/fudbol/top/m42-3.jpg"],
    {
        ky: "Футбол тобу Adidas EURO 2024 Fussballliebe Finale",
        ru: "Футбольный мяч Adidas EURO 2024 Fussballliebe Finale",
        en: "Adidas EURO 2024 Fussballliebe Finale football",
    },
    {
        ky: "Ак, кара жана алтын түстөгү версия. Рельефтик панелдердин фонунда кызгылт сары логотип жана Finale жазуусу көрүнөт.\n\nБир топтун баасы — 1 000 сом.",
        ru: "Версия в белом, чёрном и золотистом цветах. На фоне рельефных панелей выделяются оранжевый логотип и надпись Finale.\n\nЦена за 1 мяч — 1 000 сом.",
        en: "A white, black and gold version. An orange logo and the Finale wordmark stand out against the textured panels.\n\nPrice per ball — 1,000 som.",
    },
);

const pumaLimeBall = (lang: CatalogLang) => makeFeaturedBall(
    lang,
    9317,
    ["/catalog/fudbol/top/m43.jpg", "/catalog/fudbol/top/m43-2.jpg", "/catalog/fudbol/top/m43-3.jpg"],
    {
        ky: "Футбол тобу Puma — ачык жашыл",
        ru: "Футбольный мяч Puma — салатовый",
        en: "Puma football — lime",
    },
    {
        ky: "Сынык ачык жашыл сызыктар бир нече ак панелден өтөт. Рисуноктун ортосунда пуманын кара силуэти бар.\n\nБир топтун баасы — 1 000 сом.",
        ru: "Ломаные салатовые линии проходят через несколько белых панелей. В центре рисунка расположен чёрный силуэт пумы.\n\nЦена за 1 мяч — 1 000 сом.",
        en: "Broken lime lines run across several white panels. A black Puma silhouette sits at the centre of the pattern.\n\nPrice per ball — 1,000 som.",
    },
);

const selectRedBall = (lang: CatalogLang) => makeFeaturedBall(
    lang,
    9309,
    ["/catalog/fudbol/top/m35.jpg", "/catalog/fudbol/top/m35-2.jpg", "/catalog/fudbol/top/m35-3.jpg"],
    {
        ky: "Футбол тобу Select — кызыл",
        ru: "Футбольный мяч Select — красный",
        en: "Select football — red",
    },
    {
        ky: "Кызыл жана боз бөлүктөр ак панелдердин кошулган жеринде жолугат. Алдыңкы бетинде чоң кара Select жазуусу бар.\n\nБир топтун баасы — 1 000 сом.",
        ru: "Красные и серые фрагменты сходятся у стыков белых панелей. На лицевой стороне крупная чёрная надпись Select.\n\nЦена за 1 мяч — 1 000 сом.",
        en: "Red and grey fragments meet at the joints of the white panels. A large black Select wordmark sits on the front.\n\nPrice per ball — 1,000 som.",
    },
);

const selectBlueBall = (lang: CatalogLang) => makeFeaturedBall(
    lang,
    9310,
    ["/catalog/fudbol/top/m36.jpg", "/catalog/fudbol/top/m36-2.jpg", "/catalog/fudbol/top/m36-3.jpg"],
    {
        ky: "Футбол тобу Select — көк",
        ru: "Футбольный мяч Select — синий",
        en: "Select football — blue",
    },
    {
        ky: "Көк кыстармалар күмүш-боз тилкелер менен панелдердин формасын баса белгилейт. Контрасттуу Select логотиби ортодо жайгашкан.\n\nБир топтун баасы — 1 000 сом.",
        ru: "Синие вставки с серебристо-серыми полосами подчёркивают форму панелей. Контрастный логотип Select расположен по центру.\n\nЦена за 1 мяч — 1 000 сом.",
        en: "Blue inserts with silver-grey stripes emphasize the panel shape. A contrast Select logo sits in the centre.\n\nPrice per ball — 1,000 som.",
    },
);

const jabulaniBlackYellowBall = (lang: CatalogLang) => makeFeaturedBall(
    lang,
    9311,
    ["/catalog/fudbol/top/m37.jpg", "/catalog/fudbol/top/m37-2.jpg", "/catalog/fudbol/top/m37-3.jpg"],
    {
        ky: "Футбол тобу Adidas Jabulani 2010 — кара-сары",
        ru: "Футбольный мяч Adidas Jabulani 2010 — чёрно-жёлтый",
        en: "Adidas Jabulani 2010 football — black and yellow",
    },
    {
        ky: "Түстүү штрихтери бар караңгы тегерек элементтер сары тилке менен курчалган. Ак панелдин ортосунда моделдин аталышы жана турнирдин эмблемасы бар.\n\nБир топтун баасы — 1 000 сом.",
        ru: "Тёмные закруглённые элементы с цветными штрихами обрамлены жёлтой полосой. В центре белой панели — название модели и эмблема турнира.\n\nЦена за 1 мяч — 1 000 сом.",
        en: "Dark rounded elements with coloured strokes are framed by a yellow stripe. The model name and tournament emblem sit in the centre of a white panel.\n\nPrice per ball — 1,000 som.",
    },
);

const moltenVantaggio5000Ball = (lang: CatalogLang) => makeFeaturedBall(
    lang,
    9312,
    ["/catalog/fudbol/top/m38.jpg", "/catalog/fudbol/top/m38-2.jpg", "/catalog/fudbol/top/m38-3.jpg"],
    {
        ky: "Футбол тобу Molten Vantaggio 5000 AFC",
        ru: "Футбольный мяч Molten Vantaggio 5000 AFC",
        en: "Molten Vantaggio 5000 AFC football",
    },
    {
        ky: "Майда геометриялык оймосу бар ак № 5 топ. Алтын-кызгылт сары панелдер кочкул көк кыстармалар жана AFC эмблемасы менен айкалышат.\n\nБир топтун баасы — 1 000 сом.",
        ru: "Белый мяч № 5 с мелким геометрическим рисунком. Золотисто-оранжевые панели сочетаются с тёмно-синими вставками и эмблемой AFC.\n\nЦена за 1 мяч — 1 000 сом.",
        en: "A white size 5 ball with a fine geometric pattern. Gold-orange panels pair with dark-blue inserts and the AFC emblem.\n\nPrice per ball — 1,000 som.",
    },
);

const madrid2019Ball = (lang: CatalogLang) => makeFeaturedBall(
    lang,
    9305,
    ["/catalog/fudbol/top/m31.jpg", "/catalog/fudbol/top/m31-2.jpg", "/catalog/fudbol/top/m31-3.jpg"],
    {
        ky: "Футбол тобу Лига чемпионов — Мадрид 2019",
        ru: "Футбольный мяч Лига чемпионов — Мадрид 2019",
        en: "Champions League Madrid 2019 football",
    },
    {
        ky: "Ак жылдыздар кызыл кырлар менен көк панелдер менен кезектешет. Биринде турнирдин кубогу тартылган.\n\nБир топтун баасы — 1 000 сом.",
        ru: "Белые звёзды с красными краями чередуются с синими панелями. На одной из них изображён кубок турнира.\n\nЦена за 1 мяч — 1 000 сом.",
        en: "White stars with red edges alternate with blue panels. One panel shows the tournament trophy.\n\nPrice per ball — 1,000 som.",
    },
);

const uclBlueYellowBall = (lang: CatalogLang) => makeFeaturedBall(
    lang,
    9306,
    ["/catalog/fudbol/top/m32.jpg", "/catalog/fudbol/top/m32-2.jpg", "/catalog/fudbol/top/m32-3.jpg"],
    {
        ky: "Футбол тобу Лига чемпионов — көк-сары",
        ru: "Футбольный мяч Лига чемпионов — сине-жёлтый",
        en: "Champions League blue-and-yellow football",
    },
    {
        ky: "Чоң ак жылдыздар кара контур менен курчалган. Нурилердин ортосунан көк, сары жана ачык жашыл тилкелер өтөт.\n\nБир топтун баасы — 1 000 сом.",
        ru: "Крупные белые звёзды обведены чёрным контуром. Между лучами проходят полосы синего, жёлтого и салатового цветов.\n\nЦена за 1 мяч — 1 000 сом.",
        en: "Large white stars are outlined in black. Blue, yellow and lime stripes run between the points.\n\nPrice per ball — 1,000 som.",
    },
);

const jabulaniYellowBall = (lang: CatalogLang) => makeFeaturedBall(
    lang,
    9307,
    ["/catalog/fudbol/top/m33.jpg", "/catalog/fudbol/top/m33-2.jpg", "/catalog/fudbol/top/m33-3.jpg"],
    {
        ky: "Футбол тобу Adidas Jabulani 2010 — сары",
        ru: "Футбольный мяч Adidas Jabulani 2010 — жёлтый",
        en: "Adidas Jabulani 2010 football — yellow",
    },
    {
        ky: "Ак панелдерде кара кырлуу кең сары дугалар бар. Ичке үч бурчтуу оймо 2010-жылкы чемпионаттын эмблемасын толуктайт.\n\nБир топтун баасы — 1 000 сом.",
        ru: "На белых панелях расположены широкие жёлтые дуги с чёрным краем. Тонкий треугольный орнамент дополняет эмблему чемпионата 2010 года.\n\nЦена за 1 мяч — 1 000 сом.",
        en: "Wide yellow arcs with a black edge sit on the white panels. A fine triangular pattern completes the 2010 World Cup emblem.\n\nPrice per ball — 1,000 som.",
    },
);

const kelmeAfcPurpleBall = (lang: CatalogLang) => makeFeaturedBall(
    lang,
    9308,
    ["/catalog/fudbol/top/m34.jpg", "/catalog/fudbol/top/m34-2.jpg", "/catalog/fudbol/top/m34-3.jpg"],
    {
        ky: "Футбол тобу Kelme AFC — кызгылт көк",
        ru: "Футбольный мяч Kelme AFC — фиолетовый",
        en: "Kelme AFC football — purple",
    },
    {
        ky: "Kelme жана AFC эмблемалары бар ак көп бурчтуктар кызгылт көк кыстармалар менен бириктирилген. Ичке кесилишкен сызыктар кыр эффектин берет.\n\nБир топтун баасы — 1 000 сом.",
        ru: "Белые многоугольники с эмблемами Kelme и AFC соединены фиолетовыми вставками. Тонкие пересекающиеся линии создают эффект граней.\n\nЦена за 1 мяч — 1 000 сом.",
        en: "White polygons with Kelme and AFC emblems are joined by purple inserts. Fine crossing lines create a faceted look.\n\nPrice per ball — 1,000 som.",
    },
);

const uniforiaGallery = [
    "/catalog/fudbol/top/m26.jpg",
    "/catalog/fudbol/top/m26-2.jpg",
    "/catalog/fudbol/top/m26-3.jpg",
];

const nikeAplGallery = [
    "/catalog/fudbol/top/m29.jpg",
    "/catalog/fudbol/top/m29-2.jpg",
    "/catalog/fudbol/top/m29-3.jpg",
];

const nikeAplBall = (lang: CatalogLang) => ({
    id: 9303,
    title: {
        ky: "Футбол тобу Nike АПЛ 2023/24",
        ru: "Футбольный мяч Nike АПЛ 2023/24",
        en: "Nike Premier League 2023/24 football",
    }[lang],
    price: "1000",
    sizes: ["5"],
    photo: nikeAplGallery[0],
    hoverPhoto: nikeAplGallery[1],
    gallery: nikeAplGallery,
    category: "Футбол",
    subCategory: "Мяч",
    description: {
        ky: "Ак фондо кызгылт сары принт жана кең кара сызыктар көрүнөт. Панелдерде толкун сымал рельеф бар.\n\nБир топтун баасы — 1 000 сом.",
        ru: "На белом фоне выделяется оранжевый принт с широкими чёрными линиями. На панелях заметен волнообразный рельеф.\n\nЦена за 1 мяч — 1 000 сом.",
        en: "An orange print with wide black lines stands out on the white background. The panels have a wave-like texture.\n\nPrice per ball — 1,000 som.",
    }[lang],
    photoFit: "contain" as const,
    openModal: true,
    photoSides: true,
});

const istanbulGallery = [
    "/catalog/fudbol/top/m30.jpg",
    "/catalog/fudbol/top/m30-2.jpg",
    "/catalog/fudbol/top/m30-3.jpg",
];

const istanbulBall = (lang: CatalogLang) => ({
    id: 9304,
    title: {
        ky: "Футбол тобу Лига чемпионов — Стамбул",
        ru: "Футбольный мяч Лига чемпионов — Стамбул",
        en: "Champions League Istanbul football",
    }[lang],
    price: "1000",
    sizes: ["5"],
    photo: istanbulGallery[0],
    hoverPhoto: istanbulGallery[1],
    gallery: istanbulGallery,
    category: "Футбол",
    subCategory: "Мяч",
    description: {
        ky: "Кочкул көк панелдер майда алтын оймо менен кооздолгон. Ак жылдыздар жаркыраган кырлар менен Стамбул финалынын сүрөтүн түзөт.\n\nБир топтун баасы — 1 000 сом.",
        ru: "Тёмно-синие панели украшены мелким золотистым орнаментом. Белые звёзды с яркой окантовкой складываются в рисунок финала в Стамбуле.\n\nЦена за 1 мяч — 1 000 сом.",
        en: "Dark-blue panels are decorated with a fine gold ornament. White stars with a bright outline form the Istanbul final pattern.\n\nPrice per ball — 1,000 som.",
    }[lang],
    photoFit: "contain" as const,
    openModal: true,
    photoSides: true,
});

const alRihlaGallery = [
    "/catalog/fudbol/top/m28.jpg",
    "/catalog/fudbol/top/m28-2.jpg",
    "/catalog/fudbol/top/m28-3.jpg",
];

const alRihlaBall = (lang: CatalogLang) => ({
    id: 9302,
    title: {
        ky: "Футбол тобу Adidas Al Rihla Qatar 2022",
        ru: "Футбольный мяч Adidas Al Rihla Qatar 2022",
        en: "Adidas Al Rihla Qatar 2022 football",
    }[lang],
    price: "1000",
    sizes: ["5"],
    photo: alRihlaGallery[0],
    hoverPhoto: alRihlaGallery[1],
    gallery: alRihlaGallery,
    category: "Футбол",
    subCategory: "Мяч",
    description: {
        ky: "Көгүлтүр сызыктар ак бетти үч бурчтарга бөлөт. Кызыл, сары жана көк штрихтер кистинин изиндей көрүнөт.\n\nБир топтун баасы — 1 000 сом.",
        ru: "Голубые линии делят белую поверхность на треугольники. Красные, жёлтые и синие штрихи напоминают след от кисти.\n\nЦена за 1 мяч — 1 000 сом.",
        en: "Light-blue lines divide the white surface into triangles. Red, yellow and blue strokes look like a brush trail.\n\nPrice per ball — 1,000 som.",
    }[lang],
    photoFit: "contain" as const,
    openModal: true,
    photoSides: true,
});

const euro2024Gallery = [
    "/catalog/fudbol/top/m27.jpg",
    "/catalog/fudbol/top/m27-2.jpg",
    "/catalog/fudbol/top/m27-3.jpg",
];

const euro2024Ball = (lang: CatalogLang) => ({
    id: 9301,
    title: {
        ky: "Футбол тобу Adidas EURO 2024 Germany",
        ru: "Футбольный мяч Adidas EURO 2024 Germany",
        en: "Adidas EURO 2024 Germany football",
    }[lang],
    price: "1000",
    sizes: ["5"],
    photo: euro2024Gallery[0],
    hoverPhoto: euro2024Gallery[1],
    gallery: euro2024Gallery,
    category: "Футбол",
    subCategory: "Мяч",
    description: {
        ky: "Рельефдүү тегеректер жана кара дугалар бар ак топ. Кызгылт сары жана ачык жашыл кыстармалар турнирдин көк эмблемасын курчайт.\n\nБир топтун баасы — 1 000 сом.",
        ru: "Белый мяч с рельефными кругами и чёрными дугами. Оранжевые и салатовые вставки обрамляют синюю эмблему турнира.\n\nЦена за 1 мяч — 1 000 сом.",
        en: "A white ball with textured circles and black arcs. Orange and lime inserts frame the blue tournament emblem.\n\nPrice per ball — 1,000 som.",
    }[lang],
    photoFit: "contain" as const,
    openModal: true,
    photoSides: true,
});

const uniforiaBall = (lang: CatalogLang) => ({
    id: 9300,
    title: {
        ky: "Футбол тобу Adidas Uniforia EURO 2020",
        ru: "Футбольный мяч Adidas Uniforia EURO 2020",
        en: "Adidas Uniforia EURO 2020 football",
    }[lang],
    price: "1000",
    sizes: ["5"],
    photo: uniforiaGallery[0],
    hoverPhoto: uniforiaGallery[1],
    gallery: uniforiaGallery,
    category: "Футбол",
    subCategory: "Мяч",
    description: {
        ky: "Ак панелдерде кара штрихтер кызгылт, көгүлтүр жана сары кырлар менен сынган оймо түзөт. Ортосунда EURO 2020 эмблемасы бар.\n\nБир топтун баасы — 1 000 сом.",
        ru: "Чёрные мазки с розовой, голубой и жёлтой окантовкой образуют на белых панелях ломаный узор. В центре расположена эмблема EURO 2020.\n\nЦена за 1 мяч — 1 000 сом.",
        en: "Black brushstrokes with pink, light-blue and yellow edging form a broken pattern on the white panels. The EURO 2020 emblem sits in the centre.\n\nPrice per ball — 1,000 som.",
    }[lang],
    photoFit: "contain" as const,
    openModal: true,
    photoSides: true,
});

const boxingGloveTitles: Record<CatalogLang, string>[] = [
    { ky: "Бокс мээлейлери IBA Budva 2024 (DIBA)", ru: "Боксёрские перчатки IBA Budva 2024 (DIBA)", en: "IBA Budva 2024 boxing gloves (DIBA)" },
    { ky: "Бокс мээлейлери GREEN HILL IBA", ru: "Боксёрские перчатки GREEN HILL IBA", en: "GREEN HILL IBA boxing gloves" },
    { ky: "Бокс мээлейлери ABP Asian Boxing", ru: "Боксёрские перчатки ABP Asian Boxing", en: "ABP Asian Boxing gloves" },
    { ky: "Бокс мээлейлери RDX IBA (кызыл)", ru: "Боксёрские перчатки RDX IBA (красные)", en: "RDX IBA boxing gloves (red)" },
    { ky: "Бокс мээлейлери RDX IBA (кара)", ru: "Боксёрские перчатки RDX IBA (чёрные)", en: "RDX IBA boxing gloves (black)" },
    { ky: "Бокс мээлейлери RDX IBA (көк)", ru: "Боксёрские перчатки RDX IBA (синие)", en: "RDX IBA boxing gloves (blue)" },
    { ky: "Бокс мээлейлери RDX AURA+", ru: "Боксёрские перчатки RDX AURA+", en: "RDX AURA+ boxing gloves" },
    { ky: "Бокс мээлейлери RDX AURA+ (боз)", ru: "Боксёрские перчатки RDX AURA+ (серые)", en: "RDX AURA+ boxing gloves (grey)" },
    { ky: "Бокс мээлейлери RDX AURA 12 oz", ru: "Боксёрские перчатки RDX AURA 12 oz", en: "RDX AURA boxing gloves 12 oz" },
    { ky: "Бокс мээлейлери RDX AURA+ 10 oz", ru: "Боксёрские перчатки RDX AURA+ 10 oz", en: "RDX AURA+ boxing gloves 10 oz" },
    { ky: "ММА мээлейлери RDX IMMAF (кызыл)", ru: "Перчатки ММА RDX IMMAF (красные)", en: "RDX IMMAF MMA gloves (red)" },
    { ky: "Бокс мээлейлери RDX AURA+ (көк)", ru: "Боксёрские перчатки RDX AURA+ (синие)", en: "RDX AURA+ boxing gloves (blue)" },
    { ky: "ММА мээлейлери RDX IMMAF (көк)", ru: "Перчатки ММА RDX IMMAF (синие)", en: "RDX IMMAF MMA gloves (blue)" },
    { ky: "ММА мээлейлери RDX IMMAF (сары)", ru: "Перчатки ММА RDX IMMAF (жёлтые)", en: "RDX IMMAF MMA gloves (yellow)" },
];

const generateBoxingGloves = (lang: CatalogLang) =>
    boxingGloveTitles.map((titles, index) => {
        const photoPath = `/catalog/mma/perchatci.shlem/${index + 1}.png`;
        const enTitle = titles.en;
        const isRdx = enTitle.includes("RDX");
        const isMma = /MMA|IMMAF/i.test(enTitle);
        const isImmaf = /IMMAF/i.test(enTitle);
        return {
            id: 122 + index,
            title: titles[lang],
            price: isImmaf ? "1300" : "2000",
            sizes: isRdx && !isMma ? ["10 oz", "12 oz"] : ["S", "M", "L", "XL", "2XL"],
            photo: photoPath,
            hoverPhoto: photoPath,
            category: "Бокс, ММА, Борьба",
            subCategory: "ММА Перчатки",
            openModal: true,
            photoFit: "contain" as const,
        };
    });

export const catalogData: any = {
    ky: [
        // 1. ФУТБОЛ - Форма: ар бир комплект DEM сыяктуу өзүнчө карточка
        ...generateFootballKits("ky"),
        // 2. ФУТБОЛ - Клубные формы (41 - 81)
        ...generateSimpleItems("Футбол", "Клубные формы", "fudbol/forma/klubforma", 41, 41, "500", ["18", "20", "22", "24", "26", "28", "30p"], "jpg", "Клубдук формалар"),
        // 4. ВОЛЕЙБОЛ - Форма (82 - 121); биринчи сүрөт өзүнчө — футбол формаларына тийбейт
        ...generateVolleyballKits("ky"),

        // 5. БОКС, ММА, БОРЬБА - ММА Перчатки (122 - 135)
        ...generateBoxingGloves("ky"),

        // БОКС, ММА, БОРЬБА - Борьба трек (136 - 154)
        ...[
            { img: "1", title: "RUDIS күрөш бут кийими", price: "3500", sizes: ["36", "37", "38", "39", "40", "41", "42", "43"]},
            { img: "2", title: "RUDIS күрөш бут кийими", price: "3500", sizes: ["36", "37", "38", "39", "40", "41", "42", "43"] },
            { img: "3", title: "RUDIS күрөш бут кийими", price: "3500", sizes: ["36", "37", "38", "39", "40", "41", "42", "43"] },
            { img: "4", title: "ASICS TIGER", price: "2500", sizes: ["33", "34", "35", "36", "37", "38", "39", "40", "41", "42", "43"] },
            { img: "5", title: "GREEN HILL", price: "1000", sizes: ["30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "40", "41", "42", "43", "44"] },
            { img: "6", title: "RUDIS күрөш бут кийими", price: "3500", sizes: ["36", "37", "38", "39", "40"] },
            { img: "7", title: "RUDIS күрөш бут кийими", price: "2500", sizes: ["36", "37", "38", "39", "40", "41"] },
            { img: "8", title: "GREEN HILL күрөш бут кийими", price: "1000", sizes: ["30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "40", "41", "42", "43", "44"] },
            { img: "9", title: "GREEN HILL күрөш бут кийими", price: "1000", sizes: ["30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "40", "41", "42", "43", "44"] },
            { img: "10", title: "NIKE күрөш бут кийими", price: "3500", sizes: ["36", "37", "38", "39", "40", "41", "42", "43"] },
            { img: "11", title: "ASICS күрөш бут кийими", price: "1800", sizes: ["35", "36", "37", "38", "39", "40", "41", "42", "43"] },
            { img: "12", title: "RUDIS күрөш бут кийими", price: "3500", sizes: ["36", "37", "38", "39", "40", "41", "42", "43"] },
            { img: "13", title: "ASICS MATBLAZER күрөш бут кийими", price: "4500", sizes: ["36", "37", "38", "39", "40", "41", "42", "43"] },
            { img: "14", title: "ASICS күрөш бут кийими", price: "3500", sizes: ["36", "37", "38", "39", "40", "41", "42", "43"] },
            { img: "16", title: "ASICS TIGER күрөш бут кийими", price: "1500", sizes: ["33", "34", "35","36", "37", "38", "39", "40", "41", "42", "43"] },
            { img: "17", title: "RUDIS күрөш бут кийими", price: "3500", sizes: ["36", "37", "38", "39", "40"] },
            { img: "18", title: "NIKE күрөш бут кийими", price: "3500", sizes: ["36", "37", "38", "39", "40", "41", "42", "43", "44"] },
            { img: "19", title: "ASICS MATBLAZER күрөш бут кийими", price: "4500", sizes: ["36", "37", "38", "39", "40", "41", "42", "43"] }
        ].map((item, index) => {
            const id = 136 + index;
            const photoPath = `/catalog/mma/trek/${item.img}.jpg`;
            return {
                id: id,
                title: item.title,
                price: item.price,
                sizes: item.sizes,
                photo: photoPath,
                hoverPhoto: photoPath,
                category: "Бокс, ММА, Борьба",
                subCategory: "Борьба"
            };
        }),

        // 6. РЮКЗАКТАР
        ...generateRugs("Рюкзаки", "Adidas", "adidas", 155, [
            { img: "1", price: "1500", ext: "png" },
            { img: "2", price: "1500", ext: "png" },
        ]),
        ...generateRugs("Рюкзаки", "Nike", "nike", 157, [
            { img: "13", price: "2500" }, { img: "14", price: "2500" }, { img: "15", price: "2500" },
            { img: "16", price: "2500" }, { img: "17", price: "2500" }, { img: "18", price: "2500" },
            { img: "19", price: "2500" }, { img: "24", price: "2500" }, { img: "25", price: "2500" },
        ]),
        ...generateRugs("Рюкзаки", "Under Armour", "underArmour", 166, [
            { img: "1", price: "3000" }, { img: "2", price: "3000" }, { img: "3", price: "3000" },
            { img: "4", price: "3000" }, { img: "11", price: "2500" }, { img: "12", price: "2500" },
            { img: "20", price: "2000" }, { img: "21", price: "2000" }, { img: "22", price: "2000" },
            { img: "23", price: "2000" }, { img: "30", price: "2000" },
        ]),

        // 3. ФУТБОЛ - Топтор
        kipstaWhiteBall("ky"),
        nikeYellowBall("ky"),
        uclSilverStarsBall("ky"),
        starsBlackLimeBall("ky"),
        bronzeArcsBall("ky"),
        redGreenOrnamentBall("ky"),
        redGreenBlueBall("ky"),
        givovaPurpleYellowBall("ky"),
        givovaLimeBall("ky"),
        givovaBlueBall("ky"),
        kipstaNeonYellowBall("ky"),
        kipstaRedOrangeBall("ky"),
        moltenVantaggioBlueBall("ky"),
        triondaProBall("ky"),
        nikeBluePurpleBall("ky"),
        fussballliebeFinaleBall("ky"),
        pumaLimeBall("ky"),
        selectRedBall("ky"),
        selectBlueBall("ky"),
        jabulaniBlackYellowBall("ky"),
        moltenVantaggio5000Ball("ky"),
        madrid2019Ball("ky"),
        uclBlueYellowBall("ky"),
        jabulaniYellowBall("ky"),
        kelmeAfcPurpleBall("ky"),
        nikeAplBall("ky"),
        istanbulBall("ky"),
        alRihlaBall("ky"),
        euro2024Ball("ky"),
        uniforiaBall("ky"),
        ...generateBalls("Футбол", "Мяч", "fudbol/top", 177, [
            { img: "1", title: "Футбол тобу KELME AFC 5-өлчөм", price: "8500" },
            { img: "m1", title: "Футбол тобу ЕВРО 2020", price: "1000", sizes: ["5"] },
            { img: "m2", title: "Футбол тобу EURO 2024", price: "1000", sizes: ["5"] },
            { img: "m3", title: "Футбол тобу ЧМ 2022", price: "1000", sizes: ["5"] },
            { img: "m4", title: "Футбол тобу Nike АПЛ 2023-2024", price: "1000", sizes: ["5"] },
            { img: "m5", title: "Футбол тобу Лига чемпионов Стамбул", price: "1000", sizes: ["5"] },
            { img: "m6", title: "Футбол тобу Лига чемпионов 2019", price: "1000", sizes: ["5"] },
            { img: "m7", title: "Футбол тобу Лига чемпионов", price: "1000", sizes: ["5"] },
            { img: "m8", title: "Футбол тобу ЧМ-2010 Жабулани", price: "1000", sizes: ["5"] },
            { img: "m9", title: "Футбол тобу ЧМ-2010 Жабулани", price: "1000", sizes: ["5"] },
            { img: "m10", title: "Матч футбол тобу", price: "1000" },
            { img: "m11", title: "Матч футбол тобу", price: "2000" },
            { img: "m12", title: "Матч футбол тобу", price: "2000" },
            { img: "m13", title: "Матч футбол тобу", price: "2000" },
            { img: "m14", title: "Molten 4-өлчөм (секирик аз)", price: "1500" },
            { img: "m15", title: "Molten 5-өлчөм", price: "3500" },
            { img: "m16", title: "Molten Vantaggio", price: "2500" },
            { img: "m17", title: "Molten 4-өлчөм", price: "6500" },
            { img: "m18", title: "5-өлчөмдөгү секирик топтор", price: "1000" },
            { img: "m19", title: "Матч футбол тобу", price: "500" },
            { img: "m20", title: "Футбол тобу KELME AFC 5-өлчөм", price: "8500" },
            { img: "m21", title: "Матч футбол тобу", price: "1000" },
            { img: "m22", title: "Матч футбол тобу", price: "1000" },
            { img: "m23", title: "Матч футбол тобу", price: "1000" },
            { img: "m24", title: "Матч футбол тобу", price: "2000" },
            { img: "m25", title: "Матч футбол тобу", price: "350" },
        ]),

        // ВОЛЕЙБОЛ ЖАНА БАСКЕТБОЛ ТОПТОРУ
        ...generateBalls("Волейбол", "Мяч", "voleibol.basketbol/top", 194, [
            { img: "4", title: "Баскет тобу MOLTEN FIBA BG3800", price: "5000" },
            { img: "5", title: "Баскет тобу WILSON", price: "1500" },
            { img: "6", title: "Баскет тобу BG3180", price: "3000" },
            { img: "7", title: "Баскет тобу WILSON 3X3", price: "5000" },
            { img: "8", title: "Баскет тобу MOLTEN GD7X", price: "3500" },
            { img: "9", title: "Баскет тобу MOLTEN GD6X", price: "3500" },
        ]),


    ],

    ru: [
        ...generateFootballKits("ru"),
        ...generateSimpleItems("Футбол", "Клубные формы", "fudbol/forma/klubforma", 41, 41, "500", ["18", "20", "22", "24", "26", "28", "30p"], "jpg", "Клубная форма"),
        ...generateVolleyballKits("ru"),
        ...generateBoxingGloves("ru"),
        ...[
            { img: "1", title: "Борцовки RUDIS ", price: "3500", sizes: ["36", "37", "38", "39", "40", "41", "42", "43"]},
            { img: "2", title: "Борцовки RUDIS", price: "3500", sizes: ["36", "37", "38", "39", "40", "41", "42", "43"] },
            { img: "3", title: "Борцовки RUDIS", price: "3500", sizes: ["36", "37", "38", "39", "40", "41", "42", "43"] },
            { img: "4", title: "ASICS TIGER ", price: "2500", sizes: ["33", "34", "35", "36", "37", "38", "39", "40", "41", "42", "43"] },
            { img: "5", title: "GREEN HILL ", price: "1000", sizes: ["30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "40", "41", "42", "43", "44"] },
            { img: "6", title: "Борцовки RUDIS", price: "3500", sizes: ["36", "37", "38", "39", "40"] },
            { img: "7", title: "Борцовки RUDIS", price: "2500", sizes: ["36", "37", "38", "39", "40", "41"] },
            { img: "8", title: "Борцовки GREEN HILL", price: "1000", sizes: ["30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "40", "41", "42", "43", "44"] },
            { img: "9", title: "Борцовки GREEN HILL", price: "1000", sizes: ["30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "40", "41", "42", "43", "44"] },
            { img: "10", title: "Борцовки NIKE", price: "3500", sizes: ["36", "37", "38", "39", "40", "41", "42", "43"] },
            { img: "11", title: "Борцовки ASICS ", price: "1800", sizes: ["35", "36", "37", "38", "39", "40", "41", "42", "43"] },
            { img: "12", title: "Борцовки RUDIS ", price: "3500", sizes: ["36", "37", "38", "39", "40", "41", "42", "43"] },
            { img: "13", title: "Борцовки ASICS MATBLAZER", price: "4500", sizes: ["36", "37", "38", "39", "40", "41", "42", "43"] },
            { img: "14", title: "Борцовки ASICS", price: "3500", sizes: ["36", "37", "38", "39", "40", "41", "42", "43"] },
            { img: "16", title: "Борцовки ASICS TIGER", price: "1500", sizes: ["33", "34", "35","36", "37", "38", "39", "40", "41", "42", "43"] },
            { img: "17", title: "Борцовки RUDIS ", price: "3500", sizes: ["36", "37", "38", "39", "40"] },
            { img: "18", title: "Борцовки NIKE", price: "3500", sizes: ["36", "37", "38", "39", "40", "41", "42", "43", "44"] },
            { img: "19", title: "Борцовки ASICS MATBLAZER", price: "4500", sizes: ["36", "37", "38", "39", "40", "41", "42", "43"] }
        ].map((item, index) => ({
            id: 136 + index,
            title: item.title,
            price: item.price,
            sizes: item.sizes,
            photo: `/catalog/mma/trek/${item.img}.jpg`,
            hoverPhoto: `/catalog/mma/trek/${item.img}.jpg`,
            category: "Бокс, ММА, Борьба",
            subCategory: "Борьба"
        })),
        ...generateRugs("Рюкзаки", "Adidas", "adidas", 155, [
            { img: "1", price: "1500", ext: "png" },
            { img: "2", price: "1500", ext: "png" },
        ]),
        ...generateRugs("Рюкзаки", "Nike", "nike", 157, [
            { img: "13", price: "2500" }, { img: "14", price: "2500" }, { img: "15", price: "2500" },
            { img: "16", price: "2500" }, { img: "17", price: "2500" }, { img: "18", price: "2500" },
            { img: "19", price: "2500" }, { img: "24", price: "2500" }, { img: "25", price: "2500" },
        ]),
        ...generateRugs("Рюкзаки", "Under Armour", "underArmour", 166, [
            { img: "1", price: "3000" }, { img: "2", price: "3000" }, { img: "3", price: "3000" },
            { img: "4", price: "3000" }, { img: "11", price: "2500" }, { img: "12", price: "2500" },
            { img: "20", price: "2000" }, { img: "21", price: "2000" }, { img: "22", price: "2000" },
            { img: "23", price: "2000" }, { img: "30", price: "2000" },
        ]),
        kipstaWhiteBall("ru"),
        nikeYellowBall("ru"),
        uclSilverStarsBall("ru"),
        starsBlackLimeBall("ru"),
        bronzeArcsBall("ru"),
        redGreenOrnamentBall("ru"),
        redGreenBlueBall("ru"),
        givovaPurpleYellowBall("ru"),
        givovaLimeBall("ru"),
        givovaBlueBall("ru"),
        kipstaNeonYellowBall("ru"),
        kipstaRedOrangeBall("ru"),
        moltenVantaggioBlueBall("ru"),
        triondaProBall("ru"),
        nikeBluePurpleBall("ru"),
        fussballliebeFinaleBall("ru"),
        pumaLimeBall("ru"),
        selectRedBall("ru"),
        selectBlueBall("ru"),
        jabulaniBlackYellowBall("ru"),
        moltenVantaggio5000Ball("ru"),
        madrid2019Ball("ru"),
        uclBlueYellowBall("ru"),
        jabulaniYellowBall("ru"),
        kelmeAfcPurpleBall("ru"),
        nikeAplBall("ru"),
        istanbulBall("ru"),
        alRihlaBall("ru"),
        euro2024Ball("ru"),
        uniforiaBall("ru"),
        ...generateBalls("Футбол", "Мяч", "fudbol/top", 177, [
            { img: "1", title: "Футбольный мяч KELME AFC 5-размер", price: "8500" },
            { img: "m1", title: "Футбол мяч ЕВРО 2020", price: "1000", sizes: ["5"] },
            { img: "m2", title: "Футбол мяч EURO 2024", price: "1000", sizes: ["5"] },
            { img: "m3", title: "Футбол мяч ЧМ 2022", price: "1000", sizes: ["5"] },
            { img: "m4", title: "Футбол мяч Найк АПЛ 2023-2024", price: "1000", sizes: ["5"] },
            { img: "m5", title: "Футбол мяч Лига чемпионов Стамбул", price: "1000", sizes: ["5"] },
            { img: "m6", title: "Футбол мяч Лига чемпионов 2019", price: "1000", sizes: ["5"] },
            { img: "m7", title: "Футбол мяч Лига чемпионов", price: "1000", sizes: ["5"] },
            { img: "m8", title: "Футбол мяч ЧМ-2010 Жабулани", price: "1000", sizes: ["5"] },
            { img: "m9", title: "Футбол мяч ЧМ-2010 Жабулани", price: "1000", sizes: ["5"] },
            { img: "m10", title: "Футбольный мяч (Матч)", price: "1000" },
            { img: "m11", title: "Футбольный мяч (Матч)", price: "2000" },
            { img: "m12", title: "Футбольный мяч (Матч)", price: "2000" },
            { img: "m13", title: "Футбольный мяч (Матч)", price: "2000" },
            { img: "m14", title: "Молтен 4 размер (3200) не прыгучий ", price: "1500" },
            { img: "m15", title: "Молтен 5 размер (3200)", price: "3500" },
            { img: "m16", title: "Молтен Vantaggio", price: "2500" },
            { img: "m17", title: "Молтен 4размер (4800)", price: "6500" },
            { img: "m18", title: "Мячи 5-го размера прыгучие ", price: "1000" },
            { img: "m19", title: "Футбольный мяч (Матч)", price: "500" },
            { img: "m20", title: "Футбольный мяч KELME AFC 5-размер", price: "8500" },
            { img: "m21", title: "Футбольный мяч (Матч)", price: "1000" },
            { img: "m22", title: "Футбольный мяч (Матч)", price: "1000" },
            { img: "m23", title: "Футбольный мяч (Матч)", price: "1000" },
            { img: "m24", title: "Футбольный мяч (Матч)", price: "2000" },
            { img: "m25", title: "Футбольный мяч (Матч)", price: "350" },
        ]),
        ...generateBalls("Волейбол", "Мяч", "voleibol.basketbol/top", 194, [
            { img: "4", title: "Баскетбольный мяч MOLTEN FIBA BG3800", price: "5000" },
            { img: "5", title: "Баскетбольный мяч WILSON", price: "1500" },
            { img: "6", title: "Баскетбольный мяч BG3180", price: "3000" },
            { img: "7", title: "Баскетбольный мяч WILSON 3X3", price: "5000" },
            { img: "8", title: "Баскетбольный мяч MOLTEN GD7X", price: "3500" },
            { img: "9", title: "Баскетбольный мяч MOLTEN GD6X", price: "3500" },
        ]),
        // Фитнес аксессуарлар (Бардык сүрөттөр менен)
    ],

    en: [
        ...generateFootballKits("en"),
        ...generateSimpleItems("Футбол", "Клубные формы", "fudbol/forma/klubforma", 41, 41, "500", ["18", "20", "22", "24", "26", "28", "30p"], "jpg", "Club Kit"),
        ...generateVolleyballKits("en"),
        ...generateBoxingGloves("en"),
        ...[
            { img: "1", title: "Wrestling shoes RUDIS", price: "3500", sizes: ["36", "37", "38", "39", "40", "41", "42", "43"] },
            { img: "2", title: "Wrestling shoes RUDIS", price: "3500", sizes: ["36", "37", "38", "39", "40", "41", "42", "43"] },
            { img: "3", title: "Wrestling shoes RUDIS", price: "3500", sizes: ["36", "37", "38", "39", "40", "41", "42", "43"] },
            { img: "4", title: "ASICS TIGER", price: "2500", sizes: ["33", "34", "35", "36", "37", "38", "39", "40", "41", "42", "43"] },
            { img: "5", title: "GREEN HILL", price: "1000", sizes: ["30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "40", "41", "42", "43", "44"] },
            { img: "6", title: "Wrestling shoes RUDIS", price: "3500", sizes: ["36", "37", "38", "39", "40"] },
            { img: "7", title: "Wrestling shoes RUDIS", price: "2500", sizes: ["36", "37", "38", "39", "40", "41"] },
            { img: "8", title: "Wrestling shoes GREEN HILL", price: "1000", sizes: ["30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "40", "41", "42", "43", "44"] },
            { img: "9", title: "Wrestling shoes GREEN HILL", price: "1000", sizes: ["30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "40", "41", "42", "43", "44"] },
            { img: "10", title: "Wrestling shoes NIKE", price: "3500", sizes: ["36", "37", "38", "39", "40", "41", "42", "43"] },
            { img: "11", title: "Wrestling shoes ASICS", price: "1800", sizes: ["35", "36", "37", "38", "39", "40", "41", "42", "43"] },
            { img: "12", title: "Wrestling shoes RUDIS", price: "3500", sizes: ["36", "37", "38", "39", "40", "41", "42", "43"] },
            { img: "13", title: "Wrestling shoes ASICS MATBLAZER", price: "4500", sizes: ["36", "37", "38", "39", "40", "41", "42", "43"] },
            { img: "14", title: "Wrestling shoes ASICS", price: "3500", sizes: ["36", "37", "38", "39", "40", "41", "42", "43"] },
            { img: "16", title: "Wrestling shoes ASICS TIGER", price: "1500", sizes: ["33", "34", "35", "36", "37", "38", "39", "40", "41", "42", "43"] },
            { img: "17", title: "Wrestling shoes RUDIS", price: "3500", sizes: ["36", "37", "38", "39", "40"] },
            { img: "18", title: "Wrestling shoes NIKE", price: "3500", sizes: ["36", "37", "38", "39", "40", "41", "42", "43", "44"] },
            { img: "19", title: "Wrestling shoes ASICS MATBLAZER", price: "4500", sizes: ["36", "37", "38", "39", "40", "41", "42", "43"] }
        ].map((item, index) => ({
            id: 136 + index,
            title: item.title,
            price: item.price,
            sizes: item.sizes,
            photo: `/catalog/mma/trek/${item.img}.jpg`,
            hoverPhoto: `/catalog/mma/trek/${item.img}.jpg`,
            category: "Бокс, ММА, Борьба",
            subCategory: "Борьба"
        })),
        ...generateRugs("Рюкзаки", "Adidas", "adidas", 155, [
            { img: "1", price: "1500", ext: "png" },
            { img: "2", price: "1500", ext: "png" },
        ]),
        ...generateRugs("Рюкзаки", "Nike", "nike", 157, [
            { img: "13", price: "2500" }, { img: "14", price: "2500" }, { img: "15", price: "2500" },
            { img: "16", price: "2500" }, { img: "17", price: "2500" }, { img: "18", price: "2500" },
            { img: "19", price: "2500" }, { img: "24", price: "2500" }, { img: "25", price: "2500" },
        ]),
        ...generateRugs("Рюкзаки", "Under Armour", "underArmour", 166, [
            { img: "1", price: "3000" }, { img: "2", price: "3000" }, { img: "3", price: "3000" },
            { img: "4", price: "3000" }, { img: "11", price: "2500" }, { img: "12", price: "2500" },
            { img: "20", price: "2000" }, { img: "21", price: "2000" }, { img: "22", price: "2000" },
            { img: "23", price: "2000" }, { img: "30", price: "2000" },
        ]),
        kipstaWhiteBall("en"),
        nikeYellowBall("en"),
        uclSilverStarsBall("en"),
        starsBlackLimeBall("en"),
        bronzeArcsBall("en"),
        redGreenOrnamentBall("en"),
        redGreenBlueBall("en"),
        givovaPurpleYellowBall("en"),
        givovaLimeBall("en"),
        givovaBlueBall("en"),
        kipstaNeonYellowBall("en"),
        kipstaRedOrangeBall("en"),
        moltenVantaggioBlueBall("en"),
        triondaProBall("en"),
        nikeBluePurpleBall("en"),
        fussballliebeFinaleBall("en"),
        pumaLimeBall("en"),
        selectRedBall("en"),
        selectBlueBall("en"),
        jabulaniBlackYellowBall("en"),
        moltenVantaggio5000Ball("en"),
        madrid2019Ball("en"),
        uclBlueYellowBall("en"),
        jabulaniYellowBall("en"),
        kelmeAfcPurpleBall("en"),
        nikeAplBall("en"),
        istanbulBall("en"),
        alRihlaBall("en"),
        euro2024Ball("en"),
        uniforiaBall("en"),
        ...generateBalls("Футбол", "Мяч", "fudbol/top", 177, [
            { img: "1", title: "KELME AFC football, size 5", price: "8500" },
            { img: "m1", title: "Football EURO 2020", price: "1000", sizes: ["5"] },
            { img: "m2", title: "Football EURO 2024", price: "1000", sizes: ["5"] },
            { img: "m3", title: "Football World Cup 2022", price: "1000", sizes: ["5"] },
            { img: "m4", title: "Nike Premier League 2023-2024 football", price: "1000", sizes: ["5"] },
            { img: "m5", title: "Champions League Istanbul football", price: "1000", sizes: ["5"] },
            { img: "m6", title: "Champions League 2019 football", price: "1000", sizes: ["5"] },
            { img: "m7", title: "Champions League football", price: "1000", sizes: ["5"] },
            { img: "m8", title: "World Cup 2010 Jabulani football", price: "1000", sizes: ["5"] },
            { img: "m9", title: "World Cup 2010 Jabulani football", price: "1000", sizes: ["5"] },
            { img: "m10", title: "Match football", price: "1000" },
            { img: "m11", title: "Match football", price: "2000" },
            { img: "m12", title: "Match football", price: "2000" },
            { img: "m13", title: "Match football", price: "2000" },
            { img: "m14", title: "Molten size 4 (low bounce)", price: "1500" },
            { img: "m15", title: "Molten size 5", price: "3500" },
            { img: "m16", title: "Molten Vantaggio", price: "2500" },
            { img: "m17", title: "Molten size 4", price: "6500" },
            { img: "m18", title: "Size 5 bouncy balls", price: "1000" },
            { img: "m19", title: "Match football", price: "500" },
            { img: "m20", title: "KELME AFC football, size 5", price: "8500" },
            { img: "m21", title: "Match football", price: "1000" },
            { img: "m22", title: "Match football", price: "1000" },
            { img: "m23", title: "Match football", price: "1000" },
            { img: "m24", title: "Match football", price: "2000" },
            { img: "m25", title: "Match football", price: "350" },
        ]),
        ...generateBalls("Волейбол", "Мяч", "voleibol.basketbol/top", 194, [
            { img: "4", title: "Molten FIBA BG3800 basketball", price: "5000" },
            { img: "5", title: "Wilson basketball", price: "1500" },
            { img: "6", title: "BG3180 basketball", price: "3000" },
            { img: "7", title: "Wilson 3X3 basketball", price: "5000" },
            { img: "8", title: "Molten GD7X basketball", price: "3500" },
            { img: "9", title: "Molten GD6X basketball", price: "3500" },
        ]),
        // Fitness accessories (Бардык сүрөттөр менен)
    ]
};