export const site = {
  name: 'Gourav Jangid',
  initials: 'GJ',
  email: 'gouravjangid696@gmail.com',
  github: 'https://github.com/gouravjangid0',
  linkedin: 'https://www.linkedin.com/in/gourav-jangid-82bb82329/',
  fiverr: 'https://www.fiverr.com/s/bk0PPgN',
  datio: 'https://datiotools.com',
  hero: {
    status: 'Open to Data Analyst, Business Analyst, BI Analyst and analytics opportunities',
    headline: 'Turning Data Into Decisions. Building Tools That Make Data Work.',
    summary:
      'I am Gourav Jangid, an early-career Data Analyst with hands-on experience in Python, SQL, Power BI, Excel, and AI-assisted analytics. I build end-to-end data analysis workflows, interactive business dashboards, and practical data applications.',
  },
};

export const stats = [
  { value: '5', label: 'Featured Projects' },
  { value: '2', label: 'Data Science Internships' },
  { value: '18,000+', label: 'Records Analysed' },
  { value: '1', label: 'Live Data Product' },
];

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Skills', href: '#skills' },
];

export type ProjectCategory =
  | 'Data Analytics'
  | 'BI & Dashboards'
  | 'AI Applications'
  | 'Data Products';

export interface Stat {
  value: string;
  label: string;
}

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption?: string;
}

export interface ProjectCaseStudy {
  overview: string;
  problem: string;
  dataset: string;
  approach: string;
  tools: string[];
  analysis: string;
  findings: string[];
  screenshots: ProjectScreenshot[];
  learnings: string[];
  github?: string;
  live?: string;
}

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  tagline: string;
  description: string;
  technologies: string[];
  metrics: ProjectMetric[];
  featured: boolean;
  github?: string;
  live?: string;
  previewImage?: string;
  screenshots: ProjectScreenshot[];
  caseStudy: ProjectCaseStudy;
}

