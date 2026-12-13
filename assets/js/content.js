/* =====================================================================
   CONTENT FILE: THIS IS THE ONLY FILE YOU NEED TO EDIT.
   ---------------------------------------------------------------------
   Everything on the website comes from here. Change the text between
   the quotes "like this". Keep the quotes and commas.
   To add another item, copy one whole block from { to } and edit it.
   ===================================================================== */

window.SITE = {

  /* ---------- BASIC INFO ---------- */
  name: "CJ Manlapat",                        // shown on the site
  fullName: "Carlos Jose Francis C. Manlapat", // used for search engines
  initials: "CM",
  quote: "Rooted in Science. Driven by Data. Mapped for Impact.",
  roles: ["Environmental Data Analyst", "Power BI Developer", "Data Quality & Automation"],
  location: "Santa Maria, Bulacan, Philippines",
  email: "cjfrancismanlapat@gmail.com",       // shown on the site; visitors email this address
  phone: "",                                  // leave "" to keep your number private
  photo: "assets/img/profile.webp",           // colour photo (revealed on hover)
  // dot versions: assets/img/profile-halftone.png (light mode) and profile-halftone-dark.png (dark mode)
  resume: "assets/files/CJ-Manlapat-CV.pdf",
  availability: "Environmental Data Analyst at Cambridge University Press & Assessment",

  /* Short introduction on the home page.
     {icon|words} becomes a small tag with an icon. Icons: chart, bar, map, cloud, leaf, db, spark, wand, sat */
  intro: [
    "I'm an {chart|environmental data analyst}. I build {bar|Power BI dashboards}, run {check|data validation & cleaning}, and write {wand|automations} that make data processes faster.",
    "Right now I'm shaping the {leaf|carbon accounting methodology} for my team and the {cloud|data pipelines} behind it. I love turning {db|messy data} into {spark|insights} people can act on."
  ],

  socials: {
    linkedin: "https://www.linkedin.com/in/cjfmanlapat",
    instagram: "https://www.instagram.com/cjfmanlapat",
    github: "",                               // e.g. "https://github.com/yourname"
    email: "mailto:cjfrancismanlapat@gmail.com"
  },

  /* ---------- NUMBERS ON THE HOME PAGE ("link" makes a box clickable) ---------- */
  stats: [
    { value: 10, suffix: "+", label: "Power BI dashboards built" },
    { value: 6,  suffix: "",  label: "Processes automated" },
    { value: 17, suffix: "",  label: "GIS maps produced" },
    { value: 1,  suffix: "",  label: "Published research ↗", link: "#research" }
  ],

  /* ---------- ABOUT ---------- */
  about: {
    paragraphs: [
      "Data Analyst with a degree in Environmental Science and hands-on experience in data management, sustainability reporting, and data-driven analysis. Proficient in managing complex datasets, performing statistical analyses, and building automated workflows and dashboards using SQL, Python, PySpark, and Power BI.",
      "Experienced in data extraction, transformation, validation, and reconciliation, as well as carbon data reporting, water and sediment quality assessment, marine litter monitoring, and hazard mapping. Adept at working with stakeholders to resolve data issues and translate information into actionable insights, ensuring accuracy, consistency, and practical outcomes. Passionate about using data to drive sustainability initiatives in dynamic, fast-paced environments."
    ],
    facts: [
      { label: "Based in", value: "Santa Maria, Bulacan" },
      { label: "Languages", value: "English & Filipino" },
      { label: "Focus", value: "Data quality · Automation · Dashboards" },
      { label: "Currently", value: "Environmental Data Analyst, Cambridge University Press & Assessment" }
    ]
  },

  /* ---------- EDUCATION (shown on the About page) ---------- */
  education: [
    { degree: "Master of Science in Environmental Engineering", school: "University of the Philippines Diliman", years: "Aug 2026 – Present" },
    { degree: "Bachelor of Science in Environmental Science", school: "Bulacan State University", years: "Sep 2021 – Jul 2025" }
  ],

  /* ---------- INTERESTS ---------- */
  interests: [
    { label: "Sci-fi movies & anime", icon: "film" },
    { label: "Travel & nature trips", icon: "mountain" },
    { label: "Playing basketball", icon: "ball" },
    { label: "Mobile gaming", icon: "game" },
    { label: "Food trips", icon: "food" },
    { label: "Self-development", icon: "sprout" }
  ],

  /* ---------- PLAY: DATA HUNT ----------
     leaderboardEndpoint: the "Data Hunt Leaderboard" Apps Script web app URL
     (separate from the contact form). Leave "" to keep scores in each visitor's browser only. */
  game: {
    leaderboardEndpoint: "https://script.google.com/macros/s/AKfycbyME13Vv4mJ-aAalZBw8oItmr6cP5k4vhTYA41HiUFx_sLNkffGfRYvBMzCf8zkneuE9Q/exec",
    seed: [{ name: "CJ", found: 10, timeMs: 14240 }]
  },

  /* ---------- SKILLS & EXPERTISE ----------
     Three sections; each has groups of chips. */
  stackIntro: "The tools, technical expertise and working strengths I bring to data analysis, data engineering, visualization, GIS and AI.",
  stack: [
    { section: "Tech Stack", groups: [
      { group: "Programming Languages", items: ["Python", "SQL"] },
      { group: "Data Analysis", items: ["Pandas", "Excel", "SPSS"] },
      { group: "Data Engineering & Cloud", items: ["PySpark", "Hadoop", "HUE", "Cloudera AI Workbench", "AWS"] },
      { group: "Business Intelligence & Visualization", items: ["Power BI", "Tableau"] },
      { group: "Automation", items: ["Power Automate", "Selenium"] },
      { group: "GIS & Remote Sensing", items: ["ArcGIS", "QGIS", "SeaDAS"] },
      { group: "Earth Observation Data", items: ["Sentinel-2", "Landsat 8–9", "MODIS-Aqua", "USGS SRTM", "NASA Earthdata", "NAMRIA IFSAR"] },
      { group: "AI Tools", items: ["OpenAI (ChatGPT)", "Anthropic (Claude)", "Claude Code"] },
      { group: "Security & Identity", items: ["Okta"] },
      { group: "Developer Tools", items: ["Git", "GitHub", "VS Code", "PyCharm", "JIRA", "Google Workspace"] }
    ] },
    { section: "Technical Expertise", groups: [
      { group: "Data", items: ["ETL & Data Pipelines", "Data Validation & Cleaning", "Data Reconciliation", "Database Management", "Process Automation", "Dashboard Development", "Statistical Analysis", "KPI & Metrics Tracking"] },
      { group: "Environmental Science", items: ["Carbon (GHG) Accounting", "Sustainability Reporting", "Environmental Impact Assessment", "Water & Sediment Quality", "LiDAR DTM Processing", "Field Data Collection", "Scientific Research & Writing"] }
    ] },
    { section: "Soft Skills", groups: [
      { group: "Working Style", items: ["Project Management", "Critical Thinking", "Stakeholder Engagement", "Cross-functional Teamwork", "Adaptability", "Time Management", "Organization"] }
    ] }
  ],

  /* ---------- WORK EXPERIENCE (newest first) ---------- */
  experience: [
    {
      role: "Environmental Data Analyst",
      company: "Cambridge University Press & Assessment",
      location: "Environmental Accounting & Reporting Team · Salcedo, Makati City",
      start: "Jun 2026",
      end: "Present",
      points: [
        "Develop and automate environmental and carbon data workflows with SQL, PySpark, Hadoop and Cloudera Workbench for recurring sustainability reporting.",
        "Map and transform data across multiple environmental sources, standardising fields, units and classifications for consistency and traceability.",
        "Apply data quality checks and reconciliation to find missing, inconsistent or anomalous records, and resolve them with data owners.",
        "Develop a carbon footprint dashboard in Power BI following GHG accounting principles.",
        "Build repeatable data-processing and validation workflows that reduce manual data handling and make reporting outputs more reliable.",
        "Collaborate with cross-functional and international stakeholders on data requirements and reporting deliverables."
      ],
      tools: ["SQL", "PySpark", "Hadoop · HUE", "Cloudera", "Power BI", "GitHub Enterprise"]
    },
    {
      role: "Science Research Specialist I",
      company: "DENR – Environmental Management Bureau, Central Office",
      location: "Environmental Research Section · Quezon City",
      start: "Oct 2025",
      end: "Jun 2026",
      points: [
        "Processed 10+ environmental datasets with Python (Pandas), building ETL pipelines for sediment quality (2021–2023) and water quality (2018–2022) data.",
        "Developed 3 interactive Power BI dashboards for the Interim Sediment Quality Guidelines, endorsed for publication on the EMB website.",
        "Prepared an analytical report applying the Turco and Haas sampling frequency method for water quality monitoring stations.",
        "Conducted descriptive and inferential statistics in SPSS and maintained the environmental database."
      ],
      tools: ["Python", "Pandas", "VS Code", "Power BI", "SPSS", "Excel"]
    },
    {
      role: "Research Intern",
      company: "DOST – PHIVOLCS",
      location: "Research and Development Division · Quezon City",
      start: "Jun 2024",
      end: "Jul 2024",
      points: [
        "Produced hydrology, geomorphology and liquefaction hazard maps for Sarangani Province in ArcGIS and QGIS.",
        "Generated 10+ high-resolution vector layers from 1 m LiDAR DTM for geomorphological mapping.",
        "Ran grain size analysis on field samples from Glan and built soil gradation curves to assess liquefaction susceptibility.",
        "Delivered 3 technical presentations and completed RPA (drone) training."
      ],
      tools: ["ArcGIS", "QGIS", "Excel", "LiDAR DTM"]
    }
  ],

  /* ---------- MAP PORTFOLIO (Map Portfolio tab of Projects) ----------
     Shown on the Maps page as a swipe carousel. Projects below can reuse a
     map just by writing its id in their "images" list.                      */
  gallery: [
    { id: "nmia-research-site", group: "NMIA · Taliptip", title: "Map of the Research Site", caption: "Study area of Barangay Taliptip, Bulakan, Bulacan on 2024 Google Earth imagery.", src: "assets/img/maps/full/nmia-research-site.webp", thumb: "assets/img/maps/thumb/nmia-research-site.webp" },
    { id: "nmia-sampling-stations", group: "NMIA · Taliptip", title: "Sampling Stations Overview", caption: "Water, soil, bird and social impact sampling stations in one layout.", src: "assets/img/maps/full/nmia-sampling-stations.webp", thumb: "assets/img/maps/thumb/nmia-sampling-stations.webp" },
    { id: "nmia-water-quality", group: "NMIA · Taliptip", title: "Water Quality Assessment Map", caption: "Five water sampling stations along the Taliptip waterways.", src: "assets/img/maps/full/nmia-water-quality.webp", thumb: "assets/img/maps/thumb/nmia-water-quality.webp" },
    { id: "nmia-soil-quality", group: "NMIA · Taliptip", title: "Soil Quality Assessment Map", caption: "Three soil sampling stations along the eastern channel.", src: "assets/img/maps/full/nmia-soil-quality.webp", thumb: "assets/img/maps/thumb/nmia-soil-quality.webp" },
    { id: "nmia-social-impact", group: "NMIA · Taliptip", title: "Social Impact Assessment Map", caption: "Household survey stations across the Taliptip settlement.", src: "assets/img/maps/full/nmia-social-impact.webp", thumb: "assets/img/maps/thumb/nmia-social-impact.webp" },
    { id: "nmia-bird-inventory", group: "NMIA · Taliptip", title: "Bird Inventory Map", caption: "Bird watching stations along the mangrove channel.", src: "assets/img/maps/full/nmia-bird-inventory.webp", thumb: "assets/img/maps/thumb/nmia-bird-inventory.webp" },
    { id: "nmia-tree-inventory", group: "NMIA · Taliptip", title: "Tree Inventory Maps (Stations 1–3)", caption: "Mangrove species recorded per station: Avicennia, Rhizophora, Sonneratia and Nypa.", src: "assets/img/maps/full/nmia-tree-inventory.webp", thumb: "assets/img/maps/thumb/nmia-tree-inventory.webp" },
    { id: "nmia-lulc", group: "NMIA · Taliptip", title: "Land Use and Land Cover (2020–2024)", caption: "Sentinel-2 10 m LULC showing water converting to reclaimed land from 2022 onward.", src: "assets/img/maps/full/nmia-lulc.webp", thumb: "assets/img/maps/thumb/nmia-lulc.webp" },
    { id: "nmia-ndvi", group: "NMIA · Taliptip", title: "NDVI (2020–2024)", caption: "Landsat 8–9 vegetation index classified from water bodies to dense vegetation.", src: "assets/img/maps/full/nmia-ndvi.webp", thumb: "assets/img/maps/thumb/nmia-ndvi.webp" },
    { id: "nmia-lst", group: "NMIA · Taliptip", title: "Land Surface Temperature (2020–2024)", caption: "Landsat-derived LST in five temperature classes across five years.", src: "assets/img/maps/full/nmia-lst.webp", thumb: "assets/img/maps/thumb/nmia-lst.webp" },
    { id: "nmia-sst", group: "NMIA · Taliptip", title: "Sea Surface Temperature (2020–2024)", caption: "MODIS-Aqua SST of Manila Bay around the study area, processed in SeaDAS.", src: "assets/img/maps/full/nmia-sst.webp", thumb: "assets/img/maps/thumb/nmia-sst.webp" },
    { id: "liquephi-sarangani-liquefaction-hazard", group: "LiquePhi · Sarangani & Masbate", title: "Liquefaction Hazard Map of Sarangani", caption: "High, moderate and low liquefaction susceptibility zones along the Sarangani coast.", src: "assets/img/maps/full/liquephi-sarangani-liquefaction-hazard.webp", thumb: "assets/img/maps/thumb/liquephi-sarangani-liquefaction-hazard.webp" },
    { id: "liquephi-sarangani-geomorph-liquefaction", group: "LiquePhi · Sarangani & Masbate", title: "Historical Liquefaction Map of Sarangani", caption: "Liquefaction-prone landforms with sites affected in the 1917, 2002 and 2023 earthquakes.", src: "assets/img/maps/full/liquephi-sarangani-geomorph-liquefaction.webp", thumb: "assets/img/maps/thumb/liquephi-sarangani-geomorph-liquefaction.webp" },
    { id: "liquephi-sarangani-geomorphic-units", group: "LiquePhi · Sarangani & Masbate", title: "Geomorphological Map of Sarangani", caption: "Geomorphic units such as flood plains, beaches, bars and deltas.", src: "assets/img/maps/full/liquephi-sarangani-geomorphic-units.webp", thumb: "assets/img/maps/thumb/liquephi-sarangani-geomorphic-units.webp" },
    { id: "liquephi-sarangani-hydrological", group: "LiquePhi · Sarangani & Masbate", title: "Hydrological Map of Sarangani", caption: "Groundwater level classes (0–6, 6–13 and 13–20 m) used as a hazard input.", src: "assets/img/maps/full/liquephi-sarangani-hydrological.webp", thumb: "assets/img/maps/thumb/liquephi-sarangani-hydrological.webp" },
    { id: "liquephi-masbate-geomorph-terrain", group: "LiquePhi · Sarangani & Masbate", title: "Geomorphological Map of Mainland Masbate", caption: "Geomorphic units over IFSAR-derived terrain shading.", src: "assets/img/maps/full/liquephi-masbate-geomorph-terrain.webp", thumb: "assets/img/maps/thumb/liquephi-masbate-geomorph-terrain.webp" },
    { id: "liquephi-masbate-geomorph-satellite", group: "LiquePhi · Sarangani & Masbate", title: "Geomorphological Map of Masbate (Satellite)", caption: "The same geomorphic units over satellite imagery.", src: "assets/img/maps/full/liquephi-masbate-geomorph-satellite.webp", thumb: "assets/img/maps/thumb/liquephi-masbate-geomorph-satellite.webp" }
  ],

  /* ---------- PROJECTS (Case Studies tab) ----------
     images:  a map id from the gallery above, or { src, thumb, caption }.
     links:   buttons shown in the project window (optional).
     live:    if set, the card shows a "Live dashboard" button that opens it
              (set liveLabel to change the button text, e.g. "Live app"). */
  projects: [
    {
      title: "Sinag: rooftop solar calculator and quote for Philippine homes",
      category: "Personal Project · Web App",
      period: "Dec 2026",
      summary: "A free tool that tells a Filipino homeowner how many solar panels they need, what it will cost, how much they save on their Meralco bill, when it pays back, and how much CO2 it avoids.",
      cover: "assets/img/projects/thumb/sinag-home.webp",
      live: "https://cjmanlapat.github.io/sinag-solar/",
      liveLabel: "Live app",
      images: [
        { src: "assets/img/projects/full/sinag-home.webp", thumb: "assets/img/projects/thumb/sinag-home.webp", caption: "Results: new monthly bill, payback years, system size, price, solar power and CO2 avoided." },
        { src: "assets/img/projects/full/sinag-quote.webp", thumb: "assets/img/projects/thumb/sinag-quote.webp", caption: "Itemized quotation with good-quality equipment at market prices, ready to print or save as PDF." },
        { src: "assets/img/projects/full/sinag-monthly.webp", thumb: "assets/img/projects/thumb/sinag-monthly.webp", caption: "Month by month: solar power against home use, with the wet-season dip." }
      ],
      description: "A personal project for Filipinos thinking about rooftop solar. You pick your city, enter your monthly Meralco bill and your roof size. Sinag uses 25 years of NASA POWER sunlight data for that exact spot, blended from the four nearest grid points, to estimate how much power the panels make each month. It sizes the system, builds an itemized quotation with good-quality equipment at current Philippine market prices, and runs a 25-year model that includes net metering, battery storage, rising electricity prices, panel aging, yearly cleaning and an inverter replacement. CO2 avoided uses the DOE National Grid Emission Factor for Luzon–Visayas or Mindanao. Solar installers can enter their own prices, add their company details, print quotes and share a link with their customers. The math was checked against a separate Python version to the centavo.",
      highlights: [
        "NASA POWER sunlight (2001–2025) for 83 cities or any exact location, with smooth blending between grid points",
        "Meralco December 2026 rate, net-metering credits and an optional battery, simulated month by month for 25 years",
        "Itemized quotation (panels, inverter, battery, mounting, wiring, labor, permits, VAT) that installers can edit and print",
        "Shows new monthly bill, payback years, 25-year savings and CO2 avoided using the DOE grid factor",
        "Runs fully in the browser: no sign-up, prices saved on the device, works on phone and desktop"
      ],
      tools: ["JavaScript", "NASA POWER API", "HTML & CSS", "GitHub Pages"],
      links: [
        { label: "Open the live app", url: "https://cjmanlapat.github.io/sinag-solar/" },
        { label: "View the code on GitHub", url: "https://github.com/cjmanlapat/sinag-solar" }
      ]
    },
    {
      title: "Carbon Data Checker: an open-source QA/QC and emissions calculator",
      category: "Personal Project · Web App",
      period: "Dec 2026",
      summary: "A free browser tool that checks carbon activity data for errors, converts units, calculates Scope 1, 2 and 3 emissions with official 2026 factors, and keeps a full audit trail.",
      cover: "assets/img/projects/thumb/cdc-issues.webp",
      live: "https://cjmanlapat.github.io/carbon-data-checker/",
      liveLabel: "Live app",
      images: [
        { src: "assets/img/projects/full/cdc-issues.webp", thumb: "assets/img/projects/thumb/cdc-issues.webp", caption: "Issues view: every error and warning with the row, the reason and a suggested fix." },
        { src: "assets/img/projects/full/cdc-results.webp", thumb: "assets/img/projects/thumb/cdc-results.webp", caption: "Results: totals by scope, site, activity and month, using only rows that passed the checks." },
        { src: "assets/img/projects/full/cdc-hero.webp", thumb: "assets/img/projects/thumb/cdc-hero.webp", caption: "Start screen: drop a CSV, try the sample data or download the template. Nothing is uploaded." }
      ],
      description: "A personal project to make carbon data easier to trust. You load a CSV of activity data (electricity, fuels, refrigerants, water, waste and business travel). The tool runs data-quality checks for missing values, impossible dates, unknown activities, wrong or mismatched units, negative values, duplicates, outliers against each site's usual values, and gaps between months. It converts units automatically, then calculates Scope 1, 2 and 3 emissions using the UK Government GHG Conversion Factors 2026 and the Philippine DOE grid emission factors, each traceable to its official factor ID. Every fix needs a reason and goes into a change log, warnings can be reviewed with notes, and the results export as CSV files and a printable report. It runs fully in the browser, so the data never leaves the user's computer.",
      highlights: [
        "12 kinds of automated QA/QC checks, with errors kept out of the totals until fixed",
        "28 activities and 18 units, with factors traceable to the official 2026 DESNZ and DOE sources",
        "Audit trail: change log with reasons, reviewed warnings, exclusions and a SHA-256 file fingerprint",
        "Exports a printable report plus results, issue log, change log and corrected data as CSV",
        "Runs fully in the browser: no upload, no sign-up, works on phone and desktop"
      ],
      tools: ["JavaScript", "HTML & CSS", "GHG Protocol", "GitHub Pages"],
      links: [
        { label: "Open the live app", url: "https://cjmanlapat.github.io/carbon-data-checker/" },
        { label: "View the code on GitHub", url: "https://github.com/cjmanlapat/carbon-data-checker" }
      ]
    },
    {
      title: "Data Integration and QA/QC Framework for National Marine Litter Monitoring (NPOA-ML)",
      category: "Data & Dashboards",
      period: "Jan 2026 – May 2026",
      summary: "Unified national marine litter datasets into one structured repository with a Python ETL pipeline and QA/QC, delivered as an interactive Power BI dashboard.",
      cover: "assets/img/maps/thumb/dash-npoa-overview.webp",
      live: "https://app.powerbi.com/view?r=eyJrIjoiOTY3ZjEzNDgtYzlhZS00M2M2LTk4N2YtNzY2MjI4ZGNmNGQ4IiwidCI6ImY2ZjRhNjkyLTQzYjMtNDMzYi05MmIyLTY1YzRlNmNjZDkyMCIsImMiOjEwfQ%3D%3D",
      images: [
        { src: "assets/img/maps/full/dash-npoa-overview.webp", thumb: "assets/img/maps/thumb/dash-npoa-overview.webp", caption: "Overview: national totals, spatial distribution, product types and top 10 macro litter." },
        { src: "assets/img/maps/full/dash-npoa-macro.webp", thumb: "assets/img/maps/thumb/dash-npoa-macro.webp", caption: "Macro litter by morphology, product type, habitat, and annual totals." },
        { src: "assets/img/maps/full/dash-npoa-micro.webp", thumb: "assets/img/maps/thumb/dash-npoa-micro.webp", caption: "Microplastics by polymer, particle shape, colour and morphology." }
      ],
      description: "Unified marine litter datasets from multiple sources into a structured data repository under NPOA-ML Strategy 1. Built an end-to-end ETL pipeline in Python for data cleaning, format standardization, and record validation across Excel-based sources. Conducted QA/QC covering completeness checks, duplicate detection, and outlier flagging. Produced analysis-ready and visualization-ready outputs to support national-level monitoring, trend analysis, and evidence-based reporting.",
      highlights: [
        "End-to-end Python ETL pipeline for cleaning, standardizing and validating Excel-based sources",
        "QA/QC: completeness checks, duplicate detection and outlier flagging",
        "Analysis- and visualization-ready outputs for national monitoring and trend analysis",
        "Led the team that beta-tested the draft harmonized marine litter and microplastic monitoring manuals (Dec 2025)"
      ],
      tools: ["Python", "VS Code", "Power BI", "Excel"],
      links: [{ label: "Open live Power BI dashboard", url: "https://app.powerbi.com/view?r=eyJrIjoiOTY3ZjEzNDgtYzlhZS00M2M2LTk4N2YtNzY2MjI4ZGNmNGQ4IiwidCI6ImY2ZjRhNjkyLTQzYjMtNDMzYi05MmIyLTY1YzRlNmNjZDkyMCIsImMiOjEwfQ%3D%3D" }]
    },
    {
      title: "Development of an Integrated Freshwater Sediment Quality Dataset and ETL Workflow (SedQG)",
      category: "Data & Dashboards",
      period: "Nov 2025 – May 2026",
      summary: "Built an analysis-ready freshwater sediment dataset (2020–2024) with a Python ETL pipeline, summarized in Power BI dashboards of metals, physicochemical and ecotoxicity data.",
      cover: "assets/img/maps/thumb/dash-sedqg.webp",
      images: [
        { src: "assets/img/maps/full/dash-sedqg.webp", thumb: "assets/img/maps/thumb/dash-sedqg.webp", caption: "Interim SedQG dashboard: 283 samples across 15 sites, with metal distribution, physicochemical characteristics, ecotoxicity indicators and sediment distribution." }
      ],
      description: "Built a structured, analysis-ready dataset from freshwater sediment monitoring data (2020–2024) covering physicochemical properties, metal concentrations, and ecotoxicological effects. Developed a Python-based ETL pipeline to clean, validate, and standardize multi-source Excel datasets, including outlier detection and consistency checks. Delivered a consolidated dataset structured for statistical evaluation and evidence-based derivation of sediment quality benchmarks.",
      highlights: [
        "Consolidated 2020–2024 monitoring data: physicochemical, metals and ecotoxicity",
        "Python ETL with outlier detection and consistency checks across multi-source Excel files",
        "3 Power BI dashboards endorsed for publication on the EMB website"
      ],
      tools: ["Python", "VS Code", "Power BI", "Excel"],
      links: []
    },
    {
      title: "Satellite-Derived GIS Baseline Mapping for the New Manila International Airport (NMIA)",
      category: "GIS & Remote Sensing",
      period: "Mar 2025 – Apr 2025",
      summary: "Eleven baseline maps of Taliptip, Bulakan: study area, sampling stations, LULC, NDVI, LST and SST from field-validated and satellite-derived data.",
      cover: "assets/img/maps/thumb/nmia-lst.webp",
      images: ["nmia-lst", "nmia-lulc", "nmia-ndvi", "nmia-sst", "nmia-research-site", "nmia-sampling-stations", "nmia-water-quality", "nmia-soil-quality", "nmia-social-impact", "nmia-bird-inventory", "nmia-tree-inventory"],
      description: "Created GIS baseline maps for the NMIA project site in Taliptip, Bulakan, using field-validated data and satellite-derived layers. Produced LULC, NDVI, LST, SST, study area, and sampling site maps using ArcGIS and SeaDAS, applying raster preprocessing, reclassification, clipping, and spatial analysis workflows to deliver accurate, analysis-ready outputs for baseline environmental assessment.",
      highlights: [
        "Five-year (2020–2024) LULC, NDVI, LST and SST time series",
        "Sampling site maps for water, soil, bird, tree and social surveys",
        "Collected in-situ water samples (pH, DO, conductivity, temperature, turbidity) for the EIA baseline",
        "Produced all geospatial outputs independently"
      ],
      tools: ["ArcGIS", "QGIS", "SeaDAS", "Sentinel-2", "Landsat 8–9", "MODIS-Aqua"],
      links: []
    },
    {
      title: "Liquefaction Hazard Mapping and Research in the Philippines (LiquePhi Project)",
      category: "Hazard Mapping",
      period: "Jun 2024 – Jul 2024",
      summary: "Liquefaction hazard maps for Sarangani Province built from geomorphological, geological, hydrological and historical liquefaction layers, plus geomorphological maps of Masbate.",
      cover: "assets/img/maps/thumb/liquephi-sarangani-liquefaction-hazard.webp",
      images: ["liquephi-sarangani-liquefaction-hazard", "liquephi-sarangani-geomorph-liquefaction", "liquephi-sarangani-geomorphic-units", "liquephi-sarangani-hydrological", "liquephi-masbate-geomorph-terrain", "liquephi-masbate-geomorph-satellite"],
      description: "Created liquefaction hazard maps for Sarangani Province by first developing geomorphological, geological, hydrological, and historical liquefaction maps as baseline layers. Processed and analyzed spatial datasets using ArcGIS Desktop and QGIS, applying geoprocessing tools, spatial overlays, and attribute analysis to identify zones susceptible to soil liquefaction. Integrated multi-source data, including topography, soil type, groundwater levels, and historical earthquake records, to generate hazard maps supporting predictive modeling and risk assessment. Ensured spatial accuracy, consistency, and technical rigor in mapping outputs for use in disaster preparedness and mitigation planning.",
      highlights: [
        "Baseline layers: geomorphology, geology, hydrology and historical liquefaction",
        "Integrated topography, soil type, groundwater levels and earthquake records",
        "Geomorphological mapping of mainland Masbate",
        "Co-authored a peer-reviewed paper in GeoHazards (MDPI), 2025"
      ],
      tools: ["ArcGIS Desktop", "QGIS", "Python", "USGS SRTM", "NASA Earthdata", "NAMRIA IFSAR"],
      links: [{ label: "Read the published paper", url: "https://doi.org/10.3390/geohazards6040080" }]
    }
  ],

  /* ---------- PUBLISHED RESEARCH ---------- */
  publications: [
    {
      title: "Soil Liquefaction in Sarangani Peninsula, Philippines Triggered by the 17 November 2023 Magnitude 6.8 Earthquake",
      authors: "Buhay, D.J.L.; Brusas, B.D.B.; Marquez, J.K.A.; Dajao, P.P.; Mangahas-Flores, R.Z.; Mercado, N.J.L.; Halasan, O.P.C.; Vidal, H.A.L.; Manlapat, C.J.F.C.",
      highlight: "Manlapat, C.J.F.C.",
      journal: "GeoHazards (MDPI)",
      volume: "Vol. 6, Issue 4, Article 80",
      date: "12 December 2025",
      type: "Peer-reviewed journal article",
      doi: "10.3390/geohazards6040080",
      summary: "Investigated soil liquefaction triggered by the 17 November 2023 Mw 6.8 earthquake in Sarangani Peninsula through mapping, geomorphological interpretation, geophysical surveys, grain size analysis and comparison with predictive models. Liquefaction features such as sediment vents, fissures, lateral spreads and ground deformation were found mainly in lowlands with shallow groundwater, consistent with existing hazard maps and empirical predictions.",
      relatedProject: 6                                     // opens Project 6 (LiquePhi)
    }
  ],

  /* ---------- CERTIFICATIONS (newest first) ----------
     title:      exact certificate title
     issuer:     who gave it
     credential: credential ID
     date:       date issued
     image/thumb: picture of the certificate
     link:       official verification page
     pdf:        downloadable PDF (optional)                                   */
  certifications: [
    { title: "Carbon Literacy Certification (Carbon Literate)", issuer: "The Carbon Literacy Trust", credential: "00172502", date: "Nov 17, 2026",
      image: "assets/img/certificates/carbon-literacy.webp", thumb: "assets/img/certificates/carbon-literacy-thumb.webp",
      pdf: "assets/files/certificates/Carbon-Literacy-Certificate.pdf" },
    { title: "Understanding Cloud Computing", issuer: "DataCamp", credential: "#50,675,425", date: "Nov 13, 2026",
      image: "assets/img/certificates/datacamp-understanding-cloud-computing.webp", thumb: "assets/img/certificates/datacamp-understanding-cloud-computing-thumb.webp",
      link: "https://www.datacamp.com/statement-of-accomplishment/course/b35229e93207284cc3f724b5fb7773ca82dd6ca6", pdf: "assets/files/certificates/Understanding-Cloud-Computing.pdf" },
    { title: "Introduction to Data Engineering", issuer: "DataCamp", credential: "#50,629,042", date: "Oct 31, 2026",
      image: "assets/img/certificates/datacamp-intro-data-engineering.webp", thumb: "assets/img/certificates/datacamp-intro-data-engineering-thumb.webp",
      link: "https://www.datacamp.com/statement-of-accomplishment/course/4e3c8fcb69cf1b1b439e77e804a5d2d89676c264", pdf: "assets/files/certificates/Introduction-to-Data-Engineering.pdf" },
    { title: "AWS Cloud Technology and Services Concepts", issuer: "DataCamp", credential: "#50,530,936", date: "Oct 28, 2026",
      image: "assets/img/certificates/datacamp-aws-cloud-concepts.webp", thumb: "assets/img/certificates/datacamp-aws-cloud-concepts-thumb.webp",
      link: "https://www.datacamp.com/statement-of-accomplishment/course/e7831782c486311b0094cd3d7042f7ce708b2d66", pdf: "assets/files/certificates/AWS-Cloud-Technology-and-Services.pdf" },
    { title: "Introduction to PySpark", issuer: "DataCamp", credential: "#50,505,799", date: "Oct 21, 2026",
      image: "assets/img/certificates/datacamp-intro-pyspark.webp", thumb: "assets/img/certificates/datacamp-intro-pyspark-thumb.webp",
      link: "https://www.datacamp.com/statement-of-accomplishment/course/a6ede3f484cc20bd692fe85403c4515515a95896", pdf: "assets/files/certificates/Introduction-to-PySpark.pdf" },
    { title: "The Intersection of Finance, Strategy, and Sustainability (Specialization)", issuer: "Saïd Business School, University of Oxford · Coursera", credential: "NUHEJO18F0MQ", date: "Jul 27, 2025",
      image: "assets/img/certificates/coursera-finance-strategy-sustainability.webp", thumb: "assets/img/certificates/coursera-finance-strategy-sustainability-thumb.webp",
      link: "https://coursera.org/verify/specialization/NUHEJO18F0MQ" },
    { title: "Geospatial Techniques for Engineers (Specialization)", issuer: "L&T EduTech · Coursera", credential: "QAIMYEXOQEBF", date: "Jul 8, 2025",
      image: "assets/img/certificates/coursera-geospatial-techniques.webp", thumb: "assets/img/certificates/coursera-geospatial-techniques-thumb.webp",
      link: "https://coursera.org/verify/specialization/QAIMYEXOQEBF" },
    { title: "Generative AI for Business Intelligence (BI) Analysts (Specialization)", issuer: "IBM & SkillUp · Coursera", credential: "5VT45KUA8NGI", date: "Jul 7, 2025",
      image: "assets/img/certificates/coursera-genai-bi.webp", thumb: "assets/img/certificates/coursera-genai-bi-thumb.webp",
      link: "https://coursera.org/verify/specialization/5VT45KUA8NGI" },
    { title: "Google Data Analytics Professional Certificate", issuer: "Google · Coursera", credential: "N8HDRRQA45Q6", date: "Jun 4, 2025",
      image: "assets/img/certificates/coursera-google-data-analytics.webp", thumb: "assets/img/certificates/coursera-google-data-analytics-thumb.webp",
      link: "https://coursera.org/verify/professional-cert/N8HDRRQA45Q6" }
  ],

  /* ---------- CONTACT FORM ----------
     Messages are saved to the "Portfolio Contact Messages" Google Sheet and
     emailed to ccmanlapat@up.edu.ph (Google Apps Script web app).            */
  contact: {
    heading: "Get in Touch",
    text: "For job opportunities, research collaborations or project inquiries, send a message using the form or email me directly.",
    formEndpoint: "https://script.google.com/macros/s/AKfycbzQdHbH7CKjcP92qBPb3mhRRd5GkZga5e2KaEBAd63DtTcRdzdsxcQdmQ1FdqLqOGs/exec"
  }
};
