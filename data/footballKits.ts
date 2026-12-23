type Lang = "ky" | "ru" | "en";
type ByLang = Record<Lang, string>;

type KitKind = "sheet" | "photo" | "sleeveless";

type FootballKit = {
    img: number;
    kind: KitKind;
    color: ByLang;
};

const KIT_TITLE: ByLang = {
    ky: "Футбол формасы",
    ru: "Футбольная форма",
    en: "Football kit",
};

const KIT_LINE: ByLang = {
    ky: "Форма",
    ru: "Форма",
    en: "Kit",
};

const KIT_SIZES = ["2XS", "XS", "S", "M", "L", "XL", "2XL", "3XL", "4XL"];

const KIT_COPY: ByLang = {
    ky: "Футбол формасы — футболка жана шорт.\n\nМашыгуу жана матч үчүн комплект. Кыска жеңдүү футболка менен шорт түсү жана дизайны боюнча шайкештелген. Гетры үлгү катары көрсөтүлгөн жана комплекттин баасына кирбейт.",
    ru: "Футбольная форма — футболка и шорты.\n\nКомплект для тренировок и матчей. Футболка с коротким рукавом и шорты подобраны по цвету и дизайну. Гетры показаны для примера и в стоимость комплекта не входят.",
    en: "Football kit — jersey and shorts.\n\nA set for training and matches. The short-sleeve jersey and shorts are matched in colour and design. Socks are shown as an example and are not included in the kit price.",
};

const SLEEVELESS_COPY: ByLang = {
    ky: "Футбол формасы — майка жана шорт.\n\nМашыгуу жана матч үчүн комплект. Майка менен шорт түсү жана дизайны боюнча шайкештелген. Гетры үлгү катары көрсөтүлгөн жана комплекттин баасына кирбейт.",
    ru: "Футбольная форма — майка и шорты.\n\nКомплект для тренировок и матчей. Майка и шорты подобраны по цвету и дизайну. Гетры показаны для примера и в стоимость комплекта не входят.",
    en: "Football kit — sleeveless jersey and shorts.\n\nA set for training and matches. The sleeveless jersey and shorts are matched in colour and design. Socks are shown as an example and are not included in the kit price.",
};

const kits: FootballKit[] = [
    { img: 2, kind: "sheet", color: { ky: "көк", ru: "синий", en: "blue" } },
    { img: 3, kind: "sheet", color: { ky: "кочкул көк", ru: "тёмно-синий", en: "navy" } },
    { img: 4, kind: "sheet", color: { ky: "бирюза", ru: "бирюзовый", en: "teal" } },
    { img: 5, kind: "sheet", color: { ky: "кызгылт көк / кара", ru: "фиолетовый / чёрный", en: "purple / black" } },
    { img: 6, kind: "sheet", color: { ky: "кызыл / сары", ru: "красный / жёлтый", en: "red / yellow" } },
    { img: 7, kind: "sheet", color: { ky: "көк / асман көк", ru: "синий / голубой", en: "blue / light blue" } },
    { img: 8, kind: "sheet", color: { ky: "ак / кочкул көк", ru: "белый / тёмно-синий", en: "white / navy" } },
    { img: 9, kind: "sheet", color: { ky: "көк толкун", ru: "синий с волнами", en: "blue waves" } },
    { img: 10, kind: "sheet", color: { ky: "кызгылт сары / кара", ru: "оранжевый / чёрный", en: "orange / black" } },
    { img: 11, kind: "sheet", color: { ky: "коралл / кочкул көк", ru: "коралловый / тёмно-синий", en: "coral / navy" } },
    { img: 12, kind: "sheet", color: { ky: "ак / көк", ru: "белый / синий", en: "white / blue" } },
    { img: 13, kind: "sheet", color: { ky: "сары / кара", ru: "жёлтый / чёрный", en: "yellow / black" } },
    { img: 14, kind: "sheet", color: { ky: "көк, Joma", ru: "синий, Joma", en: "blue, Joma" } },
    { img: 15, kind: "photo", color: { ky: "асман көк / кочкул көк", ru: "голубой / тёмно-синий", en: "light blue / navy" } },
    { img: 16, kind: "sheet", color: { ky: "кызыл / кара", ru: "красный / чёрный", en: "red / black" } },
    { img: 17, kind: "sheet", color: { ky: "ак / кара", ru: "белый / чёрный", en: "white / black" } },
    { img: 18, kind: "sheet", color: { ky: "ак / кара, жакалуу", ru: "белый / чёрный, с воротником", en: "white / black, polo collar" } },
    { img: 19, kind: "sheet", color: { ky: "көк / кара", ru: "синий / чёрный", en: "blue / black" } },
    { img: 20, kind: "sheet", color: { ky: "көк / кочкул көк", ru: "синий / тёмно-синий", en: "blue / navy" } },
    { img: 21, kind: "sheet", color: { ky: "ак / кочкул көк, KELME", ru: "белый / тёмно-синий, KELME", en: "white / navy, KELME" } },
    { img: 22, kind: "sheet", color: { ky: "кызыл / кара, геометрия", ru: "красный / чёрный, геометрия", en: "red / black, geometric" } },
    { img: 23, kind: "sheet", color: { ky: "ак / кара, кызыл жээк", ru: "белый / чёрный, красная окантовка", en: "white / black, red trim" } },
    { img: 24, kind: "sheet", color: { ky: "боз / кара", ru: "серый / чёрный", en: "grey / black" } },
    { img: 25, kind: "sheet", color: { ky: "кызыл / кара, оймо", ru: "красный / чёрный, узор", en: "red / black, pattern" } },
    { img: 26, kind: "photo", color: { ky: "ак / кара, үч бурчтук", ru: "белый / чёрный, треугольники", en: "white / black, triangles" } },
    { img: 27, kind: "photo", color: { ky: "көк / ак", ru: "синий / белый", en: "blue / white" } },
    { img: 28, kind: "photo", color: { ky: "сары / кочкул көк", ru: "жёлтый / тёмно-синий", en: "yellow / navy" } },
    { img: 29, kind: "sleeveless", color: { ky: "кызыл, майка", ru: "красный, майка", en: "red, sleeveless" } },
    { img: 30, kind: "sleeveless", color: { ky: "ак / кызыл, майка", ru: "белый / красный, майка", en: "white / red, sleeveless" } },
    { img: 31, kind: "sleeveless", color: { ky: "кара / ак, майка", ru: "чёрный / белый, майка", en: "black / white, sleeveless" } },
    { img: 32, kind: "photo", color: { ky: "кара / кызыл / сары", ru: "чёрный / красный / жёлтый", en: "black / red / yellow" } },
    { img: 33, kind: "photo", color: { ky: "асман көк / кочкул көк, Mizuno", ru: "голубой / тёмно-синий, Mizuno", en: "light blue / navy, Mizuno" } },
    { img: 34, kind: "photo", color: { ky: "салат / кочкул көк", ru: "мятный / тёмно-синий", en: "mint / navy" } },
    { img: 35, kind: "photo", color: { ky: "ак / кочкул көк, Mizuno", ru: "белый / тёмно-синий, Mizuno", en: "white / navy, Mizuno" } },
    { img: 36, kind: "photo", color: { ky: "асман көк / кара, ASICS", ru: "голубой / чёрный, ASICS", en: "light blue / black, ASICS" } },
    { img: 37, kind: "photo", color: { ky: "кочкул көк / ак, ASICS", ru: "тёмно-синий / белый, ASICS", en: "navy / white, ASICS" } },
    { img: 38, kind: "photo", color: { ky: "кара / ак, MIKASA", ru: "чёрный / белый, MIKASA", en: "black / white, MIKASA" } },
    { img: 39, kind: "photo", color: { ky: "кызыл / кара, ASICS", ru: "красный / чёрный, ASICS", en: "red / black, ASICS" } },
    { img: 40, kind: "photo", color: { ky: "салат / кара, MIKASA", ru: "салатовый / чёрный, MIKASA", en: "lime / black, MIKASA" } },
];