export const projects: Project[] = [
  {
    slug: 'datio',
    title: 'Datio - Free Browser-Based Data Workbench',
    category: 'Data Products',
    tagline: 'A privacy-first data workbench that runs entirely inside the browser.',
    description:
      'An independently developed, free browser-based data workbench. Planned, developed, tested, debugged, deployed and refined by me. It ships eight in-browser data tools: Data Profiler, Chart Studio, KPI Dashboard, CSV Cleaner and additional CSV/JSON exploration and transformation tools, data quality analysis, missing value and distribution analysis, filtering and data management, visualisation and dashboard creation, CSV and JSON conversion and export to CSV, JSON, PNG, SVG and PDF.',
    technologies: ['Next.js', 'Client-side processing', 'Data visualisation', 'Data quality analysis'],
    metrics: [
      { value: '8', label: 'In-browser data tools' },
      { value: '100%', label: 'Client-side data processing' },
    ],
    featured: true,
    live: 'https://datiotools.com',
    previewImage: '/assets/datio/datio-cover.png',
    screenshots: [
      { src: '/assets/datio/datio-dashboard-overview.png', alt: 'Datio KPI dashboard analysing a dataset in the browser', caption: 'Datio KPI Dashboard' },
      { src: '/assets/datio/datio-dashboard-breakdown.png', alt: 'Datio dashboard breakdown view', caption: 'Datio breakdown analysis' },
      { src: '/assets/datio/datio-dashboard-trend.png', alt: 'Datio dashboard trend view', caption: 'Datio trend analysis' },
      { src: '/assets/datio/datio-tools-dashboard.png', alt: 'Datio data tools dashboard', caption: 'Datio tools overview' },
    ],
    caseStudy: {
      overview:
        'Datio is a free, browser-based data workbench I planned, developed, tested, debugged, deployed and refined as an independent product.',
      problem:
        'People who need to explore, clean and visualise data should not have to upload files to a server or install complex tooling before they start analysing.',
      dataset:
        'User-provided CSV and JSON datasets processed entirely client-side in the browser.',
      approach:
        'Built a Next.js application with client-side processing. Data profiling, cleaning, transformation, visualisation and export all run in the browser with no upload, no account and no sign-up.',
      tools: ['Next.js', 'Client-side processing', 'Data visualisation', 'Data quality analysis'],
      analysis:
        'Eight tools covering profiling, chart studio, KPI dashboards, CSV cleaning, data quality, missing values, distributions, filtering, conversion and export.',
      findings: [
        'Privacy-first architecture with no file uploads to a server.',
        'Free, no account or sign-up required.',
        'Full analysis workflow available without leaving the browser.',
      ],
      screenshots: [],
      learnings: [
        'Product thinking and independent end-to-end development.',
        'Frontend engineering for data-heavy interfaces.',
        'Analytics workflow design.',
        'In-browser data processing.',
        'User-focused problem solving.',
      ],
      github: undefined,
      live: 'https://datiotools.com',
    },
  },
  {
    slug: 'ai-sales-intelligence-dashboard',
    title: 'AI Sales Intelligence Dashboard',
    category: 'BI & Dashboards',
    tagline: 'Raw sales data to AI-assisted business insights.',
    description:
      'End-to-end sales intelligence solution that transforms raw sales data into analytical insights and business recommendations. Workflow: CSV dataset to Python cleaning, SQLite database, SQL analysis, Power BI dashboard and automated AI-assisted business report.',
    technologies: ['Python', 'Pandas', 'SQL', 'SQLite', 'Power BI'],
    metrics: [
      { value: '9,994', label: 'Records in sample dataset' },
      { value: '$2.30M', label: 'Total sales analysed' },
    ],
    featured: true,
    github: 'https://github.com/gouravjangid0/AI-Sales-Intelligence-Dashboard',
    previewImage: '/assets/ai-sales/ai-sales-cover.png',
    screenshots: [
      { src: '/assets/ai-sales/executive-dashboard.png', alt: 'AI sales intelligence executive dashboard', caption: 'Executive Overview' },
      { src: '/assets/ai-sales/product-performance.png', alt: 'AI sales intelligence product performance dashboard', caption: 'Product Performance Analysis' },
      { src: '/assets/ai-sales/forecasting.png', alt: 'AI sales intelligence forecasting and trends view', caption: 'Sales Trends and Forecasting' },
    ],
    caseStudy: {
      overview:
        'An end-to-end sales intelligence solution that turns raw sales data into analytical insights and business recommendations.',
      problem:
        'Sales performance buried in a raw CSV needed cleaning, structured storage, analysis and a way to present actionable insights to a business.',
      dataset:
        'Sample Superstore dataset with 9,994 records.',
      approach:
        'Cleaned data with Python and Pandas, stored in SQLite, analysed with SQL, built interactive Power BI dashboards and automated an AI-assisted business report.',
      tools: ['Python', 'Pandas', 'SQL', 'SQLite', 'Power BI', 'AI reporting'],
      analysis:
        'Executive overview, product performance and sales trends pages with regional, category and product level analysis.',
      findings: [
        'West region generated the highest sales.',
        'Technology was the most profitable category.',
        'Several products generated losses and needed pricing review.',
        'Sales performance varied across regions.',
      ],
      screenshots: [],
      learnings: ['End-to-end analytics pipeline design.', 'SQL based business analysis.', 'AI-assisted reporting workflow.'],
      github: 'https://github.com/gouravjangid0/AI-Sales-Intelligence-Dashboard',
    },
  },
  {
    slug: 'resume-job-fit-analyzer',
    title: 'AI-Powered Resume-to-Job Fit Analyzer',
    category: 'AI Applications',
    tagline: 'Resume fit scoring with missing skill identification.',
    description:
      'End-to-end Data Analytics and AI application that compares resumes against job descriptions and identifies skill gaps. Features resume-to-job match scoring from 0 to 100 percent, missing skill identification, AI-generated recruiter feedback, resume improvement recommendations, job comparison, SQL-based data storage and analysis, interactive Streamlit application and Power BI dashboard.',
    technologies: ['Python', 'Pandas', 'SQL', 'SQLite', 'Google Gemini AI API', 'Streamlit', 'Power BI'],
    metrics: [{ value: '0-100', label: 'Resume match score range' }],
    featured: true,
    github: 'https://github.com/gouravjangid0/Resume-Job-Fit-Analyzer',
    previewImage: '/assets/resume-job-fit/resume-job-fit-cover.png',
    screenshots: [
      { src: '/assets/resume-job-fit/resume-job-fit-dashboard.png', alt: 'Resume job fit analyzer Power BI dashboard', caption: 'Resume Fit Dashboard' },
      { src: '/assets/resume-job-fit/streamlit-homepage.png', alt: 'Resume job fit analyzer Streamlit application homepage', caption: 'Streamlit Application' },
    ],
    caseStudy: {
      overview:
        'An end-to-end data analytics and AI application that compares resumes against job descriptions and identifies skill gaps.',
      problem:
        'Job seekers need an objective way to compare their resume against a role before applying.',
      dataset:
        'Job descriptions supplied with the application and analysis stored through SQL and reporting layers.',
      approach:
        'Built resume-to-job match scoring, missing skill analysis, AI feedback and resume improvement recommendations on top of Python and SQL backed reporting.',
      tools: ['Python', 'Pandas', 'SQL', 'SQLite', 'Google Gemini AI API', 'Streamlit', 'Power BI'],
      analysis:
        'Average match score, strong fit jobs, top match score, company match analysis and skill gap analysis in Power BI; interactive scoring in Streamlit.',
      findings: ['Match scores and missing skills are produced for each job comparison.', 'Skill gap analysis highlights preparation gaps before applications.'],
      screenshots: [],
      learnings: ['AI assisted analytics application design.', 'Data driven job fit feedback loops.'],
      github: 'https://github.com/gouravjangid0/Resume-Job-Fit-Analyzer',
    },
  },
  {
    slug: 'executive-sales-performance-dashboard',
    title: 'Executive Sales Performance Dashboard',
    category: 'BI & Dashboards',
    tagline: 'KPI reporting for sales performance and profitability.',
    description:
      'Interactive executive-level Power BI dashboard that analyses business sales performance, profitability, customer segments, regional trends and product category performance.',
    technologies: ['Power BI', 'Data Visualisation', 'Business Analytics', 'KPI Reporting'],
    metrics: [
      { value: '$2.30M', label: 'Total Sales' },
      { value: '$286.40K', label: 'Total Profit' },
      { value: '38K+', label: 'Quantity Sold' },
    ],
    featured: true,
    github: 'https://github.com/gouravjangid0/Executive_Sales_Dashboard',
    previewImage: '/assets/executive-sales/executive-sales-cover.png',
    screenshots: [
      { src: '/assets/executive-sales/executive-dashboard.png', alt: 'Executive sales performance dashboard', caption: 'Executive Sales Performance' },
    ],
    caseStudy: {
      overview:
        'An interactive executive-level dashboard for sales performance, profitability, customer segments, regional trends and product category performance.',
      problem:
        'Leadership decisions needed a single KPI view over sales, profit, segments, regions and categories.',
      dataset:
        'Sample Superstore dataset analysed as a sample.',
      approach:
        'Designed KPI cards, drill-down filters and regional and category analysis in Power BI.',
      tools: ['Power BI', 'Data Visualisation', 'Business Analytics', 'KPI Reporting'],
      analysis:
        'Executive KPIs, regional trends, customer segments and product category performance.',
      findings: [
        'West region generated the highest sales and profit.',
        'Consumer segment contributed the highest revenue and profit.',
        'Technology category showed strong business performance.',
      ],
      screenshots: [],
      learnings: ['KPI monitoring and dashboard design.', 'Data storytelling and drill-down analysis.'],
      github: 'https://github.com/gouravjangid0/Executive_Sales_Dashboard',
    },
  },
  {
    slug: 'netflix-data-analysis',
    title: 'Netflix Data Analysis',
    category: 'Data Analytics',
    tagline: 'Content trends, production patterns and catalogue insights.',
    description:
      'Exploratory data analysis of Netflix movies and TV shows to identify content trends, production patterns, geographic distribution, ratings and genre insights.',
    technologies: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Google Colab'],
    metrics: [{ value: '8,800+', label: 'Netflix titles analysed' }],
    featured: true,
    github: 'https://github.com/gouravjangid0/Netflix-Data-Analysis',
    previewImage: '/assets/netflix/netflix-cover.png',
    screenshots: [
      { src: '/assets/netflix/netflix-prj-1.png', alt: 'Netflix data analysis notebook output', caption: 'Netflix analysis' },
      { src: '/assets/netflix/netflix-prj-2.png', alt: 'Netflix data analysis plot', caption: 'Netflix analysis' },
      { src: '/assets/netflix/netflix-prj-3.png', alt: 'Netflix data analysis plot', caption: 'Netflix analysis' },
      { src: '/assets/netflix/netflix-prj-4.png', alt: 'Netflix data analysis plot', caption: 'Netflix analysis' },
      { src: '/assets/netflix/netflix-prj-5.png', alt: 'Netflix data analysis plot', caption: 'Netflix analysis' },
    ],
    caseStudy: {
      overview:
        'Exploratory data analysis of Netflix movies and TV shows to identify content trends, production patterns, geographic distribution, ratings and genre insights.',
      problem:
        'Catalogue level content patterns needed structured exploration before trends could be described.',
      dataset:
        'Netflix titles dataset from Kaggle with 8,800+ titles.',
      approach:
        'EDA in Python with Pandas and NumPy, visualised with Matplotlib in Google Colab.',
      tools: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Google Colab'],
      analysis:
        'Dataset understanding, cleaning, missing values, duplicates, rating correction, date cleaning, movies vs TV, country, ratings, genre, release and content addition trends.',
      findings: [
        'Movies dominate the Netflix catalogue.',
        'The United States has the highest number of titles, followed by India.',
        'TV-MA and TV-14 are frequent ratings.',
        'Content release counts increased rapidly until around 2018.',
        'Netflix content additions increased significantly from 2016 to 2020, with a peak around 2019.',
      ],
      screenshots: [],
      learnings: ['Exploratory data analysis techniques.', 'Content analytics and trend interpretation.'],
      github: 'https://github.com/gouravjangid0/Netflix-Data-Analysis',
    },
  },
];

