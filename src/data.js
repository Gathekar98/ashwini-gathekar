export const profile = {
  name: 'Ashwini Gathekar',
  role: 'Frontend Developer',
  location: 'Pune, India',
  email: 'ashwinigathekar2704@gmail.com',
  github: 'https://github.com/Gathekar98',
  linkedin: 'https://www.linkedin.com/in/ashwini-gathekar-85050b194/',
  resume: '/AshwiniG_resume.pdf',
  tagline:
    'I build responsive, accessible React interfaces — from fintech dashboards used by investors every day to AI assistants that answer questions from your PDFs.',
  about: [
    'Frontend developer with 3+ years of experience building responsive, accessible and data-driven web apps with React.js, JavaScript and TypeScript — reusable UI components, REST API integration, state management and frontend performance.',
    'I enjoy translating Figma designs into pixel-accurate, maintainable components, and I care about the details users feel — performance, keyboard navigation, semantic HTML and Lighthouse scores.',
    'Through personal projects I also work hands-on with Generative AI: LLM APIs, prompt engineering and Retrieval-Augmented Generation (RAG).',
  ],
};

export const stats = [
  { value: '3+', label: 'Years experience' },
  { value: '12', label: 'Live projects' },
  { value: '23', label: 'GitHub repos' },
];

export const experience = [
  {
    company: 'The Alchemist Ark Pvt. Ltd.',
    role: 'Frontend Developer',
    period: 'Sep 2024 — Present',
    location: 'Pune, India',
    projects: [
      {
        name: 'MoneyWorks4Me',
        type: 'Wealth research and investment platform',
        url: 'https://www.moneyworks4me.com/',
        summary:
          'Developed responsive, data-driven interfaces for a wealth-tech platform offering stock and mutual-fund research, screeners, portfolio tools, dashboards, reports, and financial calculators.',
        points: [
          'Built reusable interfaces using React.js, JavaScript, TypeScript, HTML5, CSS3, SCSS, and Bootstrap.',
          'Developed React and TypeScript interfaces for financial dashboards, stock and mutual-fund screeners, portfolio tools, reports, and calculators.',
          'Integrated REST and GraphQL APIs with Axios and the Fetch API to show dynamic stock, fund and portfolio data, with loading and error states.',
          'Led frontend development of the Portfolio Verdict Report and its landing page, including one-click PDF exports using Puppeteer.',
          'Contributed to a site-wide theme migration, responsive improvements, and React and Node.js upgrade-related changes.',
          'Improved accessibility, SEO, and production quality through ARIA, keyboard navigation, Lighthouse audits, form validation, and cross-browser fixes.',
          'Used ChatGPT, Claude, and GitHub Copilot for debugging, test generation, accessibility analysis, and code suggestions, with manual verification.',
        ],
        modules: [
          'Stock Screener',
          'Company Detail Pages',
          'Mutual Fund Detail Pages',
          'Mutual Fund Screener',
          'Investment Dashboard',
          'Portfolio Manager',
          'Watchlist',
          'Stock & Fund Listings',
          'Financial Planning',
          'Calculators',
          'Portfolio Verdict Report',
        ],
      },
      {
        name: 'Third Rock Wealth',
        type: 'Mutual fund distribution and financial-planning platform',
        url: 'https://thirdrockwealth.com/',
        summary:
          'Developed responsive customer experiences for a mutual-fund platform covering fund research, financial calculators, client onboarding, risk profiling, goal planning, KYC verification, and investment workflows.',
        points: [
          'Built responsive interfaces using HTML5, CSS3, vanilla JavaScript, and reusable frontend patterns.',
          'Developed fund screeners, fund-detail pages, comparison and portfolio-overlap tools, watchlists, and financial calculators.',
          'Integrated PHP JSON APIs using Fetch API to display dynamic fund, portfolio, session, and customer information.',
          'Contributed to registration, risk profiling, financial goals, fund planning, KYC verification, and investment-handoff workflows.',
          'Implemented validation, authentication-aware UI states, accessibility, SEO-friendly routing, error handling, cross-browser compatibility, and AI-assisted testing with manual verification.',
        ],
        modules: [
          'Fund Screener',
          'Fund Detail Pages',
          'Fund Comparison',
          'Portfolio Overlap',
          'Watchlist',
          'Calculators',
          'Risk Profiling',
          'Goal Planning',
          'KYC Verification',
        ],
      },
    ],
  },
  {
    company: 'Mindsoft Tech Solutions',
    role: 'Frontend Developer',
    period: 'Jul 2023 — Aug 2024',
    location: 'Pune, India',
    projects: [
      {
        name: 'Mindsoft Tech Solutions Website',
        type: 'IT services company website',
        url: 'https://www.mindsofttechsolution.com/',
        points: [
          'Developed responsive website pages using HTML5, CSS3, Bootstrap and JavaScript.',
          'Helped migrate legacy pages and forms to reusable React.js components.',
          'Contributed to API integration, form validation, responsive design and cross-browser fixes.',
        ],
        modules: ['Responsive pages', 'React.js migration', 'Reusable components', 'Form validation', 'API integration'],
      },
      {
        name: 'Pharma Labs',
        type: 'Pharmaceutical company website',
        points: [
          'Developed responsive product listing, product detail, category and enquiry pages from Figma designs.',
          'Implemented JavaScript form validation and reusable UI sections using HTML5, CSS3, JavaScript and Bootstrap.',
          'Optimized images and CSS/JavaScript assets to improve page performance, and tested the site across browsers and devices.',
        ],
        modules: ['Product Listing', 'Product Details', 'Enquiry Forms', 'Performance Optimization'],
      },
    ],
  },
];

