import type { PromoCardSlideType } from "./promoCardsData";

/**
 * The homepage bento: one tall banner, two stacked beside it. Same shape as a
 * promo card slide, with `subtitle` rendered as the small eyebrow above the
 * title.
 *
 * Artwork is the catalogue's own lifestyle photography (square, 1254px), so
 * each banner shows a product the link actually leads to. `imagePosition`
 * picks the focal point when a square photo is cropped to a wide tile.
 */
export type PromoBentoCardType = PromoCardSlideType & {
    imagePosition?: string;
};

// Images live on the shop's own media storage (media.handsymarket.com).

export const promoBentoData: PromoBentoCardType[] = [
    {
        id: 1,
        image: "https://media.handsymarket.com/products/2026/12/f5eb88d58052/full.webp",
        subtitle: "Lighting",
        title: "Light That Sets the Mood",
        buttonText: "Shop Lighting",
        buttonLink: "/collections/lighting",
        imagePosition: "50% 30%",
    },
    {
        id: 2,
        image: "https://media.handsymarket.com/products/2026/12/bca101325385/full.webp",
        subtitle: "Kitchen & Dining",
        title: "Hand-Carved Acacia for Your Table",
        buttonText: "Shop Kitchen & Dining",
        buttonLink: "/collections/kitchen-dining",
        imagePosition: "50% 60%",
    },
    {
        id: 3,
        image: "https://media.handsymarket.com/products/2026/12/f4541f788e6e/full.png",
        subtitle: "Furniture",
        title: "Statement Pieces, Made to Last",
        buttonText: "Shop Furniture",
        buttonLink: "/collections/furniture",
        imagePosition: "50% 55%",
    },
];
