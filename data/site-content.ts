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

export type OperationFocus = {
  title: string;
  description: string;
  tags: string[];
};

export type OperationProcessStep = {
  title: string;
  description: string;
};

export type OperationProject = {
  title: string;
  category: string;
  image: string;
  description: string;
  tags: string[];
};

export const navItems = [
  { label: "Systems", href: "/#systems" },
  { label: "Websites", href: "/wordpress-websites" },
  { label: "Contact", href: "/#contact" },
];

export const operationFocus: OperationFocus[] = [
  {
    title: "Automation & data systems engineering",
    description:
      "N8N workflows, AI-integrated systems, Python, SQL, CSV/Excel processing, web scraping, scheduled jobs, and repeatable logic for automating manual business tasks.",
    tags: ["Python", "SQL", "N8N", "AI systems","Scheduled jobs"],
  },
  {
    title: "Google Sheets & Apps Script systems",
    description:
      "Google Sheets database design, Apps Script automation, formulas, mapped columns, dashboards, and reporting workflows for teams that need fast operational visibility.",
    tags: ["Google Sheets", "Apps Script", "Formulas", "Dashboards", "Reports"],
  },
  {
    title: "Ecommerce operations support",
    description:
      "Building WordPress and Shopify websites, then supporting the operational problems behind them: product data, order tracking, troubleshooting, and backend workflows.",
    tags: ["WordPress", "Shopify", "Website builds", "Product data", "Order workflows"],
  },
];

export const operationProcess: OperationProcessStep[] = [
  {
    title: "Map",
    description: "Find manual steps, data sources, and bottlenecks.",
  },
  {
    title: "Structure",
    description: "Design sheets, fields, statuses, formulas, and reports.",
  },
  {
    title: "Automate",
    description: "Connect N8N, APIs, Apps Script, AI tools, and schedules.",
  },
  {
    title: "Handoff",
    description: "Test real cases, document the workflow, and prepare team use.",
  },
];

export const operationProjects: OperationProject[] = [
  {
    title: "Order Management System",
    category: "Internal dashboard",
    image: "/assets/automation/order-management-web-app.jpg",
    description: "Dashboard for order details, customer data, and workflow status.",
    tags: ["Orders", "Workflow status"],
  },
  {
    title: "Automated Reporting Workflow",
    category: "N8N + AI automation",
    image: "/assets/automation/n8n-workflow-illustration-1.jpg",
    description: "N8N workflow for turning repetitive manual reporting into scheduled, cleaner views.",
    tags: ["N8N", "AI-ready"],
  },
  {
    title: "Google Sheets Operations Database",
    category: "Sheets + Apps Script",
    image: "/assets/automation/orders-sheet.jpg",
    description: "Structured Google Sheets system with mapped columns, formulas, statuses, and Apps Script automation.",
    tags: ["Sheets", "Apps Script"],
  },
  {
    title: "Ecommerce Workflow Integration",
    category: "Store operations",
    image: "/assets/projects/Home-web-port-thumb-6naturalcraft.webp",
    description: "WordPress / Shopify website builds connected to backend tracking, product data, and fulfillment workflows.",
    tags: ["WordPress", "Shopify"],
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
    date: "Sep 20, 2023",
    category: "Online bookstore",
    image: "/assets/projects/controses.jpg",
    href: "/wordpress-websites/controses",
    description:
      "A minimalist online bookstore with a clean layout, prominent homepage book slider, quick-view browsing sections, and a neutral visual system that keeps book covers in focus.",
  },
  {
    title: "AHAGroup Agency",
    date: "Mar 10, 2024",
    category: "Agency website",
    image: "/assets/projects/ahagroup.webp",
    href: "/wordpress-websites/ahagroup-agency",
    description:
      "A refined agency website with a monochromatic palette, bold accent color, sharp typography, sleek transitions, and modular sections that balance professionalism with creativity.",
  },
  {
    title: "Feetlux",
    date: "Sep 9, 2024",
    category: "eBook store",
    image: "/assets/projects/feetlux.webp",
    href: "/wordpress-websites/feetlux",
    description:
      "A vibrant eBook storefront using calming green accents, bold typography, nature-inspired hero imagery, and clear calls to action for browsing digital books.",
  },
  {
    title: "NaturalGiftsCo",
    date: "Dec 10, 2024",
    category: "Natural products",
    image: "/assets/projects/natural-gifts.webp",
    href: "/wordpress-websites/naturalgiftsco",
    description:
      "A clean ecommerce experience with earthy tones, high-quality product imagery, intuitive navigation, and separated homepage sections for sliders, categories, and full-page browsing.",
  },
  {
    title: "CraftAura",
    date: "Jan 7, 2025",
    category: "Bags and luggage",
    image: "/assets/projects/craftaura.webp",
    href: "/wordpress-websites/craftaura",
    description:
      "A premium bags and luggage storefront with minimalist structure, rich textures, bold red hero visuals, and smooth navigation for product discovery.",
  },
  {
    title: "TimeLessCrafts",
    date: "Jan 10, 2025",
    category: "Lighting ecommerce",
    image: "/assets/projects/timelesscrafts.webp",
    href: "/wordpress-websites/timelesscrafts",
    description:
      "An elegant lighting storefront with warm earthy tones, classic typography, refined product imagery, and a polished shopping flow for handmade, vintage-inspired pieces.",
  },
  {
    title: "ShoeJS US",
    date: "May 10, 2024",
    category: "Sports apparel ecommerce",
    image: "/assets/projects/shoejs-us.webp",
    href: "/wordpress-websites/shoejs-us",
    description:
      "A sleek sports apparel storefront with bold typography, vibrant product imagery, minimalist structure, and smooth navigation for jersey-focused shopping.",
  },
  {
    title: "Gear4FanSports",
    date: "Jul 29, 2024",
    category: "Sports merch ecommerce",
    image: "/assets/projects/gear4fansports.webp",
    href: "/wordpress-websites/gear4fansport",
    description:
      "A dynamic sports merchandise storefront with vibrant product accents, clear apparel categories, high-quality imagery, and smooth shopping paths for fan gear.",
  },
  {
    title: "Printsyfy",
    date: "Jan 3, 2025",
    category: "Camping ecommerce",
    image: "/assets/projects/printsyfy.webp",
    href: "/wordpress-websites/printsyfy",
    description:
      "A clean camping ecommerce site with neutral tones, high-quality outdoor product visuals, and clear categories for backpacks, accessories, clothing, footwear, and sleeping gear.",
  },
  {
    title: "Fashion Marshall",
    date: "Nov 6, 2023",
    category: "Sneaker ecommerce",
    image: "/assets/projects/fashion-marshall.jpg",
    href: "/wordpress-websites/fashion-marshall",
    description:
      "A dynamic sneaker storefront with a visually rich interface, bold product imagery, and an energetic layout for browsing the latest footwear collections.",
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
