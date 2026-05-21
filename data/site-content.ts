export type Service = {
  title: string;
  description: string;
  detail: string;
};

export type Project = {
  title: string;
  date: string;
  category: string;
  image: string;
  description: string;
};

export type Collection = {
  title: string;
  date: string;
  image: string;
  description: string;
};

export type AutomationStep = {
  title: string;
  tool: string;
  image: string;
  description: string;
};

export const navItems = [
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Automation", href: "#automation" },
  { label: "Contact", href: "#contact" },
];

export const services: Service[] = [
  {
    title: "WordPress websites",
    description: "Responsive business websites built around clear structure, fast editing, and practical launch needs.",
    detail: "Hosting setup, theme customization, core pages, visual polish, and handoff-ready layouts.",
  },
  {
    title: "Ecommerce stores",
    description: "Product-led storefronts with clean browsing, clear categories, and conversion-focused page flow.",
    detail: "WooCommerce setup, product pages, collection pages, navigation, and brand-aligned visuals.",
  },
  {
    title: "Graphic and banner design",
    description: "Campaign visuals, hero banners, poster sets, and product graphics made to support each website.",
    detail: "Photoshop composites, web-ready exports, poster collections, and promotional assets.",
  },
  {
    title: "Make.com automation",
    description: "Business workflows that connect apps, fetch data, and reduce manual admin work.",
    detail: "API triggers, scenarios, scheduled jobs, data routing, and operational alerts.",
  },
  {
    title: "Google Sheets systems",
    description: "Structured spreadsheets that act as lightweight databases for orders, customers, and inventory.",
    detail: "Mapped columns, status logic, tracking views, and workflow-friendly data structure.",
  },
  {
    title: "AppSheet tools",
    description: "Simple internal apps for searching, updating, and managing business data from desktop or mobile.",
    detail: "Search views, filters, edit forms, and app interfaces powered by sheet data.",
  },
];

export const processSteps = [
  {
    title: "Set up the foundation",
    items: ["Choose hosting and domain", "Install WordPress", "Configure store basics"],
  },
  {
    title: "Design the experience",
    items: ["Select the right theme", "Customize pages and navigation", "Shape product and service pages"],
  },
  {
    title: "Create the visuals",
    items: ["Design banners", "Create promotional graphics", "Optimize images for web"],
  },
];

export const webProjects: Project[] = [
  {
    title: "Printsyfy",
    date: "Jan 3, 2025",
    category: "Camping ecommerce",
    image: "/assets/projects/printsyfy.png",
    description:
      "A clean outdoor gear store with strong product imagery, clear category paths, and a camping-focused visual identity.",
  },
  {
    title: "FashionMarshall",
    date: "Nov 6, 2023",
    category: "Sneaker ecommerce",
    image: "/assets/projects/fashionmarshall.jpg",
    description:
      "A bold footwear storefront with dynamic visuals and a product-first layout for sneaker browsing.",
  },
  {
    title: "AHAGroup Agency",
    date: "Mar 10, 2024",
    category: "Agency website",
    image: "/assets/projects/ahagroup.png",
    description:
      "A refined agency site using sharp typography, modular sections, and strong contrast to guide visitors.",
  },
  {
    title: "TimelessCrafts",
    date: "Jan 10, 2025",
    category: "Handmade store",
    image: "/assets/projects/timelesscrafts.jpg",
    description:
      "A warm artisanal shopping experience with earthy visuals and elegant product presentation.",
  },
  {
    title: "CraftAura",
    date: "Jan 7, 2025",
    category: "Bags and luggage",
    image: "/assets/projects/craftaura.jpg",
    description:
      "A polished store for premium bags and travel goods, pairing minimalist structure with rich product visuals.",
  },
  {
    title: "NaturalGiftsCo",
    date: "Dec 10, 2024",
    category: "Natural products",
    image: "/assets/projects/natural-gifts.png",
    description:
      "A calm ecommerce site with natural tones, organized navigation, and a product catalog built for easy browsing.",
  },
];

export const collections: Collection[] = [
  {
    title: "Ripped Roster",
    date: "Nov 23-27, 2023",
    image: "/assets/collections/torn-paper.jpg",
    description:
      "A sports poster series using torn-paper framing to create energy, motion, and strong athlete focus.",
  },
  {
    title: "Athletic Numerical Showcase",
    date: "Nov-Dec 2023",
    image: "/assets/collections/numerical.jpg",
    description:
      "A poster collection that combines team spirit, athlete movement, and stylized numbers.",
  },
  {
    title: "Sporting Legends",
    date: "Dec 4-6, 2023",
    image: "/assets/collections/square-concept.jpg",
    description:
      "A square-based sports concept with iconic athletes, bold spacing, and clean editorial composition.",
  },
  {
    title: "Cubed Horizons",
    date: "Aug-Oct 2022",
    image: "/assets/collections/cubed-horizons.jpg",
    description:
      "A landscape collection presented as cubic dioramas, mixing real places with playful surreal scenes.",
  },
];

export const automationSteps: AutomationStep[] = [
  {
    title: "Connect the source",
    tool: "Make.com",
    image: "/assets/automation/orders-sheet.jpg",
    description:
      "Connect an ecommerce API and create a scenario that fetches orders, customer data, inventory, or sales figures.",
  },
  {
    title: "Structure the data",
    tool: "Google Sheets",
    image: "/assets/automation/automation-dashboard.jpg",
    description:
      "Export clean data into mapped columns so the sheet becomes a searchable and maintainable workflow database.",
  },
  {
    title: "Build the interface",
    tool: "AppSheet",
    image: "/assets/automation/appsheet-interface.jpg",
    description:
      "Turn the sheet into a simple internal app with search, filters, edit actions, and mobile-friendly management views.",
  },
];

export const stats = [
  { value: "4+", label: "Years in the field" },
  { value: "70+", label: "Website and design projects" },
  { value: "3", label: "Automation tools connected" },
];