const BACK_PHOTOS = new Set([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25]);
const FRONT_PHOTOS = new Set([...BACK_PHOTOS, 15, 26, 27, 28, 32, 33, 34, 35, 36, 37, 38, 39, 40]);

const kitGallery = (kit: FootballKit) => {
    const sheet = `/catalog/fudbol/forma/${kit.img}.png`;
    if (!FRONT_PHOTOS.has(kit.img)) return [sheet];
    const front = `/catalog/fudbol/forma/hover/${kit.img}-front.jpg`;
    if (!BACK_PHOTOS.has(kit.img)) return [front];
    return [front, `/catalog/fudbol/forma/hover/${kit.img}-back.jpg`];
};

const kitDescription = (kit: FootballKit, lang: Lang) => {
    const copy = kit.kind === "sleeveless" ? SLEEVELESS_COPY[lang] : KIT_COPY[lang];
    const colorLabel = { ky: "Түсү", ru: "Цвет", en: "Colour" }[lang];
    return `${copy}\n\n${colorLabel}: ${kit.color[lang]}.`;
};

export function generateFootballKits(lang: Lang) {
    return kits.map((kit) => {
        const gallery = kitGallery(kit);
        return {
            id: kit.img,
            title: `${KIT_TITLE[lang]} (${kit.color[lang]})`,
            price: "800",
            sizes: KIT_SIZES,
            photo: gallery[0],
            hoverPhoto: gallery[1] || gallery[0],
            gallery,
            category: "Футбол",
            subCategory: "Форма",
            line: KIT_LINE[lang],
            colorName: kit.color[lang],
            description: kitDescription(kit, lang),
            photoFit: "contain" as const,
        };
    });
}

const VOLLEY_TITLE: ByLang = {
    ky: "Волейбол формасы",
    ru: "Волейбольная форма",
    en: "Volleyball kit",
};

const VOLLEY_SIZES = ["S", "M", "L", "XL", "2XL"];
const VOLLEY_FIRST_COLOR: ByLang = { ky: "көк, DEM", ru: "синий, DEM", en: "blue, DEM" };
const VOLLEY_SLEEVELESS = new Set([29, 30, 31]);

export function generateVolleyballKits(lang: Lang) {
    const firstGallery = ["/dem/forma/forma1.png"];
    const first = {
        id: 82,
        title: `${VOLLEY_TITLE[lang]} (${VOLLEY_FIRST_COLOR[lang]})`,
        price: "800",
        sizes: VOLLEY_SIZES,
        photo: firstGallery[0],
        hoverPhoto: firstGallery[0],
        gallery: firstGallery,
        category: "Волейбол",
        subCategory: "Форма",
        line: KIT_LINE[lang],
        colorName: VOLLEY_FIRST_COLOR[lang],
        photoFit: "contain" as const,
    };

    return [
        first,
        ...kits.map((kit) => {
            const gallery = kitGallery(kit);
            return {
                id: 82 + (kit.img - 1),
                title: `${VOLLEY_TITLE[lang]} (${kit.color[lang]})`,
                price: VOLLEY_SLEEVELESS.has(kit.img) ? "1200" : "800",
                sizes: VOLLEY_SIZES,
                photo: gallery[0],
                hoverPhoto: gallery[1] || gallery[0],
                gallery,
                category: "Волейбол",
                subCategory: "Форма",
                line: KIT_LINE[lang],
                colorName: kit.color[lang],
                photoFit: "contain" as const,
            };
        }),
    ];
}
