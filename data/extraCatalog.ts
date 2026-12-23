export type Lang = "ky" | "ru" | "en";

const encodePhoto = (relPath: string) =>
    "/" + relPath.replace(/^\//, "").split("/").map(encodeURIComponent).join("/");

const fromFiles = (
    startId: number,
    files: string[],
    category: string,
    subCategory: string,
    titles: Record<Lang, string>,
    lang: Lang,
    price = "",
    sizes: string[] = ["Standard"]
) =>
    files.map((file, index) => {
        const photo = encodePhoto(file);
        const photoSides =
            (category === "Волейбол" && subCategory === "Мяч") ||
            (category === "Волейбол" && subCategory === "Обувь") ||
            (category === "Волейбол" && subCategory === "Аксессуары");
        return {
            id: startId + index,
            title: titles[lang],
            price,
            sizes,
            photo,
            hoverPhoto: photo,
            category,
            subCategory,
            ...(photoSides ? { photoSides: true, openModal: true } : {}),
        };
    }).map((product, index, arr) => {
        if (category === "Футбол" && subCategory === "Форма") return product;
        if (category === "Бокс, ММА, Борьба" && (subCategory === "ММА Перчатки" || subCategory === "Рашгарды, формы" || subCategory === "Борьба" || subCategory === "Аксессуары")) return product;
        if (category === "Фитнес, Домашний спорт" && (subCategory === "Гантели" || subCategory === "Коврик" || subCategory === "GYM" || subCategory === "Аксессуары")) return product;
        if (category === "Волейбол" && (subCategory === "Мяч" || subCategory === "Обувь" || subCategory === "Аксессуары")) return product;
        if (arr.length < 2) return product;
        const partner = arr[(index + 1) % arr.length];
        if (partner.photo === product.photo) return product;
        return { ...product, hoverPhoto: partner.photo };
    });

const fromNamedFiles = (
    startId: number,
    items: { file: string; titles: Record<Lang, string> }[],
    category: string,
    subCategory: string,
    lang: Lang,
    price = "",
    sizes: string[] = ["Standard"]
) =>
    items.map((item, index) => {
        const photo = encodePhoto(item.file);
        return {
            id: startId + index,
            title: item.titles[lang],
            price,
            sizes,
            photo,
            hoverPhoto: photo,
            category,
            subCategory,
            photoFit: "contain" as const,
        };
    });

const fromPricedNamedFiles = (
    startId: number,
    items: { file: string; titles: Record<Lang, string>; price: string }[],
    category: string,
    subCategory: string,
    lang: Lang,
    sizes: string[] = ["Standard"]
) =>
    items.map((item, index) => {
        const photo = encodePhoto(item.file);
        const photoSides = category === "Волейбол" && subCategory === "Аксессуары";
        return {
            id: startId + index,
            title: item.titles[lang],
            price: item.price,
            sizes,
            photo,
            hoverPhoto: photo,
            category,
            subCategory,
            ...(photoSides ? { photoSides: true, openModal: true } : {}),
        };
    });

const mmaFormaSizes = ["S", "M", "L", "XL", "2XL", "3XL"];

const mmaFormaItems: {
    file: string;
    price: string;
    titles: Record<Lang, string>;
}[] = [
    {
        file: "catalog/mma/forma/dvoika.jpg",
        price: "2000",
        titles: {
            ky: "Комплект UFC Venum (футболка + шорт)",
            ru: "Комплект UFC Venum (футболка + шорты)",
            en: "UFC Venum set (shirt + shorts)",
        },
    },
    {
        file: "catalog/mma/forma/dvoika 1.jpg",
        price: "2000",
        titles: {
            ky: "Комплект UFC Venum (футболка + шорт)",
            ru: "Комплект UFC Venum (футболка + шорты)",
            en: "UFC Venum set (shirt + shorts)",
        },
    },
    {
        file: "catalog/mma/forma/dvoika 2.jpg",
        price: "2000",
        titles: {
            ky: "Комплект GREEN HILL (футболка + шорт)",
            ru: "Комплект GREEN HILL (футболка + шорты)",
            en: "GREEN HILL set (shirt + shorts)",
        },
    },
    {
        file: "catalog/mma/forma/dvoika 3.jpg",
        price: "2000",
        titles: {
            ky: "Комплект UFC Venum ак (футболка + шорт)",
            ru: "Комплект UFC Venum белый (футболка + шорты)",
            en: "UFC Venum white set (shirt + shorts)",
        },
    },
    {
        file: "catalog/mma/forma/dvoika 4.jpg",
        price: "2000",
        titles: {
            ky: "Комплект GREEN HILL кызыл (футболка + шорт)",
            ru: "Комплект GREEN HILL красный (футболка + шорты)",
            en: "GREEN HILL red set (shirt + shorts)",
        },
    },
    {
        file: "catalog/mma/forma/dvoika 5.jpg",
        price: "1200",
        titles: {
            ky: "Шорт GREEN HILL (кызыл)",
            ru: "Шорты GREEN HILL (красные)",
            en: "GREEN HILL shorts (red)",
        },
    },
    {
        file: "catalog/mma/forma/dvoika 7.jpg",
        price: "800",
        titles: {
            ky: "Футболка GREEN HILL",
            ru: "Футболка GREEN HILL",
            en: "GREEN HILL shirt",
        },
    },
    {
        file: "catalog/mma/forma/dvoika 8.jpg",
        price: "800",
        titles: {
            ky: "Футболка UFC Venum",
            ru: "Футболка UFC Venum",
            en: "UFC Venum shirt",
        },
    },
    {
        file: "catalog/mma/forma/dvoika 22.jpg",
        price: "1200",
        titles: {
            ky: "Шорт GREEN HILL (көк)",
            ru: "Шорты GREEN HILL (синие)",
            en: "GREEN HILL shorts (blue)",
        },
    },
    {
        file: "catalog/mma/forma/dvoika 555.jpg",
        price: "1200",
        titles: {
            ky: "Шорт UFC Venum (ак)",
            ru: "Шорты UFC Venum (белые)",
            en: "UFC Venum shorts (white)",
        },
    },
    {
        file: "catalog/mma/forma/dvoika b.jpg",
        price: "1200",
        titles: {
            ky: "Шорт GREEN HILL (боз)",
            ru: "Шорты GREEN HILL (серые)",
            en: "GREEN HILL shorts (grey)",
        },
    },
    {
        file: "catalog/mma/forma/dvoika c.jpg",
        price: "2000",
        titles: {
            ky: "Комплект GREEN HILL боз (футболка + шорт)",
            ru: "Комплект GREEN HILL серый (футболка + шорты)",
            en: "GREEN HILL grey set (shirt + shorts)",
        },
    },
    {
        file: "catalog/mma/forma/dvoika e.jpg",
        price: "2000",
        titles: {
            ky: "Комплект RUDIS (футболка + шорт)",
            ru: "Комплект RUDIS (футболка + шорты)",
            en: "RUDIS set (shirt + shorts)",
        },
    },
    {
        file: "catalog/mma/forma/dvoika k.jpg",
        price: "2000",
        titles: {
            ky: "Комплект GREEN HILL көк (футболка + шорт)",
            ru: "Комплект GREEN HILL синий (футболка + шорты)",
            en: "GREEN HILL blue set (shirt + shorts)",
        },
    },
    {
        file: "catalog/mma/forma/dvoika s.jpg",
        price: "1200",
        titles: {
            ky: "Шорт RUDIS",
            ru: "Шорты RUDIS",
            en: "RUDIS shorts",
        },
    },
    {
        file: "catalog/mma/forma/dvoikar.jpg",
        price: "800",
        titles: {
            ky: "Футболка RUDIS",
            ru: "Футболка RUDIS",
            en: "RUDIS shirt",
        },
    },
    {
        file: "catalog/mma/forma/qdvoika.jpg",
        price: "800",
        titles: {
            ky: "Футболка GREEN HILL (көк)",
            ru: "Футболка GREEN HILL (синяя)",
            en: "GREEN HILL shirt (blue)",
        },
    },
    {
        file: "catalog/mma/dvoika 00.jpg",
        price: "800",
        titles: {
            ky: "Футболка UFC Venum (ак)",
            ru: "Футболка UFC Venum (белая)",
            en: "UFC Venum shirt (white)",
        },
    },
    {
        file: "catalog/mma/dvoika h.jpg",
        price: "800",
        titles: {
            ky: "Футболка GREEN HILL (боз)",
            ru: "Футболка GREEN HILL (серая)",
            en: "GREEN HILL shirt (grey)",
        },
    },
    {
        file: "catalog/mma/forma/venum-shorts-black-gold.png",
        price: "1300",
        titles: {
            ky: "Тайский бокс шорттары Venum (кара/алтын)",
            ru: "Шорты для тайского бокса Venum (чёрные/золото)",
            en: "Venum Muay Thai shorts (black/gold)",
        },
    },
    {
        file: "catalog/mma/forma/venum-shorts-red-blue.png",
        price: "1300",
        titles: {
            ky: "Тайский бокс шорттары Venum (кызыл/көк)",
            ru: "Шорты для тайского бокса Venum (красные/синие)",
            en: "Venum Muay Thai shorts (red/blue)",
        },
    },
];

const mmaFormaProducts = (startId: number, lang: Lang) =>
    mmaFormaItems.map((item, index) => {
        const photo = encodePhoto(item.file);
        return {
            id: startId + index,
            title: item.titles[lang],
            price: item.price,
            sizes: mmaFormaSizes,
            photo,
            hoverPhoto: photo,
            category: "Бокс, ММА, Борьба",
            subCategory: "Рашгарды, формы",
            openModal: true,
            photoFit: "contain" as const,
        };
    });

const mmaExtraGloveItems: { file: string; titles: Record<Lang, string> }[] = [
    { file: "catalog/mma/perchatci.shlem/555.jpg", titles: { ky: "Бокс мээлейлери RDX AURA+ (көк)", ru: "Боксёрские перчатки RDX AURA+ (синие)", en: "RDX AURA+ boxing gloves (blue)" } },
    { file: "catalog/mma/perchatci.shlem/photo_5418211904196385996_y.jpg", titles: { ky: "Бокс мээлейлери IBA Budva 2024", ru: "Боксёрские перчатки IBA Budva 2024", en: "IBA Budva 2024 boxing gloves" } },
    { file: "catalog/mma/perchatci.shlem/photo_5418211904196385997_y.jpg", titles: { ky: "Бокс мээлейлери GREEN HILL IBA", ru: "Боксёрские перчатки GREEN HILL IBA", en: "GREEN HILL IBA boxing gloves" } },
    { file: "catalog/mma/perchatci.shlem/photo_5418211904196386000_y.jpg", titles: { ky: "Бокс мээлейлери RDX IBA (кызыл)", ru: "Боксёрские перчатки RDX IBA (красные)", en: "RDX IBA boxing gloves (red)" } },
    { file: "catalog/mma/perchatci.shlem/photo_5418211904196386001_y.jpg", titles: { ky: "Бокс мээлейлери RDX IBA (кара)", ru: "Боксёрские перчатки RDX IBA (чёрные)", en: "RDX IBA boxing gloves (black)" } },
    { file: "catalog/mma/perchatci.shlem/photo_5418211904196386002_y.jpg", titles: { ky: "Бокс мээлейлери RDX IBA (көк)", ru: "Боксёрские перчатки RDX IBA (синие)", en: "RDX IBA boxing gloves (blue)" } },
    { file: "catalog/mma/perchatci.shlem/photo_5418211904196386004_y.jpg", titles: { ky: "Бокс мээлейлери RDX AURA+", ru: "Боксёрские перчатки RDX AURA+", en: "RDX AURA+ boxing gloves" } },
    { file: "catalog/mma/perchatci.shlem/photo_5418211904196386006_y.jpg", titles: { ky: "Бокс мээлейлери RDX AURA 12 oz", ru: "Боксёрские перчатки RDX AURA 12 oz", en: "RDX AURA boxing gloves 12 oz" } },
    { file: "catalog/mma/perchatci.shlem/photo_5418211904196386007_y.jpg", titles: { ky: "Бокс мээлейлери RDX AURA+ 10 oz", ru: "Боксёрские перчатки RDX AURA+ 10 oz", en: "RDX AURA+ boxing gloves 10 oz" } },
    { file: "catalog/mma/perchatci.shlem/photo_5418211904196386008_y.jpg", titles: { ky: "ММА мээлейлери RDX IMMAF (кызыл)", ru: "Перчатки ММА RDX IMMAF (красные)", en: "RDX IMMAF MMA gloves (red)" } },
    { file: "catalog/mma/perchatci.shlem/photo_5418211904196386010_y.jpg", titles: { ky: "Бокс мээлейлери RDX AURA+ (көк)", ru: "Боксёрские перчатки RDX AURA+ (синие)", en: "RDX AURA+ boxing gloves (blue)" } },
    { file: "catalog/mma/perchatci.shlem/photo_5418211904196386011_y.jpg", titles: { ky: "ММА мээлейлери RDX IMMAF (сары)", ru: "Перчатки ММА RDX IMMAF (жёлтые)", en: "RDX IMMAF MMA gloves (yellow)" } },
];

const mmaAccessoryItems: { file: string; titles: Record<Lang, string>; price: string }[] = [
    {
        file: "catalog/mma/acsessuar/bandaj.jpg",
        titles: {
            ky: "Аялдар бандажы",
            ru: "Бандаж женский",
            en: "Women's chest guard",
        },
        price: "1000",
    },
    {
        file: "catalog/mma/acsessuar/bint.jpg",
        titles: {
            ky: "Бинт 3 метр",
            ru: "Бинт 3 метра",
            en: "Hand wrap 3 meters",
        },
        price: "150",
    },
    {
        file: "catalog/mma/acsessuar/photo_5418211904196385973_y.jpg",
        titles: {
            ky: "Капа VENUM PREDATOR",
            ru: "Капа VENUM PREDATOR",
            en: "VENUM PREDATOR mouthguard",
        },
        price: "500",
    },
    {
        file: "catalog/mma/acsessuar/photo_5418211904196385974_y.jpg",
        titles: {
            ky: "Капа VENUM PREDATOR",
            ru: "Капа VENUM PREDATOR",
            en: "VENUM PREDATOR mouthguard",
        },
        price: "500",
    },
    {
        file: "catalog/mma/acsessuar/photo_5420463704010071392_y.jpg",
        titles: {
            ky: "Капа балдар жана чоңдор үчүн гел",
            ru: "Капа детский и взрослый гелевый",
            en: "Kids and adult gel mouthguard",
        },
        price: "100",
    },
    {
        file: "catalog/mma/acsessuar/photo_5429133013892667677_y.jpg",
        titles: {
            ky: "Тейп",
            ru: "Тейп",
            en: "Tape",
        },
        price: "500",
    },
];

const mmaAccessoryProducts = (startId: number, lang: Lang) =>
    mmaAccessoryItems.map((item, index) => {
        const photo = encodePhoto(item.file);
        return {
            id: startId + index,
            title: item.titles[lang],
            price: item.price,
            sizes: ["Standard"],
            photo,
            hoverPhoto: photo,
            category: "Бокс, ММА, Борьба",
            subCategory: "Аксессуары",
            openModal: true,
            photoFit: "contain" as const,
        };
    });

const mmaExtraTrek: { file: string; titles: Record<Lang, string>; price: string }[] = [
    {
        file: "catalog/mma/trek/boks.jpg",
        titles: { ky: "Боксерка MACHO MAI 2 SE", ru: "Боксерка MACHO MAI 2 SE", en: "Boxing shoes MACHO MAI 2 SE" },
        price: "3500",
    },
    {
        file: "catalog/mma/trek/photo_5426881214078984074_y.jpg",
        titles: { ky: "Боксерка HYPERKO 1", ru: "Боксерка HYPERKO 1", en: "Boxing shoes HYPERKO 1" },
        price: "2500",
    },
    {
        file: "catalog/mma/trek/photo_5426881214078984075_y.jpg",
        titles: { ky: "Боксерка HYPERKO 1", ru: "Боксерка HYPERKO 1", en: "Boxing shoes HYPERKO 1" },
        price: "2500",
    },
    {
        file: "catalog/mma/trek/photo_5426881214078984076_y.jpg",
        titles: { ky: "Боксерка HYPERKO 1", ru: "Боксерка HYPERKO 1", en: "Boxing shoes HYPERKO 1" },
        price: "2500",
    },
    {
        file: "catalog/mma/trek/photo_5426881214078984077_y.jpg",
        titles: { ky: "Боксерка MACHO MAI 2 GUM", ru: "Боксерка MACHO MAI 2 GUM", en: "Boxing shoes MACHO MAI 2 GUM" },
        price: "3500",
    },
];

const va = "catalog/voleibol.basketbol/asessuar";
const medal150: Record<Lang, string> = {
    ky: "Медаль (1 даана)",
    ru: "Медаль (1 шт)",
    en: "Medal (1 pc)",
};
const volleyballAccessoryItems: { file: string; titles: Record<Lang, string>; price: string }[] = [
    {
        file: `${va}/photo_5420463704010070917_y.jpg`,
        titles: {
            ky: "Волейбол / машыгуу наколенник жана налокотниктери",
            ru: "Наколенники и налокотники для волейбола или тренировок",
            en: "Volleyball / training knee and elbow pads",
        },
        price: "250",
    },
    {
        file: `${va}/photo_5420463704010070918_y.jpg`,
        titles: {
            ky: "Ак волейбол наколенник жана налокотниктери",
            ru: "Белые наколенники и налокотники для волейбола или тренировок",
            en: "White volleyball / training knee and elbow pads",
        },
        price: "250",
    },
    {
        file: `${va}/photo_5420463704010070919_y.jpg`,
        titles: {
            ky: "Кара волейбол наколенник жана налокотниктери",
            ru: "Чёрные наколенники и налокотники для волейбола или тренировок",
            en: "Black volleyball / training knee and elbow pads",
        },
        price: "800",
    },
    { file: `${va}/photo_5424640688554450085_y (1).jpg`, titles: medal150, price: "150" },
    { file: `${va}/photo_5424640688554450086_y.jpg`, titles: medal150, price: "150" },
    { file: `${va}/photo_5424640688554450087_y.jpg`, titles: medal150, price: "150" },
    { file: `${va}/photo_5424640688554450088_y.jpg`, titles: medal150, price: "150" },
    { file: `${va}/photo_5424640688554450089_y.jpg`, titles: medal150, price: "150" },
    { file: `${va}/photo_5424640688554450090_y.jpg`, titles: medal150, price: "250" },
    { file: `${va}/photo_5424640688554450091_y.jpg`, titles: medal150, price: "250" },
    { file: `${va}/photo_5424640688554450092_y.jpg`, titles: medal150, price: "250" },
    { file: `${va}/photo_5424640688554450093_y.jpg`, titles: medal150, price: "250" },
    { file: `${va}/photo_5424640688554450094_y.jpg`, titles: medal150, price: "250" },
    { file: `${va}/photo_5424640688554450095_y.jpg`, titles: medal150, price: "250" },
    {
        file: `${va}/photo_5426881214078983040_y.jpg`,
        titles: { ky: "Волейбол тору", ru: "Волейбольная сетка", en: "Volleyball net" },
        price: "950",
    },
    {
        file: `${va}/photo_5426881214078983044_y.jpg`,
        titles: { ky: "Баскет шакегинин тору", ru: "Баскетбольная сетка для кольца", en: "Basketball rim net" },
        price: "350",
    },
    {
        file: `${va}/photo_5426881214078983047_y.jpg`,
        titles: { ky: "Баскет шакегинин тору", ru: "Баскетбольная сетка для кольца", en: "Basketball rim net" },
        price: "500",
    },
    {
        file: `${va}/photo_5426881214078983049_y (1).jpg`,
        titles: { ky: "Машыгуу байпактары", ru: "Носки для тренировок", en: "Training socks" },
        price: "150",
    },
    {
        file: `${va}/photo_5426881214078983050_y.jpg`,
        titles: { ky: "Спорт таблосу", ru: "Табло", en: "Scoreboard" },
        price: "1500",
    },
    {
        file: `${va}/photo_5426881214078983051_y.jpg`,
        titles: { ky: "Спорт таблосу", ru: "Табло", en: "Scoreboard" },
        price: "1500",
    },
    {
        file: `${va}/photo_5426881214078983984_y.jpg`,
        titles: { ky: "Статуэтка", ru: "Статуэтка", en: "Figurine" },
        price: "350",
    },
    {
        file: `${va}/photo_5426881214078983986_y.jpg`,
        titles: { ky: "Статуэтка", ru: "Статуэтка", en: "Figurine" },
        price: "350",
    },
    {
        file: `${va}/photo_5426881214078983988_y.jpg`,
        titles: { ky: "Мыкты дарбазачы кубогу", ru: "Кубок «Лучший вратарь»", en: "Best goalkeeper trophy" },
        price: "1500",
    },
    {
        file: `${va}/photo_5426881214078983990_y.jpg`,
        titles: { ky: "Алтын бутса кубогу", ru: "Кубок «Золотые бутсы»", en: "Golden boot trophy" },
        price: "1500",
    },
    {
        file: `${va}/photo_5426881214078983991_y.jpg`,
        titles: { ky: "Кубок, бийиктиги 27 см", ru: "Кубок, высота 27 см", en: "Cup, height 27 cm" },
        price: "1500",
    },
    {
        file: `${va}/photo_5426881214078983993_y.jpg`,
        titles: { ky: "Мыкты дарбазачы кубогу", ru: "Кубок «Лучший вратарь»", en: "Best goalkeeper trophy" },
        price: "2500",
    },
    {
        file: `${va}/photo_5426881214078983994_y.jpg`,
        titles: { ky: "Кубок, бийиктиги 42 см", ru: "Кубок, высота 42 см", en: "Cup, height 42 cm" },
        price: "2800",
    },
    {
        file: `${va}/photo_5426881214078984003_y.jpg`,
        titles: { ky: "Кубок, бийиктиги 39 см", ru: "Кубок, высота 39 см", en: "Cup, height 39 cm" },
        price: "2800",
    },
    {
        file: `${va}/photo_5426881214078984005_y.jpg`,
        titles: { ky: "Кубок, бийиктиги 46 см", ru: "Кубок, высота 46 см", en: "Cup, height 46 cm" },
        price: "3800",
    },
];

const volleyballShoes = [
    "catalog/voleibol.basketbol/obuv/obuv.jpg",
    "catalog/voleibol.basketbol/obuv/obuva.jpg",
    "catalog/voleibol.basketbol/obuv/obuvd.jpg",
    "catalog/voleibol.basketbol/obuv/obuvqq.jpg",
    "catalog/voleibol.basketbol/obuv/obuvvv.jpg",
    "catalog/voleibol.basketbol/obuv/oobuv.jpg",
    "catalog/voleibol.basketbol/obuv/obbbbuv.jpg",
];

const volleyballShoeExtraItems: {
    file: string;
    titles: Record<Lang, string>;
    price: string;
    sizes: string[];
}[] = [
    {
        file: "catalog/voleibol.basketbol/obuv/adidas-blue-gold.png",
        titles: {
            ky: "Волейбол кроссовкалары ADIDAS",
            ru: "Волейбольные кроссовки ADIDAS",
            en: "ADIDAS volleyball sneakers",
        },
        price: "3500",
        sizes: ["40", "41", "42", "43", "44"],
    },
    {
        file: "catalog/voleibol.basketbol/obuv/asics-white-gold.png",
        titles: {
            ky: "Волейбол кроссовкалары ASICS",
            ru: "Волейбольные кроссовки ASICS",
            en: "ASICS volleyball sneakers",
        },
        price: "3500",
        sizes: ["40", "41", "42", "43", "44"],
    },
    {
        file: "catalog/voleibol.basketbol/obuv/asics-white-mauve.png",
        titles: {
            ky: "Волейбол кроссовкалары ASICS",
            ru: "Волейбольные кроссовки ASICS",
            en: "ASICS volleyball sneakers",
        },
        price: "3500",
        sizes: ["35", "36", "37", "38", "39", "40"],
    },
];

const volleyballShoeExtraProducts = (startId: number, lang: Lang) =>
    volleyballShoeExtraItems.map((item, index) => {
        const photo = encodePhoto(item.file);
        return {
            id: startId + index,
            title: item.titles[lang],
            price: item.price,
            sizes: item.sizes,
            photo,
            hoverPhoto: photo,
            category: "Волейбол",
            subCategory: "Обувь",
            photoSides: true,
            openModal: true,
        };
    });

const fitnessGymItems: {
    file: string;
    hover?: string;
    titles: Record<Lang, string>;
    price: string;
}[] = [
    {
        file: "catalog/fitnes/GYM/1.jpg",
        hover: "catalog/fitnes/GYM/photo_5418211904196385556_y.jpg",
        titles: {
            ky: "Перчаткалар",
            ru: "Перчатки",
            en: "Gym gloves",
        },
        price: "400",
    },
    {
        file: "catalog/fitnes/GYM/3.jpg",
        hover: "catalog/fitnes/GYM/photo_5418211904196385558_y.jpg",
        titles: {
            ky: "Перчаткалар",
            ru: "Перчатки",
            en: "Gym gloves",
        },
        price: "400",
    },
    {
        file: "catalog/fitnes/GYM/photo_5190527518807627293_y.jpg",
        titles: {
            ky: "Аялдар үчүн универсал гантель (8.5 кг / 8501)",
            ru: "Гантель женская универсал (8.5 кг / 8501)",
            en: "Women's universal dumbbell (8.5 kg / 8501)",
        },
        price: "2500",
    },
    {
        file: "catalog/fitnes/GYM/photo_5190527518807627296_y.jpg",
        titles: {
            ky: "Универсал гиря 3 в 1",
            ru: "Гиря универсал 3 в 1",
            en: "Universal kettlebell 3-in-1",
        },
        price: "10000",
    },
    {
        file: "catalog/fitnes/GYM/photo_5190527518807627297_y.jpg",
        titles: {
            ky: "Универсал гантель 25 кг",
            ru: "Гантель универсал 25 кг",
            en: "Universal dumbbell 25 kg",
        },
        price: "9000",
    },
    {
        file: "catalog/fitnes/GYM/photo_5424640688554449984_y.jpg",
        hover: "catalog/fitnes/GYM/photo_5424640688554449985_y.jpg",
        titles: {
            ky: "Хром гантель 5 кг",
            ru: "Гантель хромовая 5 кг",
            en: "Chrome dumbbell 5 kg",
        },
        price: "3000",
    },
    {
        file: "catalog/fitnes/GYM/photo_5418211904196385559_y.jpg",
        titles: {
            ky: "Билек фиксатору",
            ru: "Кистевой фиксатор",
            en: "Wrist wrap",
        },
        price: "500",
    },
    {
        file: "catalog/fitnes/GYM/photo_5424640688554449995_y.jpg",
        hover: "catalog/fitnes/GYM/photo_5424640688554449996_y.jpg",
        titles: {
            ky: "Турник же гантель үчүн лямка",
            ru: "Лямка для турника или гантели",
            en: "Pull-up / dumbbell lifting strap",
        },
        price: "500",
    },
    {
        file: "catalog/fitnes/GYM/photo_5426881214078983053_y.jpg",
        titles: {
            ky: "Мандай повязкасы",
            ru: "Повязка на лоб",
            en: "Headband",
        },
        price: "250",
    },
    {
        file: "catalog/fitnes/GYM/photo_5426881214078983060_y.jpg",
        titles: {
            ky: "Кол повязкасы (кызыл)",
            ru: "Повязка для рук (красный)",
            en: "Wristband (red)",
        },
        price: "250",
    },
    {
        file: "catalog/fitnes/GYM/photo_5426881214078983059_y.jpg",
        titles: {
            ky: "Кол повязкасы (кара)",
            ru: "Повязка для рук (черный)",
            en: "Wristband (black)",
        },
        price: "250",
    },
    {
        file: "catalog/fitnes/GYM/photo_5426881214078983061_y.jpg",
        titles: {
            ky: "Кол повязкасы (көк)",
            ru: "Повязка для рук (синий)",
            en: "Wristband (blue)",
        },
        price: "250",
    },
];

const fitnessGymProducts = (startId: number, lang: Lang) =>
    fitnessGymItems.map((item, index) => {
        const photo = encodePhoto(item.file);
        const hoverPhoto = item.hover ? encodePhoto(item.hover) : photo;
        const title = item.titles[lang];
        const enTitle = item.titles.en;
        // Гантельдер → «Gym Гантель»; калганы → Аксессуары (GYM батырмасы эми грушаларга)
        const titleAll = `${title} ${enTitle}`;
        const isDumbbell =
            /гантель|dumbbell/i.test(titleAll) &&
            !/лямка|strap|повязк|фиксатор|перчатк|glove/i.test(titleAll);
        return {
            id: startId + index,
            title,
            price: item.price,
            sizes: ["Standard"],
            photo,
            hoverPhoto,
            category: "Фитнес, Домашний спорт",
            subCategory: isDumbbell ? "Гантели" : "Аксессуары",
            openModal: true,
            photoFit: "contain" as const,
        };
    });

const fitnessGantelItems: { file: string; titles: Record<Lang, string>; price: string }[] = [
    {
        file: "catalog/fitnes/gantel/photo_5426881214078983953_y.jpg",
        titles: {
            ky: "Гел гантель 2LB",
            ru: "Гелевый гантель 2LB",
            en: "Gel dumbbell 2LB",
        },
        price: "850",
    },
    {
        file: "catalog/fitnes/gantel/photo_5426881214078983954_y.jpg",
        titles: {
            ky: "Гел гантель 3LB",
            ru: "Гелевый гантель 3LB",
            en: "Gel dumbbell 3LB",
        },
        price: "1300",
    },
    {
        file: "catalog/fitnes/gantel/photo_5426881214078983955_y.jpg",
        titles: {
            ky: "Гел гантель 4LB",
            ru: "Гелевый гантель 4LB",
            en: "Gel dumbbell 4LB",
        },
        price: "1800",
    },
    {
        file: "catalog/fitnes/gantel/photo_5426881214078983956_y.jpg",
        titles: {
            ky: "Гел гантель 5LB",
            ru: "Гелевый гантель 5LB",
            en: "Gel dumbbell 5LB",
        },
        price: "2200",
    },
    {
        file: "catalog/fitnes/gantel/photo_5426881214078983957_y.jpg",
        titles: {
            ky: "Гел гантель 6LB",
            ru: "Гелевый гантель 6LB",
            en: "Gel dumbbell 6LB",
        },
        price: "2500",
    },
    {
        file: "catalog/fitnes/gantel/photo_5426881214078983958_y.jpg",
        titles: {
            ky: "Гел гантель 7LB",
            ru: "Гелевый гантель 7LB",
            en: "Gel dumbbell 7LB",
        },
        price: "2600",
    },
    {
        file: "catalog/fitnes/gantel/photo_5426881214078983959_y.jpg",
        titles: {
            ky: "Гел гантель 8LB",
            ru: "Гелевый гантель 8LB",
            en: "Gel dumbbell 8LB",
        },
        price: "2800",
    },
];

const fitnessGantelProducts = (startId: number, lang: Lang) =>
    fitnessGantelItems.map((item, index) => {
        const photo = encodePhoto(item.file);
        return {
            id: startId + index,
            title: item.titles[lang],
            price: item.price,
            sizes: ["Standard"],
            photo,
            hoverPhoto: photo,
            category: "Фитнес, Домашний спорт",
            subCategory: "Гантели",
            openModal: true,
            photoFit: "contain" as const,
        };
    });

const fitnessKovrikItems: {
    file: string;
    titles: Record<Lang, string>;
    price: string;
    sizes: string[];
}[] = [
    {
        file: "catalog/fitnes/kovrik/tpe-yoga-mat-1.png",
        titles: {
            ky: "Фитнес/йога коврик (TPE) 170×61 см",
            ru: "Коврик для фитнеса/йоги (TPE йога мат) 170×61 см",
            en: "Fitness/yoga mat (TPE) 170×61 cm",
        },
        price: "750",
        sizes: ["170×61"],
    },
    {
        file: "catalog/fitnes/kovrik/tpe-yoga-mat-2.png",
        titles: {
            ky: "Фитнес/йога коврик (TPE) 180×61 см",
            ru: "Коврик для фитнеса/йоги (TPE йога мат) 180×61 см",
            en: "Fitness/yoga mat (TPE) 180×61 cm",
        },
        price: "1000",
        sizes: ["180×61"],
    },
    {
        file: "catalog/fitnes/kovrik/tpe-yoga-mat-3.png",
        titles: {
            ky: "Фитнес/йога коврик (TPE) 187×61 см",
            ru: "Коврик для фитнеса/йоги (TPE йога мат) 187×61 см",
            en: "Fitness/yoga mat (TPE) 187×61 cm",
        },
        price: "1500",
        sizes: ["187×61"],
    },
];

const fitnessKovrikProducts = (startId: number, lang: Lang) =>
    fitnessKovrikItems.map((item, index) => {
        const photo = encodePhoto(item.file);
        return {
            id: startId + index,
            title: item.titles[lang],
            price: item.price,
            sizes: item.sizes,
            photo,
            hoverPhoto: photo,
            category: "Фитнес, Домашний спорт",
            subCategory: "Коврик",
            openModal: true,
            photoFit: "contain" as const,
        };
    });

const fitnessGrushaItems: {
    file: string;
    hover?: string;
    titles: Record<Lang, string>;
    price: string;
}[] = [
    {
        file: "catalog/fitnes/grusha/photo_5426881214078983023_y.jpg",
        titles: {
            ky: "Тик турган бокс грушасы",
            ru: "Напольная боксёрская груша",
            en: "Freestanding punching bag",
        },
        price: "8500",
    },
    {
        file: "catalog/fitnes/grusha/photo_5426881214078983024_y.jpg",
        hover: "catalog/fitnes/grusha/photo_5426881214078983026_y.jpg",
        titles: {
            ky: "Болгар мүшөгү",
            ru: "Болгарский мешок",
            en: "Bulgarian Bag",
        },
        price: "7000",
    },
    {
        file: "catalog/fitnes/grusha/photo_5426881214078983029_y.jpg",
        hover: "catalog/fitnes/grusha/photo_5426881214078983085_y.jpg",
        titles: {
            ky: "Бокс грушасы Sportic",
            ru: "Боксёрская груша Sportic",
            en: "Sportic punching bag",
        },
        price: "2000",
    },
    {
        file: "catalog/fitnes/grusha/photo_5426881214078983028_y.jpg",
        titles: {
            ky: "Компакт бокс грушасы (көк/кызыл)",
            ru: "Компактная боксёрская груша (синяя/красная)",
            en: "Compact punching bag (blue/red)",
        },
        price: "2000",
    },
    {
        file: "catalog/fitnes/grusha/photo_5426881214078983030_y.jpg",
        titles: {
            ky: "Бокс грушасы Venum (кызыл)",
            ru: "Боксёрская груша Venum (красная)",
            en: "Venum punching bag (red)",
        },
        price: "2500",
    },
    {
        file: "catalog/fitnes/grusha/photo_5472061615743113726_y.jpg",
        titles: {
            ky: "Торсо манекен-груша",
            ru: "Торс-манекен / груша",
            en: "Torso punching dummy",
        },
        price: "8000",
    },
];

const fitnessGrushaProducts = (startId: number, lang: Lang) =>
    fitnessGrushaItems.map((item, index) => {
        const photo = encodePhoto(item.file);
        const hoverPhoto = item.hover ? encodePhoto(item.hover) : photo;
        const title = item.titles[lang];
        const enTitle = item.titles.en;
        // Бокс грушалары гана → «Боксерская Груша» (key: GYM)
        const isPunchingBag = /груша|punching bag|punching dummy|reflex bag/i.test(`${title} ${enTitle}`)
            && !/болгар|bulgarian/i.test(`${title} ${enTitle}`);
        const isBulgarianBag = /болгар|bulgarian bag/i.test(`${title} ${enTitle}`);
        return {
            id: startId + index,
            title,
            price: item.price,
            sizes: ["Standard"],
            photo,
            hoverPhoto,
            category: "Фитнес, Домашний спорт",
            subCategory: isBulgarianBag ? "Гантели" : isPunchingBag ? "GYM" : "Аксессуары",
            openModal: true,
            photoFit: "contain" as const,
        };
    });

const sporticBoxingBagItems: {
    n: string;
    price: string;
    height: string;
    weight: string;
    color: Record<Lang, string>;
    desc: Record<Lang, string>;
}[] = [
    {
        n: "01",
        price: "250",
        height: "44",
        weight: "3",
        color: { ky: "кара", ru: "чёрный", en: "black" },
        desc: {
            ky: "Илгич цилиндр мүшөк. Жогорку кырында кызыл тилке жана кара корпуста жашыл жазуу бар.",
            ru: "Подвесной цилиндрический мешок. Красная полоска у верхнего края и зелёная надпись на чёрном корпусе.",
            en: "Hanging cylindrical bag. A red stripe at the top edge and a green wordmark on the black body.",
        },
    },
    {
        n: "02",
        price: "500",
        height: "54",
        weight: "7",
        color: { ky: "боз", ru: "серый", en: "grey" },
        desc: {
            ky: "Илгич цилиндр мүшөк. Кочкул көк кыр жана боз фондо кызгылт сары жазуу.",
            ru: "Подвесной цилиндрический мешок. Тёмно-синяя окантовка и оранжевая надпись на сером фоне.",
            en: "Hanging cylindrical bag. Dark-blue trim and an orange wordmark on a grey background.",
        },
    },
    {
        n: "03",
        price: "500",
        height: "54",
        weight: "7",
        color: { ky: "кызыл", ru: "красный", en: "red" },
        desc: {
            ky: "Илгич цилиндр мүшөк. Жогорку тигиштин астында ичке көк тилке жана сары логотип.",
            ru: "Подвесной цилиндрический мешок. Узкая синяя полоса под верхним швом и жёлтый логотип.",
            en: "Hanging cylindrical bag. A narrow blue band under the top seam and a yellow logo.",
        },
    },
    {
        n: "04",
        price: "1000",
        height: "60",
        weight: "10",
        color: { ky: "көк", ru: "синий", en: "blue" },
        desc: {
            ky: "Илгич цилиндр мүшөк. Кызыл жасалга жана көк корпуста ак логотип.",
            ru: "Подвесной цилиндрический мешок. Красная отделка и белый логотип на синем корпусе.",
            en: "Hanging cylindrical bag. Red trim and a white logo on a blue body.",
        },
    },
    {
        n: "05",
        price: "1000",
        height: "60",
        weight: "10",
        color: { ky: "кызыл", ru: "красный", en: "red" },
        desc: {
            ky: "Илгич цилиндр мүшөк. Жыйнама кырлуу кызыл үстү, көк тилке жана сары логотип.",
            ru: "Подвесной цилиндрический мешок. Красный верх со сборкой по краю, синяя полоса и жёлтый логотип.",
            en: "Hanging cylindrical bag. A gathered red top, a blue band and a yellow logo.",
        },
    },
    {
        n: "06",
        price: "2000",
        height: "80",
        weight: "20",
        color: { ky: "көк", ru: "синий", en: "blue" },
        desc: {
            ky: "Илгич цилиндр мүшөк. Жогорку кырында кара курлар, кызыл жасалга жана сары логотип.",
            ru: "Подвесной цилиндрический мешок. Чёрные ремни у верхнего края, красная отделка и жёлтый логотип.",
            en: "Hanging cylindrical bag. Black straps at the top edge, red trim and a yellow logo.",
        },
    },
    {
        n: "07",
        price: "3000",
        height: "100",
        weight: "33",
        color: { ky: "кызыл", ru: "красный", en: "red" },
        desc: {
            ky: "Илгич цилиндр мүшөк. Бекитмеде кең көк лента жана кызыл фондо сары логотип.",
            ru: "Подвесной цилиндрический мешок. Широкая синяя лента у крепления и жёлтый логотип на красном фоне.",
            en: "Hanging cylindrical bag. A wide blue band at the mount and a yellow logo on a red background.",
        },
    },
    {
        n: "08",
        price: "4000",
        height: "120",
        weight: "45",
        color: { ky: "кызыл", ru: "красный", en: "red" },
        desc: {
            ky: "Илгич цилиндр мүшөк. Үстүндө жана астында көк кыр. Сары логотипдин астында вертикалдуу EVERLAST жазуусу бар.",
            ru: "Подвесной цилиндрический мешок. Синяя окантовка сверху и снизу. Под жёлтым логотипом расположена вертикальная надпись EVERLAST.",
            en: "Hanging cylindrical bag. Blue trim at the top and bottom. A vertical EVERLAST wordmark sits under the yellow logo.",
        },
    },
    {
        n: "09",
        price: "5000",
        height: "130",
        weight: "52",
        color: { ky: "көк", ru: "синий", en: "blue" },
        desc: {
            ky: "Илгич цилиндр мүшөк. Бекитмеде кызыл тилке. Көк фондо сары жылан эмблемасы жана VENUM жазуусу көрүнөт.",
            ru: "Подвесной цилиндрический мешок. Красная полоса у крепления. На синем фоне выделяются жёлтая эмблема змеи и надпись VENUM.",
            en: "Hanging cylindrical bag. A red band at the mount. A yellow snake emblem and the VENUM wordmark stand out on the blue background.",
        },
    },
    {
        n: "10",
        price: "6500",
        height: "150",
        weight: "70",
        color: { ky: "кызыл", ru: "красный", en: "red" },
        desc: {
            ky: "Илгич цилиндр мүшөк. Жогорку кырында кең көк лента. Кызыл корпус боюнда чоң кара EVERLAST жазуусу өтөт.",
            ru: "Подвесной цилиндрический мешок. Широкая синяя лента у верхнего края. Вдоль красного корпуса проходит крупная чёрная надпись EVERLAST.",
            en: "Hanging cylindrical bag. A wide blue band at the top edge. A large black EVERLAST wordmark runs along the red body.",
        },
    },
];

const sporticBoxingBagProducts = (startId: number, lang: Lang) =>
    sporticBoxingBagItems.map((item, index) => {
        const base = `/catalog/fitnes/grusha/sportic-${item.n}`;
        const photos = [`${base}-1.jpg`, `${base}-2.jpg`, `${base}-3.jpg`];
        const priceLabel = item.price.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
        const specs = {
            ky: `Бийиктиги — ${item.height} см. Салмагы — ${item.weight} кг.\n\nБаасы — ${priceLabel} сом.`,
            ru: `Высота — ${item.height} см. Вес — ${item.weight} кг.\n\nЦена — ${priceLabel} сом.`,
            en: `Height — ${item.height} cm. Weight — ${item.weight} kg.\n\nPrice — ${priceLabel} som.`,
        };
        return {
            id: startId + index,
            title: {
                ky: `Бокс грушасы Sportic KGZ №${item.n}`,
                ru: `Боксёрский мешок Sportic KGZ №${item.n}`,
                en: `Sportic KGZ boxing bag No. ${item.n}`,
            }[lang],
            price: item.price,
            sizes: ["Standard"],
            photo: photos[0],
            hoverPhoto: photos[1],
            gallery: photos,
            category: "Фитнес, Домашний спорт",
            subCategory: "GYM",
            group: "sportic-hanging-bags",
            colorName: item.color[lang],
            description: `${item.desc[lang]}\n\n${specs[lang]}`,
            photoFit: "contain" as const,
            openModal: true,
            photoSides: true,
        };
    });

const sporticBagItems: {
    code: string;
    brand: "Nike" | "Mix";
    price: string;
    titles: Record<Lang, string>;
    color: Record<Lang, string>;
    desc: Record<Lang, string>;
    details: Record<Lang, string>;
}[] = [
    {
        code: "BP-01",
        brand: "Nike",
        price: "2500",
        titles: {
            ky: "Nike Elite рюкзагы — кара, көк-кызгылт логотип менен",
            ru: "Рюкзак Nike Elite — чёрный с сине-розовым логотипом",
            en: "Nike Elite backpack — black with blue-pink logo",
        },
        color: { ky: "кара, көк-кызгылт логотип", ru: "чёрный с сине-розовым логотипом", en: "black with blue-pink logo" },
        desc: {
            ky: "Кара фондо градиент логотип жана вертикалдуу ELITE жазуусу көрүнөт. Алдыңкы чөнтөктө молния менен ачкыч жана майда буюмдарды кармоого ыңгайлуу.",
            ru: "На чёрном фоне выделяются градиентный логотип и вертикальная надпись ELITE. В переднем кармане на молнии удобно держать ключи и другие мелочи.",
            en: "A gradient logo and a vertical ELITE wordmark stand out on the black background. The zipped front pocket is handy for keys and small items.",
        },
        details: {
            ky: "Алдыңкы чөнтөк молния менен, ачык каптал чөнтөктөр",
            ru: "Передний карман на молнии, открытые боковые карманы",
            en: "Zipped front pocket, open side pockets",
        },
    },
    {
        code: "BP-02",
        brand: "Nike",
        price: "1500",
        titles: {
            ky: "Nike спорт сумкасы — кара, ак логотип менен",
            ru: "Спортивная сумка Nike — чёрный с белым логотипом",
            en: "Nike sports bag — black with white logo",
        },
        color: { ky: "кара, ак логотип", ru: "чёрный с белым логотипом", en: "black with white logo" },
        desc: {
            ky: "Кең үстүнкү кириши бар спорт сумка. Эки кыска туткадан же ийинге узун кур менен көтөрүүгө болот.",
            ru: "Спортивная сумка с широким верхним входом. Её можно нести за две короткие ручки или на плече с помощью длинного ремня с накладкой.",
            en: "A sports bag with a wide top opening. Carry it by the two short handles or on the shoulder with the padded long strap.",
        },
        details: {
            ky: "Эки тутка, ийин кур, молния менен жабылуу",
            ru: "Две ручки, плечевой ремень с накладкой, застёжка на молнии",
            en: "Two handles, padded shoulder strap, zip closure",
        },
    },
    {
        code: "BP-03",
        brand: "Nike",
        price: "2500",
        titles: {
            ky: "Nike Elite рюкзагы — кызгылт, кызгылт көк принт менен",
            ru: "Рюкзак Nike Elite — розовый с фиолетовым принтом",
            en: "Nike Elite backpack — pink with purple print",
        },
        color: { ky: "кызгылт, кызгылт көк принт", ru: "розовый с фиолетовым принтом", en: "pink with purple print" },
        desc: {
            ky: "Контраст принт алдыңкы чөнтөктө да уланат. Кара жасалга форманы баса белгилейт, ак логотип жаркыраган фондо көрүнөт.",
            ru: "Контрастный принт продолжается на переднем кармане. Чёрная отделка подчёркивает форму рюкзака, а белый логотип выделяется на ярком фоне.",
            en: "The contrast print continues onto the front pocket. Black trim picks out the shape, and the white logo stands out on the bright background.",
        },
        details: {
            ky: "Алдыңкы чөнтөк молния менен, каптал чөнтөктөр, кара түп",
            ru: "Передний карман на молнии, боковые карманы, чёрное основание",
            en: "Zipped front pocket, side pockets, black base",
        },
    },
    {
        code: "BP-04",
        brand: "Nike",
        price: "2500",
        titles: {
            ky: "Nike Elite рюкзагы — кара, сары логотип менен",
            ru: "Рюкзак Nike Elite — чёрный с жёлтым логотипом",
            en: "Nike Elite backpack — black with yellow logo",
        },
        color: { ky: "кара, сары логотип", ru: "чёрный с жёлтым логотипом", en: "black with yellow logo" },
        desc: {
            ky: "Бир түстүү кара рюкзак, сары логотип жана ELITE контур жазуусу менен. Бегуноктогу илмек менен алдыңкы чөнтөктү оңой ачууга болот.",
            ru: "Однотонный чёрный рюкзак с жёлтым логотипом и контурной надписью ELITE. За петлю на бегунке удобно открывать передний карман.",
            en: "A solid black backpack with a yellow logo and an outlined ELITE wordmark. The zipper pull loop makes the front pocket easy to open.",
        },
        details: {
            ky: "Каптал чөнтөктөр, алдыңкы чөнтөк, бегунок илмектери",
            ru: "Боковые карманы, передний карман, петли на бегунках",
            en: "Side pockets, front pocket, zipper-pull loops",
        },
    },
    {
        code: "BP-05",
        brand: "Nike",
        price: "2500",
        titles: {
            ky: "Nike Elite рюкзагы — көгүлтүр, кара жасалга менен",
            ru: "Рюкзак Nike Elite — бирюзовый с чёрной отделкой",
            en: "Nike Elite backpack — teal with black trim",
        },
        color: { ky: "көгүлтүр, кара жасалга", ru: "бирюзовый с чёрной отделкой", en: "teal with black trim" },
        desc: {
            ky: "Көгүлтүр рюкзак контраст түп менен. Капталдарында ачык чөнтөктөр, алдында чоң ELITE жазуусу бар өзүнчө чөнтөк бар.",
            ru: "Бирюзовый рюкзак с контрастным основанием. По бокам расположены открытые карманы, спереди — отдельный карман с крупной надписью ELITE.",
            en: "A teal backpack with a contrasting base. Open pockets sit on the sides, and a separate front pocket carries a large ELITE wordmark.",
        },
        details: {
            ky: "Кара түп, каптал чөнтөктөр, молния илмектери",
            ru: "Чёрное основание, боковые карманы, петли на молниях",
            en: "Black base, side pockets, zipper loops",
        },
    },
    {
        code: "BP-06",
        brand: "Nike",
        price: "2500",
        titles: {
            ky: "Nike Elite рюкзагы — ак, алтын логотип менен",
            ru: "Рюкзак Nike Elite — белый с золотистым логотипом",
            en: "Nike Elite backpack — white with gold logo",
        },
        color: { ky: "ак, алтын логотип", ru: "белый с золотистым логотипом", en: "white with gold logo" },
        desc: {
            ky: "Ак корпус алтын графика жана кара түп менен толукталат. Майда буюмдарды негизги бөлүктү ачпай алдыңкы чөнтөккө салууга болот.",
            ru: "Белый корпус дополнен золотистой графикой и чёрным основанием. Небольшие вещи можно убрать в передний карман, чтобы не открывать основное отделение.",
            en: "The white body is finished with gold graphics and a black base. Small items can go in the front pocket without opening the main compartment.",
        },
        details: {
            ky: "Алдыңкы чөнтөк молния менен, каптал чөнтөктөр, кара түп",
            ru: "Передний карман на молнии, боковые карманы, чёрное основание",
            en: "Zipped front pocket, side pockets, black base",
        },
    },
    {
        code: "BP-07",
        brand: "Mix",
        price: "1500",
        titles: {
            ky: "RUDIS Wrestling рюкзагы — кочкул көк, кызгылт сары молниялар менен",
            ru: "Рюкзак RUDIS Wrestling — тёмно-синий с оранжевыми молниями",
            en: "RUDIS Wrestling backpack — navy with orange zips",
        },
        color: { ky: "кочкул көк, кызгылт сары молниялар", ru: "тёмно-синий с оранжевыми молниями", en: "navy with orange zips" },
        desc: {
            ky: "Кең үстүнкү капкагы жана контраст молниялары бар рюкзак. Алдыңкы жана каптал чөнтөктөр спорт аксессуарларын бөлүп салууга жардам берет.",
            ru: "Рюкзак с широкой верхней крышкой и контрастными молниями. Передний и боковые карманы помогают разложить спортивные аксессуары по отдельности.",
            en: "A backpack with a wide top lid and contrast zips. Front and side pockets help keep sports accessories separate.",
        },
        details: {
            ky: "Үстүнкү тутка накладка менен, капкактагы чөнтөк, каптал чөнтөктөр молния менен",
            ru: "Верхняя ручка с накладкой, карман на крышке, боковые карманы на молниях",
            en: "Padded top handle, lid pocket, zipped side pockets",
        },
    },
    {
        code: "BP-08",
        brand: "Mix",
        price: "1500",
        titles: {
            ky: "RUDIS Wrestling рюкзагы — кара, ак молниялар менен",
            ru: "Рюкзак RUDIS Wrestling — чёрный с белыми молниями",
            en: "RUDIS Wrestling backpack — black with white zips",
        },
        color: { ky: "кара, ак молниялар", ru: "чёрный с белыми молниями", en: "black with white zips" },
        desc: {
            ky: "Ак молниялар чөнтөктөрдүн контурун баса белгилейт. Негизги бөлүк үстүнөн ачылат, капкакта майда буюмдар үчүн өзүнчө чөнтөк бар.",
            ru: "Белые молнии подчёркивают контуры карманов. Основное отделение открывается сверху, а на крышке есть отдельный карман для мелочей.",
            en: "White zips pick out the pocket outlines. The main compartment opens from the top, and the lid has a separate pocket for small items.",
        },
        details: {
            ky: "Үстүнкү тутка накладка менен, кош бегунок, алдыңкы жана каптал чөнтөктөр",
            ru: "Верхняя ручка с накладкой, двойной бегунок, передний и боковые карманы",
            en: "Padded top handle, dual zipper pulls, front and side pockets",
        },
    },
    {
        code: "BP-09",
        brand: "Mix",
        price: "2000",
        titles: {
            ky: "KELME рюкзагы — кара",
            ru: "Рюкзак KELME — чёрный",
            en: "KELME backpack — black",
        },
        color: { ky: "кара", ru: "чёрный", en: "black" },
        desc: {
            ky: "Вертикалдуу KELME жазуусу бар кара рюкзак. Горизонталдуу молния төмөнкү бөлүктү негизгиден өзүнчө ачууга мүмкүнчүлүк берет.",
            ru: "Чёрный рюкзак с вертикальной надписью KELME. Горизонтальная молния отделяет нижнюю секцию, которую можно открыть независимо от основной.",
            en: "A black backpack with a vertical KELME wordmark. A horizontal zip separates the lower section so it can be opened on its own.",
        },
        details: {
            ky: "Төмөнкү бөлүк молния менен, үстүнкү тутка, ийин курлар",
            ru: "Нижняя секция на молнии, верхняя ручка, плечевые лямки",
            en: "Zipped lower section, top handle, shoulder straps",
        },
    },
    {
        code: "BP-10",
        brand: "Nike",
        price: "2500",
        titles: {
            ky: "Nike Elite рюкзагы — графит, боз принт менен",
            ru: "Рюкзак Nike Elite — графитовый с серым принтом",
            en: "Nike Elite backpack — graphite with grey print",
        },
        color: { ky: "графит, боз принт", ru: "графитовый с серым принтом", en: "graphite with grey print" },
        desc: {
            ky: "Бурчтуу боз рисунок корпус менен алдыңкы чөнтөктү каптайт. Ак логотип жана ELITE контур жазуусу графит түстү толуктайт.",
            ru: "Угловатый серый рисунок покрывает корпус и передний карман. Белый логотип и контурная надпись ELITE дополняют графитовую расцветку.",
            en: "An angular grey pattern covers the body and front pocket. A white logo and outlined ELITE wordmark finish the graphite colourway.",
        },
        details: {
            ky: "Алдыңкы чөнтөк молния менен, каптал чөнтөктөр, караңгы түп",
            ru: "Передний карман на молнии, боковые карманы, тёмное основание",
            en: "Zipped front pocket, side pockets, dark base",
        },
    },
    {
        code: "BP-11",
        brand: "Mix",
        price: "2000",
        titles: {
            ky: "KELME рюкзагы — бордо кара менен",
            ru: "Рюкзак KELME — бордовый с чёрным",
            en: "KELME backpack — burgundy with black",
        },
        color: { ky: "бордо кара менен", ru: "бордовый с чёрным", en: "burgundy with black" },
        desc: {
            ky: "Бордо рюкзак кара төмөнкү бөлүк менен. Астынан өзүнчө кирүү негизги бөлүктү аралаштырбай экипировканын бир бөлүгүн алууга мүмкүнчүлүк берет.",
            ru: "Бордовый рюкзак с чёрной нижней секцией. Отдельный вход снизу позволяет достать часть экипировки, не перебирая содержимое основного отделения.",
            en: "A burgundy backpack with a black lower section. A separate bottom opening lets you take out kit without rummaging through the main compartment.",
        },
        details: {
            ky: "Төмөнкү бөлүк молния менен, кара курлар, үстүнкү тутка",
            ru: "Нижняя секция на молнии, чёрные лямки, верхняя ручка",
            en: "Zipped lower section, black straps, top handle",
        },
    },
    {
        code: "BP-12",
        brand: "Mix",
        price: "2000",
        titles: {
            ky: "KELME рюкзагы — көк-жашыл кочкул көк менен",
            ru: "Рюкзак KELME — сине-зелёный с тёмно-синим",
            en: "KELME backpack — teal with navy",
        },
        color: { ky: "көк-жашыл кочкул көк менен", ru: "сине-зелёный с тёмно-синим", en: "teal with navy" },
        desc: {
            ky: "Көк-жашыл корпус кочкул көк түп менен айкалышат. Төмөнкү бөлүктө тор кыстарма жана ак лапа эмблемасы бар.",
            ru: "Сине-зелёный корпус сочетается с тёмно-синим основанием. На нижней секции есть сетчатая вставка и белая эмблема с лапой.",
            en: "A teal body pairs with a navy base. The lower section has a mesh insert and a white paw emblem.",
        },
        details: {
            ky: "Төмөнкү бөлүк молния менен, тор кыстарма, үстүнкү тутка",
            ru: "Нижняя секция на молнии, сетчатая вставка, верхняя ручка",
            en: "Zipped lower section, mesh insert, top handle",
        },
    },
    {
        code: "BP-13",
        brand: "Nike",
        price: "1500",
        titles: {
            ky: "Nike рюкзагы — кара, вертикалдуу nike жазуусу менен",
            ru: "Рюкзак Nike — чёрный с вертикальной надписью nike",
            en: "Nike backpack — black with vertical nike wordmark",
        },
        color: { ky: "кара, вертикалдуу NIKE жазуусу", ru: "чёрный с вертикальной надписью NIKE", en: "black with vertical NIKE wordmark" },
        desc: {
            ky: "Кара рюкзак, контур NIKE жазуусу жана төмөнкү бөлүктө ак логотип. Каптал тор чөнтөктөрдө бөтөлкө жана майда буюмдарды кармоого ыңгайлуу.",
            ru: "Чёрный рюкзак с контурной надписью NIKE и белым логотипом на нижнем отделении. В боковых сетчатых карманах удобно держать бутылку и мелочи.",
            en: "A black backpack with an outlined NIKE wordmark and a white logo on the lower compartment. The mesh side pockets are handy for a bottle and small items.",
        },
        details: {
            ky: "Каптал тор чөнтөктөр, төмөнкү бөлүк молния менен, үстүнкү илмек",
            ru: "Боковые сетчатые карманы, нижнее отделение на молнии, верхняя петля",
            en: "Mesh side pockets, zipped lower compartment, top loop",
        },
    },
    {
        code: "BP-14",
        brand: "Nike",
        price: "3000",
        titles: {
            ky: "Nike рюкзагы — кочкул көк, ак кыстарма менен",
            ru: "Рюкзак Nike — тёмно-синий с белой вставкой",
            en: "Nike backpack — navy with white insert",
        },
        color: { ky: "кочкул көк, ак кыстарма", ru: "тёмно-синий с белой вставкой", en: "navy with white insert" },
        desc: {
            ky: "Кочкул көк рюкзак кең ак кыстарма жана контур логотип менен. Астынан горизонталдуу молния өтөт, капталда ачык чөнтөк бар.",
            ru: "Тёмно-синий рюкзак с широкой белой вставкой и контурным логотипом. Внизу проходит горизонтальная молния, сбоку расположен открытый карман.",
            en: "A navy backpack with a wide white insert and an outlined logo. A horizontal zip runs along the bottom, with an open pocket on the side.",
        },
        details: {
            ky: "Каптал чөнтөк, төмөнкү молния, ийин курлар",
            ru: "Боковой карман, нижняя молния, плечевые лямки",
            en: "Side pocket, bottom zip, shoulder straps",
        },
    },
    {
        code: "BP-15",
        brand: "Mix",
        price: "2000",
        titles: {
            ky: "KELME рюкзагы — көк кызгылт сары менен",
            ru: "Рюкзак KELME — синий с оранжевым",
            en: "KELME backpack — blue with orange",
        },
        color: { ky: "көк кызгылт сары менен", ru: "синий с оранжевым", en: "blue with orange" },
        desc: {
            ky: "Жаркыраган көк рюкзак кызгылт сары төмөнкү бөлүк менен. Тор кыстарма алдыда, ак KELME жазуусу негизги бөлүк боюнда өтөт.",
            ru: "Ярко-синий рюкзак с оранжевой нижней секцией. Сетчатая вставка расположена спереди, а белая надпись KELME идёт вдоль основного отделения.",
            en: "A bright-blue backpack with an orange lower section. A mesh insert sits on the front, and a white KELME wordmark runs along the main compartment.",
        },
        details: {
            ky: "Төмөнкү бөлүк молния менен, тор кыстарма, үстүнкү тутка",
            ru: "Нижняя секция на молнии, сетчатая вставка, верхняя ручка",
            en: "Zipped lower section, mesh insert, top handle",
        },
    },
    {
        code: "BP-16",
        brand: "Nike",
        price: "3000",
        titles: {
            ky: "Nike Elite рюкзагы — кара, ак кыстарма жана алтын деталдар менен",
            ru: "Рюкзак Nike Elite — чёрный с белой вставкой и золотистыми деталями",
            en: "Nike Elite backpack — black with white insert and gold details",
        },
        color: { ky: "кара, ак кыстарма жана алтын деталдар", ru: "чёрный с белой вставкой и золотистыми деталями", en: "black with white insert and gold details" },
        desc: {
            ky: "Алтын ELITE жазуусу ак вертикалдуу кыстармада жайгашкан. Төмөнкү молния рюкзактын түбү боюнда өтөт.",
            ru: "Золотистая надпись ELITE расположена на белой вертикальной вставке. Нижняя молния проходит вдоль основания рюкзака.",
            en: "A gold ELITE wordmark sits on the white vertical insert. The bottom zip runs along the base of the backpack.",
        },
        details: {
            ky: "Каптал чөнтөк, төмөнкү молния, контур логотип",
            ru: "Боковой карман, нижняя молния, контурный логотип",
            en: "Side pocket, bottom zip, outlined logo",
        },
    },
    {
        code: "BP-17",
        brand: "Nike",
        price: "1500",
        titles: {
            ky: "Nike рюкзагы — боз, вертикалдуу nike жазуусу менен",
            ru: "Рюкзак Nike — серый с вертикальной надписью nike",
            en: "Nike backpack — grey with vertical nike wordmark",
        },
        color: { ky: "боз, вертикалдуу NIKE жазуусу", ru: "серый с вертикальной надписью NIKE", en: "grey with vertical NIKE wordmark" },
        desc: {
            ky: "Боз рюкзак кара тор каптал чөнтөктөр менен. Төмөнкү бөлүктүн эки бегуногу бар өз кириши бар, буюмдарга тез жетүү үчүн.",
            ru: "Серый рюкзак с чёрными боковыми карманами из сетки. У нижней секции свой вход с двумя бегунками для быстрого доступа к вещам.",
            en: "A grey backpack with black mesh side pockets. The lower section has its own dual-zip opening for quick access.",
        },
        details: {
            ky: "Төмөнкү бөлүк молния менен, тор чөнтөктөр, үстүнкү илмек",
            ru: "Нижняя секция на молнии, сетчатые карманы, верхняя петля",
            en: "Zipped lower section, mesh pockets, top loop",
        },
    },
    {
        code: "BP-18",
        brand: "Nike",
        price: "1500",
        titles: {
            ky: "Nike рюкзагы — кочкул көк, вертикалдуу nike жазуусу менен",
            ru: "Рюкзак Nike — тёмно-синий с вертикальной надписью nike",
            en: "Nike backpack — navy with vertical nike wordmark",
        },
        color: { ky: "кочкул көк, вертикалдуу NIKE жазуусу", ru: "тёмно-синий с вертикальной надписью NIKE", en: "navy with vertical NIKE wordmark" },
        desc: {
            ky: "Кочкул көк рюкзак ак графика менен. Негизги бөлүк үстүнөн ачылат, төмөнкү бөлүк жана тор чөнтөктөр аксессуарларды өзүнчө кармоого мүмкүнчүлүк берет.",
            ru: "Тёмно-синий рюкзак с белой графикой. Основное отделение открывается сверху, а нижняя секция и сетчатые карманы позволяют хранить аксессуары отдельно.",
            en: "A navy backpack with white graphics. The main compartment opens from the top, while the lower section and mesh pockets keep accessories separate.",
        },
        details: {
            ky: "Төмөнкү бөлүк эки бегунок менен, тор чөнтөктөр, үстүнкү илмек",
            ru: "Нижнее отделение с двумя бегунками, сетчатые карманы, верхняя петля",
            en: "Lower compartment with dual zipper pulls, mesh pockets, top loop",
        },
    },
];

const sporticBagProducts = (startId: number, lang: Lang) =>
    sporticBagItems.map((item, index) => {
        const photos = [1, 2, 3].map((n) => `/catalog/rugzak/sportic/${item.code}-${n}.jpg`);
        const priceLabel = item.price.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
        return {
            id: startId + index,
            title: item.titles[lang],
            price: item.price,
            sizes: ["Standard"],
            photo: photos[0],
            hoverPhoto: photos[1],
            gallery: photos,
            category: "Рюкзаки",
            subCategory: item.brand,
            group: item.brand === "Nike" ? "sportic-bags-nike" : "sportic-bags-mix",
            colorName: item.color[lang],
            description: `${item.desc[lang]}\n\n${item.details[lang]}\n\n${
                { ky: `Баасы — ${priceLabel} сом.`, ru: `Цена — ${priceLabel} сом.`, en: `Price — ${priceLabel} som.` }[lang]
            }`,
            photoFit: "contain" as const,
            openModal: true,
            photoSides: true,
        };
    });

const taekwondoFormaFront = "catalog/tecvando,karate/forma/08e996bc-d38e-4687-b713-39f248a92cbc.jpg";
const taekwondoFormaBack = "catalog/tecvando,karate/forma/81a6a3ea-c1ce-4270-94ad-687d3f8304f2.jpg";

const wrestlingSingletSizes = ["3XS", "2XS", "XS", "S", "M", "L", "XL", "2XL"];

const wrestlingSingletItems: {
    file: string;
    hover: string;
    titles: Record<Lang, string>;
}[] = [
    {
        file: "catalog/mma/borba/shark-red-front.png",
        hover: "catalog/mma/borba/shark-red-back.png",
        titles: {
            ky: "Күрөш формасы (кызыл, акула)",
            ru: "Трико борцовское (красное, акула)",
            en: "Wrestling singlet (red, shark)",
        },
    },
    {
        file: "catalog/mma/borba/shark-blue-front.png",
        hover: "catalog/mma/borba/shark-blue-back.png",
        titles: {
            ky: "Күрөш формасы (көк, акула)",
            ru: "Трико борцовское (синее, акула)",
            en: "Wrestling singlet (blue, shark)",
        },
    },
    {
        file: "catalog/mma/borba/kg-blue-front.png",
        hover: "catalog/mma/borba/kg-blue-back.png",
        titles: {
            ky: "Күрөш формасы KYRGYZSTAN (көк)",
            ru: "Трико борцовское KYRGYZSTAN (синее)",
            en: "Wrestling singlet KYRGYZSTAN (blue)",
        },
    },
    {
        file: "catalog/mma/borba/kg-red-front.png",
        hover: "catalog/mma/borba/kg-red-back.png",
        titles: {
            ky: "Күрөш формасы KYRGYZSTAN (кызыл)",
            ru: "Трико борцовское KYRGYZSTAN (красное)",
            en: "Wrestling singlet KYRGYZSTAN (red)",
        },
    },
    {
        file: "catalog/mma/borba/republic-navy-front.png",
        hover: "catalog/mma/borba/republic-navy-back.png",
        titles: {
            ky: "Күрөш формасы KYRGYZ REPUBLIC (көк)",
            ru: "Трико борцовское KYRGYZ REPUBLIC (синее)",
            en: "Wrestling singlet KYRGYZ REPUBLIC (navy)",
        },
    },
    {
        file: "catalog/mma/borba/republic-burgundy-front.png",
        hover: "catalog/mma/borba/republic-burgundy-back.png",
        titles: {
            ky: "Күрөш формасы KYRGYZ REPUBLIC (кызыл)",
            ru: "Трико борцовское KYRGYZ REPUBLIC (бордовое)",
            en: "Wrestling singlet KYRGYZ REPUBLIC (burgundy)",
        },
    },
    {
        file: "catalog/mma/borba/geo-orange-front.png",
        hover: "catalog/mma/borba/geo-orange-back.png",
        titles: {
            ky: "Күрөш формасы (кызыл-сары)",
            ru: "Трико борцовское (красно-оранжевое)",
            en: "Wrestling singlet (red-orange)",
        },
    },
];

const wrestlingSingletProducts = (startId: number, lang: Lang) =>
    wrestlingSingletItems.map((item, index) => ({
        id: startId + index,
        title: item.titles[lang],
        price: "1000",
        sizes: wrestlingSingletSizes,
        photo: encodePhoto(item.file),
        hoverPhoto: encodePhoto(item.hover),
        category: "Бокс, ММА, Борьба",
        subCategory: "Борьба",
        photoFit: "contain" as const,
        openModal: true,
    }));

const flatBandTargets: { category: string; subCategory: string }[] = [
    { category: "Футбол", subCategory: "Аксессуары" },
    { category: "Тхэквондо, Дзюдо", subCategory: "Аксессуары" },
    { category: "Волейбол", subCategory: "Аксессуары" },
    { category: "Фитнес, Домашний спорт", subCategory: "Аксессуары" },
];

const flatBandColors: {
    file: string;
    gallery?: string[];
    titles: Record<Lang, string>;
}[] = [
    {
        file: "catalog/acsessuar/zhgut/green-rolled.png",
        gallery: [
            "catalog/acsessuar/zhgut/green-rolled.png",
            "catalog/acsessuar/zhgut/green-spread.png",
        ],
        titles: {
            ky: "Жалпак жгут (жашыл)",
            ru: "Жгут плоский (зелёный)",
            en: "Flat band (green)",
        },
    },
    {
        file: "catalog/acsessuar/zhgut/blue-rolled.png",
        titles: {
            ky: "Жалпак жгут (көк)",
            ru: "Жгут плоский (синий)",
            en: "Flat band (blue)",
        },
    },
    {
        file: "catalog/acsessuar/zhgut/red-rolled.png",
        gallery: [
            "catalog/acsessuar/zhgut/red-rolled.png",
            "catalog/acsessuar/zhgut/red-spread.png",
        ],
        titles: {
            ky: "Жалпак жгут (кызыл)",
            ru: "Жгут плоский (красный)",
            en: "Flat band (red)",
        },
    },
];

const flatBandLengths = [
    { label: { ky: "2.5 м", ru: "2.5 м", en: "2.5 m" }, price: "500" },
    { label: { ky: "5 м", ru: "5 м", en: "5 m" }, price: "750" },
];

const flatBandProducts = (startId: number, lang: Lang) => {
    const products: {
        id: number;
        title: string;
        price: string;
        priceBySize: Record<string, string>;
        sizes: string[];
        photo: string;
        hoverPhoto: string;
        gallery?: string[];
        category: string;
        subCategory: string;
        photoFit: "contain";
        openModal: boolean;
    }[] = [];
    let id = startId;
    for (const target of flatBandTargets) {
        for (const color of flatBandColors) {
            const photo = encodePhoto(color.file);
            const gallery = color.gallery?.map(encodePhoto);
            const sizes = flatBandLengths.map((length) => length.label[lang]);
            const priceBySize = Object.fromEntries(
                flatBandLengths.map((length) => [length.label[lang], length.price])
            );
            products.push({
                id: id++,
                title: color.titles[lang],
                price: flatBandLengths[0].price,
                priceBySize,
                sizes,
                photo,
                hoverPhoto: photo,
                ...(gallery && gallery.length > 1 ? { gallery } : {}),
                category: target.category,
                subCategory: target.subCategory,
                photoFit: "contain",
                openModal: true,
            });
        }
    }
    return products;
};

const taekwondoFormaProduct = (id: number, subCategory: string, lang: Lang) => {
    const photo = encodePhoto(taekwondoFormaFront);
    const hoverPhoto = encodePhoto(taekwondoFormaBack);
    return {
        id,
        title: {
            ky: "Тхэквондо формасы (ITF)",
            ru: "Форма тхэквондо (ITF)",
            en: "ITF taekwondo uniform",
        }[lang],
        price: "1200",
        sizes: ["S", "M", "L", "XL", "2XL"],
        photo,
        hoverPhoto,
        category: "Тхэквондо, Дзюдо",
        subCategory,
        photoFit: "contain" as const,
        openModal: true,
    };
};

const boxingHelmets = [
    {
        file: "catalog/mma/shlem/shlem-hsif.jpg",
        titles: {
            ky: "Бокс шлеми (профессионалдык)",
            ru: "Шлем боксерский (профессиональный)",
            en: "Professional boxing helmet",
        },
    },
    {
        file: "catalog/mma/shlem/shlem-everlast-black.jpg",
        titles: {
            ky: "Everlast шлем (кара, мелдеш)",
            ru: "Шлем боксерский Everlast (соревновательный)",
            en: "Everlast boxing helmet (competition)",
        },
    },
    {
        file: "catalog/mma/shlem/shlem-everlast-blue.jpg",
        titles: {
            ky: "Everlast шлем (көк)",
            ru: "Шлем боксерский Everlast (синий)",
            en: "Everlast boxing helmet (blue)",
        },
    },
    {
        file: "catalog/mma/shlem/shlem-everlast-red.jpg",
        titles: {
            ky: "Everlast шлем (кызыл)",
            ru: "Шлем боксерский Everlast (красный)",
            en: "Everlast boxing helmet (red)",
        },
    },
    {
        file: "catalog/mma/shlem/shlem-sparring.jpg",
        titles: {
            ky: "Спарринг шлеми (жабык бет)",
            ru: "Шлем для спарринга (закрытый)",
            en: "Sparring helmet (closed face)",
        },
    },
];

const everlastHelmetTitles: Record<Lang, string> = {
    ky: "EVERLAST шлем (тай бокс, бокс, ММА, кикбокс)",
    ru: "Шлем EVERLAST для тайского бокса, бокса, ММА, кикбокса",
    en: "EVERLAST helmet for Muay Thai, boxing, MMA, kickboxing",
};
const daedoHelmetTitles: Record<Lang, string> = {
    ky: "DAEDO шлем тхэквондо ITF, GTF, WTF",
    ru: "Шлем DAEDO для тхэквондо ITF, GTF, WTF",
    en: "DAEDO taekwondo helmet ITF, GTF, WTF",
};
const hsifHelmetTitles: Record<Lang, string> = {
    ky: "HSIF шлем, өлчөмү M–L",
    ru: "Шлем HSIF, размер M–L",
    en: "HSIF helmet, size M–L",
};

const combatHelmetItems: {
    file: string;
    titles: Record<Lang, string>;
    price: string;
    sizes: string[];
}[] = [
    { file: "catalog/mma/shlem/shlem-hsif.jpg", titles: hsifHelmetTitles, price: "1900", sizes: ["M", "L"] },
    { file: "catalog/mma/perchatci.shlem/photo_5422388888740764753_y.jpg", titles: everlastHelmetTitles, price: "900", sizes: ["Standard"] },
    { file: "catalog/tecvando,karate/shlem.perchatci/photo_5422388888740764756_y.jpg", titles: daedoHelmetTitles, price: "1300", sizes: ["Standard"] },
];

const combatHelmetProducts = (startId: number, lang: Lang) =>
    combatHelmetItems.map((item, index) => {
        const photo = encodePhoto(item.file);
        return {
            id: startId + index,
            title: item.titles[lang],
            price: item.price,
            sizes: item.sizes,
            photo,
            hoverPhoto: photo,
            category: "Бокс, ММА, Борьба",
            subCategory: "ММА Перчатки",
            openModal: true,
            photoFit: "contain" as const,
        };
    });

const venumFutyProduct = (id: number, lang: Lang) => {
    const photo = encodePhoto("catalog/mma/perchatci.shlem/futy-kyzyl.jpg");
    const hoverPhoto = encodePhoto("catalog/mma/perchatci.shlem/futy-sary.png");
    return {
        id,
        title: {
            ky: "Футы кожаный",
            ru: "Футы кожаные",
            en: "Leather shin guards",
        }[lang],
        price: "1800",
        sizes: ["S", "M", "L", "XL"],
        photo,
        hoverPhoto,
        category: "Бокс, ММА, Борьба",
        subCategory: "ММА Перчатки",
        openModal: true,
        photoFit: "contain" as const,
    };
};

const taekwondoBeltProduct = (id: number, lang: Lang) => {
    const photo = encodePhoto("catalog/tecvando,karate/acsessuar/poyas-1.jpg");
    const hoverPhoto = encodePhoto("catalog/tecvando,karate/acsessuar/poyas-2.jpg");
    return {
        id,
        title: {
            ky: "Тхэквондо курлары",
            ru: "Пояса тхэквондо",
            en: "Taekwondo belts",
        }[lang],
        price: "250",
        sizes: ["170"],
        photo,
        hoverPhoto,
        category: "Тхэквондо, Дзюдо",
        subCategory: "Аксессуары",
        photoFit: "contain" as const,
    };
};

const mixBagPairs = [
    { file: "catalog/bag/26.png", hover: "catalog/bag/26.png" },
    { file: "catalog/bag/28.png", hover: "catalog/bag/28.png" },
];

const extraFootballDemBibItems: {
    color: string;
    titles: Record<Lang, string>;
    colorName: Record<Lang, string>;
    desc: Record<Lang, string>;
}[] = [
    {
        color: "orange",
        titles: {
            ky: "Манишка DEM (кызгылт сары)",
            ru: "Манишка DEM (оранжевая)",
            en: "DEM training bib (orange)",
        },
        colorName: { ky: "кызгылт сары", ru: "оранжевая", en: "orange" },
        desc: {
            ky: "Машыгууда команданы айырмалоо үчүн тор көздүү манишка. Кызгылт сары түс. Өлчөмдөрү M, XL, 3XL. Баасы — 350 сом.",
            ru: "Сетчатая манишка для тренировок. Оранжевый цвет. Размеры M, XL, 3XL. Цена — 350 сом.",
            en: "Mesh training bib. Orange. Sizes M, XL, 3XL. Price 350 som.",
        },
    },
    {
        color: "yellow",
        titles: {
            ky: "Манишка DEM (сары)",
            ru: "Манишка DEM (жёлтая)",
            en: "DEM training bib (yellow)",
        },
        colorName: { ky: "сары", ru: "жёлтая", en: "yellow" },
        desc: {
            ky: "Машыгууда команданы айырмалоо үчүн тор көздүү манишка. Сары түс. Өлчөмдөрү M, XL, 3XL. Баасы — 350 сом.",
            ru: "Сетчатая манишка для тренировок. Жёлтый цвет. Размеры M, XL, 3XL. Цена — 350 сом.",
            en: "Mesh training bib. Yellow. Sizes M, XL, 3XL. Price 350 som.",
        },
    },
    {
        color: "lime",
        titles: {
            ky: "Манишка DEM (салат)",
            ru: "Манишка DEM (салатовая)",
            en: "DEM training bib (lime)",
        },
        colorName: { ky: "салат", ru: "салатовая", en: "lime" },
        desc: {
            ky: "Машыгууда команданы айырмалоо үчүн тор көздүү манишка. Салат түс. Өлчөмдөрү M, XL, 3XL. Баасы — 350 сом.",
            ru: "Сетчатая манишка для тренировок. Салатовый цвет. Размеры M, XL, 3XL. Цена — 350 сом.",
            en: "Mesh training bib. Lime. Sizes M, XL, 3XL. Price 350 som.",
        },
    },
    {
        color: "red",
        titles: {
            ky: "Манишка DEM (кызыл)",
            ru: "Манишка DEM (красная)",
            en: "DEM training bib (red)",
        },
        colorName: { ky: "кызыл", ru: "красная", en: "red" },
        desc: {
            ky: "Машыгууда команданы айырмалоо үчүн тор көздүү манишка. Кызыл түс. Өлчөмдөрү M, XL, 3XL. Баасы — 350 сом.",
            ru: "Сетчатая манишка для тренировок. Красный цвет. Размеры M, XL, 3XL. Цена — 350 сом.",
            en: "Mesh training bib. Red. Sizes M, XL, 3XL. Price 350 som.",
        },
    },
    {
        color: "blue",
        titles: {
            ky: "Манишка DEM (көк)",
            ru: "Манишка DEM (синяя)",
            en: "DEM training bib (blue)",
        },
        colorName: { ky: "көк", ru: "синяя", en: "blue" },
        desc: {
            ky: "Машыгууда команданы айырмалоо үчүн тор көздүү манишка. Көк түс. Өлчөмдөрү M, XL, 3XL. Баасы — 350 сом.",
            ru: "Сетчатая манишка для тренировок. Синий цвет. Размеры M, XL, 3XL. Цена — 350 сом.",
            en: "Mesh training bib. Blue. Sizes M, XL, 3XL. Price 350 som.",
        },
    },
    {
        color: "white",
        titles: {
            ky: "Манишка DEM (ак)",
            ru: "Манишка DEM (белая)",
            en: "DEM training bib (white)",
        },
        colorName: { ky: "ак", ru: "белая", en: "white" },
        desc: {
            ky: "Машыгууда команданы айырмалоо үчүн тор көздүү манишка. Ак түс. Өлчөмдөрү M, XL, 3XL. Баасы — 350 сом.",
            ru: "Сетчатая манишка для тренировок. Белый цвет. Размеры M, XL, 3XL. Цена — 350 сом.",
            en: "Mesh training bib. White. Sizes M, XL, 3XL. Price 350 som.",
        },
    },
];

const extraFootballDemBibProducts = (startId: number, lang: Lang) =>
    extraFootballDemBibItems.map((item, index) => {
        const photos = [`/bib/${item.color}/v01.jpg`, `/bib/${item.color}/v02.jpg`];
        return {
            id: startId + index,
            title: item.titles[lang],
            price: "350",
            sizes: ["M", "XL", "3XL"],
            photo: photos[0],
            hoverPhoto: photos[1],
            gallery: photos,
            category: "Футбол",
            subCategory: "Аксессуары",
            group: "sportic-dem-bibs",
            colorName: item.colorName[lang],
            description: item.desc[lang],
            photoFit: "contain" as const,
            openModal: true,
            photoSides: true,
        };
    });

const extraFootballGoalkeeperKits = [
    "catalog/fudbol/forma/vratar1.png",
    "catalog/fudbol/forma/vratar2.png",
    "catalog/fudbol/forma/photo_5426881214078983184_y.jpg",
    "catalog/fudbol/forma/photo_5426881214078983185_y.jpg",
    "catalog/fudbol/forma/photo_5426881214078983186_y.jpg",
    "catalog/fudbol/forma/photo_5426881214078983187_y.jpg",
];

function buildExtraCatalog(lang: Lang) {
    return [
        ...sporticBoxingBagProducts(9600, lang),
        ...sporticBagProducts(9700, lang),
        ...mmaFormaProducts(8000, lang),
        ...mmaExtraGloveItems.map((item, index) => {
            const photo = encodePhoto(item.file);
            const enTitle = item.titles.en;
            const isRdx = enTitle.includes("RDX");
            const isMma = /MMA|IMMAF/i.test(enTitle);
            const isImmaf = /IMMAF/i.test(enTitle);
            return {
                id: 8100 + index,
                title: item.titles[lang],
                price: isImmaf ? "1300" : "2000",
                sizes: isRdx && !isMma ? ["10 oz", "12 oz"] : ["S", "M", "L", "XL", "2XL"],
                photo,
                hoverPhoto: photo,
                category: "Бокс, ММА, Борьба",
                subCategory: "ММА Перчатки",
                openModal: true,
                photoFit: "contain" as const,
            };
        }),
        venumFutyProduct(8112, lang),
        ...mmaAccessoryProducts(8200, lang),
        ...wrestlingSingletProducts(9300, lang),
        ...flatBandProducts(9500, lang),
        ...fromPricedNamedFiles(8300, mmaExtraTrek, "Бокс, ММА, Борьба", "Борьба", lang, ["36", "37", "38", "39", "40", "41", "42", "43"]),
        ...fromPricedNamedFiles(8400, volleyballAccessoryItems, "Волейбол", "Аксессуары", lang),
        ...fromFiles(8500, volleyballShoes, "Волейбол", "Обувь", {
            ky: "Волейбол кроссовкалары",
            ru: "Волейбольные кроссовки",
            en: "Volleyball sneakers",
        }, lang, "3500", ["40", "41", "42", "43", "44"]),
        ...volleyballShoeExtraProducts(9400, lang),
        ...fitnessGymProducts(8700, lang),
        ...fitnessGantelProducts(8800, lang),
        ...fitnessKovrikProducts(8850, lang),
        ...fitnessGrushaProducts(8900, lang),
        taekwondoFormaProduct(9000, "MMA", lang),
        taekwondoFormaProduct(9010, "Тхэквондо", lang),
        ...combatHelmetProducts(9020, lang),
        ...fromNamedFiles(9030, boxingHelmets, "Тхэквондо, Дзюдо", "Дзюдо", lang),
        taekwondoBeltProduct(9040, lang),
        ...mixBagPairs.map((item, index) => {
            const photo = encodePhoto(item.file);
            return {
                id: 9100 + index,
                title: { ky: "Сумка", ru: "Сумка", en: "Sports bag" }[lang],
                price: "1500",
                sizes: ["Standard"],
                photo,
                hoverPhoto: photo,
                category: "Рюкзаки",
                subCategory: "Mix",
            };
        }),
        ...extraFootballDemBibProducts(9200, lang),
        ...extraFootballGoalkeeperKits.map((file, index) => {
            const photo = encodePhoto(file);
            const colors = [
                { ky: "сары / кара", ru: "жёлтый / чёрный", en: "yellow / black" },
                { ky: "кызыл / кара", ru: "красный / чёрный", en: "red / black" },
                { ky: "кара / ак", ru: "чёрный / белый", en: "black / white" },
                { ky: "кызыл", ru: "красный", en: "red" },
                { ky: "салат", ru: "салатовый", en: "lime" },
                { ky: "кызгылт сары", ru: "оранжевый", en: "orange" },
            ][index] || { ky: "стандарт", ru: "стандарт", en: "standard" };
            const title = {
                ky: `Дарбазачы формасы (${colors.ky})`,
                ru: `Вратарская форма (${colors.ru})`,
                en: `Goalkeeper kit (${colors.en})`,
            }[lang];
            return {
                id: 9210 + index,
                title,
                price: "1500",
                sizes: ["2XS", "XS", "S", "M", "L", "XL", "2XL", "3XL"],
                photo,
                hoverPhoto: photo,
                gallery: [photo],
                category: "Футбол",
                subCategory: "Форма",
                group: "goalkeeper",
                line: { ky: "Дарбазачы", ru: "Вратарская", en: "Goalkeeper" }[lang],
                colorName: colors[lang],
                description: {
                    ky: `Дарбазачы комплекти. Түсү: ${colors.ky}.`,
                    ru: `Вратарский комплект. Цвет: ${colors.ru}.`,
                    en: `Goalkeeper set. Colour: ${colors.en}.`,
                }[lang],
                photoFit: "contain" as const,
            };
        }),
    ];
}

export const extraCatalog = {
    ky: buildExtraCatalog("ky"),
    ru: buildExtraCatalog("ru"),
    en: buildExtraCatalog("en"),
};
