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
  { label: "Systems", href: "#projects" },
  { label: "Websites", href: "#wordpress-websites" },
  { label: "Workflow", href: "#automation" },
  { label: "Contact", href: "#contact" },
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
    title: "AppSheet and low-code apps",
    description: "CRUD-style internal apps that make sheet and database workflows searchable, editable, and mobile-friendly.",
    detail: "AppSheet interfaces, filters, forms, approval flows, dashboards, and fast operational prototypes.",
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
    items: ["Connect APIs", "Write Apps Script or Python", "Build N8N and AppSheet flows"],
  },
  {
    title: "Ship the tool",
    items: ["Test real cases", "Document the workflow", "Prepare team handoff"],
  },
];

export const webProjects: Project[] = [
  {
    title: "Order Management System",
    date: "Operations system",
    category: "Data + workflow tracking",
    image: "/assets/automation/orders-sheet.jpg",
    description:
      "A structured order workflow for tracking status, customer details, fulfillment steps, and operational exceptions.",
  },
  {
    title: "Automated Reporting Workflow",
    date: "Automation system",
    category: "Reports + data sync",
    image: "/assets/automation/n8n-workflow-illustration.jpg",
    description:
      "A reporting flow that pulls operational data into cleaner views so teams can monitor work without manual updates.",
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
    title: "AppSheet Internal Tool",
    date: "Low-code app",
    category: "Mobile operations UI",
    image: "/assets/automation/appsheet-interface.jpg",
    description:
      "A low-code interface for searching, filtering, editing, and managing operational data from desktop or mobile.",
  },
  {
    title: "Ecommerce Workflow Integration",
    date: "Store operations",
    category: "WordPress / Shopify support",
    image: "/assets/projects/printsyfy.png",
    description:
      "Operational website support that connects storefront activity with backend tracking, product data, and fulfillment workflows.",
  },
  {
    title: "AI-Assisted Tool Prototype",
    date: "Rapid prototype",
    category: "AI workflow builder",
    image: "/assets/automation/automation-dashboard.jpg",
    description:
      "A fast internal-tool prototype approach that uses AI-assisted development to move from problem idea to usable workflow.",
  },
];

export const wordpressProjects: Project[] = [
  {
    title: "Printsyfy",
    date: "Jan 3, 2025",
    category: "Camping ecommerce",
    image: "/assets/projects/printsyfy.png",
    description:
      "A WordPress ecommerce site for outdoor gear, built around strong product visuals, clear category paths, and a practical shopping flow.",
  },
  {
    title: "FashionMarshall",
    date: "Nov 6, 2023",
    category: "Sneaker ecommerce",
    image: "/assets/projects/fashionmarshall.jpg",
    description:
      "A bold sneaker storefront with product-first composition, visual energy, and a layout made for browsing footwear collections.",
  },
  {
    title: "AHAGroup Agency",
    date: "Mar 10, 2024",
    category: "Agency website",
    image: "/assets/projects/ahagroup.png",
    description:
      "A refined agency website using modular sections, high contrast, and sharp typography to present services clearly.",
  },
  {
    title: "TimelessCrafts",
    date: "Jan 10, 2025",
    category: "Handmade store",
    image: "/assets/projects/timelesscrafts.jpg",
    description:
      "A warm ecommerce experience for handmade products, combining soft visual tone with clean product presentation.",
  },
  {
    title: "CraftAura",
    date: "Jan 7, 2025",
    category: "Bags and luggage",
    image: "/assets/projects/craftaura.jpg",
    description:
      "A polished store for bags and travel goods with a premium visual system and straightforward product discovery.",
  },
  {
    title: "NaturalGiftsCo",
    date: "Dec 10, 2024",
    category: "Natural products",
    image: "/assets/projects/natural-gifts.png",
    description:
      "A calm product catalog using natural visual cues, organized navigation, and a simple structure for online shopping.",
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
    title: "Collect",
    tool: "Data sources",
    image: "/assets/automation/orders-sheet.jpg",
    description:
      "Crawl, import, or fetch data from APIs, CSV files, ecommerce platforms, spreadsheets, or internal sources.",
  },
  {
    title: "Clean",
    tool: "Processing logic",
    image: "/assets/automation/automation-dashboard.jpg",
    description:
      "Transform messy inputs into stable fields, statuses, reports, and workflow-ready operational structure.",
  },
  {
    title: "Connect",
    tool: "N8N / APIs",
    image: "/assets/automation/orders-sheet.jpg",
    description:
      "Sync systems with Apps Script, N8N, APIs, Python scripts, scheduled jobs, or webhook-based automation.",
  },
  {
    title: "Operate",
    tool: "Internal tool",
    image: "/assets/automation/appsheet-interface.jpg",
    description:
      "Expose the workflow through dashboards, AppSheet apps, reporting views, or team-facing management tools.",
  },
];

export const stats = [
  { value: "Data", label: "Processing pipelines" },
  { value: "Systems", label: "Internal tools and dashboards" },
  { value: "AI", label: "Workflow acceleration" },
];
