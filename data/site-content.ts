import { tools } from "@/data/tools";

export type Offer = {
  title: string;
  description: string;
  examples: string[];
  href: string;
};

export type Service = {
  title: string;
  description: string;
  detail: string;
};

export const websiteGroups = ["Sports and fashion", "Home and lifestyle", "Books and business"] as const;

export type WebsiteGroup = (typeof websiteGroups)[number];

export type Project = {
  title: string;
  date: string;
  category: string;
  image: string;
  description: string;
  group?: WebsiteGroup;
  href?: string;
};

export type Collection = {
  title: string;
  date: string;
  image: string;
  description: string;
  posters?: CollectionPoster[];
};

export type CollectionPoster = {
  title: string;
  image: string;
  description: string;
  height: number;
  width: number;
};

export type AutomationStep = {
  title: string;
  tool: string;
  image: string;
  description: string;
};

export type Solution = {
  id: string;
  problem: string;
  answer: string;
  build: string[];
  before: string;
  after: string;
  tools: string[];
  link: { label: string; href: string };
};

export type OperationProcessStep = {
  title: string;
  description: string;
  outcome: string;
};

export type OperationProject = {
  id: string;
  shortTitle: string;
  title: string;
  image: string;
  imageAlt: string;
  problem: string;
  built: string;
  result: string;
  tags: string[];
};

export const navItems = [
  { label: "Services", href: "/#services" },
  { label: "Tools", href: "/tools" },
  { label: "Automation", href: "/#automation" },
  { label: "Websites", href: "/wordpress-websites" },
  { label: "Process", href: "/#process" },
];

export const contactInfo = {
  email: "thanhy0208@gmail.com",
  phoneLabel: "(+84) 942192416",
  phoneHref: "tel:+84942192416",
};

export const contactTopics = ["Internal tool", "Customer tool", "Workflow automation", "Reporting", "Website or store"];

export const offers: Offer[] = [
  {
    title: "Internal tools",
    description: "One private place for your team to manage requests, approvals, and reports.",
    examples: ["Dashboards", "Approvals", "Data entry"],
    href: "/#systems",
  },
  {
    title: "Customer tools",
    description: "Pages where customers can order, book, and track without emailing you.",
    examples: ["Order tracking", "Booking forms", "Client portals"],
    href: "/tools/custom-product-fields",
  },
  {
    title: "Workflow automation",
    description: "Your apps pass data to each other and ask a person only when it matters.",
    examples: ["Reports", "Data sync", "Notifications"],
    href: "/#automation",
  },
  {
    title: "Websites and stores",
    description: "WordPress and Shopify stores that are easy to shop and easy to update.",
    examples: ["Storefronts", "Product pages", "Plugins"],
    href: "/wordpress-websites",
  },
];

export const workflowServices = [
  {
    area: "Finance",
    tasks: "Recurring reports, ready to approve",
    steps: [
      { label: "Trigger", text: "A new file arrives, or the reporting date is reached." },
      { label: "Check", text: "Required fields and totals are checked." },
      { label: "Update", text: "Records go to the right sheet or database." },
      { label: "Review", text: "You approve the summary." },
    ],
  },
  {
    area: "Customer support",
    tasks: "Requests sorted, replies drafted",
    steps: [
      { label: "Trigger", text: "A customer sends an email or a form." },
      { label: "Check", text: "AI finds the topic and the urgency." },
      { label: "Update", text: "The request goes to the right person." },
      { label: "Review", text: "Your team edits the draft and sends it." },
    ],
  },
  {
    area: "Marketing",
    tasks: "Campaign drafts, on schedule",
    steps: [
      { label: "Trigger", text: "A product is added to the plan." },
      { label: "Check", text: "Product facts and brand rules are collected." },
      { label: "Update", text: "Text and image drafts fill the schedule." },
      { label: "Review", text: "You approve before anything is published." },
    ],
  },
  {
    area: "Data",
    tasks: "One record, the same in every app",
    steps: [
      { label: "Trigger", text: "A record changes in one app." },
      { label: "Check", text: "Formats, duplicates, and gaps are checked." },
      { label: "Update", text: "Every connected app gets the change." },
      { label: "Review", text: "Exceptions are listed for you to decide." },
    ],
  },
  {
    area: "Operations",
    tasks: "Requests and tasks, always up to date",
    steps: [
      { label: "Trigger", text: "A request, order, or task is created." },
      { label: "Check", text: "The details are checked against your rules." },
      { label: "Update", text: "The status is saved in one shared place." },
      { label: "Notify", text: "The right person gets a message." },
    ],
  },
];

