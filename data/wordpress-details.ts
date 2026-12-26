export type DetailImage = {
  alt: string;
  height: number;
  src: string;
  width: number;
};

export type DetailSection = {
  image: DetailImage;
  title: string;
};

export type WordPressProjectDetail = {
  createdDate: string;
  description?: string;
  galleryImages: DetailImage[];
  showcaseSections?: DetailSection[];
  screenshots: DetailImage[];
  slug: string;
  galleryTitle?: string;
  sourceHref?: string;
  showcaseTitle?: string;
  theme?: string;
  title: string;
  tools?: string[];
};

export const wordpressProjectDetails: WordPressProjectDetail[] = [
  {
    slug: "bestsportsteam",
    title: "Bestsportsteam",
    createdDate: "Dec 7, 2026",
    description:
      "Bestsportsteam is a fan apparel store with a theme built from the ground up for WooCommerce. Visitors can shop by sport, team, or collection. Product pages include name and number personalization, a size chart, and estimated delivery dates.",
    theme: "Custom theme",
    tools: ["WooCommerce", "PHP", "JavaScript", "Custom plugins"],
    galleryTitle: "Key screens",
    galleryImages: [
      {
        src: "/assets/wordpress-details/bestsportsteam/fh_top.webp",
        alt: "Bestsportsteam homepage with a stadium photo and links to each sport",
        width: 1440,
        height: 900,
      },
      {
        src: "/assets/wordpress-details/bestsportsteam/fs_top.webp",
        alt: "Bestsportsteam shop page with sport filters and product cards",
        width: 1440,
        height: 900,
      },
      {
        src: "/assets/wordpress-details/bestsportsteam/wp_product.webp",
        alt: "Bestsportsteam product page with size options and a personalization form",
        width: 1440,
        height: 900,
      },
    ],
    screenshots: [
      {
        src: "/assets/wordpress-details/bestsportsteam/homepage-full.webp",
        alt: "Bestsportsteam full homepage",
        width: 1440,
        height: 5508,
      },
      {
        src: "/assets/wordpress-details/bestsportsteam/shop-full.webp",
        alt: "Bestsportsteam full shop page",
        width: 1440,
        height: 2952,
      },
    ],
  },
  {
    slug: "gear4fansport-redesign",
    title: "Gear4FanSport Redesign",
    createdDate: "Nov 27, 2026",
    description:
      "This homepage redesign gives Gear4FanSport the feel of a sports campaign. A full-width stadium photo leads into category links, a featured hoodie, a filterable product selection, and a personalization section.",
    theme: "WoodMart",
    tools: ["Elementor", "WooCommerce", "HTML", "CSS"],
    galleryImages: [],
    screenshots: [
      {
        src: "/assets/wordpress-details/gear4fansport/homepage-full.webp",
        alt: "Gear4FanSport redesigned homepage",
        width: 1424,
        height: 4196,
      },
    ],
  },
  {
    slug: "controses",
    title: "Controses",
    createdDate: "Sep 20, 2023",
    description:
      "Controses is an online bookstore with a minimalist layout. A homepage slider presents featured books, followed by quick-view sections for easier browsing. The white background keeps attention on the covers, while contrasting buttons and simple menus support navigation.",
    sourceHref: "https://typham.id.vn/portfolio/controses/",
    showcaseTitle: "Slider (Homepage)",
    theme: "Woodmart",
    tools: ["Elementor", "WordPress", "Photoshop"],
    galleryImages: [
      {
        src: "/assets/wordpress-details/controses/Controses-slider-1.jpg",
        alt: "Controses homepage slider featuring It Starts With Us",
        width: 1170,
        height: 431,
      },
      {
        src: "/assets/wordpress-details/controses/Controses-slider-3.jpg",
        alt: "Controses homepage slider featuring The Paris Apartment",
        width: 1170,
        height: 431,
      },
      {
        src: "/assets/wordpress-details/controses/Controses-slider-2.jpg",
        alt: "Controses homepage slider featuring Sapiens",
        width: 1170,
        height: 431,
      },
    ],
    screenshots: [
      {
        src: "/assets/wordpress-details/controses/screencapture-controses-2025-01-21-14_55_26.webp",
        alt: "Controses full page screenshot",
        width: 1993,
        height: 6543,
      },
    ],
  },
  {
    slug: "ahagroup-agency",
    title: "AHAGroup Agency",
    createdDate: "Mar 10, 2024",
    description:
      "The AHAGroup Agency website combines a monochrome palette with a bold accent color to highlight key content. Large visuals, strong typography, and a modular layout present the agency and its products in a clear, consistent way.",
    sourceHref: "https://typham.id.vn/portfolio/ahagroup-agency/",
    showcaseTitle: "Slider (Homepage)",
    theme: "Bridge",
    tools: ["Elementor", "WordPress", "Photoshop"],
    galleryImages: [
      {
        src: "/assets/wordpress-details/ahagroup-agency/AHAgroup-slider-1.jpg",
        alt: "AHAGroup homepage slider featuring jackets",
        width: 726,
        height: 930,
      },
      {
        src: "/assets/wordpress-details/ahagroup-agency/AHAgroup-slider2.jpg",
        alt: "AHAGroup homepage slider featuring hoodies",
        width: 934,
        height: 930,
      },
      {
        src: "/assets/wordpress-details/ahagroup-agency/AHAgroup-slider-3.jpg",
        alt: "AHAGroup homepage slider featuring t-shirts",
        width: 1657,
        height: 930,
      },
      {
        src: "/assets/wordpress-details/ahagroup-agency/AHAgroup-slider4.jpg",
        alt: "AHAGroup homepage slider featuring wall art",
        width: 1657,
        height: 930,
      },
    ],
    screenshots: [
      {
        src: "/assets/wordpress-details/ahagroup-agency/screencapture-ahagroupagency-2025-01-17-16_04_21.webp",
        alt: "AHAGroup homepage full page screenshot",
        width: 1920,
        height: 5331,
      },
      {
        src: "/assets/wordpress-details/ahagroup-agency/screencapture-ahagroupagency-about-us-2025-01-21-11_10_08.webp",
        alt: "AHAGroup about page full page screenshot",
        width: 1920,
        height: 3881,
      },
    ],
  },
  {
    slug: "feetlux",
    title: "Feetlux",
    createdDate: "Sep 9, 2024",
    description:
      "Feetlux combines calm green tones with bright accents. Bold typography, clear navigation, and visible action buttons guide visitors from the homepage to each product category.",
    sourceHref: "https://typham.id.vn/portfolio/feetlux/",
    showcaseTitle: "Slider (Homepage)",
    theme: "Woodmart",
    tools: ["Elementor", "WordPress", "Photoshop"],
    galleryImages: [
      {
        src: "/assets/wordpress-details/feetlux/FL-slider-2.jpg",
        alt: "Feetlux homepage slider featuring Into The Forest",
        width: 1170,
        height: 562,
      },
      {
        src: "/assets/wordpress-details/feetlux/FL-slider-1.jpg",
        alt: "Feetlux homepage slider featuring Britt-Marie Was Here",
        width: 1170,
        height: 562,
      },
    ],
    screenshots: [
      {
        src: "/assets/wordpress-details/feetlux/screencapture-feetlux-2025-01-17-15_19_46-e1737428663189.webp",
        alt: "Feetlux full page screenshot",
        width: 1920,
        height: 6778,
      },
    ],
  },
  {
    slug: "naturalgiftsco",
    title: "NaturalGiftsCo",
    createdDate: "Dec 10, 2024",
    description:
      "NaturalGiftsCo uses soft greens and browns to reflect its natural product range. A clean layout, large category panels, and quality images help visitors browse the store with ease.",
    sourceHref: "https://typham.id.vn/portfolio/naturalgiftsco/",
    theme: "Hub",
    tools: ["Elementor", "WordPress", "Photoshop"],
    galleryImages: [],
    showcaseSections: [
      {
        title: "Vertical Slider (Homepage)",
        image: {
          src: "/assets/wordpress-details/naturalgiftsco/slide-leather.jpg",
          alt: "NaturalGiftsCo vertical homepage slider showcase",
          width: 1950,
          height: 2620,
        },
      },
      {
        title: "Categories (Homepage)",
        image: {
          src: "/assets/wordpress-details/naturalgiftsco/cate-hover-natural.jpg",
          alt: "NaturalGiftsCo homepage category hover showcase",
          width: 1950,
          height: 1781,
        },
      },
      {
        title: "Full Page (Homepage)",
        image: {
          src: "/assets/wordpress-details/naturalgiftsco/screencapture-naturalgiftsco-2025-01-17-11_33_411-e1737431893943.webp",
          alt: "NaturalGiftsCo homepage full page showcase",
          width: 1927,
          height: 7008,
        },
      },
    ],
    screenshots: [],
  },
  {
    slug: "craftaura",
    title: "CraftAura",
    createdDate: "Jan 7, 2025",
    description:
      "CraftAura pairs a minimalist layout with rich textures that suit its bags and luggage. A focused color palette, large visuals, and simple navigation keep attention on the products.",
    sourceHref: "https://typham.id.vn/portfolio/craftaura/",
    showcaseTitle: "Slider (Homepage)",
    theme: "Rey",
    tools: ["Elementor", "WordPress", "Photoshop"],
    galleryImages: [
      {
        src: "/assets/wordpress-details/craftaura/Craftaura-slider-1.jpg",
        alt: "CraftAura homepage slider featuring waterproof lightweight hiking bags",
        width: 1906,
        height: 930,
      },
      {
        src: "/assets/wordpress-details/craftaura/Craftaura-slider-2.jpg",
        alt: "CraftAura homepage slider featuring high capacity backpack",
        width: 1906,
        height: 930,
      },
      {
        src: "/assets/wordpress-details/craftaura/Craftaura-slider-3.jpg",
        alt: "CraftAura homepage slider featuring style and functionality",
        width: 1906,
        height: 930,
      },
    ],
    screenshots: [
      {
        src: "/assets/wordpress-details/craftaura/screencapture-craftaura-us-2025-01-16-16_34_02-e1737021056379.webp",
        alt: "CraftAura full page screenshot",
        width: 1920,
        height: 7870,
      },
    ],
  },
  {
    slug: "timelesscrafts",
    title: "TimeLessCrafts",
    createdDate: "Jan 10, 2025",
    description:
      "TimeLessCrafts uses warm, earthy colors and classic typography to present handmade and vintage-inspired products. Large images and a simple structure support comfortable browsing.",
    sourceHref: "https://typham.id.vn/portfolio/timelesscrafts/",
    showcaseTitle: "Slider (Homepage)",
    theme: "Rey",
    tools: ["Elementor", "WordPress", "Photoshop"],
    galleryImages: [
      {
        src: "/assets/wordpress-details/timelesscrafts/Timelesscraft-slider-1.jpg",
        alt: "TimeLessCrafts homepage slider featuring Secto Design pendant lights",
        width: 1906,
        height: 814,
      },
      {
        src: "/assets/wordpress-details/timelesscrafts/Timelesscraft-slider-2.jpg",
        alt: "TimeLessCrafts homepage slider featuring a Natural Bamboo pendant light",
        width: 1906,
        height: 814,
      },
    ],
    screenshots: [
      {
        src: "/assets/wordpress-details/timelesscrafts/screencapture-timelesscrafts-us-2025-01-16-15_57_59.webp",
        alt: "TimeLessCrafts full page screenshot",
        width: 1920,
        height: 6096,
      },
    ],
  },
  {
    slug: "shoejs-us",
    title: "ShoeJS US",
    createdDate: "May 10, 2024",
    description:
      "The ShoeJS US website combines bold typography with bright accents that draw attention to product images. A minimalist layout and simple navigation make the collection easy to browse.",
    sourceHref: "https://typham.id.vn/portfolio/shoejs-us/",
    showcaseTitle: "Slider (Homepage)",
    theme: "Woodmart",
    tools: ["Elementor", "WordPress", "Photoshop"],
    galleryImages: [
      {
        src: "/assets/wordpress-details/shoejs-us/SJ-slider-1.jpg",
        alt: "ShoeJS US homepage slider featuring Houston Texans 2024 jerseys",
        width: 1906,
        height: 749,
      },
      {
        src: "/assets/wordpress-details/shoejs-us/SJ-slider-2.jpg",
        alt: "ShoeJS US homepage slider featuring Philadelphia Phillies 2024 spring jersey",
        width: 1906,
        height: 749,
      },
    ],
    screenshots: [
      {
        src: "/assets/wordpress-details/shoejs-us/screencapture-shoejsus-2025-01-16-14_47_15.webp",
        alt: "ShoeJS US full page screenshot",
        width: 1920,
        height: 5973,
      },
    ],
  },
  {
    slug: "gear4fansport",
    title: "Gear4FanSports",
    createdDate: "Jul 29, 2024",
    description:
      "Gear4FanSports uses a neutral base with bright accents to highlight key products and promotions. Clear categories for apparel, shoes, and home accessories help sports fans find items quickly.",
    sourceHref: "https://typham.id.vn/portfolio/gear4fansport/",
    showcaseTitle: "Slider (Homepage)",
    theme: "Woodmart",
    tools: ["Elementor", "WordPress", "Photoshop"],
    galleryImages: [
      {
        src: "/assets/wordpress-details/gear4fansport/GF-slider-2.webp",
        alt: "Gear4FanSports homepage slider featuring fan favorite sports t-shirts",
        width: 1170,
        height: 493,
      },
      {
        src: "/assets/wordpress-details/gear4fansport/GF-slider-1.webp",
        alt: "Gear4FanSports homepage slider featuring athletic fan gear sweaters",
        width: 1170,
        height: 493,
      },
      {
        src: "/assets/wordpress-details/gear4fansport/GF-Slider-3.webp",
        alt: "Gear4FanSports homepage slider featuring team spirit hoodies",
        width: 1170,
        height: 493,
      },
    ],
    screenshots: [
      {
        src: "/assets/wordpress-details/gear4fansport/screencapture-gear4fansport-2025-01-16-11_15_54-e1737427194927.webp",
        alt: "Gear4FanSports full page screenshot",
        width: 1920,
        height: 6125,
      },
    ],
  },
  {
    slug: "printsyfy",
    title: "Printsyfy",
    createdDate: "Jan 3, 2025",
    description:
      "Printsyfy uses a neutral palette that keeps attention on product images and essential information. Camping products are organized into backpacks, accessories, clothing, footwear, and sleeping equipment.",
    sourceHref: "https://typham.id.vn/portfolio/printsyfy/",
    theme: "Betheme",
    tools: ["Elementor", "WordPress", "Photoshop"],
    galleryImages: [],
    screenshots: [
      {
        src: "/assets/wordpress-details/printsyfy/screencapture-printsyfy-2025-01-16-09_18_35.webp",
        alt: "Printsyfy full page screenshot",
        width: 1920,
        height: 6129,
      },
    ],
  },
  {
    slug: "fashion-marshall",
    title: "Fashion Marshall",
    createdDate: "Nov 6, 2023",
    description:
      "Fashion Marshall is a WordPress sneaker store with a bold, image-led interface. Large product visuals and a strong layout present new footwear releases.",
    sourceHref: "https://typham.id.vn/portfolio/fashion-marshall/",
    showcaseTitle: "Slider (Homepage)",
    theme: "Woodmart",
    tools: ["Elementor", "WordPress", "Photoshop"],
    galleryImages: [
      {
        src: "/assets/wordpress-details/fashion-marshall/FM-slider-1.jpg",
        alt: "Fashion Marshall homepage slider featuring Yeezy Collections",
        width: 1906,
        height: 933,
      },
      {
        src: "/assets/wordpress-details/fashion-marshall/FM-slider-2.jpg",
        alt: "Fashion Marshall homepage slider featuring Air Max Collection",
        width: 1906,
        height: 933,
      },
      {
        src: "/assets/wordpress-details/fashion-marshall/FM-slider-3.jpg",
        alt: "Fashion Marshall homepage slider featuring Air Jordan 1 Collection",
        width: 1906,
        height: 933,
      },
    ],
    screenshots: [
      {
        src: "/assets/wordpress-details/fashion-marshall/fashionmarshall-us-2025-01-16-09_38_15-e1737431496326.webp",
        alt: "Fashion Marshall full page screenshot",
        width: 1910,
        height: 6091,
      },
    ],
  },
];

export function getWordPressProjectDetail(slug: string) {
  return wordpressProjectDetails.find((project) => project.slug === slug);
}
