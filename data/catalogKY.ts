export type CatalogProduct = {
    id: number;
    category: string;
    title: string;
    photo: string;
    price: string;
    sizes?: string[];
    keywords?: string[];
    hoverPhoto?: string;
    gallery?: string[];
    oldPrice?: string;
    line?: string;
    description?: string;
    colorName?: string;
    groupId?: string;
};

type Lang = "ky" | "ru" | "en";
type ByLang<T> = Record<Lang, T>;

type Kind = "kit" | "halfzip" | "windbreaker" | "socks" | "bag" | "bib" | "fleece" | "gloves" | "thermal";
type ColorKey = "blue" | "black" | "red" | "cyan" | "yellow" | "lime" | "white" | "orange" | "grey";
type Variant = "adultsKids" | "crop";

const LANGS: Lang[] = ["ky", "ru", "en"];

const BRAND_KEYWORDS = ["dem", "дем", "sportic", "спортик", "sportickgz"];

const colorNames: Record<ColorKey, ByLang<string>> = {
    blue: { ky: "көк", ru: "синий", en: "blue" },
    black: { ky: "кара", ru: "чёрный", en: "black" },
    red: { ky: "кызыл", ru: "красный", en: "red" },
    cyan: { ky: "асман көк", ru: "голубой", en: "light blue" },
    yellow: { ky: "сары", ru: "жёлтый", en: "yellow" },
    lime: { ky: "салат", ru: "салатовый", en: "lime" },
    white: { ky: "ак", ru: "белый", en: "white" },
    orange: { ky: "кызгылт сары", ru: "оранжевый", en: "orange" },
    grey: { ky: "боз", ru: "серый", en: "grey" },
};

const variantLabels: Record<Variant, ByLang<string>> = {
    adultsKids: { ky: "чоңдор жана балдар", ru: "взрослые и детские", en: "adults and kids" },
    crop: { ky: "кесүү, жазуусу жок", ru: "обрезка без надписи", en: "crop, no text" },
};

const kinds: Record<
    Kind,
    {
        category: ByLang<string>;
        title: ByLang<string>;
        price: ByLang<string>;
        sizes?: ByLang<string[]>;
        keywords: string[];
    }
> = {
    kit: {
        category: { ky: "Формалар", ru: "Формы", en: "Uniforms" },
        title: { ky: "Оюн формасы DEM", ru: "Игровая форма DEM", en: "DEM match kit" },
        price: { ky: "1000с", ru: "1000р", en: "35$" },
        sizes: {
            ky: ["S", "M", "L", "XL", "XXL"],
            ru: ["S", "M", "L", "XL", "XXL"],
            en: ["S", "M", "L", "XL", "XXL"],
        },
        keywords: ["футболка", "майка", "джерси", "комплект", "jersey", "soccer", "футбол", "football"],
    },
    halfzip: {
        category: { ky: "Жарым сыдырма", ru: "Полузамок", en: "Half-zip" },
        title: { ky: "Машыгуу кийими", ru: "Тренировочная форма", en: "Training top" },
        price: { ky: "3000с", ru: "3000р", en: "35$" },
        sizes: {
            ky: ["S", "M", "L", "XL", "XXL"],
            ru: ["S", "M", "L", "XL", "XXL"],
            en: ["S", "M", "L", "XL", "XXL"],
        },
        keywords: ["кофта", "свитшот", "реглан", "олимпийка", "тренировка", "машыгуу", "training", "sweatshirt"],
    },
    windbreaker: {
        category: { ky: "Шамал өткөрбөс күрмө", ru: "Ветровка", en: "Windbreaker" },
        title: { ky: "Ветровка", ru: "Дождевик", en: "Raincoat" },
        price: { ky: "3000с", ru: "3000р", en: "35$" },
        sizes: {
            ky: ["S", "M", "L", "XL", "XXL"],
            ru: ["S", "M", "L", "XL", "XXL"],
            en: ["S", "M", "L", "XL", "XXL"],
        },
        keywords: ["куртка", "плащ", "күрмө", "жаан", "дождь", "jacket", "rain", "непромокаемая"],
    },
    socks: {
        category: { ky: "DEM гетрилери", ru: "Гетры DEM", en: "DEM football socks" },
        title: { ky: "DEM гетри", ru: "Гетры DEM", en: "DEM socks" },
        price: { ky: "200с", ru: "200р", en: "3$" },
        sizes: { ky: ["Стандарт"], ru: ["Стандарт"], en: ["Standard"] },
        keywords: ["гетры", "гетри", "гетра", "гольфы", "носки", "socks", "стандарт", "standard"],
    },
    bag: {
        category: { ky: "Сумка", ru: "Сумка", en: "Bag" },
        title: { ky: "Спорт сумка", ru: "Спортивная сумка", en: "Sports bag" },
        price: { ky: "3500с", ru: "3500р", en: "40$" },
        keywords: ["сумка", "сумкасы", "баул", "bag", "duffel", "спортивная", "стандарт", "standard"],
    },
    bib: {
        category: { ky: "Аксессуарлар", ru: "Аксессуары", en: "Accessories" },
        title: { ky: "Манишка", ru: "Манишка", en: "Training bib" },
        price: { ky: "350с", ru: "350", en: "4$" },
        sizes: { ky: ["M", "XL", "3XL"], ru: ["M", "XL", "3XL"], en: ["M", "XL", "3XL"] },
        keywords: ["манишка", "манишки", "манишкалар", "накидка", "безрукавка", "жилетка", "bib", "pinnie", "vest"],
    },
    fleece: {
        category: { ky: "Кышкы аксессуарлар", ru: "Зимние аксессуары", en: "Winter accessories" },
        title: { ky: "Флис комплект DEM 3-в-1", ru: "Флисовый комплект DEM 3 в 1", en: "DEM fleece 3-in-1 set" },
        price: { ky: "1000", ru: "1000", en: "1000" },
        sizes: { ky: ["S", "M", "L"], ru: ["S", "M", "L"], en: ["S", "M", "L"] },
        keywords: [
            "флис",
            "флисовый",
            "комплект",
            "шапка",
            "горловик",
            "снуд",
            "перчатки",
            "перчатка",
            "кол кап",
            "моюндук",
            "beanie",
            "gloves",
            "fleece",
            "hat",
            "neck",
            "зима",
            "cold",
            "3 в 1",
            "3-в-1",
        ],
    },
    gloves: {
        category: { ky: "Кышкы аксессуарлар", ru: "Зимние аксессуары", en: "Winter accessories" },
        title: { ky: "DEM спорттук кол каптары", ru: "Спортивные перчатки DEM", en: "DEM sports gloves" },
        price: { ky: "500", ru: "500", en: "500" },
        sizes: { ky: ["S", "M", "L"], ru: ["S", "M", "L"], en: ["S", "M", "L"] },
        keywords: [
            "перчатки",
            "перчатка",
            "кол кап",
            "кол каптар",
            "gloves",
            "спорттук",
            "спортивные",
            "тренировка",
            "мяч",
        ],
    },
    thermal: {
        category: { ky: "Кышкы аксессуарлар", ru: "Зимние аксессуары", en: "Winter accessories" },
        title: { ky: "Кара термо кийим DEM, начёс менен", ru: "Чёрное термобельё DEM с начёсом", en: "Black DEM thermal underwear with fleece" },
        price: { ky: "1500", ru: "1500", en: "1500" },
        sizes: {
            ky: ["3XS", "2XS", "XS", "S", "M", "L", "XL", "2XL", "3XL"],
            ru: ["3XS", "2XS", "XS", "S", "M", "L", "XL", "2XL", "3XL"],
            en: ["3XS", "2XS", "XS", "S", "M", "L", "XL", "2XL", "3XL"],
        },
        keywords: [
            "термобельё",
            "термобелье",
            "термо",
            "начёс",
            "начес",
            "лонгслив",
            "термоштаны",
            "кальсоны",
            "thermal",
            "underwear",
            "base layer",
            "жылуу",
        ],
    },
};

type SourceItem = {
    id: number;
    kind: Kind;
    photo: string;
    colors: ColorKey[];
    variant?: Variant;
    hoverPhoto?: string;
    gallery?: string[];
    price?: ByLang<string>;
    sizes?: string[] | ByLang<string[]>;
    title?: ByLang<string>;
    category?: ByLang<string>;
    line?: ByLang<string>;
    description?: ByLang<string>;
    colorName?: ByLang<string>;
    groupId?: string;
};