export const solutions: Solution[] = [
  {
    id: "custom-tools",
    problem: "Software that does not fit the process",
    answer: "A custom tool designed around how your business works",
    build: [
      "Internal applications for your team",
      "External applications for customers and partners",
      "Integration with your existing sheets and systems",
    ],
    before: "The team relies on workarounds and disconnected applications.",
    after: "One focused tool supports the process from start to finish.",
    tools: ["Claude", "Codex", "Next.js", "APIs"],
    link: { label: "View custom tools", href: "/tools" },
  },
  {
    id: "reports",
    problem: "Time-consuming reporting",
    answer: "Scheduled reports with consistent data",
    build: [
      "Data is collected from your applications and files",
      "Python or SQL applies the same cleaning rules each time",
      "An AI-assisted summary is sent to your team",
    ],
    before: "Staff collect files, clean data, and rebuild the same report.",
    after: "Managers receive a finished report and can focus on decisions.",
    tools: ["n8n", "Python", "SQL", "Claude"],
    link: { label: "View the reporting workflow", href: "/#system-reporting" },
  },
  {
    id: "sheets",
    problem: "Inconsistent spreadsheet data",
    answer: "A structured spreadsheet that works as a database",
    build: [
      "Standard columns, dropdowns, and status rules",
      "Formulas that highlight items needing attention",
      "Custom menu actions for repeated tasks",
    ],
    before: "Each team member records information differently.",
    after: "Everyone works with the same fields, statuses, and rules.",
    tools: ["Google Sheets", "Apps Script", "SQL"],
    link: { label: "View the operations sheet", href: "/#system-sheets" },
  },
  {
    id: "store",
    problem: "An outdated online store",
    answer: "A clear storefront that is easy to manage",
    build: [
      "Home, category, and product pages",
      "Product data organized for daily operations",
      "Banners and visuals aligned with your brand",
    ],
    before: "Visitors struggle to find products and the next step.",
    after: "Customers follow a clear path from homepage to checkout.",
    tools: ["WordPress", "Shopify", "Elementor", "Photoshop"],
    link: { label: "View website projects", href: "/wordpress-websites" },
  },
  {
    id: "orders",
    problem: "Repeated manual data entry",
    answer: "Automated data collection and recording",
    build: [
      "New records are collected on a schedule",
      "Each value is mapped to the correct field",
      "The team is notified when something new arrives",
    ],
    before: "Staff export, paste, and correct data by hand.",
    after: "New records are saved in a consistent format, ready to use.",
    tools: ["n8n", "Make", "WooCommerce", "Google Sheets"],
    link: { label: "View an example", href: "/#system-export" },
  },
  {
    id: "status",
    problem: "Limited visibility of daily work",
    answer: "A central dashboard for daily operations",
    build: [
      "Search by record, customer, or product",
      "Clear statuses from start to finish",
      "Direct links to related files and pages",
    ],
    before: "Information is spread across chats, sheets, and browser tabs.",
    after: "The full record is available from a single search.",
    tools: ["Next.js", "AppSheet", "Google Sheets"],
    link: { label: "View an example", href: "/#system-dashboard" },
  },
];

export const operationProcess: OperationProcessStep[] = [
  {
    title: "Discover",
    description: "We map your current process and the data behind it.",
    outcome: "A written scope",
  },
  {
    title: "Design",
    description: "I plan the data, the rules, and the screens.",
    outcome: "A plan to approve",
  },
  {
    title: "Build",
    description: "I build with Claude and Codex, review the code, and test real cases.",
    outcome: "A working system",
  },
  {
    title: "Deliver",
    description: "I launch it, document it, and train your team.",
    outcome: "A full handover",
  },
];