export interface InternshipProject {
  title: string;
  description: string;
  technologies: string[];
  github?: string;
}

export interface Internship {
  id: string;
  company: string;
  role: string;
  period: string;
  summary: string;
  responsibilities: string[];
  projects: InternshipProject[];
}

export const internships: Internship[] = [
  {
    id: 'codealpha',
    company: 'CodeAlpha',
    role: 'Data Science Intern',
    period: 'August 2026',
    summary:
      'Completed hands-on Data Science projects involving data cleaning, exploratory data analysis, visualisation and machine learning using Python.',
    responsibilities: [
      'Data cleaning and preprocessing.',
      'Exploratory data analysis and visualisation.',
      'Machine learning model development and evaluation.',
    ],
    projects: [
      {
        title: 'CodeAlpha - Sales Prediction',
        description:
          'Analysed the relationship between TV, Radio and Newspaper advertising expenditure and sales, then built a Linear Regression model to predict sales.',
        technologies: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Scikit-learn', 'Google Colab'],
        github: 'https://github.com/gouravjangid0/CodeAlpha_Sales_Prediction',
      },
      {
        title: 'CodeAlpha - Unemployment Analysis',
        description:
          'Analysed unemployment patterns in India, regional differences, rural and urban comparisons and the impact of COVID-19.',
        technologies: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Google Colab'],
        github: 'https://github.com/gouravjangid0/CodeAlpha_Unemployment_Analysis',
      },
    ],
  },
  {
    id: 'soft-nexis',
    company: 'Soft Nexis Technology',
    role: 'Data Science Intern',
    period: 'March 2026',
    summary:
      'Completed a Python-based Data Science internship involving multiple real-world datasets and practical assignments.',
    responsibilities: [
      'Data cleaning and preprocessing.',
      'Handling missing values and removing duplicate records.',
      'Resolving formatting inconsistencies and preparing datasets for analysis.',
      'Airline data time-series analysis.',
      'Titanic dataset exploratory analysis.',
    ],
    projects: [
      {
        title: 'Airline Time-Series Analysis',
        description:
          'Conducted time-series analysis on airline data using Python to identify trends and patterns over time.',
        technologies: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Scikit-learn', 'Google Colab'],
        github: 'https://github.com/gouravjangid0/airline-timeseries-analysis',
      },
      {
        title: 'Titanic EDA',
        description:
          'Conducted exploratory data analysis on the Titanic dataset, examining survival patterns across passenger demographics.',
        technologies: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Google Colab'],
        github: 'https://github.com/gouravjangid0/titanic-eda',
      },
      {
        title: 'Data Cleaning and Preprocessing',
        description:
          'Ingested, inspected, cleaned and prepared customer data for analysis.',
        technologies: ['Python', 'Pandas', 'NumPy'],
        github: 'https://github.com/gouravjangid0/Task-1-Data-Cleaning',
      },
    ],
  },
];