// Colours were sampled from each product photo; an empty list means the item is multi-coloured.
const sources: SourceItem[] = [
    {
        id: 63,
        kind: "windbreaker",
        category: {
            ky: "Кышкы узун күрмө",
            ru: "Зимняя удлинённая куртка",
            en: "Long winter jacket",
        },
        photo: "/winter/black/v01.png",
        hoverPhoto: "/winter/black/v02.png",
        gallery: [
            "/winter/black/v01.png",
            "/winter/black/v02.png",
            "/winter/black/v03.png",
        ],
        colors: ["black"],
        sizes: ["3XS", "2XS", "XS", "S", "M", "L", "XL", "2XL", "3XL"],
        price: { ky: "6500", ru: "6500", en: "6500" },
        title: {
            ky: "DEM кышкы күрмөсү (кара)",
            ru: "Зимняя удлинённая куртка DEM (чёрная)",
            en: "DEM long winter jacket (black)",
        },
        line: {
            ky: "Кышкы узун күрмө",
            ru: "Зимняя удлинённая куртка",
            en: "Long winter jacket",
        },
        colorName: {
            ky: "кара",
            ru: "чёрная",
            en: "black",
        },
        description: {
            ky: "Күнүмдүк кийүүгө, спортчуларга жана машыктыруучуларга ылайык жылуу кышкы күрмө. Калың стежка, жөнгө салынуучу капюшон жана каптал чөнтөк. Узун кыйык сууктан кошумча коргойт. Капталдагы сыдырмалуу тилик кыймылды эркин кылат. Алтын DEM логотиби.",
            ru: "Тёплая зимняя куртка со стёганым дизайном, регулируемым капюшоном и удобными боковыми карманами. Удлинённый крой защищает от холода, боковые разрезы на молниях дают свободу движений. Золотистый логотип DEM. Для повседневной носки, спортсменов и тренеров.",
            en: "Warm quilted winter jacket with an adjustable hood and side pockets. The long cut adds warmth, and zipped side vents keep movement free. Gold DEM logo. For everyday wear, athletes and coaches.",
        },
    },
    {
        id: 64,
        kind: "windbreaker",
        category: {
            ky: "Кышкы узун күрмө",
            ru: "Зимняя удлинённая куртка",
            en: "Long winter jacket",
        },
        photo: "/winter/navy/v01.png",
        hoverPhoto: "/winter/navy/v02.png",
        gallery: [
            "/winter/navy/v01.png",
            "/winter/navy/v02.png",
            "/winter/navy/v03.png",
        ],
        colors: ["blue"],
        sizes: ["3XS", "2XS", "XS", "S", "M", "L", "XL", "2XL", "3XL"],
        price: { ky: "6500", ru: "6500", en: "6500" },
        title: {
            ky: "DEM кышкы күрмөсү (кочкул көк)",
            ru: "Зимняя удлинённая куртка DEM (тёмно-синяя)",
            en: "DEM long winter jacket (navy)",
        },
        line: {
            ky: "Кышкы узун күрмө",
            ru: "Зимняя удлинённая куртка",
            en: "Long winter jacket",
        },
        colorName: {
            ky: "кочкул көк",
            ru: "тёмно-синяя",
            en: "navy",
        },
        description: {
            ky: "Күнүмдүк кийүүгө, спортчуларга жана машыктыруучуларга ылайык жылуу кышкы күрмө. Кочкул көк түс. Калың стежка, жөнгө салынуучу капюшон жана каптал чөнтөк. Узун кыйык сууктан кошумча коргойт. Капталдагы сыдырмалуу тилик кыймылды эркин кылат. Алтын DEM логотиби.",
            ru: "Тёплая зимняя куртка тёмно-синего цвета со стёганым дизайном, регулируемым капюшоном и удобными боковыми карманами. Удлинённый крой защищает от холода, боковые разрезы на молниях дают свободу движений. Золотистый логотип DEM. Для повседневной носки, спортсменов и тренеров.",
            en: "Warm navy quilted winter jacket with an adjustable hood and side pockets. The long cut adds warmth, and zipped side vents keep movement free. Gold DEM logo. For everyday wear, athletes and coaches.",
        },
    },
    {
        id: 65,
        kind: "windbreaker",
        category: {
            ky: "Жылуу жилет",
            ru: "Утеплённый жилет",
            en: "Insulated vest",
        },
        photo: "/vest/grey/v01.png",
        hoverPhoto: "/vest/grey/v02.png",
        gallery: [
            "/vest/grey/v01.png",
            "/vest/grey/v02.png",
        ],
        colors: ["grey"],
        sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
        price: { ky: "2500", ru: "2500", en: "2500" },
        title: {
            ky: "DEM жылуу жилети (боз)",
            ru: "Утеплённый жилет DEM (серый)",
            en: "DEM insulated vest (grey)",
        },
        line: {
            ky: "Жылуу жилет",
            ru: "Утеплённый жилет",
            en: "Insulated vest",
        },
        colorName: {
            ky: "боз",
            ru: "серый",
            en: "grey",
        },
        description: {
            ky: "Салкын абада машыгууга, сейилдөөгө, командалык жолго жана күнүмдүк кийүүгө ылайык боз спорт жилети. Жылуу стежка, жөнгө салынуучу капюшон, бийик жака. Ортодо сыдырма, эки каптал чөнтөк сыдырмалуу. Ыңгайлуу отуруш, эркин кыймыл. DEM логотиби.",
            ru: "Стильный спортивный жилет серого цвета для тренировок на свежем воздухе, прогулок, командных выездов и повседневной носки в прохладную погоду. Утеплённая стёганая конструкция. Капюшон с регулировкой и высокий воротник. Центральная молния и два боковых кармана на молниях. Комфортная посадка и свобода движений. Фирменный логотип DEM.",
            en: "Grey sports vest for outdoor training, walks, team travel and cool-weather everyday wear. Quilted insulation, an adjustable hood and a high collar. Full-length zip and two zipped side pockets. Comfortable fit and freedom of movement. DEM logo.",
        },
    },
    {
        id: 66,
        kind: "windbreaker",
        category: {
            ky: "Жылуу жилет",
            ru: "Утеплённый жилет",
            en: "Insulated vest",
        },
        photo: "/vest/graphite/v01.png",
        hoverPhoto: "/vest/graphite/v02.png",
        gallery: [
            "/vest/graphite/v01.png",
            "/vest/graphite/v02.png",
        ],
        colors: ["grey", "black"],
        sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
        price: { ky: "2500", ru: "2500", en: "2500" },
        title: {
            ky: "DEM жылуу жилети (ачык боз / графит)",
            ru: "Утеплённый жилет DEM (светло-серый / графит)",
            en: "DEM insulated vest (light grey / graphite)",
        },
        line: {
            ky: "Жылуу жилет",
            ru: "Утеплённый жилет",
            en: "Insulated vest",
        },
        colorName: {
            ky: "ачык боз үстү, графит асты",
            ru: "светло-серый верх, графитовый низ",
            en: "light grey top, graphite bottom",
        },
        description: {
            ky: "Салкын абада машыгууга, командалык жолго, сейилдөөгө жана күнүмдүк кийүүгө ылайык эки түстүү жилет. Ачык боз үстү, графит асты. Жылуу стежка, бийик жака. Эки тараптуу орто сыдырма, эки каптал чөнтөк сыдырмалуу. Ыңгайлуу отуруш, эркин кыймыл. DEM логотиби.",
            ru: "Современный спортивный жилет в сочетании светло-серого и графитового цветов. Для тренировок, командных выездов, прогулок и повседневной носки в прохладную погоду. Утеплённая стёганая конструкция. Высокий воротник. Двусторонняя центральная молния и два боковых кармана на молниях. Комфортная посадка и свобода движений. Фирменный логотип DEM.",
            en: "Two-tone sports vest in light grey and graphite for training, team travel, walks and cool-weather everyday wear. Quilted insulation and a high collar. Two-way centre zip and two zipped side pockets. Comfortable fit and freedom of movement. DEM logo.",
        },
    },
    {
        id: 67,
        kind: "kit",
        category: {
            ky: "Поло футболка",
            ru: "Футболка-поло",
            en: "Polo shirt",
        },
        photo: "/polo/navy/v01.png",
        hoverPhoto: "/polo/navy/v02.png",
        gallery: [
            "/polo/navy/v01.png",
            "/polo/navy/v02.png",
        ],
        colors: ["blue", "white"],
        sizes: ["2XS", "XS", "S", "M", "L", "XL", "2XL"],
        price: { ky: "1500", ru: "1500", en: "1500" },
        title: {
            ky: "DEM поло футболкасы (кочкул көк)",
            ru: "Футболка-поло DEM (тёмно-синяя)",
            en: "DEM polo shirt (navy)",
        },
        line: {
            ky: "Поло футболка",
            ru: "Футболка-поло",
            en: "Polo shirt",
        },
        colorName: {
            ky: "кочкул көк, ак жээк",
            ru: "тёмно-синяя с белой окантовкой",
            en: "navy with white trim",
        },
        description: {
            ky: "Машыктыруучулар, командалык жол, спорттук иш-чара жана күнүмдүк кийүүгө ылайык кочкул көк поло. Классикалык жака, топчу, фактуралуу кездеме. Жака менен жеңде ак жээк. Ыңгайлуу отуруш, эркин кыймыл. DEM логотиби.",
            ru: "Стильное спортивное поло тёмно-синего цвета с белыми вставками. Для тренерского состава, командных выездов, спортивных мероприятий и повседневной носки. Классический отложной воротник и застёжка на пуговицах. Фактурная ткань. Белая окантовка воротника и рукавов. Комфортная посадка и свобода движений. Фирменный логотип DEM.",
            en: "Navy sports polo with white trim for coaches, team travel, events and everyday wear. Classic collar and button placket. Textured fabric. White trim on the collar and sleeves. Comfortable fit and freedom of movement. DEM logo.",
        },
    },
    {
        id: 68,
        kind: "kit",
        category: {
            ky: "Поло футболка",
            ru: "Футболка-поло",
            en: "Polo shirt",
        },
        photo: "/polo/grey/v01.png",
        hoverPhoto: "/polo/grey/back.png",
        gallery: [
            "/polo/grey/v01.png",
            "/polo/grey/back.png",
        ],
        colors: ["grey", "white"],
        sizes: ["2XS", "XS", "S", "M", "L", "XL", "2XL"],
        price: { ky: "1500", ru: "1500", en: "1500" },
        title: {
            ky: "DEM поло футболкасы (боз)",
            ru: "Футболка-поло DEM (серая)",
            en: "DEM polo shirt (grey)",
        },
        line: {
            ky: "Поло футболка",
            ru: "Футболка-поло",
            en: "Polo shirt",
        },
        colorName: {
            ky: "боз, ак жээк",
            ru: "серая с белой окантовкой",
            en: "grey with white trim",
        },
        description: {
            ky: "Машыктыруучулар, командалык жол, спорттук иш-чара жана күнүмдүк кийүүгө ылайык боз поло. Классикалык жака, топчу, фактуралуу кездеме. Жака менен жеңде ак жээк. Ыңгайлуу спорттук отуруш, эркин кыймыл. DEM логотиби.",
            ru: "Стильное спортивное поло серого цвета с белыми акцентами. Для тренерского состава, командных выездов, спортивных мероприятий и повседневной носки. Классический отложной воротник и застёжка на пуговицах. Фактурная ткань. Белая окантовка воротника и рукавов. Комфортная спортивная посадка и свобода движений. Фирменный логотип DEM.",
            en: "Grey sports polo with white trim for coaches, team travel, events and everyday wear. Classic collar and button placket. Textured fabric. White trim on the collar and sleeves. Comfortable athletic fit and freedom of movement. DEM logo.",
        },
    },
    {
        id: 1,
        kind: "kit",
        photo: "/dem/forma/kit1/01.png",
        hoverPhoto: "/dem/forma/kit1/02.png",
        gallery: [
            "/dem/forma/kit1/01.png",
            "/dem/forma/kit1/02.png",
            "/dem/forma/kit1/03.png",
            "/dem/forma/kit1/04.png",
            "/dem/forma/kit1/05.png",
            "/dem/forma/kit1/06.png",
            "/dem/forma/kit1/07.png",
        ],
        colors: ["blue", "white"],
        sizes: ["S", "M", "L", "XL", "2XL"],
        price: { ky: "1500", ru: "1500", en: "1500" },
        title: {
            ky: "DEM оюн формасы (көк / ак)",
            ru: "Игровая форма DEM (синий / белый)",
            en: "DEM match kit (blue / white)",
        },
        colorName: {
            ky: "көк / ак",
            ru: "синий / белый",
            en: "blue / white",
        },
        description: {
            ky: "Комплект: футболка жана шорт. V-образдуу жака. Эластик бел. Бренд: DEM.",
            ru: "Комплектация: футболка и шорты. Воротник: V-образный. Пояс: эластичный. Бренд: DEM.",
            en: "Set: jersey and shorts. V-neck collar. Elastic waist. Brand: DEM.",
        },
    },
    {
        id: 2,
        kind: "kit",
        photo: "/dem/forma/kit2/01.png",
        hoverPhoto: "/dem/forma/kit2/03.png",
        gallery: [
            "/dem/forma/kit2/01.png",
            "/dem/forma/kit2/02.png",
            "/dem/forma/kit2/03.png",
            "/dem/forma/kit2/04.png",
            "/dem/forma/kit2/05.png",
            "/dem/forma/kit2/06.png",
            "/dem/forma/kit2/07.png",
            "/dem/forma/kit2/08.png",
        ],
        colors: ["black", "yellow"],
        sizes: ["S", "M", "L", "XL", "2XL"],
        price: { ky: "1500", ru: "1500", en: "1500" },
        title: {
            ky: "DEM оюн формасы (кара / алтын)",
            ru: "Игровая форма DEM (чёрный / золотой)",
            en: "DEM match kit (black / gold)",
        },
        colorName: {
            ky: "кара / алтын",
            ru: "чёрный с золотистыми вставками",
            en: "black with gold inserts",
        },
        description: {
            ky: "Эркектер. Комплект: футболка жана шорт. V-образдуу жака. Эластик белдүү шорт. Бренд: DEM.",
            ru: "Пол: мужской. Комплектация: футболка и шорты. Воротник: V-образный. Шорты с эластичным поясом. Бренд: DEM.",
            en: "Men's. Set: jersey and shorts. V-neck collar. Shorts with elastic waist. Brand: DEM.",
        },
    },
    {
        id: 3,
        kind: "kit",
        photo: "/dem/forma/kit3/01.png",
        hoverPhoto: "/dem/forma/kit3/02.png",
        gallery: [
            "/dem/forma/kit3/01.png",
            "/dem/forma/kit3/02.png",
            "/dem/forma/kit3/03.png",
            "/dem/forma/kit3/04.png",
            "/dem/forma/kit3/05.png",
            "/dem/forma/kit3/06.png",
            "/dem/forma/kit3/07.png",
        ],
        colors: ["red", "white", "black"],
        sizes: ["S", "M", "L", "XL", "2XL"],
        price: { ky: "1500", ru: "1500", en: "1500" },
        title: {
            ky: "DEM оюн формасы (кызыл / ак)",
            ru: "Игровая форма DEM (красный / белый)",
            en: "DEM match kit (red / white)",
        },
        colorName: {
            ky: "кызыл ак коюлма, кара шорт",
            ru: "красный с белыми вставками, чёрные шорты",
            en: "red with white inserts, black shorts",
        },
        description: {
            ky: "Эркектер. Комплект: футболка жана шорт. V-образдуу жака. Эластик белдүү шорт. Бренд: DEM.",
            ru: "Пол: мужской. Комплектация: футболка и шорты. Воротник: V-образный. Шорты с эластичным поясом. Бренд: DEM.",
            en: "Men's. Set: jersey and shorts. V-neck collar. Shorts with elastic waist. Brand: DEM.",
        },
    },
    {
        id: 4,
        kind: "kit",
        photo: "/dem/forma/kit4/01.png",
        hoverPhoto: "/dem/forma/kit4/06.png",
        gallery: [
            "/dem/forma/kit4/01.png",
            "/dem/forma/kit4/02.png",
            "/dem/forma/kit4/03.png",
            "/dem/forma/kit4/04.png",
            "/dem/forma/kit4/05.png",
            "/dem/forma/kit4/06.png",
        ],
        colors: ["red", "black"],
        sizes: ["S", "M", "L", "XL", "2XL"],
        price: { ky: "1500", ru: "1500", en: "1500" },
        title: {
            ky: "DEM оюн формасы (кызыл / кара)",
            ru: "Игровая форма DEM (красный / чёрный)",
            en: "DEM match kit (red / black)",
        },
        colorName: {
            ky: "кызыл, кара элементтер",
            ru: "красный с чёрными элементами",
            en: "red with black details",
        },
        description: {
            ky: "Эркектер. Комплект: футболка жана шорт. V-образдуу жака. Эластик белдүү шорт. Бренд: DEM.",
            ru: "Пол: мужской. Комплектация: футболка и шорты. Воротник: V-образный. Шорты с эластичным поясом. Бренд: DEM.",
            en: "Men's. Set: jersey and shorts. V-neck collar. Shorts with elastic waist. Brand: DEM.",
        },
    },
    {
        id: 5,
        kind: "kit",
        photo: "/dem/forma/kit5/01.png",
        hoverPhoto: "/dem/forma/kit5/06.png",
        gallery: [
            "/dem/forma/kit5/01.png",
            "/dem/forma/kit5/02.png",
            "/dem/forma/kit5/03.png",
            "/dem/forma/kit5/04.png",
            "/dem/forma/kit5/05.png",
            "/dem/forma/kit5/06.png",
            "/dem/forma/kit5/07.png",
        ],
        colors: ["white", "black"],
        sizes: ["S", "M", "L", "XL", "2XL"],
        price: { ky: "1500", ru: "1500", en: "1500" },
        title: {
            ky: "DEM оюн формасы (ак / кара)",
            ru: "Игровая форма DEM (белый / чёрный)",
            en: "DEM match kit (white / black)",
        },
        colorName: {
            ky: "ак, кара элементтер",
            ru: "белый с чёрными элементами",
            en: "white with black details",
        },
        description: {
            ky: "Эркектер. Комплект: футболка жана шорт. V-образдуу жака. Эластик белдүү шорт. Бренд: DEM.",
            ru: "Пол: мужской. Комплектация: футболка и шорты. Воротник: V-образный. Шорты с эластичным поясом. Бренд: DEM.",
            en: "Men's. Set: jersey and shorts. V-neck collar. Shorts with elastic waist. Brand: DEM.",
        },
    },
    {
        id: 6,
        kind: "kit",
        photo: "/dem/forma/kit6/01.png",
        hoverPhoto: "/dem/forma/kit6/03.png",
        gallery: [
            "/dem/forma/kit6/01.png",
            "/dem/forma/kit6/02.png",
            "/dem/forma/kit6/03.png",
            "/dem/forma/kit6/04.png",
            "/dem/forma/kit6/05.png",
            "/dem/forma/kit6/06.png",
            "/dem/forma/kit6/07.png",
            "/dem/forma/kit6/08.png",
        ],
        colors: ["cyan", "blue", "white"],
        sizes: ["3XS", "2XS", "XS", "S", "M", "L", "XL", "2XL", "3XL"],
        price: { ky: "1000", ru: "1000", en: "1000" },
        title: {
            ky: "DEM оюн формасы (асман көк)",
            ru: "Игровая форма DEM (голубой)",
            en: "DEM match kit (sky blue)",
        },
        colorName: {
            ky: "асман көк, көк диагонал тилкелер, ак кайма",
            ru: "голубой с синими диагональными полосами и белой окантовкой",
            en: "sky blue with blue diagonal stripes and white trim",
        },
        description: {
            ky: "Жеңил спорт кездеме. Ыңгайлуу V-жака. Эластик белдүү шорт. DEM логотиби. Балдар жана чоңдор үчүн. Жеке жана командалык экипировкага ылайык. Комплект: футболка жана шорт.",
            ru: "Лёгкая спортивная ткань. Удобный V-образный воротник. Эластичный пояс шорт. Фирменные логотипы DEM. Подходит для детей и взрослых. Отличный вариант для индивидуальной и командной экипировки. Комплектация: футболка и шорты.",
            en: "Lightweight sports fabric. Comfortable V-neck. Elastic waist shorts. DEM logos. For kids and adults. Individual and team kit. Set: jersey and shorts.",
        },
    },
    {
        id: 7,
        kind: "kit",
        photo: "/dem/forma/kit7/01.png",
        hoverPhoto: "/dem/forma/kit7/03.png",
        gallery: [
            "/dem/forma/kit7/01.png",
            "/dem/forma/kit7/02.png",
            "/dem/forma/kit7/03.png",
            "/dem/forma/kit7/04.png",
            "/dem/forma/kit7/05.png",
            "/dem/forma/kit7/06.png",
            "/dem/forma/kit7/07.png",
            "/dem/forma/kit7/08.png",
        ],
        colors: ["white", "black", "red"],
        sizes: ["3XS", "2XS", "XS", "S", "M", "L", "XL", "2XL", "3XL"],
        price: { ky: "1000", ru: "1000", en: "1000" },
        title: {
            ky: "DEM оюн формасы (ак / кара / кызыл)",
            ru: "Игровая форма DEM (белый / чёрный / красный)",
            en: "DEM match kit (white / black / red)",
        },
        colorName: {
            ky: "ак, кара, кызыл",
            ru: "белый, чёрный, красный",
            en: "white, black, red",
        },
        description: {
            ky: "Жеңил текстуралуу спорт кездеме. Ыңгайлуу V-жака. Кызыл-кара жең каймасы. Эластик белдүү шорт. Эркин кыймыл. DEM логотиби. Балдар жана чоңдор үчүн. Жеке жана командалык экипировкага ылайык. Комплект: футболка жана шорт.",
            ru: "Лёгкая спортивная ткань с текстурным рисунком. Удобный V-образный воротник. Красно-чёрная окантовка рукавов. Эластичный пояс шорт. Свобода движений. Фирменные логотипы DEM. Подходит для детей и взрослых. Отличный вариант для индивидуальной и командной экипировки. Комплектация: футболка и шорты.",
            en: "Lightweight textured sports fabric. Comfortable V-neck. Red-black sleeve trim. Elastic waist shorts. Freedom of movement. DEM logos. For kids and adults. Individual and team kit. Set: jersey and shorts.",
        },
    },
    {
        id: 49,
        kind: "kit",
        photo: "/dem/forma/kit8/v01.png",
        hoverPhoto: "/dem/forma/kit8/v02.png",
        gallery: [
            "/dem/forma/kit8/v01.png",
            "/dem/forma/kit8/v02.png",
            "/dem/forma/kit8/v03.png",
            "/dem/forma/kit8/v04.png",
            "/dem/forma/kit8/v05.png",
            "/dem/forma/kit8/v06.png",
            "/dem/forma/kit8/v07.png",
            "/dem/forma/kit8/v08.png",
        ],
        colors: ["white", "black", "red"],
        sizes: ["3XS", "2XS", "XS", "S", "M", "L", "XL", "2XL", "3XL"],
        price: { ky: "1000", ru: "1000", en: "1000" },
        title: {
            ky: "DEM оюн формасы (ак / боз тилке)",
            ru: "Игровая форма DEM (белый / серые полосы)",
            en: "DEM match kit (white / grey stripes)",
        },
        colorName: {
            ky: "ак, боз диагонал тилкелер, кара шорт",
            ru: "белый с серыми диагональными полосами, чёрные шорты",
            en: "white with grey diagonal stripes, black shorts",
        },
        description: {
            ky: "Жеңил спорт кездеме. Ыңгайлуу отуруш жана эркин кыймыл. Эластик белдүү шорт. Тыкан тигиштер. DEM логотиби. Заманбап дизайн. Машыгуу, футбол матчы жана командалык экипировкага ылайык. Комплект: футболка жана шорт.",
            ru: "Лёгкая спортивная ткань. Удобная посадка и свобода движений. Эластичный пояс шорт. Аккуратные швы. Фирменные логотипы DEM. Стильный и современный дизайн. Подходит для тренировок, футбольных матчей и командной экипировки. Комплектация: футболка и шорты.",
            en: "Lightweight sports fabric. Comfortable fit and freedom of movement. Elastic waist shorts. Neat seams. DEM logos. Modern design. For training, matches and team kits. Set: jersey and shorts.",
        },
    },
    {
        id: 50,
        kind: "kit",
        photo: "/dem/forma/kit9/v01.png",
        hoverPhoto: "/dem/forma/kit9/v02.png",
        gallery: [
            "/dem/forma/kit9/v01.png",
            "/dem/forma/kit9/v02.png",
            "/dem/forma/kit9/v03.png",
            "/dem/forma/kit9/v04.png",
            "/dem/forma/kit9/v05.png",
            "/dem/forma/kit9/v06.png",
            "/dem/forma/kit9/v07.png",
        ],
        colors: ["black", "red"],
        sizes: ["3XS", "2XS", "XS", "S", "M", "L", "XL", "2XL", "3XL"],
        price: { ky: "1000", ru: "1000", en: "1000" },
        title: {
            ky: "DEM оюн формасы (кара / кызыл)",
            ru: "Игровая форма DEM (чёрный / красный)",
            en: "DEM match kit (black / red)",
        },
        colorName: {
            ky: "кара, кызыл V-жака жана жең каймасы",
            ru: "чёрный с красным V-воротником и красной окантовкой рукавов",
            en: "black with a red V-neck and red sleeve trim",
        },
        description: {
            ky: "Классикалык кара түс, кызыл V-жака жана кызыл жең каймасы. Ак DEM логотиби. Жеңил спорт кездеме. Ыңгайлуу кыйык, эркин кыймыл. Эластик белдүү шорт. Машыгуу жана футбол матчына ылайык. Командалык экипировкага ылайык. Комплект: футболка жана шорт.",
            ru: "Стильная футбольная форма в классическом чёрном цвете с контрастным красным V-образным воротником и красной окантовкой рукавов. Минималистичный дизайн, белые фирменные логотипы DEM. Лёгкая спортивная ткань. Удобный крой и свобода движений. Эластичный пояс шорт. Подходит для тренировок и футбольных матчей. Отличный вариант для командной экипировки. Комплектация: футболка и шорты.",
            en: "Classic black kit with a contrasting red V-neck and red sleeve trim. White DEM logos. Lightweight sports fabric. Comfortable cut and freedom of movement. Elastic waist shorts. For training and matches. A strong option for team kit. Set: jersey and shorts.",
        },
    },
    {
        id: 10,
        kind: "kit",
        photo: "/dem/forma/kit10/v01.png",
        hoverPhoto: "/dem/forma/kit10/v02.png",
        gallery: [
            "/dem/forma/kit10/v01.png",
            "/dem/forma/kit10/v02.png",
            "/dem/forma/kit10/v03.png",
            "/dem/forma/kit10/v04.png",
            "/dem/forma/kit10/v05.png",
            "/dem/forma/kit10/v06.png",
            "/dem/forma/kit10/v07.png",
            "/dem/forma/kit10/v08.png",
        ],
        colors: ["red", "white"],
        sizes: ["3XS", "2XS", "XS", "S", "M", "L", "XL", "2XL", "3XL"],
        price: { ky: "1000", ru: "1000", en: "1000" },
        title: {
            ky: "DEM оюн формасы (кызыл / ак)",
            ru: "Игровая форма DEM (красный с белым)",
            en: "DEM match kit (red with white)",
        },
        colorName: {
            ky: "кызыл, ак V-жака, ийин жана жең каймасы",
            ru: "красный с белыми вставками на воротнике, плечах и манжетах",
            en: "red with white inserts on the collar, shoulders and cuffs",
        },
        description: {
            ky: "Каныккан кызыл түс, ак кооздоолор жана геометриялык оймо. Жеңил, дем алган материал. Ыңгайлуу V-жака. Ийинде жана жеңдин каймасында ак кооздоо. Капталында торчо. Спорттук кыйык, эркин кыймыл. Эластик бел, ички боосу менен. Тыкан тигиштер. Футболкада жана шортто DEM логотиби. Аркасы бир түстүү — номер, фамилия жана командалык белги үчүн. Комплект: футболка жана шорт. Матч, машыгуу, мини-футбол жана командалык мелдешке ылайык.",
            ru: "Футбольная форма в насыщенном красном цвете с контрастными белыми вставками и геометрическим рисунком. Лёгкий дышащий материал. Удобный V-образный воротник. Белые вставки на плечах и манжетах. Сетчатые боковые вставки. Спортивный крой и свобода движений. Эластичный пояс шорт с регулируемым внутренним шнурком. Аккуратные швы. Фирменные логотипы DEM на футболке и шортах. Однотонная спинка для номера, фамилии и командной символики. Комплектация: футболка и шорты. Подходит для матчей, тренировок, мини-футбола и командных соревнований.",
            en: "Deep red kit with contrasting white inserts and a geometric pattern. Lightweight, breathable fabric. Comfortable V-neck. White inserts on the shoulders and cuffs. Mesh side panels. Athletic cut and freedom of movement. Elastic waist with an adjustable inner drawstring. Neat seams. DEM logos on the jersey and shorts. Plain back for a number, name and team mark. Set: jersey and shorts. For matches, training, futsal and team competitions.",
        },
    },
    {
        id: 51,
        kind: "kit",
        photo: "/dem/forma/kit11/v01.png",
        hoverPhoto: "/dem/forma/kit11/v02.png",
        gallery: [
            "/dem/forma/kit11/v01.png",
            "/dem/forma/kit11/v02.png",
            "/dem/forma/kit11/v03.png",
            "/dem/forma/kit11/v04.png",
            "/dem/forma/kit11/v05.png",
            "/dem/forma/kit11/v06.png",
            "/dem/forma/kit11/v07.png",
            "/dem/forma/kit11/v08.png",
        ],
        colors: ["red", "white", "blue"],
        sizes: ["3XS", "2XS", "XS", "S", "M", "L", "XL", "2XL", "3XL"],
        price: { ky: "1000", ru: "1000", en: "1000" },
        title: {
            ky: "DEM оюн формасы (бордо)",
            ru: "Игровая форма DEM (бордовый)",
            en: "DEM match kit (burgundy)",
        },
        colorName: {
            ky: "бордо, ак жана кочкул көк кайма",
            ru: "бордовый с белыми и тёмно-синими элементами",
            en: "burgundy with white and navy accents",
        },
        description: {
            ky: "Каныккан бордо түс, ак жана кочкул көк элементтер. Кездемеде ичке туурасынан оймо. Фактуралуу спорт материалы. Ак кооздолгон V-жака. Реглан жең, ак-көк кайма. Капталында ак диагонал кооздоо. DEM логотиби. Ыңгайлуу спорттук кыйык. Шорт: эластик бел, ички боо, эркин отуруш, футболка менен бир түстүү фактура, тыкан тигиш. Комплект: футболка жана шорт. Футбол, машыгуу жана мелдешке ылайык.",
            ru: "Стильная футбольная форма в насыщенном бордовом цвете с контрастными белыми и тёмно-синими элементами. Тонкий горизонтальный рисунок ткани. Фактурный спортивный материал. V-образный воротник с белой вставкой. Рукава реглан, бело-синие манжеты. Белые диагональные вставки по бокам. Фирменный логотип DEM. Удобный спортивный крой. Шорты: эластичный пояс с внутренним шнурком, свободная посадка, фактурная ткань в тон футболки, аккуратные швы и логотип DEM. Комплектация: футболка и шорты. Для футбола, тренировок и соревнований.",
            en: "Burgundy kit with contrasting white and navy details and a fine horizontal texture. Textured sports fabric. V-neck with a white insert. Raglan sleeves and white-and-navy cuffs. White diagonal side inserts. DEM logo. Comfortable athletic cut. Shorts: elastic waist with an inner drawstring, relaxed fit, matching textured fabric, neat seams and a DEM logo. Set: jersey and shorts. For football, training and competitions.",
        },
    },
    {
        id: 52,
        kind: "kit",
        photo: "/dem/forma/kit12/v01.png",
        hoverPhoto: "/dem/forma/kit12/v02.png",
        gallery: [
            "/dem/forma/kit12/v01.png",
            "/dem/forma/kit12/v02.png",
            "/dem/forma/kit12/v03.png",
            "/dem/forma/kit12/v04.png",
            "/dem/forma/kit12/v05.png",
            "/dem/forma/kit12/v06.png",
            "/dem/forma/kit12/v07.png",
            "/dem/forma/kit12/v08.png",
        ],
        colors: ["cyan", "blue"],
        sizes: ["3XS", "2XS", "XS", "S", "M"],
        price: { ky: "1000", ru: "1000", en: "1000" },
        title: {
            ky: "DEM оюн формасы (бирюза / кочкул көк)",
            ru: "Игровая форма DEM (бирюзовый / тёмно-синий)",
            en: "DEM match kit (turquoise / navy)",
        },
        colorName: {
            ky: "бирюза футболка, кочкул көк шорт",
            ru: "бирюзовая футболка, тёмно-синие шорты",
            en: "turquoise jersey, navy shorts",
        },
        description: {
            ky: "Геометриялык оймолуу футбол формасы. Бирюза футболка, фактуралуу геометриялык оймо. Кочкул көк V-жака. Ийинде жана жеңде контраст кооздоо. Жеңил спорт кездеме. Ыңгайлуу кыйык, эркин кыймыл. Кочкул көк шорт, эластик бел жана ички боо. DEM логотиби. Тыкан тигиштер. Комплект: футболка жана шорт. Машыгуу, футбол матчы жана командалык экипировкага ылайык.",
            ru: "Стильная футбольная форма с геометрическим узором. Бирюзовая футболка с фактурным геометрическим рисунком. V-образный воротник тёмно-синего цвета. Контрастные вставки на плечах и рукавах. Лёгкая спортивная ткань. Удобный крой для свободы движений. Тёмно-синие шорты с эластичным поясом и внутренним шнурком. Фирменные логотипы DEM. Аккуратные швы. Комплектация: футболка и шорты. Для тренировок, футбольных матчей и командной экипировки.",
            en: "Football kit with a geometric pattern. Turquoise jersey with a textured geometric design. Navy V-neck. Contrasting inserts on the shoulders and sleeves. Lightweight sports fabric. Comfortable cut and freedom of movement. Navy shorts with an elastic waist and inner drawstring. DEM logos. Neat seams. Set: jersey and shorts. For training, matches and team kit.",
        },
    },
    {
        id: 53,
        kind: "kit",
        photo: "/dem/forma/kit13/v01.png",
        hoverPhoto: "/dem/forma/kit13/v02.png",
        gallery: [
            "/dem/forma/kit13/v01.png",
            "/dem/forma/kit13/v02.png",
            "/dem/forma/kit13/v03.png",
            "/dem/forma/kit13/v04.png",
            "/dem/forma/kit13/v05.png",
            "/dem/forma/kit13/v06.png",
            "/dem/forma/kit13/v07.png",
            "/dem/forma/kit13/v08.png",
        ],
        colors: ["blue", "yellow"],
        sizes: ["3XS", "2XS", "XS", "S", "M"],
        price: { ky: "1000", ru: "1000", en: "1000" },
        title: {
            ky: "DEM оюн формасы (көк / сары)",
            ru: "Игровая форма DEM (синий / жёлтый)",
            en: "DEM match kit (blue / yellow)",
        },
        colorName: {
            ky: "көк, сары V-жака жана жең каймасы",
            ru: "синий с жёлтым V-воротником и жёлтыми манжетами",
            en: "blue with a yellow V-neck and yellow cuffs",
        },
        description: {
            ky: "Каныккан көк түс, сары акценттер. Минималисттик дизайн, контраст V-жака, ак DEM логотиби. Жеңил спорт кездеме. Колтук астында желдетүүчү кооздоо. Ыңгайлуу кыйык, эркин кыймыл. V-жака жана контраст жең каймасы. Эластик белдүү шорт, ички боо менен. Тыкан тигиштер. Комплект: футболка жана шорт. Машыгуу, мелдеш жана командалык экипировкага ылайык.",
            ru: "Стильная футбольная форма в насыщенном синем цвете с яркими жёлтыми акцентами. Минималистичный дизайн, контрастный V-образный воротник и белые логотипы DEM. Лёгкая спортивная ткань. Вентиляционные вставки в области подмышек. Удобный крой и свобода движений. V-образный воротник и контрастные манжеты. Эластичный пояс шорт с внутренним шнурком. Аккуратные швы и фирменные логотипы DEM. Комплектация: футболка и шорты. Для тренировок, соревнований и командной экипировки.",
            en: "Deep blue kit with bright yellow accents. Minimal design, a contrasting V-neck and white DEM logos. Lightweight sports fabric. Vent panels under the arms. Comfortable cut and freedom of movement. V-neck and contrasting cuffs. Elastic waist shorts with an inner drawstring. Neat seams and DEM logos. Set: jersey and shorts. For training, competitions and team kit.",
        },
    },
    {
        id: 54,
        kind: "kit",
        photo: "/dem/forma/kit14/v01.png",
        hoverPhoto: "/dem/forma/kit14/v02.png",
        gallery: [
            "/dem/forma/kit14/v01.png",
            "/dem/forma/kit14/v02.png",
            "/dem/forma/kit14/v03.png",
            "/dem/forma/kit14/v04.png",
            "/dem/forma/kit14/v05.png",
            "/dem/forma/kit14/v06.png",
            "/dem/forma/kit14/v07.png",
            "/dem/forma/kit14/v08.png",
        ],
        colors: ["orange", "blue"],
        sizes: ["3XS", "2XS", "XS", "S", "M"],
        price: { ky: "1000", ru: "1000", en: "1000" },
        title: {
            ky: "DEM оюн формасы (кызгылт сары / кочкул көк)",
            ru: "Игровая форма DEM (оранжевый / тёмно-синий)",
            en: "DEM match kit (orange / navy)",
        },
        colorName: {
            ky: "кызгылт сары футболка, кочкул көк шорт",
            ru: "оранжевая футболка, тёмно-синие шорты",
            en: "orange jersey, navy shorts",
        },
        description: {
            ky: "Кызгылт сары футбол формасы, кочкул көк элементтер жана геометриялык оймо. Жеңил спорт кездеме. Ыңгайлуу кыйык, эркин кыймыл. V-жака. Ийинде жана жең каймасында контраст кооздоо. Эластик белдүү шорт. Тыкан тигиштер. DEM логотиби. Комплект: футболка жана шорт. Машыгуу, футбол матчы жана командалык экипировкага ылайык.",
            ru: "Яркая футбольная форма в оранжевом цвете с тёмно-синими элементами и геометрическим рисунком. Лёгкая спортивная ткань. Удобный крой и свобода движений. V-образный воротник. Контрастные вставки на плечах и манжетах. Шорты с эластичным поясом. Аккуратные швы. Фирменные логотипы DEM. Комплектация: футболка и шорты. Для тренировок, футбольных матчей и командной экипировки.",
            en: "Bright orange kit with navy details and a geometric pattern. Lightweight sports fabric. Comfortable cut and freedom of movement. V-neck. Contrasting inserts on the shoulders and cuffs. Elastic-waist shorts. Neat seams. DEM logos. Set: jersey and shorts. For training, matches and team kit.",
        },
    },
    {
        id: 57,
        kind: "halfzip",
        category: {
            ky: "Стилдүү спорттук костюм",
            ru: "Стильный спортивный костюм",
            en: "Stylish sports suit",
        },
        photo: "/half/burgundy/v01.png",
        hoverPhoto: "/half/burgundy/v02.png",
        gallery: [
            "/half/burgundy/v01.png",
            "/half/burgundy/v02.png",
            "/half/burgundy/v03.png",
            "/half/burgundy/v04.png",
        ],
        colors: ["red", "black"],
        sizes: ["3XS", "2XS", "XS", "S", "M", "L", "XL", "2XL", "3XL"],
        price: { ky: "4000", ru: "4000", en: "4000" },
        title: {
            ky: "DEM (бордо / кара)",
            ru: "DEM (бордовый / чёрный)",
            en: "DEM (burgundy / black)",
        },
        line: {
            ky: "Стилдүү спорттук костюм",
            ru: "Стильный спортивный костюм",
            en: "Stylish sports suit",
        },
        colorName: {
            ky: "бордо кофта, геометриялык оймо, кара шым",
            ru: "бордовая кофта с геометрическим узором, чёрные штаны",
            en: "burgundy top with a geometric pattern, black pants",
        },
        description: {
            ky: "Машыгуу, жылынуу, командалык жол жана күнүмдүк кийүүгө ылайык костюм. Бордо кофта, геометриялык оймо, тик жака жана толук сыдырма. Эластик кайма. Кара ичкерээк шым, каптал чөнтөк. DEM логотиби. Комплект: кофта жана шым.",
            ru: "Стильный спортивный костюм в бордово-чёрной расцветке для футбольных тренировок, разминки, командных выездов и повседневной носки. Удобная спортивная посадка. Кофта на молнии с воротником-стойкой и геометрическим узором. Эластичные манжеты. Зауженные штаны с боковыми карманами. Фирменные логотипы DEM. Комплект: кофта и штаны.",
            en: "Burgundy and black training suit for football practice, warm-up, team travel and everyday wear. Zip top with a stand collar and a geometric pattern. Elastic cuffs. Tapered pants with side pockets. DEM logos. Set: top and pants.",
        },
    },
    {
        id: 58,
        kind: "halfzip",
        category: {
            ky: "Стилдүү спорттук костюм",
            ru: "Стильный спортивный костюм",
            en: "Stylish sports suit",
        },
        photo: "/half/grey/v01.png",
        hoverPhoto: "/half/grey/v02.png",
        gallery: [
            "/half/grey/v01.png",
            "/half/grey/v02.png",
            "/half/grey/v03.png",
            "/half/grey/v04.png",
        ],
        colors: ["white", "black"],
        sizes: ["3XS", "2XS", "XS", "S", "M", "L", "XL", "2XL", "3XL"],
        price: { ky: "4000", ru: "4000", en: "4000" },
        title: {
            ky: "DEM (боз / кара)",
            ru: "DEM (серый / чёрный)",
            en: "DEM (grey / black)",
        },
        line: {
            ky: "Стилдүү спорттук костюм",
            ru: "Стильный спортивный костюм",
            en: "Stylish sports suit",
        },
        colorName: {
            ky: "боз кофта, геометриялык оймо, кара шым",
            ru: "серая кофта с геометрическим узором, чёрные штаны",
            en: "grey top with a geometric pattern, black pants",
        },
        description: {
            ky: "Машыгуу, жылынуу, командалык жол жана күнүмдүк кийүүгө ылайык костюм. Боз кофта, геометриялык оймо, тик жака жана толук сыдырма. Эластик кайма, каптал чөнтөк. Кара ичкерээк шым. DEM логотиби. Комплект: кофта жана шым.",
            ru: "Стильный спортивный костюм в серо-чёрной расцветке с геометрическим узором. Для футбольных тренировок, разминки, командных выездов и повседневной носки. Удобный спортивный крой. Кофта на молнии с воротником-стойкой. Эластичные манжеты. Боковые карманы. Зауженные штаны. Фирменные логотипы DEM. Комплект: кофта и штаны.",
            en: "Grey and black training suit with a geometric pattern for football practice, warm-up, team travel and everyday wear. Zip top with a stand collar. Elastic cuffs. Side pockets. Tapered pants. DEM logos. Set: top and pants.",
        },
    },
    {
        id: 59,
        kind: "halfzip",
        category: {
            ky: "Стилдүү спорттук костюм",
            ru: "Стильный спортивный костюм",
            en: "Stylish sports suit",
        },
        photo: "/half/bluezip/v01.png",
        hoverPhoto: "/half/bluezip/v02.png",
        gallery: [
            "/half/bluezip/v01.png",
            "/half/bluezip/v02.png",
            "/half/bluezip/v03.png",
            "/half/bluezip/v04.png",
        ],
        colors: ["blue", "black", "white"],
        sizes: ["3XS", "2XS", "XS", "S", "M", "L", "XL", "2XL", "3XL"],
        price: { ky: "3000", ru: "3000", en: "3000" },
        title: {
            ky: "DEM (көк / кара)",
            ru: "DEM (синий / чёрный)",
            en: "DEM (blue / black)",
        },
        line: {
            ky: "Стилдүү спорттук костюм",
            ru: "Стильный спортивный костюм",
            en: "Stylish sports suit",
        },
        colorName: {
            ky: "көк кофта, ийинде оймо, ак тилке, кара шым",
            ru: "синяя кофта с узором на плечах и белыми вставками, чёрные штаны",
            en: "blue top with a shoulder pattern and white inserts, black pants",
        },
        description: {
            ky: "Машыгуу, жылынуу, командалык жол жана күнүмдүк кийүүгө ылайык костюм. Көк-кара түс, ак контраст кооздоо. Ыңгайлуу спорттук отуруш. Толук сыдырмалуу кофта, тик жака, ийинде оригиналдуу оймо. Ак тилкелер. Эластик кайма жана бел. Каптал чөнтөк. Ичкерээк шым. DEM логотиби. Комплект: кофта жана шым.",
            ru: "Стильный спортивный костюм в насыщенной сине-чёрной расцветке с контрастными белыми вставками. Для футбольных тренировок, разминки, командных выездов и повседневной носки. Удобная спортивная посадка. Кофта на молнии с воротником-стойкой и оригинальным узором на плечах. Контрастные белые вставки. Эластичные манжеты и пояс. Боковые карманы. Зауженные штаны. Фирменные логотипы DEM. Комплект: кофта и штаны.",
            en: "Blue and black training suit with white inserts for football practice, warm-up, team travel and everyday wear. Comfortable athletic fit. Zip top with a stand collar and a pattern on the shoulders. White contrast stripes. Elastic cuffs and waist. Side pockets. Tapered pants. DEM logos. Set: top and pants.",
        },
    },
    {
        id: 61,
        kind: "halfzip",
        category: {
            ky: "Стилдүү спорттук костюм",
            ru: "Стильный спортивный костюм",
            en: "Stylish sports suit",
        },
        photo: "/half/skyblue/v01.png",
        hoverPhoto: "/half/skyblue/v02.png",
        gallery: [
            "/half/skyblue/v01.png",
            "/half/skyblue/v02.png",
            "/half/skyblue/v03.png",
            "/half/skyblue/v04.png",
        ],
        colors: ["cyan", "black", "white"],
        sizes: ["3XS", "2XS", "XS", "S", "M", "L", "XL", "2XL", "3XL"],
        price: { ky: "3000", ru: "3000", en: "3000" },
        title: {
            ky: "DEM (асман көк / кара)",
            ru: "DEM (небесно-голубой / чёрный)",
            en: "DEM (sky blue / black)",
        },
        line: {
            ky: "Стилдүү спорттук костюм",
            ru: "Стильный спортивный костюм",
            en: "Stylish sports suit",
        },
        colorName: {
            ky: "асман көк кофта, ийинде оймо, ак тилке, кара шым",
            ru: "небесно-голубая кофта с узором на плечах и белыми вставками, чёрные штаны",
            en: "sky-blue top with a shoulder pattern and white inserts, black pants",
        },
        description: {
            ky: "Машыгуу, жылынуу, командалык жол жана күнүмдүк кийүүгө ылайык костюм. Асман көк жана кара түс, ак контраст кооздоо. Ыңгайлуу спорттук отуруш. Толук сыдырмалуу кофта, тик жака, ийинде оригиналдуу оймо. Ак тилкелер. Эластик кайма жана бел. Каптал чөнтөк. Ичкерээк шым. DEM логотиби. Комплект: кофта жана шым.",
            ru: "Стильный спортивный костюм в небесно-голубой и чёрной расцветке с контрастными белыми вставками. Для футбольных тренировок, разминки, командных выездов и повседневной носки. Удобная спортивная посадка. Кофта на молнии с воротником-стойкой и оригинальным узором на плечах. Контрастные белые вставки. Эластичные манжеты и пояс. Боковые карманы. Зауженные штаны. Фирменные логотипы DEM. Комплект: кофта и штаны.",
            en: "Sky-blue and black training suit with white inserts for football practice, warm-up, team travel and everyday wear. Comfortable athletic fit. Zip top with a stand collar and a pattern on the shoulders. White contrast stripes. Elastic cuffs and waist. Side pockets. Tapered pants. DEM logos. Set: top and pants.",
        },
    },
    {
        id: 62,
        kind: "halfzip",
        category: {
            ky: "Стилдүү спорттук костюм",
            ru: "Стильный спортивный костюм",
            en: "Stylish sports suit",
        },
        photo: "/half/redyellow/v01.png",
        hoverPhoto: "/half/redyellow/v02.png",
        gallery: [
            "/half/redyellow/v01.png",
            "/half/redyellow/v02.png",
            "/half/redyellow/v03.png",
            "/half/redyellow/v04.png",
        ],
        colors: ["red", "black", "yellow"],
        sizes: ["3XS", "2XS", "XS", "S", "M", "L", "XL", "2XL", "3XL"],
        price: { ky: "3000", ru: "3000", en: "3000" },
        title: {
            ky: "DEM (кызыл / кара)",
            ru: "DEM (красный / чёрный)",
            en: "DEM (red / black)",
        },
        line: {
            ky: "Стилдүү спорттук костюм",
            ru: "Стильный спортивный костюм",
            en: "Stylish sports suit",
        },
        colorName: {
            ky: "кызыл кофта, ийинде оймо, сары тилке, кара шым",
            ru: "красная кофта с узором на плечах и жёлтыми вставками, чёрные штаны",
            en: "red top with a shoulder pattern and yellow inserts, black pants",
        },
        description: {
            ky: "Машыгуу, жылынуу, командалык жол жана күнүмдүк кийүүгө ылайык костюм. Кызыл-кара түс, сары контраст кооздоо. Ыңгайлуу спорттук отуруш. Толук сыдырмалуу кофта, тик жака, ийинде оригиналдуу оймо. Жаркыраган сары тилкелер. Эластик кайма жана бел. Каптал чөнтөк. Ичкерээк шым. DEM логотиби. Комплект: кофта жана шым.",
            ru: "Яркий спортивный костюм в красно-чёрной расцветке с контрастными жёлтыми вставками. Для футбольных тренировок, разминки, командных выездов и повседневной носки. Удобная спортивная посадка. Кофта на молнии с воротником-стойкой и оригинальным узором на плечах. Контрастные жёлтые вставки. Эластичные манжеты и пояс. Боковые карманы. Зауженные штаны. Фирменные логотипы DEM. Комплект: кофта и штаны.",
            en: "Bright red and black training suit with yellow inserts for football practice, warm-up, team travel and everyday wear. Comfortable athletic fit. Zip top with a stand collar and a pattern on the shoulders. Yellow contrast stripes. Elastic cuffs and waist. Side pockets. Tapered pants. DEM logos. Set: top and pants.",
        },
    },
    {
        id: 60,
        kind: "halfzip",
        category: {
            ky: "Стилдүү спорттук костюм",
            ru: "Стильный спортивный костюм",
            en: "Stylish sports suit",
        },
        photo: "/half/blackyellow/v01.png",
        hoverPhoto: "/half/blackyellow/v02.png",
        gallery: [
            "/half/blackyellow/v01.png",
            "/half/blackyellow/v02.png",
            "/half/blackyellow/v03.png",
            "/half/blackyellow/v04.png",
        ],
        colors: ["black", "yellow"],
        sizes: ["3XS", "2XS", "XS", "S", "M", "L", "XL", "2XL", "3XL"],
        price: { ky: "3000", ru: "3000", en: "3000" },
        title: {
            ky: "DEM (кара / сары)",
            ru: "DEM (чёрный / жёлтый)",
            en: "DEM (black / yellow)",
        },
        line: {
            ky: "Стилдүү спорттук костюм",
            ru: "Стильный спортивный костюм",
            en: "Stylish sports suit",
        },
        colorName: {
            ky: "кара кофта, ийинде оймо, сары тилке, кара шым",
            ru: "чёрная кофта с узором на плечах и жёлтыми вставками, чёрные штаны",
            en: "black top with a shoulder pattern and yellow inserts, black pants",
        },
        description: {
            ky: "Машыгуу, жылынуу, командалык жол жана күнүмдүк кийүүгө ылайык костюм. Кара-сары түс, сары контраст кооздоо. Ыңгайлуу спорттук отуруш. Толук сыдырмалуу кофта, тик жака, ийинде оригиналдуу оймо. Жаркыраган сары тилкелер. Эластик кайма жана бел. Каптал чөнтөк. Ичкерээк шым. DEM логотиби. Комплект: кофта жана шым.",
            ru: "Стильный спортивный костюм в чёрно-жёлтой расцветке с контрастными жёлтыми вставками. Для тренировок, разминки, командных выездов и повседневной носки. Удобная спортивная посадка. Кофта на молнии с воротником-стойкой и оригинальным узором на плечах. Яркие жёлтые вставки. Эластичные манжеты и пояс. Боковые карманы. Зауженные штаны. Фирменные логотипы DEM. Комплект: кофта и штаны.",
            en: "Black and yellow training suit with yellow inserts for practice, warm-up, team travel and everyday wear. Comfortable athletic fit. Zip top with a stand collar and a pattern on the shoulders. Bright yellow stripes. Elastic cuffs and waist. Side pockets. Tapered pants. DEM logos. Set: top and pants.",
        },
    },

    {
        id: 17,
        kind: "halfzip",
        photo: "/half/red/v01.png",
        hoverPhoto: "/half/red/v02.png",
        gallery: [
            "/half/red/v01.png",
            "/half/red/v02.png",
            "/half/red/v03.png",
            "/half/red/v04.png",
            "/half/red/v05.png",
            "/half/h1.png",
            "/half/h2.png",
            "/half/h5.png",
        ],
        colors: ["red", "black"],
        sizes: ["S", "M", "L", "XL", "2XL"],
        price: { ky: "3500", ru: "3500", en: "3500" },
        title: {
            ky: "DEM машыгуу костюму (кызыл / кара)",
            ru: "Тренировочный костюм DEM (красный / чёрный)",
            en: "DEM training suit (red / black)",
        },
        colorName: {
            ky: "кызыл үстү, бордо жең, кара шым",
            ru: "красный верх с бордовыми рукавами, чёрные штаны",
            en: "red top with burgundy sleeves, black pants",
        },
        description: {
            ky: "Машыгуу, жылынуу жана күнүмдүк кийүүгө ылайык костюм. Кызыл үстү, бордо жең жана кара ичкерээк шым. Ыңгайлуу спорттук кыйык. Тик жака, кыска сыдырма. Реглан жең. Шымдын эластик бели, каптал чөнтөгү жана шымдын астында сыдырма. DEM логотиби. Эркин кыймыл. Комплект: машыгуу кофтасы жана шым.",
            ru: "Стильный футбольный костюм для тренировок, разминки, активного отдыха и повседневной носки. Ярко-красный верх с бордовыми рукавами и чёрные зауженные штаны. Удобный спортивный крой. Воротник-стойка с короткой молнией. Длинные рукава реглан. Эластичный пояс, боковые карманы и молнии внизу штанин. Фирменные логотипы DEM. Комфортная посадка и свобода движений. Комплект: тренировочная кофта и штаны.",
            en: "Training suit for practice, warm-up and everyday wear. Bright red top with burgundy sleeves and tapered black pants. Comfortable athletic cut. Stand collar with a short zip. Raglan sleeves. Elastic waist, side pockets and ankle zips. DEM logos. Comfortable fit and freedom of movement. Set: training top and pants.",
        },
    },
    {
        id: 18,
        kind: "halfzip",
        photo: "/half/blue/v01.png",
        hoverPhoto: "/half/blue/v02.png",
        gallery: [
            "/half/blue/v01.png",
            "/half/blue/v02.png",
            "/half/blue/v03.png",
            "/half/blue/v04.png",
            "/half/blue/v05.png",
            "/half/h3.png",
            "/half/h4.png",
        ],
        colors: ["blue", "black"],
        sizes: ["S", "M", "L", "XL", "2XL"],
        price: { ky: "3500", ru: "3500", en: "3500" },
        title: {
            ky: "DEM машыгуу костюму (көк / кара)",
            ru: "Тренировочный костюм DEM (синий / чёрный)",
            en: "DEM training suit (blue / black)",
        },
        colorName: {
            ky: "көк үстү, кочкул көк жең, кара шым",
            ru: "синий верх с тёмно-синими рукавами, чёрные штаны",
            en: "blue top with navy sleeves, black pants",
        },
        description: {
            ky: "Машыгуу, жылынуу жана күнүмдүк кийүүгө ылайык костюм. Көк үстү, кочкул көк жең жана кара ичкерээк шым. Узун жең, тик жака, көкүрөккө чейин сыдырма. Спорттук кыйык. Шымдын эластик бели жана каптал чөнтөгү. DEM логотиби. Эркин кыймыл. Комплект: кофта жана шым.",
            ru: "Стильный футбольный тренировочный костюм. Насыщенный синий верх с тёмно-синими рукавами и чёрные зауженные штаны. Кофта с длинными рукавами и воротником-стойкой, молния до груди. Анатомический спортивный крой. Эластичный пояс и боковые карманы. Фирменные логотипы DEM. Для тренировок, разминки и повседневной носки. Комплект: кофта и штаны.",
            en: "Training suit for practice, warm-up and everyday wear. Deep blue top with navy sleeves and tapered black pants. Long sleeves, stand collar and a zip to the chest. Athletic cut. Elastic waist and side pockets. DEM logos. Set: top and pants.",
        },
    },
    {
        id: 55,
        kind: "halfzip",
        photo: "/half/white/v01.png",
        hoverPhoto: "/half/white/v02.png",
        gallery: [
            "/half/white/v01.png",
            "/half/white/v02.png",
            "/half/white/v03.png",
            "/half/white/v04.png",
            "/half/white/v05.png",
        ],
        colors: ["white", "black"],
        sizes: ["S", "M", "L", "XL", "2XL"],
        price: { ky: "3500", ru: "3500", en: "3500" },
        title: {
            ky: "DEM машыгуу костюму (ак / боз)",
            ru: "Тренировочный костюм DEM (белый / серый)",
            en: "DEM training suit (white / grey)",
        },
        colorName: {
            ky: "ак үстү, графит жең, кара шым",
            ru: "белый верх с графитовыми рукавами, чёрные штаны",
            en: "white top with graphite sleeves, black pants",
        },
        description: {
            ky: "Машыгуу, жылынуу жана күнүмдүк кийүүгө ылайык костюм. Ак үстү, графит жең жана кара ичкерээк шым. Ыңгайлуу спорттук кыйык. Тик жака, кыска сыдырма. Капталда контраст кооздоо. Шымдын эластик бели. DEM логотиби. Эркин кыймыл. Комплект: машыгуу кофтасы жана шым.",
            ru: "Современный тренировочный костюм для футбольных тренировок, разминки и повседневной носки. Белый верх с графитовыми рукавами и чёрные зауженные штаны. Удобный спортивный крой. Воротник-стойка с короткой молнией. Контрастные боковые вставки. Эластичный пояс. Фирменные логотипы DEM. Комплект: тренировочная кофта и спортивные штаны.",
            en: "Training suit for football practice, warm-up and everyday wear. White top with graphite sleeves and tapered black pants. Comfortable athletic cut. Stand collar with a short zip. Contrasting side panels. Elastic waist. DEM logos. Set: training top and pants.",
        },
    },
    {
        id: 21,
        kind: "windbreaker",
        photo: "/raincoat/navy/v01.png",
        hoverPhoto: "/raincoat/navy/v02.png",
        gallery: [
            "/raincoat/navy/v01.png",
            "/raincoat/navy/v02.png",
            "/raincoat/navy/v03.png",
            "/raincoat/navy/v04.png",
            "/raincoat/navy/v05.png",
            "/raincoat/navy/v06.png",
            "/raincoat/navy/v07.png",
            "/raincoat/navy/v08.png",
            "/raincoat/r1.png",
            "/raincoat/r4.png",
        ],
        colors: ["blue"],
        sizes: ["S", "M", "L", "XL", "2XL"],
        price: { ky: "3000", ru: "3000", en: "3000" },
        title: {
            ky: "DEM ветровкасы (кочкул көк)",
            ru: "Ветровка DEM (тёмно-синяя)",
            en: "DEM windbreaker (navy)",
        },
        colorName: {
            ky: "кочкул көк",
            ru: "тёмно-синяя",
            en: "navy",
        },
        description: {
            ky: "Машыгуу, жылынуу жана күнүмдүк кийүүгө ылайык жеңил ветровка. Толук сыдырма, бийик тик жака, жеңде эластик кайма, каптал чөнтөк. Ыңгайлуу спорттук отуруш. Ак DEM логотиби.",
            ru: "Лёгкая и стильная ветровка для футбольных тренировок, разминки, активного отдыха и повседневной носки. Лёгкий спортивный материал. Молния по всей длине. Высокий воротник-стойка. Эластичные манжеты. Удобные боковые карманы. Комфортная спортивная посадка. Фирменный белый логотип DEM.",
            en: "Light windbreaker for football training, warm-up and everyday wear. Lightweight sports fabric. Full-length zip. High stand collar. Elastic cuffs. Side pockets. Comfortable athletic fit. White DEM logo.",
        },
    },
    {
        id: 22,
        kind: "windbreaker",
        photo: "/raincoat/black/v01.png",
        hoverPhoto: "/raincoat/black/v02.png",
        gallery: [
            "/raincoat/black/v01.png",
            "/raincoat/black/v02.png",
            "/raincoat/black/v03.png",
            "/raincoat/black/v04.png",
            "/raincoat/r2.png",
            "/raincoat/r5.png",
        ],
        colors: ["black"],
        sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
        price: { ky: "3000", ru: "3000", en: "3000" },
        title: {
            ky: "DEM ветровкасы (кара)",
            ru: "Ветровка DEM (чёрная)",
            en: "DEM windbreaker (black)",
        },
        colorName: {
            ky: "кара",
            ru: "чёрная",
            en: "black",
        },
        description: {
            ky: "Машыгуу, жүгүрүү жана күнүмдүк кийүүгө ылайык жеңил ветровка. Бийик жака шамалдан коргойт. Толук сыдырма, эки каптал чөнтөк, жеңде эластик кайма. Арты узартылган. DEM логотиби.",
            ru: "Лёгкая и практичная ветровка для футбольных тренировок, пробежек, активного отдыха и повседневной носки. Лёгкий спортивный материал. Высокий воротник для защиты от ветра. Молния по всей длине. Два боковых кармана. Эластичные манжеты. Удлинённая задняя часть. Фирменный логотип DEM.",
            en: "Light windbreaker for football training, running and everyday wear. Lightweight sports fabric. High collar for wind protection. Full-length zip. Two side pockets. Elastic cuffs. Extended back hem. DEM logo.",
        },
    },
    { id: 23, kind: "windbreaker", photo: "/raincoat/r3.png", colors: ["black"] },
    {
        id: 56,
        kind: "windbreaker",
        photo: "/raincoat/burgundy/v01.png",
        hoverPhoto: "/raincoat/burgundy/v02.png",
        gallery: [
            "/raincoat/burgundy/v01.png",
            "/raincoat/burgundy/v02.png",
            "/raincoat/burgundy/v03.png",
            "/raincoat/burgundy/v04.png",
            "/raincoat/burgundy/v05.png",
            "/raincoat/burgundy/v06.png",
            "/raincoat/burgundy/v07.png",
            "/raincoat/burgundy/v08.png",
        ],
        colors: ["red"],
        sizes: ["S", "M", "L", "XL", "2XL"],
        price: { ky: "3000", ru: "3000", en: "3000" },
        title: {
            ky: "DEM ветровкасы (бордо)",
            ru: "Ветровка DEM (бордовая)",
            en: "DEM windbreaker (burgundy)",
        },
        colorName: {
            ky: "бордо",
            ru: "бордовая",
            en: "burgundy",
        },
        description: {
            ky: "Машыгуу, жылынуу жана күнүмдүк кийүүгө ылайык жеңил ветровка. Толук сыдырма, бийик тик жака, жеңде эластик кайма, каптал чөнтөк. Ыңгайлуу спорттук отуруш. DEM логотиби.",
            ru: "Лёгкая и стильная ветровка для футбольных тренировок, разминки, активного отдыха и повседневной носки. Лёгкий спортивный материал. Молния по всей длине. Высокий воротник-стойка. Эластичные манжеты. Боковые карманы. Комфортная спортивная посадка. Фирменный логотип DEM.",
            en: "Light windbreaker for football training, warm-up and everyday wear. Lightweight sports fabric. Full-length zip. High stand collar. Elastic cuffs. Side pockets. Comfortable athletic fit. DEM logo.",
        },
    },

    { id: 26, kind: "socks", photo: "/dem/n1.png", colors: [], variant: "adultsKids" },
    { id: 27, kind: "socks", photo: "/dem/n2.png", colors: [], variant: "adultsKids" },
    {
        id: 28,
        kind: "socks",
        photo: "/dem/n3.png",
        colors: ["blue", "black", "white", "red"],
        variant: "crop",
        groupId: "dem-socks-crop",
        title: {
            ky: "DEM гетри (кесүү, жазуусу жок)",
            ru: "Гетры DEM (обрезка без надписи)",
            en: "DEM socks (crop, no text)",
        },
        colorName: {
            ky: "жазуусу жок",
            ru: "без надписи",
            en: "no logo",
        },
    },
    {
        id: 29,
        kind: "socks",
        photo: "/dem/n4.png",
        colors: ["black", "white", "red", "blue"],
        variant: "crop",
        groupId: "dem-socks-crop",
        title: {
            ky: "DEM гетри (кесүү, жазуусу жок)",
            ru: "Гетры DEM (обрезка без надписи)",
            en: "DEM socks (crop, no text)",
        },
        colorName: {
            ky: "DEM логотиби",
            ru: "с логотипом DEM",
            en: "DEM logo",
        },
    },
    {
        id: 75,
        kind: "socks",
        photo: "/dem/socks/v01.png",
        hoverPhoto: "/dem/socks/v02.png",
        gallery: [
            "/dem/socks/v01.png",
            "/dem/socks/v02.png",
        ],
        colors: ["blue", "black", "red", "lime"],
        price: { ky: "200", ru: "200", en: "200" },
        sizes: {
            ky: ["Балдар", "Чоңдор"],
            ru: ["Детские", "Взрослые"],
            en: ["Kids", "Adults"],
        },
        title: {
            ky: "Футбол обрезасы (таманы жок гетри)",
            ru: "Футбольные обрезки (гетры без стопы)",
            en: "Football cut-offs (footless socks)",
        },
        colorName: {
            ky: "көк, кара, кызыл, кочкул көк, неон салат",
            ru: "синий, чёрный, красный, тёмно-синий, неоновый салатовый",
            en: "blue, black, red, navy, neon lime",
        },
        description: {
            ky: "Эластик футбол обрезалары ыңгайлуу отурат жана щиткини бекем кармайт. Футбол байпагы менен жакшы айкалышат. Машыгуу жана матчка ылайык.",
            ru: "Эластичные футбольные обрезки обеспечивают комфортную посадку и фиксацию щитков. Удобно сочетаются с футбольными носками. Подходят для тренировок и матчей.",
            en: "Elastic football cut-offs give a comfortable fit and hold shin guards in place. They pair well with football socks. For training and matches.",
        },
    },

    {
        id: 76,
        kind: "bag",
        photo: "/bag/navy/v01.png",
        hoverPhoto: "/bag/navy/v02.png",
        gallery: ["/bag/navy/v01.png", "/bag/navy/v02.png", "/bag/navy/v03.png"],
        colors: ["blue"],
        price: { ky: "2000", ru: "2000", en: "2000" },
        title: {
            ky: "DEM спорт рюкзагы",
            ru: "Спортивный рюкзак DEM",
            en: "DEM sports backpack",
        },
        colorName: {
            ky: "кочкул көк",
            ru: "тёмно-синий",
            en: "navy",
        },
        description: {
            ky: "Машыгуу, мелдеш жана күнүмдүк колдонуу үчүн ыңгайлуу, кенен рюкзак. Тыгыз кездемеден тигилген, DEM логотиби бар. Кенен негизги бөлүк. Бут кийим үчүн өзүнчө желдетилүүчү бөлүк. Жумшак, жөнгө салынуучу боолор. Дем алуучу тор арка. Ыңгайлуу молниялар.",
            ru: "Удобный и вместительный рюкзак для тренировок, соревнований и повседневного использования. Выполнен из плотной ткани с фирменным логотипом DEM. Вместительное основное отделение. Отдельный вентилируемый отсек для обуви. Мягкие регулируемые лямки. Дышащая сетчатая спинка. Удобные застёжки-молнии.",
            en: "A roomy backpack for training, competitions and everyday use. Made from dense fabric with the DEM logo. Large main compartment. A separate ventilated shoe pocket. Soft adjustable straps. Breathable mesh back. Easy zippers.",
        },
    },
    {
        id: 77,
        kind: "bag",
        photo: "/bag/black/v01.png",
        hoverPhoto: "/bag/black/v02.png",
        gallery: ["/bag/black/v01.png", "/bag/black/v02.png", "/bag/black/v03.png", "/bag/black/v04.png"],
        colors: ["black"],
        price: { ky: "2000", ru: "2000", en: "2000" },
        title: {
            ky: "DEM спорт рюкзагы (кара)",
            ru: "Спортивный рюкзак DEM (чёрный)",
            en: "DEM sports backpack (black)",
        },
        colorName: {
            ky: "кара",
            ru: "чёрный",
            en: "black",
        },
        description: {
            ky: "Машыгуу, мелдеш жана күнүмдүк колдонуу үчүн ыңгайлуу, кенен рюкзак. Тыгыз кездемеден тигилген, DEM логотиби бар. Кенен негизги бөлүк. Бут кийим үчүн өзүнчө желдетилүүчү бөлүк. Жумшак, жөнгө салынуучу боолор. Дем алуучу тор арка. Ыңгайлуу молниялар.",
            ru: "Удобный и вместительный рюкзак для тренировок, соревнований и повседневного использования. Выполнен из плотной ткани с фирменным логотипом DEM. Вместительное основное отделение. Отдельный вентилируемый отсек для обуви. Мягкие регулируемые лямки. Дышащая сетчатая спинка. Удобные застёжки-молнии.",
            en: "A roomy backpack for training, competitions and everyday use. Made from dense fabric with the DEM logo. Large main compartment. A separate ventilated shoe pocket. Soft adjustable straps. Breathable mesh back. Easy zippers.",
        },
    },
    {
        id: 31,
        kind: "bag",
        photo: "/catalog/bag/2.png",
        colors: ["grey"],
        groupId: "dem-bag-roll",
        title: {
            ky: "DEM спорт сумкасы",
            ru: "Спортивная сумка DEM",
            en: "DEM sports bag",
        },
        colorName: { ky: "боз", ru: "серая", en: "grey" },
    },
    {
        id: 32,
        kind: "bag",
        photo: "/catalog/bag/3.png",
        colors: ["blue"],
        groupId: "dem-bag-roll",
        title: {
            ky: "DEM спорт сумкасы",
            ru: "Спортивная сумка DEM",
            en: "DEM sports bag",
        },
        colorName: { ky: "көк", ru: "синяя", en: "blue" },
    },

    {
        id: 69,
        kind: "bib",
        photo: "/bib/orange/v01.jpg",
        hoverPhoto: "/bib/orange/v02.jpg",
        gallery: [
            "/bib/orange/v01.jpg",
            "/bib/orange/v02.jpg",
        ],
        colors: ["orange"],
        sizes: ["M", "XL", "3XL"],
        price: { ky: "350", ru: "350", en: "350" },
        title: {
            ky: "Манишка DEM (кызгылт сары)",
            ru: "Манишка DEM (оранжевая)",
            en: "DEM training bib (orange)",
        },
        colorName: {
            ky: "кызгылт сары",
            ru: "оранжевая",
            en: "orange",
        },
        description: {
            ky: "Машыгууда команданы айырмалоо үчүн тор көздүү манишка. Кызгылт сары түс. Тегерек моюн. Алдында чоң DEM логотиби, артында кичине логотип.",
            ru: "Сетчатая манишка для тренировок, чтобы отличать команды. Оранжевый цвет. Круглый вырез. Крупный логотип DEM спереди и небольшой логотип сзади.",
            en: "Mesh training bib for telling teams apart. Orange. Round neck. Large DEM logo on the front and a small logo on the back.",
        },
    },
    {
        id: 70,
        kind: "bib",
        photo: "/bib/yellow/v01.jpg",
        hoverPhoto: "/bib/yellow/v02.jpg",
        gallery: [
            "/bib/yellow/v01.jpg",
            "/bib/yellow/v02.jpg",
        ],
        colors: ["yellow"],
        sizes: ["M", "XL", "3XL"],
        price: { ky: "350", ru: "350", en: "350" },
        title: {
            ky: "Манишка DEM (сары)",
            ru: "Манишка DEM (жёлтая)",
            en: "DEM training bib (yellow)",
        },
        colorName: {
            ky: "сары",
            ru: "жёлтая",
            en: "yellow",
        },
        description: {
            ky: "Машыгууда команданы айырмалоо үчүн тор көздүү манишка. Сары түс. Тегерек моюн. Алдында чоң DEM логотиби, артында кичине логотип.",
            ru: "Сетчатая манишка для тренировок, чтобы отличать команды. Жёлтый цвет. Круглый вырез. Крупный логотип DEM спереди и небольшой логотип сзади.",
            en: "Mesh training bib for telling teams apart. Yellow. Round neck. Large DEM logo on the front and a small logo on the back.",
        },
    },
    {
        id: 71,
        kind: "bib",
        photo: "/bib/lime/v01.jpg",
        hoverPhoto: "/bib/lime/v02.jpg",
        gallery: [
            "/bib/lime/v01.jpg",
            "/bib/lime/v02.jpg",
        ],
        colors: ["lime"],
        sizes: ["M", "XL", "3XL"],
        price: { ky: "350", ru: "350", en: "350" },
        title: {
            ky: "Манишка DEM (салат)",
            ru: "Манишка DEM (салатовая)",
            en: "DEM training bib (lime)",
        },
        colorName: {
            ky: "салат",
            ru: "салатовая",
            en: "lime",
        },
        description: {
            ky: "Машыгууда команданы айырмалоо үчүн тор көздүү манишка. Салат түс. Тегерек моюн. Алдында чоң DEM логотиби, артында кичине логотип.",
            ru: "Сетчатая манишка для тренировок, чтобы отличать команды. Салатовый цвет. Круглый вырез. Крупный логотип DEM спереди и небольшой логотип сзади.",
            en: "Mesh training bib for telling teams apart. Lime. Round neck. Large DEM logo on the front and a small logo on the back.",
        },
    },
    {
        id: 72,
        kind: "bib",
        photo: "/bib/red/v01.jpg",
        hoverPhoto: "/bib/red/v02.jpg",
        gallery: [
            "/bib/red/v01.jpg",
            "/bib/red/v02.jpg",
        ],
        colors: ["red"],
        sizes: ["M", "XL", "3XL"],
        price: { ky: "350", ru: "350", en: "350" },
        title: {
            ky: "Манишка DEM (кызыл)",
            ru: "Манишка DEM (красная)",
            en: "DEM training bib (red)",
        },
        colorName: {
            ky: "кызыл",
            ru: "красная",
            en: "red",
        },
        description: {
            ky: "Машыгууда команданы айырмалоо үчүн тор көздүү манишка. Кызыл түс. Тегерек моюн. Алдында чоң DEM логотиби, артында кичине логотип.",
            ru: "Сетчатая манишка для тренировок, чтобы отличать команды. Красный цвет. Круглый вырез. Крупный логотип DEM спереди и небольшой логотип сзади.",
            en: "Mesh training bib for telling teams apart. Red. Round neck. Large DEM logo on the front and a small logo on the back.",
        },
    },
    {
        id: 73,
        kind: "bib",
        photo: "/bib/blue/v01.jpg",
        hoverPhoto: "/bib/blue/v02.jpg",
        gallery: [
            "/bib/blue/v01.jpg",
            "/bib/blue/v02.jpg",
        ],
        colors: ["blue"],
        sizes: ["M", "XL", "3XL"],
        price: { ky: "350", ru: "350", en: "350" },
        title: {
            ky: "Манишка DEM (көк)",
            ru: "Манишка DEM (синяя)",
            en: "DEM training bib (blue)",
        },
        colorName: {
            ky: "көк",
            ru: "синяя",
            en: "blue",
        },
        description: {
            ky: "Машыгууда команданы айырмалоо үчүн тор көздүү манишка. Көк түс. Тегерек моюн. Алдында чоң DEM логотиби, артында кичине логотип.",
            ru: "Сетчатая манишка для тренировок, чтобы отличать команды. Синий цвет. Круглый вырез. Крупный логотип DEM спереди и небольшой логотип сзади.",
            en: "Mesh training bib for telling teams apart. Blue. Round neck. Large DEM logo on the front and a small logo on the back.",
        },
    },
    {
        id: 74,
        kind: "bib",
        photo: "/bib/white/v01.jpg",
        hoverPhoto: "/bib/white/v02.jpg",
        gallery: [
            "/bib/white/v01.jpg",
            "/bib/white/v02.jpg",
        ],
        colors: ["white"],
        sizes: ["M", "XL", "3XL"],
        price: { ky: "350", ru: "350", en: "350" },
        title: {
            ky: "Манишка DEM (ак)",
            ru: "Манишка DEM (белая)",
            en: "DEM training bib (white)",
        },
        colorName: {
            ky: "ак",
            ru: "белая",
            en: "white",
        },
        description: {
            ky: "Машыгууда команданы айырмалоо үчүн тор көздүү манишка. Ак түс. Тегерек моюн. Алдында чоң DEM логотиби, артында кичине логотип.",
            ru: "Сетчатая манишка для тренировок, чтобы отличать команды. Белый цвет. Круглый вырез. Крупный логотип DEM спереди и небольшой логотип сзади.",
            en: "Mesh training bib for telling teams apart. White. Round neck. Large DEM logo on the front and a small logo on the back.",
        },
    },
    {
        id: 78,
        kind: "fleece",
        photo: "/dem/fleece/v01.jpg",
        hoverPhoto: "/dem/fleece/v02.jpg",
        gallery: [
            "/dem/fleece/v01.jpg",
            "/dem/fleece/v02.jpg",
            "/dem/fleece/v03.jpg",
        ],
        colors: ["black"],
        sizes: ["S", "M", "L"],
        price: { ky: "1000", ru: "1000", en: "1000" },
        title: {
            ky: "Флис комплект DEM 3-в-1",
            ru: "Флисовый комплект DEM 3 в 1",
            en: "DEM fleece 3-in-1 set",
        },
        colorName: {
            ky: "кара",
            ru: "чёрный",
            en: "black",
        },
        description: {
            ky: "Муздак аба ырайында машыгуу жана сейилдөө үчүн шапка, моюндук жана кол кап. Фиксаторлуу боолор шапка менен моюндуктун отурушун жөнгө салат. Кол каптарды бири-бирине бекитип, жуптун бирин жоготпой койсо болот. Өлчөмдөрү S–L. Комплекттин баасы 1 000 сом. Буюмдар өзүнчө сатылбайт.",
            ru: "Шапка, горловик и перчатки для тренировок и прогулок в холодную погоду. Шнурки с фиксаторами позволяют отрегулировать посадку шапки и горловика. Перчатки можно скрепить между собой, чтобы не потерять одну из пары. Размеры — S–L. Цена — 1 000 сом за комплект. Предметы по отдельности не продаются.",
            en: "Beanie, neck warmer and gloves for training and walks in cold weather. Drawcords with toggles adjust the fit of the beanie and neck warmer. The gloves can be clipped together so one of the pair is not lost. Sizes S–L. Price 1,000 som per set. Items are not sold separately.",
        },
    },
    {
        id: 79,
        kind: "gloves",
        photo: "/dem/gloves/v01.jpg",
        hoverPhoto: "/dem/gloves/v02.jpg",
        gallery: [
            "/dem/gloves/v01.jpg",
            "/dem/gloves/v02.jpg",
            "/dem/gloves/v03.jpg",
        ],
        colors: ["black"],
        sizes: ["S", "M", "L"],
        price: { ky: "500", ru: "500", en: "500" },
        title: {
            ky: "DEM спорттук кол каптары",
            ru: "Спортивные перчатки DEM",
            en: "DEM sports gloves",
        },
        colorName: {
            ky: "кара",
            ru: "чёрные",
            en: "black",
        },
        description: {
            ky: "Сыртта машыгуу үчүн кара кол кап. Алакандагы рельеф топту кармаганга жардам берет, кенен кайыш билекке тыгыз жабышат. Өлчөмдөрү S–L. Баасы жубуна 500 сом.",
            ru: "Чёрные перчатки для тренировок на улице. Рельефный рисунок на ладонях помогает удерживать мяч, а широкие манжеты плотно прилегают к запястьям. Размеры — S–L. Цена — 500 сом за пару.",
            en: "Black gloves for outdoor training. The textured palms help hold the ball, and the wide cuffs sit snugly on the wrists. Sizes S–L. Price 500 som per pair.",
        },
    },
    {
        id: 80,
        kind: "thermal",
        photo: "/dem/thermal/v01.jpg",
        hoverPhoto: "/dem/thermal/v02.jpg",
        gallery: [
            "/dem/thermal/v01.jpg",
            "/dem/thermal/v02.jpg",
            "/dem/thermal/v03.jpg",
        ],
        colors: ["black"],
        sizes: ["3XS", "2XS", "XS", "S", "M", "L", "XL", "2XL", "3XL"],
        price: { ky: "1500", ru: "1500", en: "1500" },
        title: {
            ky: "Кара термо кийим DEM, начёс менен",
            ru: "Чёрное термобельё DEM с начёсом",
            en: "Black DEM thermal underwear with fleece",
        },
        colorName: {
            ky: "кара",
            ru: "чёрное",
            en: "black",
        },
        description: {
            ky: "Тегерек моюндуу лонгслив жана денеге жабышкан термо шым. Ички жумшак начёс муздак аба ырайында машыгууда жылуулукту сактоого жардам берет. Комплектти спорттук форманын астынан кийүүгө ыңгайлуу. Өлчөмдөрү 3XS–3XL. Комплекттин баасы 1 500 сом.",
            ru: "Лонгслив с круглым вырезом и облегающие термоштаны. Мягкий начёс с внутренней стороны помогает сохранять тепло во время тренировок в холодную погоду. Комплект удобно носить под спортивной формой. Размеры — 3XS, 2XS, XS, S, M, L, XL, 2XL, 3XL. Цена — 1 500 сом за комплект.",
            en: "Long-sleeve top with a round neck and fitted thermal pants. Soft fleece on the inside helps keep warmth during training in cold weather. The set is easy to wear under a sports kit. Sizes 3XS, 2XS, XS, S, M, L, XL, 2XL, 3XL. Price 1,500 som per set.",
        },
    },
    {
        id: 81,
        kind: "thermal",
        photo: "/dem/thermal-white/v01.jpg",
        hoverPhoto: "/dem/thermal-white/v02.jpg",
        gallery: [
            "/dem/thermal-white/v01.jpg",
            "/dem/thermal-white/v02.jpg",
            "/dem/thermal-white/v03.jpg",
        ],
        colors: ["white"],
        sizes: ["3XS", "2XS", "XS", "S", "M", "L", "XL", "2XL", "3XL"],
        price: { ky: "1500", ru: "1500", en: "1500" },
        title: {
            ky: "Ак термо кийим DEM, начёс менен",
            ru: "Белое термобельё DEM с начёсом",
            en: "White DEM thermal underwear with fleece",
        },
        colorName: {
            ky: "ак",
            ru: "белое",
            en: "white",
        },
        description: {
            ky: "Узун жеңдүү лонгслив жана эластик белдүү термо шым. Ички жумшак начёс жылуулукту сактоого жардам берет. Ак комплект ачык түстөгү форманын астынан машыгууга ылайык. Өлчөмдөрү 3XS–3XL. Комплекттин баасы 1 500 сом.",
            ru: "Лонгслив с длинными рукавами и термоштаны с эластичным поясом. Мягкий внутренний начёс помогает сохранять тепло. Белый комплект подойдёт для тренировок под светлой формой. Размеры — 3XS, 2XS, XS, S, M, L, XL, 2XL, 3XL. Цена — 1 500 сом за комплект.",
            en: "Long-sleeve top and thermal pants with an elastic waist. Soft fleece inside helps keep warmth. The white set is suited to training under a light-coloured kit. Sizes 3XS, 2XS, XS, S, M, L, XL, 2XL, 3XL. Price 1,500 som per set.",
        },
    },
];

