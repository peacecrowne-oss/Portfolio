import type { Project } from "../types/projects";

export const PROJECTS: Project[] = [
  {
    slug: "leadforge-ai-system",
    title: "LeadForge AI System",
    description:
      "I architected and built an AI-powered lead generation and enrichment platform that automates lead discovery, verification, and enrichment, helping sales teams identify decision-makers and manage qualified prospects through a centralized CRM workspace.",
    caseStudyOverview:
      "LeadForge AI is an AI-powered lead generation and enrichment platform that helps sales teams discover, verify, and manage qualified business leads. It automates lead discovery, identifies key decision-makers, and centralizes outreach in a CRM-style workspace for more efficient sales engagement.",
    technologies: ["FastAPI", "React", "Python", "PostgreSQL", "SQLite"],
    techStackGroups: [
      { label: "Backend", items: ["FastAPI", "Python", "PostgreSQL", "SQLite"] },
      { label: "Frontend", items: ["React", "Vite"] },
      {
        label: "Core Technologies",
        items: [
          "REST API",
          "JWT Authentication",
          "OpenStreetMap APIs",
          "DNS/MX Verification",
          "JSON-LD Data Extraction",
        ],
      },
    ],
    businessProblem: [
      "Sales teams often struggle to identify and reach the right decision-makers because business contact information is incomplete, outdated, or limited to generic contact forms. Lead data from multiple sources is also difficult to verify, organize, and prioritize, resulting in inefficient outreach and lower conversion rates.",
    ],
    solution: [
      "LeadForge automates the entire lead qualification process by collecting leads from multiple sources, removing duplicates, verifying business information, enriching contact data, and identifying decision-makers. Qualified leads are scored and organized in a centralized CRM workspace where users can manage outreach, track lead progress, and run targeted email campaigns.",
    ],
    architecture: [
      "LeadForge is built with a FastAPI backend and a React frontend using a RESTful architecture. The platform integrates external data sources to acquire and enrich business information, performs automated lead processing and verification, and stores data using SQLite for development and PostgreSQL for production-ready deployments.",
    ],
    features: [
      "AI-powered lead discovery and enrichment",
      "Multi-source lead acquisition (OpenStreetMap and CSV imports)",
      "Automatic data cleansing, normalization, and deduplication",
      "Decision-maker identification and contact enrichment",
      "Domain and email verification",
      "Lead scoring and prioritization",
      "CRM-style lead management workspace",
      "Campaign management with A/B email testing",
      "JWT authentication and user data isolation",
      "GDPR/CCPA-compliant account deletion and data export",
    ],
    challenges: [
      "Building a reliable lead enrichment pipeline required overcoming inconsistent data sources, third-party access restrictions, and business name mismatches across providers. These challenges were addressed by improving data source reliability, implementing a more resilient enrichment process, and designing a more accurate matching strategy for identifying decision-makers.",
    ],
    outcome: [
      "Delivered a working private beta with automated lead acquisition, enrichment, lead scoring, and campaign management. Established a CI pipeline with 14 automated backend tests and completed 26 database migrations with no breaking schema changes. Initial pilot testing achieved a 6.6% decision-maker discovery rate, with a redesigned matching strategy expected to improve performance in future releases. The platform provides a solid foundation for continued development toward a scalable production solution.",
    ],
    caseStudySections: null,
    showScreenshotsSection: true,
    screenshots: ["/leadforge-lead-search.png", "/leadforge-account-settings.png"],
    githubUrl: "https://github.com/peacecrowne-oss/Leadforge-AI-System",
    liveDemoUrl: null,
    imageUrl: "/leadforge-dashboard.png",
    featured: true,
    hasCaseStudy: true,
    caseStudyLinkLabel: "Technical Overview",
  },
  {
    slug: "bigmart-sales-dashboard",
    title: "BigMart Sales Dashboard",
    description:
      "Built an interactive Power BI dashboard to analyze sales performance across outlets, uncovering key drivers of revenue and highlighting how product visibility and pricing impact customer purchasing behavior.",
    caseStudyOverview: null,
    technologies: ["Power BI", "DAX", "SQL", "Python", "Google Colab"],
    techStackGroups: [
      { label: "Data & Analytics", items: ["Power BI", "DAX (Data Analysis Expressions)", "Power Query"] },
      { label: "Data Processing", items: ["Data Cleaning & Transformation", "Data Modeling"] },
      {
        label: "Core Technologies",
        items: [
          "Interactive Dashboards",
          "KPI Monitoring",
          "Data Visualization",
          "Performance Analytics",
        ],
      },
    ],
    businessProblem: null,
    solution: null,
    architecture: null,
    features: [
      "Interactive Power BI dashboard for retail performance analysis",
      "KPI tracking (Total Sales, Product Visibility, Avg Sales per Item, Item MRP)",
      "Outlet-level performance comparison and benchmarking",
      "Visibility vs Sales impact analysis",
      "Pricing and product assortment insights",
      "Dynamic filtering for customized analysis",
      "Identification of performance gaps and revenue leakage",
      "Insight-driven visuals for executive decision-making",
    ],
    challenges: null,
    outcome: null,
    caseStudySections: [
      {
        heading: "Overview",
        blocks: [
          {
            type: "paragraph",
            text: "BigMart is a multi-outlet retail chain generating large volumes of transactional and product-level data across different locations. This project focuses on building an interactive Power BI dashboard to analyze how product visibility, pricing, and assortment influence sales performance.",
          },
          {
            type: "paragraph",
            text: "The goal is to transform fragmented retail data into a centralized, insight-driven solution that supports data-driven decision-making and improves overall business performance.",
          },
        ],
      },
      {
        heading: "Business Problem",
        blocks: [
          {
            type: "paragraph",
            text: "Despite strong customer demand and high in-store activity, BigMart was not fully converting this demand into revenue.",
          },
          { type: "paragraph", text: "The core challenges included:" },
          {
            type: "list",
            items: [
              "Fragmented and unstructured data limiting actionable insights",
              "Difficulty identifying key sales drivers and underperforming outlets",
              "Poor product visibility reducing customer engagement and conversion",
            ],
          },
          {
            type: "paragraph",
            text: "This created a gap between customer intent and actual purchases, leading to significant unrealized revenue.",
          },
        ],
      },
      {
        heading: "Key Questions",
        blocks: [
          {
            type: "list",
            items: [
              "Why is revenue underperforming despite strong demand?",
              "Which outlets and products are driving or limiting sales?",
              "How do product visibility and pricing impact customer purchasing behavior?",
            ],
          },
        ],
      },
      {
        heading: "Data & Preparation",
        blocks: [
          {
            type: "paragraph",
            text: "The dataset included product-level and outlet-level information such as pricing (MRP), visibility, sales, and outlet characteristics.",
          },
          { type: "paragraph", text: "Using Power Query, the data was:" },
          {
            type: "list",
            items: [
              "Cleaned and standardized",
              "Missing values handled",
              "Data types corrected",
              "Structured for analysis",
            ],
          },
          { type: "paragraph", text: "This ensured a reliable, analysis-ready dataset." },
        ],
      },
      {
        heading: "Data Modeling & DAX",
        blocks: [
          {
            type: "paragraph",
            text: "A structured data model was developed to connect product, outlet, and sales data.",
          },
          { type: "paragraph", text: "Key DAX measures included:" },
          {
            type: "list",
            items: ["Total Sales", "Average Sales per Item", "Product Visibility", "Average Item MRP"],
          },
          {
            type: "paragraph",
            text: "These measures enabled dynamic analysis and comparison across outlets and product categories.",
          },
        ],
      },
      {
        heading: "Dashboard Design",
        blocks: [
          {
            type: "paragraph",
            text: "The dashboard was designed to provide clear, interactive insights using:",
          },
          {
            type: "list",
            items: [
              "KPI cards for quick performance overview",
              "Bar charts for outlet-level performance comparison",
              "Bubble chart to analyze visibility vs sales impact",
              "Filters for dynamic exploration",
            ],
          },
          {
            type: "paragraph",
            text: "The focus was on creating intuitive visuals that support quick and informed decision-making.",
          },
        ],
      },
      {
        heading: "Key Insights",
        blocks: [
          { type: "paragraph", text: "The analysis revealed a critical business insight:" },
          {
            type: "paragraph",
            text: "The problem is not demand—it is product visibility.",
            emphasis: true,
          },
          {
            type: "list",
            items: [
              "Strong demand and pricing performance were observed",
              "However, declining product visibility limited customer engagement",
              "High-demand products were not positioned effectively for purchase",
            ],
          },
          {
            type: "paragraph",
            text: "This “visibility gap” was identified as the primary driver of lost revenue.",
          },
        ],
      },
      {
        heading: "Business Impact",
        blocks: [
          { type: "paragraph", text: "The dashboard enables stakeholders to:" },
          {
            type: "list",
            items: [
              "Identify performance gaps across outlets",
              "Understand the relationship between visibility, pricing, and sales",
              "Make data-driven decisions to improve conversion",
            ],
          },
          {
            type: "paragraph",
            text: "By addressing visibility issues, the business can unlock significant revenue opportunities and improve operational efficiency.",
          },
        ],
      },
      {
        heading: "Recommendations",
        blocks: [
          {
            type: "list",
            items: [
              "Improve product placement in high-visibility areas",
              "Align pricing strategies with product positioning",
              "Optimize product assortment based on demand patterns",
            ],
          },
          {
            type: "paragraph",
            text: "These strategies help bridge the gap between demand and conversion.",
          },
        ],
      },
      {
        heading: "Challenges & Learnings",
        blocks: [
          {
            type: "list",
            items: [
              "Data fragmentation required careful cleaning and structuring",
              "Initial insights needed refinement to align with business needs",
              "Learned the importance of translating data into clear, actionable insights",
            ],
          },
          {
            type: "paragraph",
            text: "This project reinforced that effective storytelling is as important as technical analysis.",
          },
        ],
      },
      {
        heading: "Future Enhancements",
        blocks: [
          {
            type: "list",
            items: [
              "Sales forecasting using predictive models",
              "Real-time dashboard updates",
              "Integration of AI-driven recommendations",
              "Deeper analysis at category and shelf levels",
            ],
          },
        ],
      },
      {
        heading: "🎯 Final Summary",
        blocks: [
          {
            type: "paragraph",
            text: "This project demonstrates how data can be transformed into actionable insights that drive business performance. By identifying the gap between strong demand and low conversion, the BigMart dashboard provides a clear path toward improving visibility, optimizing strategy, and increasing revenue.",
          },
        ],
      },
    ],
    showScreenshotsSection: false,
    screenshots: null,
    githubUrl: null,
    liveDemoUrl:
      "https://app.powerbi.com/view?r=eyJrIjoiZTJiNWIzMGYtNTY0MC00ODM4LWFkZGYtMzcyMjA3MDg3ODZhIiwidCI6ImYxYWQ2ODFmLTZmNjItNDNhOS04MjQxLTA3MDMxNjBlMTM0OCIsImMiOjN9",
    imageUrl: "/bigmart-dashboard.gif",
    featured: false,
    hasCaseStudy: true,
    caseStudyLinkLabel: "Project Details",
  },
  {
    slug: "adidas-us-sales-dashboard",
    title: "Adidas US Sales Dashboard",
    description:
      "Built an interactive Power BI dashboard analyzing Adidas' U.S. sales performance from 2020–2021, tracking total sales, profitability, and growth trends across product categories, sales channels, and geographic regions.",
    caseStudyOverview: null,
    technologies: ["Power BI", "DAX", "Power Query", "Excel"],
    techStackGroups: [
      { label: "Data & Analytics", items: ["Power BI", "DAX (Data Analysis Expressions)"] },
      { label: "Data Processing", items: ["Power Query (Data Cleaning & Transformation)", "Excel Dataset"] },
      {
        label: "Core Technologies",
        items: [
          "KPI Monitoring",
          "Interactive Dashboards",
          "Geographic Data Visualization",
          "Dynamic Filtering",
        ],
      },
    ],
    businessProblem: null,
    solution: null,
    architecture: null,
    features: [
      "KPI cards for quick performance overview (Total Sales, Profit, Growth)",
      "Monthly trend analysis (Month/Quarter/Year view)",
      "Geographic map for U.S. location-based insights",
      "Product category performance breakdown",
      "Sales method comparison (In-store, Outlet, Online)",
      "Dynamic filtering by date and location",
    ],
    challenges: null,
    outcome: null,
    caseStudySections: [
      {
        heading: "Overview",
        blocks: [
          {
            type: "paragraph",
            text: "Adidas AG is one of the world's leading sportswear brands, with a strong global presence and high customer satisfaction.",
          },
          {
            type: "paragraph",
            text: "This project analyzes Adidas U.S. sales performance from 2020–2021 using Power BI, focusing on key business drivers such as sales trends, profitability, product performance, and sales channels.",
          },
        ],
      },
      {
        heading: "Business Problem",
        blocks: [
          {
            type: "paragraph",
            text: "Retail organizations generate large volumes of data, but without structured analysis, it becomes difficult to:",
          },
          {
            type: "list",
            items: [
              "Track sales performance over time",
              "Understand profitability and margin trends",
              "Identify top-performing products and locations",
              "Optimize sales channels (in-store vs online vs outlet)",
            ],
          },
          {
            type: "paragraph",
            text: "Adidas needed a centralized solution to transform raw sales data into actionable insights.",
          },
        ],
      },
      {
        heading: "Solution",
        blocks: [
          { type: "paragraph", text: "Developed an interactive Power BI dashboard that:" },
          {
            type: "list",
            items: [
              "Tracks Total Sales, Profit, and Growth KPIs",
              "Analyzes monthly sales trends (MoM, YoY)",
              "Visualizes geographic performance across the U.S.",
              "Breaks down performance by product categories and sales channels",
              "Enables dynamic filtering by date and location",
            ],
          },
        ],
      },
      {
        heading: "Key Metrics (KPIs)",
        blocks: [
          {
            type: "list",
            items: [
              "Total Sales: $900M",
              "Total Profit: $332M",
              "Operating Profit Margin: 36.91%",
              "Sales Growth (MoM): 9.5%",
              "Monthly Sales Average: ~$37M",
            ],
          },
        ],
      },
      {
        heading: "Key Insights",
        blocks: [
          {
            type: "list",
            items: [
              "In-store sales dominate, contributing the highest revenue",
              "Men's Street Footwear is the top-performing category",
              "Online sales show growth potential but are underutilized",
              "Sales trends reveal seasonal spikes and demand patterns",
              "Strong profit margins indicate effective pricing strategy",
            ],
          },
        ],
      },
      {
        heading: "Business Impact",
        blocks: [
          {
            type: "list",
            items: [
              "Enabled real-time performance monitoring",
              "Helped identify high-performing products and regions",
              "Highlighted opportunities to expand online sales",
              "Supported data-driven strategic decisions",
            ],
          },
        ],
      },
      {
        heading: "My Role",
        blocks: [
          {
            type: "paragraph",
            text: "Designed and developed the end-to-end Power BI dashboard, built the data model and relationships, created DAX measures for KPIs and trends, and delivered insight-driven visualizations for stakeholders.",
          },
        ],
      },
      {
        heading: "Outcome",
        blocks: [
          {
            type: "paragraph",
            text: "This project transformed raw Adidas sales data into a centralized, insight-driven dashboard, enabling stakeholders to better understand performance, identify growth opportunities, and improve overall business strategy.",
          },
        ],
      },
    ],
    showScreenshotsSection: false,
    screenshots: null,
    githubUrl: null,
    liveDemoUrl: null,
    imageUrl: "/adidas-dashboard.gif",
    featured: false,
    hasCaseStudy: true,
    caseStudyLinkLabel: "Project Details",
  },
  {
    slug: "walmart-store-sales-dashboard",
    title: "Walmart Store Sales Dashboard",
    description:
      "Built an interactive Power BI dashboard analyzing year-over-year sales performance across 45 Walmart stores (Feb 2010–Oct 2012), examining holiday sales trends and the impact of economic indicators like CPI and unemployment rate.",
    caseStudyOverview: null,
    technologies: ["Power BI", "DAX", "Power Query"],
    techStackGroups: [
      { label: "Data & Analytics", items: ["Power BI", "DAX (Data Analysis Expressions)"] },
      {
        label: "Data Processing",
        items: ["Power Query (Data Transformation & Cleaning)", "Retail Dataset (45 Stores)"],
      },
      {
        label: "Core Technologies",
        items: [
          "KPI Monitoring",
          "YoY Trend Analysis",
          "Economic Indicator Correlation",
          "Interactive Filtering",
        ],
      },
    ],
    businessProblem: null,
    solution: null,
    architecture: null,
    features: [
      "KPI cards for Sales, YoY Growth, and CPI trends",
      "Monthly sales trend analysis with YoY comparison",
      "Holiday sales breakdown (Super Bowl, Labor Day, Thanksgiving, Christmas)",
      "Sales vs Unemployment Rate correlation analysis",
      "Bubble chart showing Sales vs CPI relationship",
      "Interactive filtering by year and time period",
    ],
    challenges: null,
    outcome: null,
    caseStudySections: [
      {
        heading: "Overview",
        blocks: [
          {
            type: "paragraph",
            text: "This project analyzes year-over-year sales performance across 45 Walmart stores in the U.S. between February 2010 and October 2012.",
          },
          {
            type: "paragraph",
            text: "The analysis takes place during a critical economic recovery period following the 2008 financial recession, where retail businesses—including Walmart—experienced fluctuating consumer demand and economic pressure.",
          },
        ],
      },
      {
        heading: "Business Problem",
        blocks: [
          {
            type: "paragraph",
            text: "During the post-recession period, retail organizations faced challenges such as:",
          },
          {
            type: "list",
            items: [
              "Declining or unstable year-over-year sales performance",
              "Impact of economic indicators (e.g., CPI, unemployment rate) on purchasing behavior",
              "Difficulty understanding seasonal trends and holiday-driven sales spikes",
              "Limited insights into how external economic factors affect store-level performance",
            ],
          },
          {
            type: "paragraph",
            text: "Walmart needed a data-driven solution to better understand sales trends, economic impact, and performance variability across stores.",
          },
        ],
      },
      {
        heading: "Solution",
        blocks: [
          { type: "paragraph", text: "Developed an interactive Power BI dashboard to:" },
          {
            type: "list",
            items: [
              "Track monthly sales performance and YoY trends",
              "Analyze holiday-driven sales patterns",
              "Evaluate the relationship between sales and economic indicators (CPI, unemployment rate)",
              "Provide insights into store-level and time-based performance",
            ],
          },
        ],
      },
      {
        heading: "Key Metrics",
        blocks: [
          {
            type: "list",
            items: [
              "Average Monthly Sales: $561.43M",
              "Sales YoY Change: -0.54% (slight decline)",
              "Consumer Price Index (CPI): $171.58",
              "CPI YoY Change: +0.99%",
            ],
          },
        ],
      },
      {
        heading: "Key Insights",
        blocks: [
          {
            type: "list",
            items: [
              "Sales showed slight YoY decline (-0.54%), indicating post-recession recovery challenges",
              "Holiday periods (Super Bowl & Labor Day) drove the highest sales performance",
              "Higher unemployment levels correlated with lower sales performance",
              "CPI fluctuations influenced consumer purchasing power and spending behavior",
              "Monthly trends revealed volatility in demand during recovery period",
            ],
          },
        ],
      },
      {
        heading: "Business Impact",
        blocks: [
          {
            type: "list",
            items: [
              "Enabled understanding of economic impact on retail sales",
              "Identified high-performing holiday periods for strategic focus",
              "Provided insights for demand planning and pricing strategies",
              "Supported data-driven decision-making during economic uncertainty",
            ],
          },
        ],
      },
      {
        heading: "My Role",
        blocks: [
          {
            type: "paragraph",
            text: "Designed and developed the end-to-end Power BI dashboard, built the data model and relationships, created DAX measures for YoY, CPI, and trend analysis, and delivered insight-driven visualizations for stakeholders.",
          },
        ],
      },
      {
        heading: "Outcome",
        blocks: [
          {
            type: "paragraph",
            text: "This dashboard transformed Walmart's store-level sales data into a centralized analytical solution, enabling stakeholders to understand sales trends, economic influences, and seasonal performance, and make informed decisions to improve revenue and operational efficiency.",
          },
        ],
      },
    ],
    showScreenshotsSection: false,
    screenshots: null,
    githubUrl: null,
    liveDemoUrl: null,
    imageUrl: "/walmart-dashboard.gif",
    featured: false,
    hasCaseStudy: true,
    caseStudyLinkLabel: "Project Details",
  },
  {
    slug: "us-oil-gas-volume-performance-analysis",
    title: "U.S. Oil and Gas Volume Performance Analysis",
    description:
      "Built a Power BI dashboard and machine learning solution analyzing 470,000+ U.S. oil and gas production and disposition records (Jan 2015–Sep 2025), identifying seasonal patterns, regional performance, and $15.40M in illustrative revenue opportunities through forecasting and flaring and venting reduction.",
    caseStudyOverview: null,
    technologies: ["Power BI", "SQL Server", "Python", "DAX", "Scikit-learn"],
    techStackGroups: [
      {
        label: "Data & Analytics",
        items: ["Power BI", "SQL Server", "Python", "DAX (Data Analysis Expressions)"],
      },
      {
        label: "Data Processing",
        items: [
          "Power Query (Data Transformation & Cleaning)",
          "T-SQL",
          "Pandas",
          "Google Colab",
          "ONRR Oil and Gas Dataset (470,830 Records)",
        ],
      },
      {
        label: "Machine Learning",
        items: [
          "Scikit-learn",
          "Ridge Regression",
          "Gradient Boosting Regression",
          "Feature Engineering",
          "Predictive Modelling",
          "Model Performance Evaluation",
        ],
      },
      {
        label: "Core Technologies",
        items: [
          "ETL and Data Transformation",
          "Star Schema Data Modelling",
          "KPI Monitoring",
          "Time Intelligence",
          "Seasonal Trend Analysis",
          "Geographic Performance Analysis",
          "Predictive Analytics",
          "Financial Impact and ROI Analysis",
          "Interactive Filtering",
        ],
      },
    ],
    businessProblem: null,
    solution: null,
    architecture: null,
    features: [
      "Dynamic KPI cards for reported volume, sales-related volume, flaring and venting, reporting counties, and peak production month.",
      "Monthly, quarterly, and year-over-year volume trend analysis.",
      "Seasonal production patterns and peak-month identification.",
      "Oil and natural gas commodity-specific performance analysis.",
      "Geographic analysis across states, counties, and offshore regions.",
      "Sales-related volume and disposition analysis.",
      "Flaring and venting performance monitoring.",
      "Scatter plot analysis of disposition volume and reporting frequency.",
      "Actual versus predicted volume analysis.",
      "Financial opportunity and ROI comparison across two business case studies.",
      "Interactive filtering by year, commodity, geography, and land classification.",
    ],
    challenges: null,
    outcome: null,
    caseStudySections: [
      {
        heading: "Overview",
        blocks: [
          {
            type: "paragraph",
            text: "This project analyzes over 470,000 U.S. oil and gas production and disposition records between January 2015 and September 2025.",
          },
          {
            type: "paragraph",
            text: "The analysis focuses on identifying seasonal production patterns, evaluating regional performance, and uncovering opportunities for revenue optimization through improved production forecasting, sales planning, and flaring and venting reduction.",
          },
        ],
      },
      {
        heading: "Business Problem",
        blocks: [
          {
            type: "paragraph",
            text: "Oil and gas organizations face several operational and financial challenges, including:",
          },
          {
            type: "list",
            items: [
              "Fluctuating monthly and seasonal production volumes.",
              "Difficulty aligning production capacity with sales opportunities.",
              "Potential revenue losses through flaring and venting.",
              "Limited visibility into regional production performance and reporting coverage.",
              "Challenges in anticipating high-production periods and allocating operational resources effectively.",
            ],
          },
          {
            type: "paragraph",
            text: "Energy planners need a data-driven solution to better understand seasonal production patterns, optimize resource utilization, and identify opportunities for revenue growth and operational efficiency.",
          },
        ],
      },
      {
        heading: "Solution",
        blocks: [
          {
            type: "paragraph",
            text: "Developed an interactive Power BI dashboard and predictive analytics solution to:",
          },
          {
            type: "list",
            items: [
              "Track monthly, quarterly, and year-over-year volume performance.",
              "Identify recurring seasonal patterns and peak production periods.",
              "Analyze sales-related volume and revenue optimization opportunities.",
              "Monitor flaring and venting volumes to identify resource recovery opportunities.",
              "Evaluate geographic production performance and reporting coverage.",
              "Leverage machine learning to predict monthly and seasonal volume patterns.",
              "Assess potential financial returns through scenario-based ROI analysis.",
            ],
          },
        ],
      },
      {
        heading: "Key Metrics",
        blocks: [
          {
            type: "paragraph",
            text: "Case 1 — Seasonal Production and Sales Forecasting (2021)",
            emphasis: true,
          },
          {
            type: "list",
            items: [
              "Total Reported Volume: Approximately 6 billion",
              "Volume YoY Growth: +6.52%",
              "Sales-Related Volume: Approximately 2 billion",
              "Sales-Related Volume Indicator: 45.49%",
              "Reporting Counties: 262",
              "Reporting Counties YoY Change: -2.60%",
              "Peak Production Month: December",
              "Projected Annual Revenue Potential: $4.56M",
              "Estimated ROI: 204%",
            ],
          },
          {
            type: "paragraph",
            text: "Case 2 — Flaring and Venting Reduction (2019)",
            emphasis: true,
          },
          {
            type: "list",
            items: [
              "Total Reported Volume: Approximately 6 billion",
              "Volume YoY Growth: +8.11%",
              "Sales-Related Volume Share: 45.51%",
              "Flared and Vented Volume: Approximately 95 million",
              "Flared and Vented Volume Share: 1.96%",
              "Reporting Counties: 274",
              "Peak Production Month: December",
              "Projected Annual Revenue Recovery: $10.84M",
              "Estimated ROI: 333.64%",
            ],
          },
        ],
      },
      {
        heading: "Key Insights",
        blocks: [
          {
            type: "list",
            items: [
              "Reported volume increased by 6.52% in 2021, highlighting opportunities to improve production scheduling and sales planning.",
              "December emerged as the peak production month in both case studies, demonstrating the importance of seasonal capacity planning.",
              "Reporting coverage declined by 2.60% in 2021, potentially limiting visibility into regional production patterns.",
              "Despite an 8.11% increase in reported volume in 2019, approximately 95 million in flared and vented volume highlighted potential resource recovery opportunities.",
              "Seasonal forecasting presents a projected revenue opportunity of $4.56 million, with an estimated ROI of 204%.",
              "Flaring and venting reduction presents a projected revenue recovery opportunity of $10.84 million, with an estimated ROI of 333.64%.",
            ],
          },
        ],
      },
      {
        heading: "Business Impact",
        blocks: [
          {
            type: "list",
            items: [
              "Identified $15.40 million in combined illustrative revenue opportunities.",
              "Estimated $11.40 million in combined net financial opportunities after implementation costs.",
              "Demonstrated a combined potential ROI of 285.02%.",
              "Identified opportunities to improve seasonal production scheduling and sales planning.",
              "Provided insights for optimizing gas-handling capacity and resource allocation.",
              "Identified potential recovery of approximately 4.75 million Mcf of natural gas under the proposed recovery scenario.",
              "Supported data-driven investment decisions, resource conservation, and environmental sustainability.",
            ],
          },
        ],
      },
      {
        heading: "My Role",
        blocks: [
          {
            type: "paragraph",
            text: "Designed and developed the end-to-end business intelligence solution, including data extraction, cleaning, transformation, dimensional data modelling, and interactive dashboard development.",
          },
          {
            type: "paragraph",
            text: "Created advanced DAX measures for KPI monitoring, year-over-year comparisons, seasonal analysis, and resource efficiency. Leveraged Python and machine learning to predict seasonal volume patterns and conducted financial impact and ROI analysis to translate analytical insights into potential business opportunities.",
          },
        ],
      },
      {
        heading: "Outcome",
        blocks: [
          {
            type: "paragraph",
            text: "This project transformed complex historical oil and gas records into a centralized analytical solution, enabling energy analysts, planners, and researchers to better understand production trends, seasonal patterns, regional performance, and resource recovery opportunities.",
          },
          {
            type: "paragraph",
            text: "By integrating business intelligence, predictive analytics, and financial analysis, the solution identified a combined illustrative revenue potential of $15.40 million with an estimated ROI of 285.02%, providing a foundation for informed decision-making, operational efficiency, and sustainable growth.",
          },
          {
            type: "paragraph",
            text: "Note: Financial projections are illustrative estimates based on historical scenarios and assumed improvement rates, natural gas prices, and implementation costs. They represent potential rather than realized financial returns and require validation of gas-specific volumes. Oil and natural gas volumes are measured in different units, and 2025 represents a partial reporting year.",
          },
        ],
      },
    ],
    showScreenshotsSection: false,
    screenshots: null,
    githubUrl: null,
    liveDemoUrl: null,
    imageUrl: "/oil-gas-dashboard.gif",
    featured: false,
    hasCaseStudy: true,
    caseStudyLinkLabel: "Project Details",
  },
];