export const operationProjects: OperationProject[] = [
  {
    id: "system-reporting",
    shortTitle: "Reporting",
    title: "Reporting workflow",
    image: "/assets/systems/reporting.webp",
    imageAlt: "n8n workflow that sorts files in Google Drive and adds rows to Google Sheets",
    problem: "Files, uploads, and finance reports were repeated by hand.",
    built: "n8n flows that start from Telegram or a schedule, sort files in Drive, and record data in Sheets.",
    result: "The team gets a finished summary in chat.",
    tags: ["n8n", "Telegram", "Google Drive"],
  },
  {
    id: "system-dashboard",
    shortTitle: "Order dashboard",
    title: "Order dashboard",
    image: "/assets/tools/orders-hub.webp",
    imageAlt: "Order dashboard with status filters, an order list, and tracking for a sample order",
    problem: "Orders, customers, and supplier notes lived in separate sheets.",
    built: "A private web app that reads each supplier sheet and matches records by order ID.",
    result: "Search, status, and tracking share one screen.",
    tags: ["Next.js", "Tailwind CSS", "Google Sheets"],
  },
  {
    id: "system-sheets",
    shortTitle: "Operations sheet",
    title: "Operations sheet",
    image: "/assets/systems/operations-sheet.webp",
    imageAlt: "Order spreadsheet with status colors beside its Apps Script code",
    problem: "Long order lists were hard to read and filter.",
    built: "A structured Google Sheet with status rules, colors, and a tracking menu.",
    result: "Refunds and open orders stand out at once.",
    tags: ["Google Sheets", "Apps Script"],
  },
  {
    id: "system-mobile",
    shortTitle: "Mobile app",
    title: "Mobile order app",
    image: "/assets/systems/mobile-app.webp",
    imageAlt: "Phone screens of an AppSheet app with an order list and a product detail",
    problem: "The full spreadsheet did not work on a phone.",
    built: "An AppSheet app with product photos, delivery status, and filters.",
    result: "The team checks orders from anywhere.",
    tags: ["AppSheet", "Google Sheets"],
  },
  {
    id: "system-export",
    shortTitle: "Order export",
    title: "Daily order export",
    image: "/assets/systems/order-export.webp",
    imageAlt: "Make scenario that sends WooCommerce orders to Google Sheets and Telegram",
    problem: "Store orders were copied into a sheet by hand.",
    built: "A daily automation that maps each WooCommerce order to Sheets and Telegram.",
    result: "New orders are recorded every day without typing.",
    tags: ["Make", "WooCommerce", "Telegram"],
  },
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
    image: "/assets/automation/order-management-masked.webp",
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
    title: "Bestsportsteam",
    date: "Dec 7, 2026",
    category: "Fan apparel store",
    group: "Sports and fashion",
    image: "/assets/projects/bestsportsteam.webp",
    href: "/wordpress-websites/bestsportsteam",
    description:
      "Shop by sport or team, with personalized jerseys and a custom theme.",
  },
  {
    title: "Gear4FanSport Redesign",
    date: "Nov 27, 2026",
    category: "Homepage redesign",
    group: "Sports and fashion",
    image: "/assets/projects/gear4fansport.webp",
    href: "/wordpress-websites/gear4fansport-redesign",
    description:
      "A campaign-style homepage with one featured product and direct category links.",
  },
  {
    title: "Controses",
    date: "Sep 20, 2023",
    category: "Online bookstore",
    group: "Books and business",
    image: "/assets/projects/controses.jpg",
    href: "/wordpress-websites/controses",
    description:
      "A calm white layout that lets the book covers stand out.",
  },
  {
    title: "AHAGroup Agency",
    date: "Mar 10, 2024",
    category: "Agency website",
    group: "Books and business",
    image: "/assets/projects/ahagroup.webp",
    href: "/wordpress-websites/ahagroup-agency",
    description:
      "A monochrome agency site with one bold accent and large product visuals.",
  },
  {
    title: "Feetlux",
    date: "Sep 9, 2024",
    category: "eBook store",
    group: "Books and business",
    image: "/assets/projects/feetlux.webp",
    href: "/wordpress-websites/feetlux",
    description:
      "Green, nature-inspired visuals with direct access to each category.",
  },
  {
    title: "NaturalGiftsCo",
    date: "Dec 10, 2024",
    category: "Natural products",
    group: "Home and lifestyle",
    image: "/assets/projects/natural-gifts.webp",
    href: "/wordpress-websites/naturalgiftsco",
    description:
      "Earthy tones, a vertical slider, and large category panels.",
  },
  {
    title: "CraftAura",
    date: "Jan 7, 2025",
    category: "Bags and luggage",
    group: "Home and lifestyle",
    image: "/assets/projects/craftaura.webp",
    href: "/wordpress-websites/craftaura",
    description:
      "A bold red opening and simple navigation for bags and luggage.",
  },
  {
    title: "TimeLessCrafts",
    date: "Jan 10, 2025",
    category: "Lighting ecommerce",
    group: "Home and lifestyle",
    image: "/assets/projects/timelesscrafts.webp",
    href: "/wordpress-websites/timelesscrafts",
    description:
      "Warm tones and classic type for handmade, vintage-inspired lighting.",
  },
  {
    title: "ShoeJS US",
    date: "May 10, 2024",
    category: "Sports apparel ecommerce",
    group: "Sports and fashion",
    image: "/assets/projects/shoejs-us.webp",
    href: "/wordpress-websites/shoejs-us",
    description:
      "Bold type and bright product images, centered on jerseys.",
  },
  {
    title: "Gear4FanSports",
    date: "Jul 29, 2024",
    category: "Sports merch ecommerce",
    group: "Sports and fashion",
    image: "/assets/projects/gear4fansports.webp",
    href: "/wordpress-websites/gear4fansport",
    description:
      "Strong team colors and clearly organized apparel categories.",
  },
  {
    title: "Printsyfy",
    date: "Jan 3, 2025",
    category: "Camping ecommerce",
    group: "Home and lifestyle",
    image: "/assets/projects/printsyfy.webp",
    href: "/wordpress-websites/printsyfy",
    description:
      "Camping gear sorted into packs, clothing, footwear, and sleep.",
  },
  {
    title: "Fashion Marshall",
    date: "Nov 6, 2023",
    category: "Sneaker ecommerce",
    group: "Sports and fashion",
    image: "/assets/projects/fashion-marshall.jpg",
    href: "/wordpress-websites/fashion-marshall",
    description:
      "Large product images and a bold layout for new sneaker releases.",
  },
];