export const work = [
  {
    id: 'mw4me',
    title: 'MoneyWorks4Me',
    company: 'The Alchemist Ark',
    tagline: 'Wealth research and investment platform',
    description:
      'Stock and mutual-fund research, screeners, dashboards, portfolio tools, reports and calculators, with data from REST and GraphQL APIs. Led frontend for the Portfolio Verdict Report and its one-click Puppeteer PDF exports.',
    tech: ['React', 'TypeScript', 'GraphQL', 'SCSS', 'Bootstrap', 'Puppeteer'],
    image: '/projects/mw4me.webp',
    live: 'https://www.moneyworks4me.com/',
  },
  {
    id: 'trw',
    title: 'Third Rock Wealth',
    company: 'The Alchemist Ark',
    tagline: 'Mutual fund distribution and financial planning',
    description:
      'Fund screeners and detail pages, comparison and portfolio-overlap tools, calculators, and onboarding flows for registration, risk profiling, goal planning and KYC verification.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Fetch API', 'PHP JSON APIs'],
    image: '/projects/trw.webp',
    live: 'https://thirdrockwealth.com/',
  },
  {
    id: 'mindsoft',
    title: 'Mindsoft Tech Solutions',
    company: 'Mindsoft Tech Solutions',
    tagline: 'IT services company website',
    description:
      'Responsive company website with services, portfolio, blog, careers and lead forms. Built pages and sections, then helped migrate the site to React.js with reusable components, form validation and API integration.',
    tech: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap'],
    image: '/projects/mindsoft.webp',
    live: 'https://www.mindsofttechsolution.com/',
    wide: true,
  },
];

