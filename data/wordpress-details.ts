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
  sourceHref: string;
  showcaseTitle?: string;
  theme?: string;
  title: string;
  tools?: string[];
};

export const wordpressProjectDetails: WordPressProjectDetail[] = [
  {
    slug: "controses",
    title: "Controses",
    createdDate: "Sep 20, 2023",
    description:
      "Controses is a minimalist online bookstore with a clean, user-friendly layout. The homepage highlights featured books in a prominent slider, followed by quick-view sections for easy browsing. A neutral white background emphasizes vibrant book covers, while contrasting buttons enhance navigation. The site uses a modern, cohesive design with intuitive menus for a seamless shopping experience.",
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
        src: "/assets/wordpress-details/controses/screencapture-controses-2025-01-21-14_55_26.png",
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
      "AHAGroup Agency's website exudes a refined and contemporary elegance, merging a monochromatic palette with bold accent hues that draw attention to key elements. The design flows effortlessly with sleek transitions, sharp typography, and a modular layout that balances professionalism with creativity, inviting users to explore with a sense of purpose and intrigue.",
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
        src: "/assets/wordpress-details/ahagroup-agency/screencapture-ahagroupagency-2025-01-17-16_04_21.png",
        alt: "AHAGroup homepage full page screenshot",
        width: 1920,
        height: 5331,
      },
      {
        src: "/assets/wordpress-details/ahagroup-agency/screencapture-ahagroupagency-about-us-2025-01-21-11_10_08.png",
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
      "Feetlux stands out with a chic and vibrant aesthetic, blending calming green and dynamic accents to create a visually engaging experience. The seamless layout harmonizes bold typography with intuitive navigation, ensuring every component, from product images to call-to-action buttons, enhances both style and functionality.",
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
        src: "/assets/wordpress-details/feetlux/screencapture-feetlux-2025-01-17-15_19_46-e1737428663189.png",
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
      "NaturalGiftsCo features a harmonious blend of earthy tones, such as soft greens and browns, reflecting its commitment to natural and eco-friendly products. The layout is clean and organized, with high-quality images and intuitive navigation, creating a cohesive and inviting user experience.",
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
          src: "/assets/wordpress-details/naturalgiftsco/screencapture-naturalgiftsco-2025-01-17-11_33_411-e1737431893943.png",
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
      "CraftAura's website radiates contemporary elegance, blending minimalist design with rich textures that echo the artistry of their premium bags and luggage. The harmonious color palette, striking visuals, and seamless navigation create an experience as stylish and functional as the products themselves.",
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
        src: "/assets/wordpress-details/craftaura/screencapture-craftaura-us-2025-01-16-16_34_02-e1737021056379.png",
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
      "TimeLessCrafts showcases a charming and elegant design that celebrates artisanal craftsmanship with a warm, earthy color palette. The site pairs classic typography with high-quality visuals, offering an immersive shopping experience for handmade and vintage-inspired products.",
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
        src: "/assets/wordpress-details/timelesscrafts/screencapture-timelesscrafts-us-2025-01-16-15_57_59.png",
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
      "ShoeJSUS's website exudes a sleek, contemporary vibe, blending bold typography with vibrant accents that make the product imagery pop. Its minimalist layout, paired with smooth navigation, creates an immersive shopping experience where style meets simplicity, captivating sneaker enthusiasts at every click.",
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
        src: "/assets/wordpress-details/shoejs-us/screencapture-shoejsus-2025-01-16-14_47_15.png",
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
      "Gear4FanSports's website features a dynamic and user-friendly design, utilizing a neutral color palette with vibrant accents to highlight key products and promotions. The site employs high-quality imagery and intuitive navigation, categorizing items such as apparel, shoes, and home accessories, facilitating a seamless shopping experience for sports enthusiasts.",
    sourceHref: "https://typham.id.vn/portfolio/gear4fansport/",
    showcaseTitle: "Slider (Homepage)",
    theme: "Woodmart",
    tools: ["Elementor", "WordPress", "Photoshop"],
    galleryImages: [
      {
        src: "/assets/wordpress-details/gear4fansport/GF-slider-2.png",
        alt: "Gear4FanSports homepage slider featuring fan favorite sports t-shirts",
        width: 1170,
        height: 493,
      },
      {
        src: "/assets/wordpress-details/gear4fansport/GF-slider-1.png",
        alt: "Gear4FanSports homepage slider featuring athletic fan gear sweaters",
        width: 1170,
        height: 493,
      },
      {
        src: "/assets/wordpress-details/gear4fansport/GF-Slider-3.png",
        alt: "Gear4FanSports homepage slider featuring team spirit hoodies",
        width: 1170,
        height: 493,
      },
    ],
    screenshots: [
      {
        src: "/assets/wordpress-details/gear4fansport/screencapture-gear4fansport-2025-01-16-11_15_54-e1737427194927.png",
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
      "Printsyfy's website features a clean and user-friendly design, with a neutral color palette that emphasizes product images and essential information. The homepage showcases high-quality visuals of camping gear, organized into categories like backpacks, accessories, clothing, footwear, and sleeping equipment, facilitating easy navigation for users seeking specific items.",
    sourceHref: "https://typham.id.vn/portfolio/printsyfy/",
    theme: "Betheme",
    tools: ["Elementor", "WordPress", "Photoshop"],
    galleryImages: [],
    screenshots: [
      {
        src: "/assets/wordpress-details/printsyfy/screencapture-printsyfy-2025-01-16-09_18_35.png",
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
      "FashionMarshall is an online sneaker haven, crafted through WordPress, boasting a dynamic and visually rich interface that highlights the latest in footwear fashion with a design as bold and striking as the sneakers themselves.",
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
        src: "/assets/wordpress-details/fashion-marshall/fashionmarshall-us-2025-01-16-09_38_15-e1737431496326.png",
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