export interface TechSkill {
  name: string;
  icon?: string;
  text?: string;
  tint: string;
  light?: boolean;
}

export interface SkillRow {
  label: string;
  skills: TechSkill[];
}

export const skillRows: SkillRow[] = [
  {
    label: 'Data analytics and business intelligence',
    skills: [
      { name: 'Python', icon: '/assets/skills/python.svg', tint: '#4b8bbe' },
      { name: 'SQL', text: 'SQL', tint: '#3b82f6' },
      { name: 'Pandas', icon: '/assets/skills/pandas.svg', tint: '#e70488', light: true },
      { name: 'NumPy', icon: '/assets/skills/numpy.svg', tint: '#4dabcf' },
      { name: 'Matplotlib', icon: '/assets/skills/matplotlib.svg', tint: '#ff6800' },
      { name: 'Scikit-learn', icon: '/assets/skills/scikit-learn.svg', tint: '#f89939' },
      { name: 'Power BI', icon: '/assets/skills/power-bi.svg', tint: '#f2c811' },
      { name: 'Microsoft Excel', icon: '/assets/skills/excel.svg', tint: '#21a366' },
      { name: 'SQLite', icon: '/assets/skills/sqlite.svg', tint: '#0f80cc', light: true },
    ],
  },
  {
    label: 'AI, development and workflow',
    skills: [
      { name: 'Google Gemini', icon: '/assets/skills/gemini.svg', tint: '#3186ff' },
      { name: 'Claude', icon: '/assets/skills/claude.svg', tint: '#d97757' },
      { name: 'ChatGPT', icon: '/assets/skills/openai.svg', tint: '#10a37f', light: true },
      { name: 'Git', icon: '/assets/skills/git.svg', tint: '#f05032' },
      { name: 'GitHub', icon: '/assets/skills/github.svg', tint: '#e6edf3', light: true },
      { name: 'VS Code', icon: '/assets/skills/vscode.svg', tint: '#007acc' },
      { name: 'Google Colab', icon: '/assets/skills/google-colab.svg', tint: '#f9ab00' },
      { name: 'Streamlit', icon: '/assets/skills/streamlit.svg', tint: '#ff4b4b' },
      { name: 'Next.js', icon: '/assets/skills/nextjs.svg', tint: '#e6edf3', light: true },
    ],
  },
];