function buildProduct(item: SourceItem, lang: Lang): CatalogProduct {
    const kind = kinds[item.kind];

    const details = [
        item.variant ? variantLabels[item.variant][lang] : "",
        item.colorName?.[lang] || item.colors.map((color) => colorNames[color][lang]).join("/"),
    ].filter(Boolean);

    // Every language gets the other languages' words as keywords, so a shopper typing
    // "форма" still finds the item while the site is in English.
    const keywords = [
        ...kind.keywords,
        ...BRAND_KEYWORDS,
        ...LANGS.flatMap((other) => [kind.title[other], kind.category[other]]),
        ...item.colors.flatMap((color) => LANGS.map((other) => colorNames[color][other])),
        ...(item.variant ? LANGS.map((other) => variantLabels[item.variant!][other]) : []),
        item.photo.split("/").pop()!.replace(/\.\w+$/, ""),
    ];

    return {
        id: item.id,
        category: item.category?.[lang] || kind.category[lang],
        title: item.title?.[lang] || (details.length ? `${kind.title[lang]} (${details.join(", ")})` : kind.title[lang]),
        photo: item.photo,
        hoverPhoto: item.hoverPhoto || item.gallery?.[1] || item.photo,
        ...(item.gallery?.length ? { gallery: item.gallery } : {}),
        line: item.line?.[lang] || "DEM",
        price: item.price?.[lang] || kind.price[lang],
        ...(item.sizes
            ? { sizes: Array.isArray(item.sizes) ? item.sizes : item.sizes[lang] }
            : kind.sizes
              ? { sizes: kind.sizes[lang] }
              : {}),
        ...(item.description?.[lang] ? { description: item.description[lang] } : {}),
        ...(item.colorName?.[lang] ? { colorName: item.colorName[lang] } : {}),
        ...(item.groupId ? { groupId: item.groupId } : {}),
        keywords: Array.from(new Set(keywords.map((word) => word.toLowerCase()))),
    };
}

export const catalogKY: Record<string, CatalogProduct[]> = Object.fromEntries(
    LANGS.map((lang) => [lang, sources.map((item) => buildProduct(item, lang))]),
);
