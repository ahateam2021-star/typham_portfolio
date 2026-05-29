export type DetailImage = {
  alt: string;
  height: number;
  src: string;
  width: number;
};

export type WordPressProjectDetail = {
  createdDate: string;
  galleryImages: DetailImage[];
  screenshots: DetailImage[];
  slug: string;
  sourceHref: string;
  title: string;
};

export const wordpressProjectDetails: WordPressProjectDetail[] = [
  {
    slug: "controses",
    title: "Controses",
    createdDate: "Sep 20, 2023",
    sourceHref: "https://typham.id.vn/portfolio/controses/",
    galleryImages: [
      {
        src: "/assets/wordpress-details/controses/Controses-slider-1.jpg",
        alt: "Controses homepage showcase",
        width: 1170,
        height: 431,
      },
      {
        src: "/assets/wordpress-details/controses/Controses-slider-2.jpg",
        alt: "Controses product page showcase",
        width: 1170,
        height: 431,
      },
      {
        src: "/assets/wordpress-details/controses/Controses-slider-3.jpg",
        alt: "Controses responsive website showcase",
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
    sourceHref: "https://typham.id.vn/portfolio/ahagroup-agency/",
    galleryImages: [
      {
        src: "/assets/wordpress-details/ahagroup-agency/AHAgroup-slider-1.jpg",
        alt: "AHAGroup homepage detail",
        width: 726,
        height: 930,
      },
      {
        src: "/assets/wordpress-details/ahagroup-agency/AHAgroup-slider2.jpg",
        alt: "AHAGroup services detail",
        width: 934,
        height: 930,
      },
      {
        src: "/assets/wordpress-details/ahagroup-agency/AHAgroup-slider-3.jpg",
        alt: "AHAGroup brand showcase",
        width: 1657,
        height: 930,
      },
      {
        src: "/assets/wordpress-details/ahagroup-agency/AHAgroup-slider4.jpg",
        alt: "AHAGroup website showcase",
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
    sourceHref: "https://typham.id.vn/portfolio/feetlux/",
    galleryImages: [
      {
        src: "/assets/wordpress-details/feetlux/FL-slider-1.jpg",
        alt: "Feetlux store homepage showcase",
        width: 1170,
        height: 562,
      },
      {
        src: "/assets/wordpress-details/feetlux/FL-slider-2.jpg",
        alt: "Feetlux product showcase",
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
    sourceHref: "https://typham.id.vn/portfolio/naturalgiftsco/",
    galleryImages: [],
    screenshots: [
      {
        src: "/assets/wordpress-details/naturalgiftsco/screencapture-naturalgiftsco-2025-01-17-11_33_411-e1737431893943.png",
        alt: "NaturalGiftsCo full page screenshot",
        width: 1927,
        height: 7008,
      },
    ],
  },
  {
    slug: "craftaura",
    title: "CraftAura",
    createdDate: "Jan 7, 2025",
    sourceHref: "https://typham.id.vn/portfolio/craftaura/",
    galleryImages: [
      {
        src: "/assets/wordpress-details/craftaura/Craftaura-slider-1.jpg",
        alt: "CraftAura homepage showcase",
        width: 1906,
        height: 930,
      },
      {
        src: "/assets/wordpress-details/craftaura/Craftaura-slider-2.jpg",
        alt: "CraftAura product showcase",
        width: 1906,
        height: 930,
      },
      {
        src: "/assets/wordpress-details/craftaura/Craftaura-slider-3.jpg",
        alt: "CraftAura ecommerce showcase",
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
    sourceHref: "https://typham.id.vn/portfolio/timelesscrafts/",
    galleryImages: [
      {
        src: "/assets/wordpress-details/timelesscrafts/Timelesscraft-slider-1.jpg",
        alt: "TimeLessCrafts homepage showcase",
        width: 1906,
        height: 814,
      },
      {
        src: "/assets/wordpress-details/timelesscrafts/Timelesscraft-slider-2.jpg",
        alt: "TimeLessCrafts catalog showcase",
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
    sourceHref: "https://typham.id.vn/portfolio/shoejs-us/",
    galleryImages: [
      {
        src: "/assets/wordpress-details/shoejs-us/SJ-slider-1.jpg",
        alt: "ShoeJS US homepage showcase",
        width: 1906,
        height: 749,
      },
      {
        src: "/assets/wordpress-details/shoejs-us/SJ-slider-2.jpg",
        alt: "ShoeJS US product showcase",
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
    sourceHref: "https://typham.id.vn/portfolio/gear4fansport/",
    galleryImages: [
      {
        src: "/assets/wordpress-details/gear4fansport/GF-slider-1.png",
        alt: "Gear4FanSports homepage showcase",
        width: 1170,
        height: 493,
      },
      {
        src: "/assets/wordpress-details/gear4fansport/GF-slider-2.png",
        alt: "Gear4FanSports product showcase",
        width: 1170,
        height: 493,
      },
      {
        src: "/assets/wordpress-details/gear4fansport/GF-Slider-3.png",
        alt: "Gear4FanSports shopping showcase",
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
    sourceHref: "https://typham.id.vn/portfolio/printsyfy/",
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
    title: "FashionMarshall",
    createdDate: "Nov 6, 2023",
    sourceHref: "https://typham.id.vn/portfolio/fashion-marshall/",
    galleryImages: [
      {
        src: "/assets/wordpress-details/fashion-marshall/FM-slider-1.jpg",
        alt: "FashionMarshall homepage showcase",
        width: 1906,
        height: 933,
      },
      {
        src: "/assets/wordpress-details/fashion-marshall/FM-slider-2.jpg",
        alt: "FashionMarshall product showcase",
        width: 1906,
        height: 933,
      },
      {
        src: "/assets/wordpress-details/fashion-marshall/FM-slider-3.jpg",
        alt: "FashionMarshall ecommerce showcase",
        width: 1906,
        height: 933,
      },
    ],
    screenshots: [
      {
        src: "/assets/wordpress-details/fashion-marshall/fashionmarshall-us-2025-01-16-09_38_15-e1737431496326.png",
        alt: "FashionMarshall full page screenshot",
        width: 1910,
        height: 6091,
      },
    ],
  },
];

export function getWordPressProjectDetail(slug: string) {
  return wordpressProjectDetails.find((project) => project.slug === slug);
}