export type Certification = {
  name: string;
  issuer: string;
  period: string;
  tag: string;
  color: string;
  image?: string;
  images?: string[];
  group?: boolean;
};

export const certifications: Certification[] = [
  {
    name: 'Data Science Internship (Python)',
    issuer: 'Soft Nexis Technology',
    period: 'March 2026',
    tag: 'Internship',
    color: '#1b2a4a',
    image: '/assets/certifications/soft-nexis-technology.png',
  },
  {
    name: 'Data Science Virtual Internship Program',
    issuer: 'CodeAlpha',
    period: 'August 2026',
    tag: 'Internship',
    color: '#0f3b36',
    image: '/assets/certifications/codealpha.png',
  },
  {
    name: 'Data Analytics Job Simulation',
    issuer: 'Deloitte',
    period: 'June 2025',
    tag: 'Job Simulation',
    color: '#12331f',
    image: '/assets/certifications/deloitte.png',
  },
  {
    name: 'GenAI Powered Data Analytics Job Simulation',
    issuer: 'Forage x Tata',
    period: 'July 2025',
    tag: 'Job Simulation',
    color: '#17345e',
    image: '/assets/certifications/forage-tata.png',
  },
  {
    name: 'Business Analytics with Excel Beginner Course',
    issuer: 'SkillUp by Simplilearn',
    period: 'July 2026',
    tag: 'Course',
    color: '#3a2b12',
    image: '/assets/certifications/simplilearn.png',
  },
  {
    name: 'The Complete Python Course for Beginners',
    issuer: 'Newton School',
    period: 'June 2025',
    tag: 'Course',
    color: '#33253c',
    image: '/assets/certifications/newton-school.png',
  },
  {
    name: 'Claude Certificates',
    issuer: 'Anthropic Academy',
    period: 'Claude 101 · Claude Code 101 · Introduction to Claude Cowork',
    tag: 'AI',
    color: '#2e3327',
    group: true,
    images: [
      '/assets/certifications/anthropic-claude-code-101.png',
      '/assets/certifications/anthropic-intro-claude-cowork.png',
      '/assets/certifications/anthropic-claude-101.png',
    ],
  },
];