export const collections: Collection[] = [
  {
    title: "Ripped Roster",
    date: "Nov 23-27, 2023",
    image: "/assets/collections/torn-paper.jpg",
    description:
      "A sports poster series using torn-paper framing to create energy, motion, and strong athlete focus.",
    posters: [
      {
        title: "Edmonton Oilers Torn Ice",
        image: "/assets/collections/ripped-roster/oilers.webp",
        width: 1000,
        height: 1414,
        description:
          "An NHL poster built around sharp orange tear marks, arena texture, and a forward-driving athlete cutout for a high-impact game-day feel.",
      },
      {
        title: "Golden State Warriors Thirty",
        image: "/assets/collections/ripped-roster/warriors.webp",
        width: 1000,
        height: 1414,
        description:
          "A bold basketball composition using Warriors yellow and blue, oversized numbering, scratched texture, and vertical player typography.",
      },
      {
        title: "Purdue Court Motion",
        image: "/assets/collections/ripped-roster/purdue.webp",
        width: 1000,
        height: 1414,
        description:
          "A college basketball poster with court-diagram overlays, black-and-gold torn-paper layers, and an action pose centered on speed.",
      },
      {
        title: "Kansas City Chiefs Red Line",
        image: "/assets/collections/ripped-roster/chiefs.webp",
        width: 1000,
        height: 1414,
        description:
          "A football poster using deep red energy, torn white negative space, and flame-like accents to frame a quarterback-focused layout.",
      },
      {
        title: "New York Yankees Blue Break",
        image: "/assets/collections/ripped-roster/yankees.webp",
        width: 1000,
        height: 1414,
        description:
          "A baseball poster with a saturated Yankees blue field, ripped edge details, bat and ball elements, and a clean editorial athlete crop.",
      },
    ],
  },
  {
    title: "Athletic Numerical Showcase",
    date: "Nov-Dec 2023",
    image: "/assets/collections/numerical.jpg",
    description:
      "A poster collection that combines team spirit, athlete movement, and stylized numbers.",
    posters: [
      {
        title: "Philadelphia Eagles Number One",
        image: "/assets/collections/athletic-numerical/eagles.webp",
        width: 1000,
        height: 1414,
        description:
          "A clean NFL poster built around a translucent number one, layered Eagles athletes, and a soft stadium texture for depth.",
      },
      {
        title: "Boston Bruins Number Two",
        image: "/assets/collections/athletic-numerical/bruins.webp",
        width: 1000,
        height: 1414,
        description:
          "A hockey composition with Bruins black and gold, stacked player movement, and a large numeral anchor behind the roster group.",
      },
      {
        title: "Cleveland Cavaliers Number Three",
        image: "/assets/collections/athletic-numerical/cavaliers.webp",
        width: 1000,
        height: 1414,
        description:
          "A basketball poster using Cavaliers wine tones, three-player motion, and a bold numeric base to create a strong team showcase.",
      },
      {
        title: "Texas Rangers Number Four",
        image: "/assets/collections/athletic-numerical/rangers.webp",
        width: 1000,
        height: 1414,
        description:
          "A baseball layout with Rangers blue accents, multiple player cutouts, and a wide number four shape filled with cloud texture.",
      },
      {
        title: "NCAA Number Five",
        image: "/assets/collections/athletic-numerical/ncaa.webp",
        width: 1000,
        height: 1414,
        description:
          "A collegiate multi-sport poster combining baseball, football, and basketball athletes around a large red number five centerpiece.",
      },
    ],
  },
  {
    title: "Sporting Legends: A Tribute in Squares",
    date: "Dec 4-6, 2023",
    image: "/assets/collections/square-concept.jpg",
    description:
      "A square-based sports concept with iconic athletes, bold spacing, and clean editorial composition.",
    posters: [
      {
        title: "Milwaukee Brewers Square Tribute",
        image: "/assets/collections/sporting-legends/brewers.webp",
        width: 1000,
        height: 1414,
        description:
          "A baseball poster using Milwaukee blue and gold, repeated script lettering, and a cheese-square motif to frame layered Brewers player cutouts.",
      },
      {
        title: "Toronto Maple Leafs Ice Block",
        image: "/assets/collections/sporting-legends/maple-leafs.webp",
        width: 1000,
        height: 1414,
        description:
          "A hockey poster built around an icy square block, frosted texture, and vertical Maple Leafs typography to create a cold, high-energy composition.",
      },
      {
        title: "Tampa Bay Buccaneers Fire Square",
        image: "/assets/collections/sporting-legends/buccaneers.webp",
        width: 1000,
        height: 1414,
        description:
          "A football poster using gray smoke, red vertical structure, flame accents, and square framing to give the quarterback artwork a cinematic finish.",
      },
    ],
  },
  {
    title: "Cubed Horizons: A Landpieces Collection",
    date: "Aug-Oct 2022",
    image: "/assets/collections/cubed-horizons.jpg",
    description:
      "A landscape collection presented as cubic dioramas, mixing real places with playful surreal scenes.",
    posters: [
      {
        title: "Landpieces 01: Ha Long Bay",
        image: "/assets/collections/cubed-horizons/ha-long-bay.webp",
        width: 1000,
        height: 1250,
        description:
          "A floating cube diorama of Ha Long Bay, blending limestone cliffs, green water, boats, and an underwater side view into one compact landscape.",
      },
      {
        title: "Landpieces 02: Hoan Kiem Lake",
        image: "/assets/collections/cubed-horizons/hoan-kiem-lake.webp",
        width: 1000,
        height: 1250,
        description:
          "A dreamlike Hoan Kiem Lake scene with the tower lit at the center, reflected water, birds, and turtles visible through the cube walls.",
      },
      {
        title: "Landpieces 03: Ocean",
        image: "/assets/collections/cubed-horizons/ocean.webp",
        width: 1000,
        height: 1250,
        description:
          "A compact ocean island with turquoise water, fish-filled sides, a small sailboat, and a quiet mountain rising from the cube surface.",
      },
      {
        title: "Landpieces 04: Desert",
        image: "/assets/collections/cubed-horizons/desert.webp",
        width: 1000,
        height: 1250,
        description:
          "A warm desert block with layered sand, camels, dry branches, rock towers, and a bird overhead for a cinematic arid-world study.",
      },
      {
        title: "Landpieces 05: Rome",
        image: "/assets/collections/cubed-horizons/rome.webp",
        width: 1000,
        height: 1250,
        description:
          "A Roman cube featuring the Colosseum, stone paths, earth-cut sides, glowing windows, and birds to frame the ancient landmark.",
      },
      {
        title: "Landpieces 06: Moon",
        image: "/assets/collections/cubed-horizons/moon.webp",
        width: 1000,
        height: 1250,
        description:
          "A lunar landscape block with cratered rock, satellites, a lander, and an astronaut, turning the moon surface into a miniature stage.",
      },
      {
        title: "Landpieces 07: Cursed Tree",
        image: "/assets/collections/cubed-horizons/cursed-tree.webp",
        width: 1000,
        height: 1250,
        description:
          "A dry cursed-tree diorama with cracked ground, skeletal remains, an owl, and muted sand tones for a stark survival mood.",
      },
      {
        title: "Landpieces 08: Frozen Lake",
        image: "/assets/collections/cubed-horizons/frozen-lake.webp",
        width: 1000,
        height: 1250,
        description:
          "A frozen lake cube with icy mountain walls, a red cabin, deep blue shadows, and a carved block edge that emphasizes the cold depth.",
      },
      {
        title: "Landpieces 09: Hakone Shrine",
        image: "/assets/collections/cubed-horizons/hakone-shrine.webp",
        width: 1000,
        height: 1250,
        description:
          "A calm shrine scene with torii gates standing over reflective water, pink atmosphere, birds, and stone textures inside the cube.",
      },
      {
        title: "Landpieces 10: Halloween",
        image: "/assets/collections/cubed-horizons/halloween.webp",
        width: 1000,
        height: 1250,
        description:
          "A Halloween cube with twisted trees, glowing pumpkins, a central grave marker, and warm orange light over dark soil textures.",
      },
      {
        title: "Landpieces 11: Farm",
        image: "/assets/collections/cubed-horizons/farm.webp",
        width: 1000,
        height: 1250,
        description:
          "A farm landscape block with golden grass, hay bales, a red barn, a windmill, and a cow placed in a quiet rural composition.",
      },
      {
        title: "Landpieces 12: UFO Farm",
        image: "/assets/collections/cubed-horizons/ufo-farm.webp",
        width: 1000,
        height: 1250,
        description:
          "A surreal farm cube where a UFO beam lifts objects above an abandoned house, mixing rural textures with a playful sci-fi twist.",
      },
    ],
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
    image: "/assets/automation/order-management-masked.webp",
    description:
      "Review, search, and manage orders in a custom order management system web app built for daily operations.",
  },
];

// The site shows selected work only, so each total ends with "+".
export const proofLinks = [
  { value: `${tools.length}+`, label: "custom tools", href: "/#tools" },
  { value: `${operationProjects.length}+`, label: "business systems", href: "/#systems" },
  { value: `${wordpressProjects.length}+`, label: "websites", href: "/#wordpress-websites" },
];
