// Career Pathways & Interactive Quiz for Middle School FBLA
// Connects local businesses to real-world business career clusters

window.CAREER_CLUSTERS = [
  {
    id: "entrepreneurship",
    name: "Entrepreneurship & Small Business Ownership",
    icon: "rocket",
    color: "from-amber-500 to-orange-600",
    description: "Launch your own ventures, innovate new products, and build community solutions from the ground up.",
    sampleJobs: ["Startup Founder", "Franchise Owner", "Product Innovator", "E-Commerce Merchant"],
    localSpots: ["Sunrise Artisan Bakery", "Sweet Peaks Yogurt", "Apex Tech Maker Space"],
    middleSchoolSkills: ["Problem solving", "Budget planning", "Courage to take smart risks", "Adaptability"]
  },
  {
    id: "finance",
    name: "Finance, Accounting & Wealth Management",
    icon: "trending-up",
    color: "from-emerald-500 to-teal-700",
    description: "Master the flow of capital, budgeting, investing, economic forecasting, and financial technology.",
    sampleJobs: ["Credit Union Loan Officer", "Certified Public Accountant (CPA)", "Financial Analyst", "Actuary"],
    localSpots: ["Beacon Community Credit Union", "Main Street Books (Bookkeeping dept)"],
    middleSchoolSkills: ["Math accuracy", "Excel/Spreadsheets", "Critical thinking", "Ethical decision making"]
  },
  {
    id: "marketing",
    name: "Marketing, Advertising & Digital Media",
    icon: "sparkles",
    color: "from-purple-500 to-indigo-600",
    description: "Craft unforgettable brand stories, conduct market research, design visuals, and grow digital engagement.",
    sampleJobs: ["Brand Strategist", "Social Media Coordinator", "Graphic Designer", "Event Promoter"],
    localSpots: ["Pixel & Press Design Studio", "Main Street Books"],
    middleSchoolSkills: ["Storytelling", "Visual aesthetics", "Empathy for customers", "Digital media production"]
  },
  {
    id: "tech",
    name: "Information Technology & Digital Systems",
    icon: "cpu",
    color: "from-blue-500 to-cyan-600",
    description: "Build software, secure computer networks, engineer smart devices, and harness AI tools responsibly.",
    sampleJobs: ["Web & App Developer", "Cybersecurity Specialist", "Database Administrator", "UX/UI Designer"],
    localSpots: ["Apex Tech Lab", "Pixel & Press Creative Studio"],
    middleSchoolSkills: ["Logic & coding", "System troubleshooting", "Tech curiosity", "Data privacy"]
  },
  {
    id: "public-service",
    name: "Civic Leadership & Non-Profit Management",
    icon: "shield-check",
    color: "from-rose-500 to-red-700",
    description: "Champion the public good, lead community initiatives, manage government departments, and enact change.",
    sampleJobs: ["City Manager", "Non-Profit Executive Director", "Urban Planner", "Community Outreach Lead"],
    localSpots: ["Valley Heritage Civic Hall", "Hope Haven Shelter"],
    middleSchoolSkills: ["Public speaking", "Active listening", "Organization", "Civic responsibility"]
  }
];

window.CAREER_QUIZ = [
  {
    id: "q1",
    question: "When you visit a brand new store in town, what do you notice first?",
    options: [
      { text: "The logo, colors, window decorations, and music playing in the shop.", cluster: "marketing" },
      { text: "How much items cost, discounts offered, and how the cashier handles receipts.", cluster: "finance" },
      { text: "The interactive self-checkout screens, tech gadgets, or online order system.", cluster: "tech" },
      { text: "How the shop owner speaks to customers and what unique goods they created.", cluster: "entrepreneurship" },
      { text: "Whether the business supports local charities, school teams, or recycling.", cluster: "public-service" }
    ]
  },
  {
    id: "q2",
    question: "Your school club wants to organize a fundraiser. Which job would you volunteer for?",
    options: [
      { text: "Inventing a brand-new custom school product to sell from scratch.", cluster: "entrepreneurship" },
      { text: "Managing the cash box, tracking tickets sold, and calculating net profit.", cluster: "finance" },
      { text: "Designing bright posters, Instagram graphics, and morning announcements.", cluster: "marketing" },
      { text: "Building an online pre-order website or spreadsheet automated counter.", cluster: "tech" },
      { text: "Coordinating with the school principal and choosing which local charity gets proceeds.", cluster: "public-service" }
    ]
  },
  {
    id: "q3",
    question: "In your free time, which activity sounds most exciting?",
    options: [
      { text: "Coding a mini computer game, experimenting with 3D models, or building a robot.", cluster: "tech" },
      { text: "Baking treats or creating handmade crafts to sell to friends and family.", cluster: "entrepreneurship" },
      { text: "Volunteering at the animal shelter or organizing a neighborhood park cleanup.", cluster: "public-service" },
      { text: "Editing video reels, taking photography, or curating cool digital mood boards.", cluster: "marketing" },
      { text: "Comparing prices of your favorite sneakers or learning how stock investments work.", cluster: "finance" }
    ]
  },
  {
    id: "q4",
    question: "What is your superpower when working on an FBLA group project?",
    options: [
      { text: "Generating bold out-of-the-box business ideas nobody else thought of.", cluster: "entrepreneurship" },
      { text: "Keeping everyone organized, double-checking the math, and sticking to budget.", cluster: "finance" },
      { text: "Making the presentation slides look professional and pitching with confidence.", cluster: "marketing" },
      { text: "Solving tech glitches and organizing digital files seamlessly.", cluster: "tech" },
      { text: "Making sure everyone's voice is heard and our project helps the community.", cluster: "public-service" }
    ]
  }
];