export const education = [
  {
    degree: 'Diploma in Computer Science Engineering',
    institution: 'DPG Polytechnic, Gurugram',
    period: 'July 2024 - May 2026',
    status: 'Completed',
  },
  {
    degree: 'Senior Secondary (12th)',
    institution: 'Aravali Hills Public School, Tankri, Rewari',
    period: 'March 2023 - May 2024',
  },
];

export const services = [
  'AI-Powered Web Applications',
  'Data Analytics & Business Intelligence',
  'Power BI Dashboards & Reporting',
  'Website & Portfolio Development',
  'Excel Automation & Dashboard Development',
  'Data Cleaning & Processing',
];

export const about = {
  paragraphs: [
    'I am Gourav Jangid, an early-career Data Analyst with hands-on experience in Python, SQL, Power BI, Excel, and AI-assisted analytics. I build end-to-end data analysis workflows, interactive business dashboards, and practical data applications.',
    'My work includes analysing datasets, cleaning and transforming data, developing business insights, and presenting results through meaningful visualisations. Alongside my analytics projects and two Data Science internships, I independently built and launched Datio, a free browser-based data workbench.',
  ],
  focus: [
    'Data cleaning and preprocessing workflows.',
    'Exploratory data analysis and business insights.',
    'Interactive Power BI dashboards and KPI reporting.',
    'AI-assisted analytics and automation.',
    'Independent data product development.',
  ],
};
