export type HeroDataType = {
    id: number | string,
    title: string,
    description: string,
    thumbnail: string,
    /** Portrait artwork for phones; falls back to `thumbnail` when absent. */
    mobileThumbnail?: string,
}

// Images live on the shop's own media storage (media.handsymarket.com).

export const heroData: HeroDataType[] = [
    {
        "id": 1,
        "title": "Handcrafted Wooden Furniture, Made to Last",
        "description": "Solid wood furniture and home decor crafted by independent Indian artisans — shop single pieces or order in bulk for your business.",
        "thumbnail": "https://media.handsymarket.com/banners/2026/12/f063a87de4f4/full.webp",
        "mobileThumbnail": "https://media.handsymarket.com/banners/2026/12/962744be3f92/full.webp",
    },
    {
        "id": 2,
        "title": "Home Decor With Real Craftsmanship",
        "description": "From dining tables to wall art, every piece is shaped and finished by hand — not mass-produced.",
        "thumbnail": "https://media.handsymarket.com/banners/2026/12/f539640cf9be/full.webp",
        "mobileThumbnail": "https://media.handsymarket.com/banners/2026/12/3500991a80df/full.webp",
    },
    {
        "id": 3,
        "title": "Wholesale Wooden Furniture, Shipped Worldwide",
        "description": "Retailers, hospitality buyers, and designers source handcrafted wood furniture from us in bulk, with export shipping to 30+ countries.",
        "thumbnail": "https://media.handsymarket.com/banners/2026/12/76ddbf721371/full.webp",
        "mobileThumbnail": "https://media.handsymarket.com/banners/2026/12/2d3b80e304c7/full.webp",
    },
]