export const projects = [
  {
    id: 'finmarkets',
    title: 'finMarkets',
    category: ['Full-stack', 'Fintech'],
    tagline: 'Research platform for Indian investors',
    description:
      'Ratings for 1,300+ mutual funds from official AMFI data, live NSE stock prices with quality, growth, valuation and momentum scores, SIP and retirement calculators, and a portfolio tracker with Supabase auth.',
    tech: ['React', 'Node/Express', 'Supabase', 'Vite', 'Vercel'],
    image: '/projects/finmarkets.webp',
    live: 'https://fin-markets.vercel.app',
    code: 'https://github.com/Gathekar98/FinMarkets',
    featured: true,
  },
  {
    id: 'aiassistant',
    title: 'AI Assistant',
    category: ['AI', 'Full-stack'],
    tagline: 'Chatbot with web search and PDF answers',
    description:
      'Chat app powered by Google Gemini with real-time streaming replies, saved conversations and web search. Upload a PDF and ask about it: a RAG pipeline finds the relevant passages with embeddings and semantic search.',
    tech: ['React', 'Node/Express', 'Gemini API', 'RAG', 'Hugging Face', 'Tavily'],
    image: '/projects/aiassistant.webp',
    live: 'https://getaiassistant.vercel.app/',
    code: 'https://github.com/Gathekar98/ai-assistant',
  },
  {
    id: 'makedifferent',
    title: 'MakeDifferent UI',
    category: ['AI', 'Full-stack'],
    tagline: 'Design intelligence platform',
    description:
      'Explore 20 live UI demos across industries and visual styles, learn the design vocabulary behind them, then combine ingredients into a detailed, AI-generated design prompt.',
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind', 'Gemini API'],
    image: '/projects/makedifferent.webp',
    live: 'https://make-different-ui.vercel.app/',
    code: 'https://github.com/Gathekar98/MakeDifferentUI',
  },
  {
    id: 'nexskill',
    title: 'NexSkill Labs',
    category: ['Full-stack'],
    tagline: 'EdTech platform with payments',
    description:
      'Multi-page EdTech site with program registration, contact and newsletter flows, Razorpay payments with server-side verification, and automated branded emails.',
    tech: ['React', 'Node/Express', 'Razorpay', 'Tailwind'],
    image: '/projects/nexskill.webp',
    live: 'https://nex-skill-labs.vercel.app',
    code: 'https://github.com/Gathekar98/NexSkill-Labs',
  },
  {
    id: 'picpuzzle',
    title: 'PicPuzzle',
    category: ['Mobile', 'Frontend'],
    tagline: '30-level puzzle game, shipped as an APK',
    description:
      'Custom state-machine architecture, touch-optimized drag and drop with the Pointer Events API, an SVG village map and saved progress — packaged for Android with Capacitor.',
    tech: ['React', 'TypeScript', 'Capacitor', 'SVG'],
    image: '/projects/picpuzzle.webp',
    live: 'https://picture-puzlify.vercel.app',
    code: 'https://github.com/Gathekar98/picture-puzzle-game',
  },
  {
    id: 'ringbox',
    title: 'RingBox',
    category: ['Frontend'],
    tagline: 'Ringtone and sound discovery',
    description:
      'Search, browse and preview sounds with an in-page audio player and sound detail pages, powered by the Freesound API.',
    tech: ['React', 'Freesound API', 'REST', 'Vite'],
    image: '/projects/ringbox.webp',
    live: 'https://ringbox.vercel.app',
    code: 'https://github.com/Gathekar98/React_RingBox-ringtone-download-platform-',
  },
  {
    id: 'shopkart',
    title: 'ShopKart',
    category: ['Frontend'],
    tagline: 'React Redux e-commerce cart',
    description:
      'Product browsing, cart with quantity controls, validated checkout form and localStorage persistence, all driven by Redux Toolkit global state.',
    tech: ['React', 'Redux Toolkit', 'React Router', 'Vite'],
    image: '/projects/shopkart.webp',
    live: 'https://shoppingkart-ecom.vercel.app/',
    code: 'https://github.com/Gathekar98/React-Redux-Project---Shopping-Cart',
  },
  {
    id: 'frame',
    title: 'Frame',
    category: ['Frontend'],
    tagline: 'Image discovery app',
    description:
      'Search Unsplash by topic, filter by orientation, preview full-size images, save favourites and download high-resolution photos.',
    tech: ['Next.js', 'Tailwind', 'Unsplash API'],
    image: '/projects/frame.webp',
    live: 'https://pixenova.vercel.app',
    code: 'https://github.com/Gathekar98/ImageSearchApp-React',
  },
  {
    id: 'sip',
    title: 'SIP Calculator',
    category: ['Fintech', 'Frontend'],
    tagline: 'Plan monthly investing',
    description:
      'Interactive SIP calculator with adjustable controls, a projected growth chart and downloadable PDF investment plans.',
    tech: ['React', 'Charts', 'PDF export'],
    image: '/projects/sip.webp',
    live: 'https://sip-calculator-react-theta.vercel.app/',
    code: 'https://github.com/Gathekar98/SIP-Calculator-React',
  },
];

export const filters = ['All', 'AI', 'Full-stack', 'Fintech', 'Mobile', 'Frontend'];

export const skills = [
  {
    group: 'Languages',
    items: ['JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3', 'SCSS/Sass', 'PHP'],
  },
  {
    group: 'Frontend & engineering',
    items: ['React.js', 'Next.js', 'React Hooks', 'Context API', 'Redux Toolkit', 'React Router', 'Reusable components', 'Component-based architecture', 'Micro frontends', 'OOP fundamentals', 'Tailwind CSS', 'Bootstrap'],
  },
  {
    group: 'AI & LLM',
    items: ['Generative AI', 'LLM fundamentals', 'Prompt engineering', 'RAG', 'Embeddings', 'Semantic search', 'Agentic AI fundamentals', 'AI API integration', 'ChatGPT', 'Claude', 'GitHub Copilot', 'Cursor'],
  },
  {
    group: 'API & data',
    items: ['REST APIs', 'GraphQL', 'Axios', 'Fetch API', 'AJAX', 'JSON', 'Async data handling', 'SQL', 'PostgreSQL'],
  },
  {
    group: 'UI, accessibility & performance',
    items: ['Responsive design', 'Semantic HTML', 'ARIA', 'Keyboard navigation', 'Form validation', 'Lighthouse audits', 'SEO'],
  },
  {
    group: 'Testing',
    items: ['Functional testing', 'Accessibility testing', 'Cross-browser testing', 'Manual verification', 'AI-assisted test scenarios'],
  },
  {
    group: 'Tools',
    items: ['Git', 'GitHub', 'TortoiseSVN', 'npm', 'Vite', 'Webpack', 'Babel', 'VS Code', 'Chrome DevTools', 'Figma', 'Vercel'],
  },
  {
    group: 'Also explored',
    items: ['Node/Express', 'Supabase', 'React Native', 'Capacitor', 'jQuery'],
  },
];

export const education = {
  degree: 'B.E. — Electronics & Telecommunication',
  school: 'Prof. Ram Meghe College of Engineering & Management, Amravati',
  period: '2015 — 2019',
  certification: 'Frontend Developer (React) and React certificates — HackerRank',
};
