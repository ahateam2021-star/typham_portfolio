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
  href?: string;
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
  { label: "Services", href: "/#services" },
  { label: "Systems", href: "/#projects" },
  { label: "Websites", href: "/wordpress-websites" },
  { label: "Workflow", href: "/#automation" },
  { label: "Contact", href: "/#contact" },
];

export const services: Service[] = [
  {
    title: "Data processing & automation engineering",
    description: "Pipelines that collect, clean, transform, and move operational data without manual copy-paste work.",
    detail: "Python, SQL, CSV/Excel processing, web scraping, scheduled jobs, and repeatable business logic.",
  },
  {
    title: "Internal operations systems",
    description: "Lightweight tools for order tracking, workflow visibility, approvals, inventory, and reporting.",
    detail: "Status logic, dashboards, task views, operational rules, and handoff-ready internal workflows.",
  },
  {
    title: "Google Sheets database systems",
    description: "Spreadsheet ecosystems structured like practical databases for teams that need speed and visibility.",
    detail: "Complex formulas, Apps Script, mapped columns, reporting views, and database-style sheet architecture.",
  },
  {
    title: "N8N / API workflow orchestration",
    description: "Connected workflows that sync data across ecommerce platforms, sheets, apps, and internal tools.",
    detail: "API integrations, scheduled automations, webhook flows, service sync, and error-aware workflow routing.",
  },
  {
    title: "AI-assisted internal tools",
    description: "Rapidly prototyped tools and workflows that use AI to speed up operational problem solving.",
    detail: "AI-assisted coding, prompt workflows, internal utility generation, and fast solution experiments.",
  },
  {
    title: "Ecommerce operations support",
    description: "WordPress and Shopify experience applied to the operational problems behind online stores.",
    detail: "Store troubleshooting, plugin-oriented thinking, product data workflows, and backend process integration.",
  },
];

export const processSteps = [
  {
    title: "Map the operation",
    items: ["Identify manual steps", "Trace data sources", "Define bottlenecks and business rules"],
  },
  {
    title: "Structure the data",
    items: ["Clean messy datasets", "Design sheets or databases", "Define statuses and reports"],
  },
  {
    title: "Automate the workflow",
    items: ["Connect APIs", "Write Apps Script or Python", "Build API, Apps Script, or Python automation flows"],
  },
  {
    title: "Ship the tool",
    items: ["Test real cases", "Document the workflow", "Prepare team handoff"],
  },
];

export const webProjects: Project[] = [
  {
    title: "Order Management System Web App",
    date: "AI-assisted coding",
    category: "Next.js / Tailwind CSS",
    image: "/assets/automation/order-management-web-app.jpg",
    description:
      "A custom order dashboard built with Next.js, Tailwind CSS, and AI-assisted coding for tracking order details, customer data, and workflow status.",
  },
  {
    title: "N8N Automated Reporting Workflow",
    date: "AI-assisted automation",
    category: "N8N / reports + data sync",
    image: "/assets/automation/n8n-workflow-illustration-1.jpg",
    description:
      "An N8N reporting workflow shaped with AI-assisted prototyping to sync operational data into cleaner views teams can monitor without manual updates.",
  },
  {
    title: "Google Sheets Operations Database",
    date: "Internal system",
    category: "Sheets as database",
    image: "/assets/automation/orders-sheet.jpg",
    description:
      "A spreadsheet architecture that turns messy business data into mapped columns, statuses, formulas, and searchable views.",
  },
  {
    title: "Ecommerce Workflow Integration",
    date: "Store operations",
    category: "WordPress / Shopify support",
    image: "/assets/projects/Home-web-port-thumb-6naturalcraft.webp",
    description:
      "Operational website support that connects storefront activity with backend tracking, product data, and fulfillment workflows.",
  },
];

