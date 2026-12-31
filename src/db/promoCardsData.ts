export type PromoCardSlideType = {
    id: number;
    image: string;
    /** Artwork for the stacked (below lg) card; falls back to `image`. */
    mobileImage?: string;
    title: string;
    subtitle: string;
    buttonText: string;
    buttonLink: string;
};

export type PromoCardGroupType = {
    id: number;
    slides: PromoCardSlideType[];
};

// Images live on the shop's own media storage (media.handsymarket.com).

export const promoCardsData: PromoCardGroupType[] = [
    {
        id: 1,
        slides: [
            {
                id: 1,
                image: "https://media.handsymarket.com/banners/2026/12/644d4ff377ad/full.webp",
                mobileImage: "https://media.handsymarket.com/banners/2026/12/ee87c0f200a1/full.webp",
                title: "Business gets the VIP treatment — exclusive perks for trade partners",
                subtitle: "Interior designers, architects, and builders.",
                buttonText: "Explore Trade Benefits",
                buttonLink: "/b2b",
            },
        ],
    },
    {
        id: 2,
        slides: [
            {
                id: 1,
                image: "https://media.handsymarket.com/banners/2026/12/50bc40f18c03/full.webp",
                mobileImage: "https://media.handsymarket.com/banners/2026/12/da30aab2c449/full.webp",
                title: "Buying in bulk? Décor, lighting and furniture in volume",
                subtitle: "Get a quote for bulk orders and gifting.",
                buttonText: "Get a Quote",
                buttonLink: "/bulk-orders-and-gifting",
            },
        ],
    },
];
