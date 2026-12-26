import type { DetailImage } from "@/data/wordpress-details";

export type ToolScreen = DetailImage & {
  title: string;
  description: string;
};

export type ToolNote = {
  title: string;
  description: string;
};

export type ToolDetail = {
  overview: string;
  outcome: string;
  steps: ToolNote[];
  screens: ToolScreen[];
  features: ToolNote[];
  safeguards: string[];
};

// Kept apart from tools.ts, so the gallery does not send this text to the browser.
export const toolDetails: Record<string, ToolDetail> = {
  "productops-studio": {
    overview:
      "ProductOps Studio brings the full catalog process into one desktop application. It is organized in the order the work happens: get products, prepare them, then publish. Each area opens as a short guided setup with a review step before anything runs.",
    outcome: "A catalog can move from source pages to a store-ready import in one place, with a record of every run.",
    steps: [
      { title: "Get products", description: "Collect items from supported store pages, or build new products from options and templates." },
      { title: "Prepare", description: "Convert between store formats, check the CSV, fix common errors, and host the images." },
      { title: "Review", description: "Read the plan, the unmapped fields, and the warnings before the run starts." },
      { title: "Publish", description: "Import to Shopify or WooCommerce with saved progress and a final report." },
    ],
    screens: [
      {
        title: "Home",
        description: "Tools are grouped by stage, so a new user can see where to begin.",
        src: "/assets/tools/productops-studio/home.webp",
        alt: "ProductOps Studio home screen with tools grouped by stage",
        width: 1600,
        height: 1000,
      },
      {
        title: "Collect products",
        description: "Choose the type of result and which AI command line tool, Codex or Claude, should read the page layout.",
        src: "/assets/tools/productops-studio/collect.webp",
        alt: "Crawler setup with a choice between Codex CLI and Claude CLI",
        width: 1600,
        height: 1000,
      },
      {
        title: "Define options",
        description: "Set sizes, colors, and other options once for a new product.",
        src: "/assets/tools/productops-studio/options.webp",
        alt: "Product creator screen for product options",
        width: 1600,
        height: 1000,
      },
      {
        title: "Check variants",
        description: "Review the generated variants and prices before export.",
        src: "/assets/tools/productops-studio/variants.webp",
        alt: "Product creator screen listing generated variants",
        width: 1600,
        height: 1000,
      },
      {
        title: "Convert a catalog",
        description: "Add a CSV. The application detects its format and inspects the content.",
        src: "/assets/tools/productops-studio/convert.webp",
        alt: "Converter screen with one sample CSV selected and inspected",
        width: 1600,
        height: 1000,
      },
      {
        title: "Work with spreadsheets",
        description: "Combine files, update Google Sheets, or group rows into text files.",
        src: "/assets/tools/productops-studio/spreadsheets.webp",
        alt: "Spreadsheets screen with a choice of goals",
        width: 1600,
        height: 1000,
      },
      {
        title: "Review results",
        description: "See the counts, the duration, and the next action after each run.",
        src: "/assets/tools/productops-studio/results.webp",
        alt: "Results screen with a completed sample run",
        width: 1600,
        height: 1000,
      },
    ],
    features: [
      { title: "Many store platforms", description: "Reads catalogs from Shopify, WooCommerce, Etsy, BigCommerce, Magento, Wix, and several marketplaces." },
      { title: "AI-assisted page reading", description: "Claude or Codex can identify how a store page is built, so less setup is needed." },
      { title: "Audit and repair", description: "Finds catalog errors and shows a trial run before it changes a file." },
      { title: "Resumable work", description: "Long jobs save their progress and can continue after an interruption." },
      { title: "Image hosting", description: "Uploads image folders, replaces links in a CSV, and tests that each link opens." },
      { title: "Product creation", description: "Builds variants from options, pricing rules, and reusable templates." },
    ],
    safeguards: [
      "Nothing is collected or published until the user starts the run.",
      "Run history is stored on the computer and does not include passwords or access keys.",
    ],
  },
  "product-link-miner": {
    overview:
      "Product Link Miner works in the browser side panel, next to the store page being reviewed. It offers three clear tasks: discover links, extract details, and create a store import. Each task follows the same path from source to results.",
    outcome: "Product research becomes a repeatable process with clean files at the end.",
    steps: [
      { title: "Choose a task", description: "Start with links, product details, or a store import file." },
      { title: "Configure and preview", description: "Test the detected fields on the current page and correct them if needed." },
      { title: "Run", description: "Pause, resume, or stop at any time. Progress is saved along the way." },
      { title: "Export", description: "Filter and check the results, then copy them or download a CSV." },
    ],
    screens: [
      {
        title: "Choose a task",
        description: "The start screen explains what each task produces.",
        src: "/assets/tools/product-link-miner/tasks.webp",
        alt: "Side panel with three tasks: discover links, extract details, create store import",
        width: 920,
        height: 1380,
      },
      {
        title: "Set the page strategy",
        description: "The extension detects how a page loads more products. The user can override it.",
        src: "/assets/tools/product-link-miner/strategy.webp",
        alt: "Crawl settings with pagination strategy options",
        width: 920,
        height: 1380,
      },
      {
        title: "Review the links",
        description: "Search, filter, and export the collected list.",
        src: "/assets/tools/product-link-miner/results.webp",
        alt: "Completed list of sample product links",
        width: 920,
        height: 1380,
      },
      {
        title: "Check the fields",
        description: "Titles, prices, and galleries are detected automatically, with a confidence level.",
        src: "/assets/tools/product-link-miner/fields.webp",
        alt: "Product detail fields detected on a sample product page",
        width: 920,
        height: 1380,
      },
      {
        title: "Prepare a store import",
        description: "The platform is detected and matched with an export format.",
        src: "/assets/tools/product-link-miner/store-import.webp",
        alt: "Store import setup with detected platform and platform choices",
        width: 920,
        height: 1380,
      },
    ],
    features: [
      { title: "Handles different page types", description: "Supports single pages, next buttons, load more buttons, and infinite scroll." },
      { title: "Current page or batch", description: "Works on the open tab or on a list of links." },
      { title: "Editable selectors", description: "Advanced users can correct a field with their own page selector." },
      { title: "Run history", description: "Compare runs, retry failed pages, and return to earlier results." },
      { title: "Saved site profiles", description: "Settings for each site can be used again." },
      { title: "Flexible export", description: "CSV, text file, or a direct copy to a spreadsheet." },
    ],
    safeguards: [
      "All data stays in the browser. There is no external server and no usage tracking.",
    ],
  },
  "etsy-order-studio": {
    overview:
      "Etsy Order Studio reads Etsy sale notifications in Gmail and turns them into structured rows. The user selects the emails and the column layout, checks the preview, then exports.",
    outcome: "Order details reach the tracking sheet in a consistent layout, without retyping.",
    steps: [
      { title: "Select emails", description: "Use the open email or choose several from the inbox." },
      { title: "Choose a layout", description: "Pick the column order that matches the destination sheet." },
      { title: "Check and export", description: "Review every row, then copy it or download a CSV." },
    ],
    screens: [
      {
        title: "Set up the extraction",
        description: "Two choices are enough to begin. Both are remembered for next time.",
        src: "/assets/tools/etsy-order-studio/setup.webp",
        alt: "Etsy Order Studio ready to extract with empty preview",
        width: 920,
        height: 974,
      },
      {
        title: "Preview the orders",
        description: "The activity panel shows how many emails were read and how many rows are ready.",
        src: "/assets/tools/etsy-order-studio/orders.webp",
        alt: "Preview table with four sample orders",
        width: 920,
        height: 974,
      },
      {
        title: "Switch the layout",
        description: "A second layout places the same data in the order another team needs.",
        src: "/assets/tools/etsy-order-studio/template.webp",
        alt: "The same sample orders in a different column layout",
        width: 920,
        height: 974,
      },
    ],
    features: [
      { title: "Single or batch", description: "Processes one open email or a selection from the inbox." },
      { title: "Two column layouts", description: "Matches the different sheets used by different teams." },
      { title: "Clear activity log", description: "Shows processed, skipped, and ready rows." },
      { title: "Stop at any time", description: "A batch can be stopped without closing the browser." },
    ],
    safeguards: [
      "Every row is shown in a preview before it is copied or downloaded.",
    ],
  },
  "custom-product-fields": {
    overview:
      "Custom Product Fields lets a store team create personalization forms without editing each product. A preset holds the fields and the rules that decide where the form appears. Shoppers see a live preview of the name and number as they type.",
    outcome: "One preset can serve many products, and each request arrives with the order.",
    steps: [
      { title: "Create a preset", description: "Name it and write the heading that shoppers will see." },
      { title: "Set matching rules", description: "Match products by title, category, or tag, or apply the preset to all products." },
      { title: "Add fields", description: "Choose the field types and mark which ones are required." },
      { title: "Publish", description: "The form appears on matching products and saves the answers with the order." },
    ],
    screens: [
      {
        title: "Manage presets",
        description: "The list shows priority, rules, and status at a glance.",
        src: "/assets/tools/custom-product-fields/presets.webp",
        alt: "List of personalization presets with priority and status",
        width: 1600,
        height: 1000,
      },
      {
        title: "Edit a preset",
        description: "Numbered sections guide the user from name to rules to fields.",
        src: "/assets/tools/custom-product-fields/editor.webp",
        alt: "Preset editor with details, storefront text, and matching rules",
        width: 1600,
        height: 1000,
      },
      {
        title: "Build the form",
        description: "Matching rules and form fields are managed on the same page.",
        src: "/assets/tools/custom-product-fields/rules.webp",
        alt: "Preset editor showing rules and customization fields",
        width: 1600,
        height: 1000,
      },
      {
        title: "Storefront form",
        description: "The shopper sees the name and number on a jersey preview.",
        src: "/assets/tools/custom-product-fields/storefront.webp",
        alt: "Product page with a jersey preview showing the name Sample and number 24",
        width: 1600,
        height: 1000,
      },
      {
        title: "Mobile view",
        description: "The form and preview stay easy to use on a phone.",
        src: "/assets/tools/custom-product-fields/mobile.webp",
        alt: "Personalization form on a phone screen",
        width: 780,
        height: 1380,
      },
      {
        title: "Move presets between stores",
        description: "Presets can be exported and imported as one file.",
        src: "/assets/tools/custom-product-fields/export.webp",
        alt: "Export tab with three presets selected",
        width: 1600,
        height: 1000,
      },
    ],
    features: [
      { title: "Seven field types", description: "Text, long text, number, dropdown, radio, checkbox, and image upload." },
      { title: "Clear priority", description: "When several presets match, the first one in the list is used." },
      { title: "Live preview", description: "The back of the jersey updates as the shopper types." },
      { title: "Saved with the order", description: "Answers appear in the cart, the order, and the order emails." },
      { title: "Portable setup", description: "Import and export presets as a JSON file." },
      { title: "Checked uploads", description: "Customer image files are verified before they are accepted." },
    ],
    safeguards: [
      "The plugin does not change product prices.",
      "It supports the current WooCommerce order storage system.",
    ],
  },
  "promptdeck": {
    overview:
      "PromptDeck stores the prompts and reference images a team uses to create product visuals in ChatGPT. A user picks a template, adds the new design, and pastes the complete request in one step.",
    outcome: "Image requests stay consistent between products and between team members.",
    steps: [
      { title: "Pick a template", description: "Each template holds a prompt and its images in a fixed order." },
      { title: "Add the design", description: "Paste, drop, or browse for the new artwork." },
      { title: "Adjust the prompt", description: "Edit the text for this request without changing the original." },
      { title: "Paste and review", description: "The request is placed in ChatGPT for the user to check and send." },
    ],
    screens: [
      {
        title: "Template library",
        description: "Search and organize reusable image sets by product type.",
        src: "/assets/tools/promptdeck/library.webp",
        alt: "PromptDeck library with four sample templates",
        width: 1600,
        height: 1075,
      },
      {
        title: "Edit a template",
        description: "Write a dedicated prompt and arrange the reference images.",
        src: "/assets/tools/promptdeck/template.webp",
        alt: "Template editor with a prompt and two sample mockups",
        width: 1600,
        height: 1000,
      },
      {
        title: "Prompt presets",
        description: "Keep main prompts and follow-up prompts in one list.",
        src: "/assets/tools/promptdeck/presets.webp",
        alt: "List of one main prompt and two follow-up prompts",
        width: 1600,
        height: 1000,
      },
      {
        title: "Compose a request",
        description: "Three short steps prepare the full message.",
        src: "/assets/tools/promptdeck/composer.webp",
        alt: "Composer with a selected template and design image area",
        width: 920,
        height: 986,
      },
      {
        title: "Preferences and backup",
        description: "Choose the theme and layout, or export the whole library.",
        src: "/assets/tools/promptdeck/preferences.webp",
        alt: "Preferences screen with theme, layout, and backup options",
        width: 1600,
        height: 1000,
      },
    ],
    features: [
      { title: "Ordered reference images", description: "Images are attached in the same order every time." },
      { title: "Follow-up phases", description: "Add up to five prompts to run after the first one." },
      { title: "Smart placeholders", description: "Image counts are filled into the prompt automatically." },
      { title: "Popup or side panel", description: "Use the layout that suits the screen." },
      { title: "Portable library", description: "Export or import templates, prompts, and images as a ZIP file." },
    ],
    safeguards: [
      "Messages stay unsent for review unless the user turns on automatic sending.",
      "The library stays in the browser. There is no external server.",
    ],
  },
  "epub-to-pdf": {
    overview:
      "EPUB to PDF Studio gives real control over how an eBook looks as a PDF. The preview uses the same engine as the final file, so the page on screen matches the page that is saved.",
    outcome: "Several books can be converted in one batch, with a content check after each one.",
    steps: [
      { title: "Add books", description: "Drop in one or more files to build a queue." },
      { title: "Design", description: "Start from a preset, then adjust the page, margins, font, and spacing." },
      { title: "Select content", description: "Choose chapters and correct the title or author." },
      { title: "Convert and check", description: "The application compares the PDF with the book and reports the result." },
    ],
    screens: [
      {
        title: "Design the page",
        description: "Presets and page settings sit beside a live preview.",
        src: "/assets/tools/epub-to-pdf/design.webp",
        alt: "Page preview with design presets and page settings",
        width: 1600,
        height: 1012,
      },
      {
        title: "Choose chapters",
        description: "Leave out the parts that are not needed.",
        src: "/assets/tools/epub-to-pdf/chapters.webp",
        alt: "Chapter list with five sample chapters selected",
        width: 1600,
        height: 1012,
      },
      {
        title: "Edit book details",
        description: "Review the cover, title, author, and word count.",
        src: "/assets/tools/epub-to-pdf/details.webp",
        alt: "Book details panel with a sample cover",
        width: 1600,
        height: 1012,
      },
      {
        title: "Confirm the result",
        description: "A message confirms that the text and pictures reached the PDF.",
        src: "/assets/tools/epub-to-pdf/finished.webp",
        alt: "Finished conversion message for three sample books",
        width: 1600,
        height: 1012,
      },
      {
        title: "Browse past conversions",
        description: "The library keeps a visual record of finished books.",
        src: "/assets/tools/epub-to-pdf/library.webp",
        alt: "Library with three sample books and totals",
        width: 1600,
        height: 1012,
      },
    ],
    features: [
      { title: "Reading presets", description: "Book, tablet, phone, print, and night layouts." },
      { title: "Accurate preview", description: "The preview and the final file use the same layout engine." },
      { title: "Batch queue", description: "One design can be applied to every book in the list." },
      { title: "Content check", description: "Text and images are compared after conversion." },
      { title: "Searchable scans", description: "Text recognition makes scanned pages searchable." },
      { title: "More formats", description: "Also accepts CBZ, FB2, HTML, and plain text files." },
    ],
    safeguards: [
      "Copy-protected books are not supported.",
      "Existing files are not replaced unless the user selects that setting.",
    ],
  },
  "parceltrack-extractor": {
    overview:
      "ParcelTrack Extractor supports the full tracking check. It splits long lists into batches that carriers accept, reads the results page, and combines everything into one table.",
    outcome: "Delivery statuses from several carriers end up in one clean export.",
    steps: [
      { title: "Prepare batches", description: "Paste all tracking numbers and copy each batch in order." },
      { title: "Read the results", description: "Open the extension on the carrier page to collect the table." },
      { title: "Build a stack", description: "Add each batch to the session. Duplicates are removed." },
      { title: "Export", description: "Copy the full stack or download a CSV." },
    ],
    screens: [
      {
        title: "Read a results page",
        description: "Statuses are counted and can be used as filters.",
        src: "/assets/tools/parceltrack-extractor/results.webp",
        alt: "Sample tracking results with status filters",
        width: 1600,
        height: 1200,
      },
      {
        title: "Prepare batches",
        description: "Long lists are divided into numbered groups, ready to copy.",
        src: "/assets/tools/parceltrack-extractor/batches.webp",
        alt: "Ninety-six sample numbers divided into three batches",
        width: 1600,
        height: 1200,
      },
      {
        title: "Combine batches",
        description: "The session stack keeps results from different carriers together.",
        src: "/assets/tools/parceltrack-extractor/stack.webp",
        alt: "Session stack with sample batches from several carriers",
        width: 1600,
        height: 1018,
      },
    ],
    features: [
      { title: "Six tracking sources", description: "USPS, FedEx, YunExpress, 4PX, Yanwen, and 17TRACK." },
      { title: "Adjustable batch size", description: "Set how many numbers each carrier page can accept." },
      { title: "Status filters", description: "Show delivered, in transit, or not found parcels." },
      { title: "Retry groups", description: "Numbers that were not found are grouped for another check." },
    ],
    safeguards: [
      "The extension reads pages the user has opened. It does not sign in to carrier accounts.",
    ],
  },
  "catalog-crawler": {
    overview:
      "Catalog Crawler Automation runs a four-step pipeline for a multi-team sports catalog. Each step has its own card, status, and output folder, and one button runs the full process.",
    outcome: "A long manual routine becomes one supervised run, with every step visible.",
    steps: [
      { title: "Collect links", description: "Read the source file and gather new product links." },
      { title: "Sort by team", description: "Create one text file for each team." },
      { title: "Read product pages", description: "Save product data in store-ready CSV files." },
      { title: "Upload", description: "Send each CSV to its assigned Google Sheet." },
    ],
    screens: [
      {
        title: "Ready to run",
        description: "Each step can run alone or as part of the pipeline.",
        src: "/assets/tools/catalog-crawler/ready.webp",
        alt: "Four pipeline steps in idle state",
        width: 1280,
        height: 800,
      },
      {
        title: "Follow the progress",
        description: "Status labels and a console show what is happening now.",
        src: "/assets/tools/catalog-crawler/running.webp",
        alt: "Pipeline with two steps done and one running",
        width: 1280,
        height: 800,
      },
      {
        title: "Finished run",
        description: "The console confirms how many products were uploaded.",
        src: "/assets/tools/catalog-crawler/complete.webp",
        alt: "Pipeline with all four steps complete for sample data",
        width: 1280,
        height: 800,
      },
    ],
    features: [
      { title: "Full or partial runs", description: "Start the full pipeline or repeat a single step." },
      { title: "Skips finished work", description: "Links that were already collected are not collected again." },
      { title: "Mapping file", description: "A simple file decides which sheet receives each team." },
      { title: "Two ways to run", description: "Use the application window or the command line." },
    ],
    safeguards: [
      "Each step saves its output as a file, so results can be checked before the next step.",
    ],
  },
  "sports-sheet-studio": {
    overview:
      "Sports Sheet Studio opens beside a Google Sheet and prepares product rows for a Shopify import. It suggests the team from the sheet title, checks the data, and shows the planned changes for approval.",
    outcome: "Product sheets follow the same naming, tagging, and SKU rules before import.",
    steps: [
      { title: "Confirm the team", description: "The extension suggests the team and league. The user confirms." },
      { title: "Review the changes", description: "See title issues, unusual sizes, and sample values." },
      { title: "Decide", description: "Correct titles and choose what to do with unsupported sizes." },
      { title: "Apply", description: "All changes are written to the sheet in one update." },
    ],
    screens: [
      {
        title: "Read the sheet",
        description: "Totals and setup fields appear as soon as the sheet is open.",
        src: "/assets/tools/sports-sheet-studio/overview.webp",
        alt: "Side panel with product totals and setup fields",
        width: 920,
        height: 1380,
      },
      {
        title: "Review before applying",
        description: "The panel explains what will change and what needs a decision.",
        src: "/assets/tools/sports-sheet-studio/review.webp",
        alt: "Review panel with title check and one unsupported size",
        width: 920,
        height: 1380,
      },
      {
        title: "Correct and compare",
        description: "Edit titles in place and compare old and new values.",
        src: "/assets/tools/sports-sheet-studio/changes.webp",
        alt: "Title corrections and a list of sample changes",
        width: 920,
        height: 1380,
      },
      {
        title: "Filter the catalog",
        description: "One click shows a product type or rows that need attention.",
        src: "/assets/tools/sports-sheet-studio/filters.webp",
        alt: "Sample changes and quick filter buttons",
        width: 920,
        height: 1800,
      },
    ],
    features: [
      { title: "Team recognition", description: "Knows more than 1,000 college teams and the major professional leagues." },
      { title: "Inline corrections", description: "Fix product titles inside the review panel." },
      { title: "Unique SKUs", description: "Creates readable codes and checks that none are repeated." },
      { title: "Size decisions", description: "The user decides whether unsupported sizes stay or go." },
      { title: "One safe update", description: "Changes are applied together, not cell by cell." },
      { title: "Quick filters", description: "Focus on one product type at a time." },
    ],
    safeguards: [
      "Nothing is written to the sheet until the user approves the review.",
      "The extension works directly with Google Sheets and has no separate server.",
    ],
  },
  "sheet-image-viewer": {
    overview:
      "Sheet Image Viewer is a small macOS window that sits beside a spreadsheet. It turns columns of image links into real pictures, grouped by row, so visual checks are quick.",
    outcome: "Wrong, missing, or duplicate product photos are easier to find before publishing.",
    steps: [
      { title: "Open a source", description: "Connect to Excel, open a file, or paste a copied range." },
      { title: "Find the rows", description: "Search, filter, and group to focus on what matters." },
      { title: "Check the images", description: "Compare all images for a row and select the ones to use." },
    ],
    screens: [
      {
        title: "Browse by row",
        description: "Each card shows all images that belong to one spreadsheet row.",
        src: "/assets/tools/sheet-image-viewer/rows.webp",
        alt: "Product photos grouped by spreadsheet row",
        width: 1520,
        height: 1280,
      },
      {
        title: "Filter the list",
        description: "Narrow rows by number, image status, or field value.",
        src: "/assets/tools/sheet-image-viewer/filters.webp",
        alt: "Filter panel with row, status, and field conditions",
        width: 1520,
        height: 1280,
      },
      {
        title: "Adjust the view",
        description: "Choose image columns, grouping, and the fields shown on each card.",
        src: "/assets/tools/sheet-image-viewer/view.webp",
        alt: "View panel with image columns and card fields",
        width: 1520,
        height: 1280,
      },
      {
        title: "Work with a selection",
        description: "Select several images and copy their links together.",
        src: "/assets/tools/sheet-image-viewer/selection.webp",
        alt: "Five sample images selected with a copy action",
        width: 1520,
        height: 1280,
      },
    ],
    features: [
      { title: "Works with common files", description: "Excel, CSV, XLS, and ODS, plus copied ranges." },
      { title: "Live Excel connection", description: "Reads the workbook that is already open." },
      { title: "Detailed conditions", description: "Combine up to eight field conditions." },
      { title: "Edit with undo", description: "Change a link in place and undo it within 60 seconds." },
      { title: "Large sheets", description: "Stays responsive with 10,000 rows." },
    ],
    safeguards: [
      "Spreadsheets are read on the computer and are not uploaded.",
    ],
  },
  "image-copy": {
    overview:
      "Image Copy and Sheets Viewer collects product images from web pages and places them into a sheet in the right order. Three tabs cover the work: copying, page images, and sheet images.",
    outcome: "Image collection takes fewer clicks and keeps its order.",
    steps: [
      { title: "Point and copy", description: "Hover over an image and use the normal copy shortcut." },
      { title: "Check the history", description: "Review recent copies and copy any of them again." },
      { title: "Paste in order", description: "The queue moves to the next image after each paste." },
    ],
    screens: [
      {
        title: "Copy history",
        description: "Recent images are listed with their source and format.",
        src: "/assets/tools/image-copy/history.webp",
        alt: "History of six sample images",
        width: 920,
        height: 1380,
      },
      {
        title: "Paste queue",
        description: "Arrange the order, then paste one image at a time or all links.",
        src: "/assets/tools/image-copy/queue.webp",
        alt: "Paste queue with two of six images pasted",
        width: 920,
        height: 1380,
      },
      {
        title: "Page images",
        description: "All images on the current page appear in one list.",
        src: "/assets/tools/image-copy/page-images.webp",
        alt: "List of images found on a sample page",
        width: 920,
        height: 1380,
      },
      {
        title: "Sheet images",
        description: "Images linked in a Google Sheet are shown by row.",
        src: "/assets/tools/image-copy/sheet-images.webp",
        alt: "Sample sheet images grouped by row",
        width: 920,
        height: 1380,
      },
    ],
    features: [
      { title: "Link or image", description: "Copy the image address or the picture itself." },
      { title: "Session history", description: "Keeps the last 50 copies." },
      { title: "Gallery detection", description: "Recognizes the main product gallery on a page." },
      { title: "Sheet preview", description: "View, filter, and group images from Google Sheets." },
      { title: "Export", description: "Save image lists as CSV or JSON." },
    ],
    safeguards: [
      "Normal copying still works when text is selected or a field is active.",
    ],
  },
  "image-compressor": {
    overview:
      "Auto Image Compressor runs quietly in the macOS menu bar. It watches a folder, compresses each new image that matches the rules, and checks the result before it is kept.",
    outcome: "New images are ready for the web without a manual conversion step.",
    steps: [
      { title: "Choose folders", description: "A four-step setup selects the source and output folders." },
      { title: "Set the rules", description: "Match files by name and type, then choose format and quality." },
      { title: "Work as usual", description: "New images are processed when the file has finished saving." },
      { title: "Check the activity", description: "See completed files and retry any that need attention." },
    ],
    screens: [
      {
        title: "Menu bar panel",
        description: "Status, recent files, and main actions are one click away.",
        src: "/assets/tools/image-compressor/menu.webp",
        alt: "Menu bar panel with watching status and recent sample files",
        width: 768,
        height: 1040,
      },
      {
        title: "Guided setup",
        description: "Four short steps prepare the first folder.",
        src: "/assets/tools/image-compressor/setup.webp",
        alt: "First step of the setup guide",
        width: 1520,
        height: 1200,
      },
      {
        title: "General settings",
        description: "Choose the folders and general behavior.",
        src: "/assets/tools/image-compressor/folders.webp",
        alt: "General preferences",
        width: 1600,
        height: 1249,
      },
      {
        title: "Compression settings",
        description: "Set the output format and image quality.",
        src: "/assets/tools/image-compressor/compression.webp",
        alt: "Compression preferences with format and quality settings",
        width: 1600,
        height: 1249,
      },
      {
        title: "Activity list",
        description: "Each file has a clear status.",
        src: "/assets/tools/image-compressor/activity.webp",
        alt: "Activity window with sample files",
        width: 1600,
        height: 1093,
      },
    ],
    features: [
      { title: "WebP or original format", description: "Convert images or keep PNG and JPG files." },
      { title: "Checks every result", description: "Confirms the format, dimensions, transparency, and size." },
      { title: "Private details removed", description: "Personal metadata is removed and color accuracy is kept." },
      { title: "Name rules", description: "Only files that match selected words and types are processed." },
    ],
    safeguards: [
      "Existing files are never overwritten.",
      "Originals are kept, or moved to the Trash only after the new file passes its checks.",
    ],
  },
  "size-chart": {
    overview:
      "Size Chart Popup places the right size chart where shoppers need it, next to the size options. The store team manages charts by product category and can use a table, a custom layout, or a shortcode.",
    outcome: "Shoppers can check measurements without leaving the product page.",
    steps: [
      { title: "Create a chart", description: "Add a table or custom content in WordPress." },
      { title: "Select categories", description: "Choose the product categories that should use it." },
      { title: "Publish", description: "The size chart button appears on every matching product." },
    ],
    screens: [
      {
        title: "On the product page",
        description: "The button sits beside the size options.",
        src: "/assets/tools/size-chart/product.webp",
        alt: "Product page with a size chart button beside the sizes",
        width: 1600,
        height: 1000,
      },
      {
        title: "Open the chart",
        description: "The chart opens over the page, so the selection is not lost.",
        src: "/assets/tools/size-chart/popup.webp",
        alt: "Unisex size chart open in a popup",
        width: 1600,
        height: 1000,
      },
      {
        title: "Mobile view",
        description: "The table fits a phone screen and is easy to close.",
        src: "/assets/tools/size-chart/mobile.webp",
        alt: "Size chart popup on a phone screen",
        width: 780,
        height: 1380,
      },
      {
        title: "Assign categories",
        description: "One chart can serve many product categories.",
        src: "/assets/tools/size-chart/editor.webp",
        alt: "Chart editor with product categories selected",
        width: 1600,
        height: 1000,
      },
    ],
    features: [
      { title: "Charts by category", description: "Each product type can have its own measurements." },
      { title: "Placed by the size option", description: "The button appears where the question comes up." },
      { title: "Flexible content", description: "Accepts tables, HTML, custom styles, and shortcodes." },
      { title: "Works on any screen", description: "The popup adapts to phones and desktops." },
    ],
    safeguards: [
      "Products without a matching chart do not show an empty button.",
    ],
  },
  "product-blocks": {
    overview:
      "Category Product Blocks manages shared content in one place, such as care instructions, delivery details, or seasonal notices. Each block is linked to product categories and appears on every matching product.",
    outcome: "One edit updates every related product page.",
    steps: [
      { title: "Write the block", description: "Use the WordPress editor or Elementor." },
      { title: "Select categories", description: "Choose categories and decide whether to include child categories." },
      { title: "Set the priority", description: "Control the order when several blocks match." },
      { title: "Place it once", description: "Add the shortcode to the product template." },
    ],
    screens: [
      {
        title: "Edit a block",
        description: "Content, categories, and priority are managed on one screen.",
        src: "/assets/tools/product-blocks/editor.webp",
        alt: "Block editor with sample delivery content",
        width: 1600,
        height: 1000,
      },
      {
        title: "Manage all blocks",
        description: "The list shows categories, priority, and publishing status.",
        src: "/assets/tools/product-blocks/list.webp",
        alt: "List of three sample product blocks",
        width: 1600,
        height: 711,
      },
      {
        title: "On the product page",
        description: "The content appears within the product description.",
        src: "/assets/tools/product-blocks/product.webp",
        alt: "Care and delivery block on a sample product page",
        width: 1600,
        height: 1000,
      },
    ],
    features: [
      { title: "Category rules", description: "Target one category or a full category tree." },
      { title: "Priority order", description: "Decide which content appears first." },
      { title: "Clone a block", description: "Use an existing block as a starting point." },
      { title: "One shortcode", description: "Show all matching blocks or one specific block." },
    ],
    safeguards: [
      "Nothing is displayed when a product has no matching block, so the page layout stays clean.",
    ],
  },
  "video-downloader": {
    overview:
      "Video Download Manager guides the user through four steps: link, options, download, and done. It suits teams that save their own or permitted videos for editing, training, or reference.",
    outcome: "Saving, trimming, and captioning happen in one application.",
    steps: [
      { title: "Add a link", description: "Paste one link, several links, or a playlist." },
      { title: "Choose options", description: "Select the quality, format, subtitles, and clip times." },
      { title: "Download", description: "Follow the queue and retry items that failed." },
      { title: "Use the file", description: "Open the result, or add subtitles afterward." },
    ],
    screens: [
      {
        title: "Choose options",
        description: "Video details and download settings appear side by side.",
        src: "/assets/tools/video-downloader/options.webp",
        alt: "Download options for a sample video",
        width: 1600,
        height: 1040,
      },
      {
        title: "Manage the queue",
        description: "Several downloads run in order with a visible status.",
        src: "/assets/tools/video-downloader/queue.webp",
        alt: "Download queue with sample items",
        width: 1600,
        height: 1040,
      },
      {
        title: "Add subtitles",
        description: "Attach a subtitle file and choose how it appears.",
        src: "/assets/tools/video-downloader/subtitles.webp",
        alt: "Subtitle screen with video, file, and style settings",
        width: 1600,
        height: 1040,
      },
      {
        title: "Open the results",
        description: "Finished files are listed with their size and date.",
        src: "/assets/tools/video-downloader/results.webp",
        alt: "Results list with four sample files",
        width: 1600,
        height: 1040,
      },
    ],
    features: [
      { title: "Quality choice", description: "Save up to 2160p when the source provides it." },
      { title: "Audio only", description: "Export MP3 or M4A files." },
      { title: "Short clips", description: "Set a start and end time to save only one part." },
      { title: "Subtitle options", description: "Save as a file, include in the video, or display permanently." },
      { title: "Playlists", description: "Add up to 500 items at once." },
      { title: "Compatible files", description: "Convert videos that standard players cannot open." },
    ],
    safeguards: [
      "Intended for videos the user owns or has permission to save.",
    ],
  },
  "speech-api": {
    overview:
      "This project turns an open-source speech model into a private service that other applications can use. An application sends a short English text and receives an MP3 file.",
    outcome: "Applications can add spoken audio without a fee for each request.",
    steps: [
      { title: "Send a request", description: "The application sends text, a voice, and a speed." },
      { title: "Validate", description: "The service checks the access token and every field." },
      { title: "Generate", description: "The speech is created in memory on the server." },
      { title: "Return the audio", description: "The application receives an MP3 file." },
    ],
    screens: [
      {
        title: "Quick start",
        description: "Developers can make a first request from one example.",
        src: "/assets/tools/speech-api/start.webp",
        alt: "Quick start section of the API documentation",
        width: 1600,
        height: 1000,
      },
      {
        title: "Request format",
        description: "Every field is listed with its rules and default value.",
        src: "/assets/tools/speech-api/request.webp",
        alt: "Table of request fields with a sample request",
        width: 1600,
        height: 1000,
      },
      {
        title: "Voices and response",
        description: "Two English voices are available, American and British.",
        src: "/assets/tools/speech-api/voices.webp",
        alt: "Table of voices and response details",
        width: 1600,
        height: 1000,
      },
      {
        title: "Code examples",
        description: "Examples cover Node.js, Python, and retry handling.",
        src: "/assets/tools/speech-api/code.webp",
        alt: "Node.js code example for a speech request",
        width: 1600,
        height: 1000,
      },
    ],
    features: [
      { title: "Protected access", description: "Each request needs a secret token and uses HTTPS." },
      { title: "Two voices", description: "American and British English, with adjustable speed." },
      { title: "Clear errors", description: "Each error code explains the cause and the fix." },
      { title: "Standard hosting", description: "Runs in Docker without a graphics card." },
      { title: "Developer documentation", description: "Covers setup, limits, errors, and examples." },
    ],
    safeguards: [
      "Text and audio are not stored on the server.",
      "Each request accepts up to 500 characters of English text.",
    ],
  },
};