export const wordpressProjects: Project[] = [
  {
    title: "Controses",
    date: "Jan 21, 2025",
    category: "Floral ecommerce",
    image: "/assets/projects/controses.jpg",
    href: "/wordpress-websites/controses",
    description:
      "A polished online store concept for floral products, built around soft visuals, clear browsing paths, and product-focused presentation.",
  },
  {
    title: "AHAGroup Agency",
    date: "Jan 17, 2025",
    category: "Agency website",
    image: "/assets/projects/ahagroup.webp",
    href: "/wordpress-websites/ahagroup-agency",
    description:
      "A refined agency website using modular sections, high contrast, and sharp typography to present services clearly.",
  },
  {
    title: "Feetlux",
    date: "Jan 17, 2025",
    category: "Footwear ecommerce",
    image: "/assets/projects/feetlux.webp",
    href: "/wordpress-websites/feetlux",
    description:
      "A footwear storefront with product-led layouts, strong visual merchandising, and a clear path from browsing to purchase.",
  },
  {
    title: "NaturalGiftsCo",
    date: "Jan 17, 2025",
    category: "Natural products",
    image: "/assets/projects/natural-gifts.webp",
    href: "/wordpress-websites/naturalgiftsco",
    description:
      "A calm product catalog using natural visual cues, organized navigation, and a simple structure for online shopping.",
  },
  {
    title: "CraftAura",
    date: "Jan 16, 2025",
    category: "Bags and luggage",
    image: "/assets/projects/craftaura.webp",
    href: "/wordpress-websites/craftaura",
    description:
      "A polished store for bags and travel goods with a premium visual system and straightforward product discovery.",
  },
  {
    title: "TimeLessCrafts",
    date: "Jan 16, 2025",
    category: "Handmade store",
    image: "/assets/projects/timelesscrafts.webp",
    href: "/wordpress-websites/timelesscrafts",
    description:
      "A warm ecommerce experience for handmade products, combining soft visual tone with clean product presentation.",
  },
  {
    title: "ShoeJS US",
    date: "Jan 16, 2025",
    category: "Sports footwear",
    image: "/assets/projects/shoejs-us.webp",
    href: "/wordpress-websites/shoejs-us",
    description:
      "A sports-focused footwear store with bold product visuals, category-driven browsing, and a performance retail feel.",
  },
  {
    title: "Gear4FanSports",
    date: "Jan 16, 2025",
    category: "Sports merch ecommerce",
    image: "/assets/projects/gear4fansports.webp",
    href: "/wordpress-websites/gear4fansport",
    description:
      "A fan gear ecommerce concept designed around team merchandise, collection browsing, and strong storefront energy.",
  },
  {
    title: "Printsyfy",
    date: "Jan 16, 2025",
    category: "Camping ecommerce",
    image: "/assets/projects/printsyfy.webp",
    href: "/wordpress-websites/printsyfy",
    description:
      "A WordPress ecommerce site for outdoor gear, built around strong product visuals, clear category paths, and a practical shopping flow.",
  },
  {
    title: "FashionMarshall",
    date: "Feb 22, 2024",
    category: "Sneaker ecommerce",
    image: "/assets/projects/fashion-marshall.jpg",
    href: "/wordpress-websites/fashion-marshall",
    description:
      "A bold sneaker storefront with product-first composition, visual energy, and a layout made for browsing footwear collections.",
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
    title: "Build Store",
    tool: "WordPress",
    image: "/assets/projects/printsyfy.png",
    description:
      "Create the WordPress website, structure product pages, and prepare product data for daily order operations.",
  },
  {
    title: "Export Orders",
    tool: "N8N automation",
    image: "/assets/automation/n8n-workflow-illustration-1.jpg",
    description:
      "Run an N8N workflow that exports new orders every day and sends the order data into the tracking system.",
  },
  {
    title: "Store Data",
    tool: "Google Sheets",
    image: "/assets/automation/orders-sheet.jpg",
    description:
      "Use Google Sheets as the order database with mapped fields, product details, customer data, and workflow statuses.",
  },
  {
    title: "Manage Orders",
    tool: "Next.js web app",
    image: "/assets/automation/order-management-web-app.jpg",
    description:
      "Review, search, and manage orders in a custom order management system web app built for daily operations.",
  },
];

export const stats = [
  { value: "Data", label: "Processing pipelines" },
  { value: "Systems", label: "Internal tools and dashboards" },
  { value: "AI", label: "Workflow acceleration" },
];
