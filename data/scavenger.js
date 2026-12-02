// Gamified Scavenger Hunt & Community Quest Tracker for Middle School FBLA
// Encourages students to visit, observe, interview, and analyze local economic spots

window.SCAVENGER_MISSIONS = [
  {
    id: "quest-1",
    title: "The Receipt Detective",
    points: 100,
    category: "Finance",
    icon: "receipt",
    badgeName: "Junior Auditor",
    summary: "Examine a receipt from any local small business and calculate sales tax & discount.",
    steps: [
      "Purchase a small item or snack at any locally-owned business (or ask nicely to inspect a receipt).",
      "Identify the subtotal, the local sales tax rate (e.g. 8.25%), and total paid.",
      "Check if any student discount was applied and calculate the dollar savings."
    ],
    reflectionQuestion: "Why do local cities charge sales tax, and how does that money help your school or neighborhood parks?",
    targetCategory: "retail",
    fblaAlignment: "Financial Math & Analytical Thinking"
  },
  {
    id: "quest-2",
    title: "Small Business Founder Spotlight",
    points: 150,
    category: "Entrepreneurship",
    icon: "mic",
    badgeName: "Investigative Reporter",
    summary: "Politely interview a store manager or owner about why they chose this neighborhood.",
    steps: [
      "Introduce yourself as an FBLA Middle School student exploring local commerce.",
      "Ask: 'What was your biggest challenge when opening your doors for the first time?'",
      "Ask: 'What advice do you have for a middle schooler who wants to start their own business?'",
      "Record 2-3 key takeaways in your Explorer Journal."
    ],
    reflectionQuestion: "What soft skills (like patience, communication, or resilience) did the owner display during your talk?",
    targetCategory: "retail",
    fblaAlignment: "Business Communication & Networking"
  },
  {
    id: "quest-3",
    title: "Civic Heartbeat Discovery",
    points: 120,
    category: "Civics",
    icon: "landmark",
    badgeName: "Civic Ambassador",
    summary: "Visit City Hall or a public community center and locate a public notice board.",
    steps: [
      "Locate the City Hall or Civic Archives building.",
      "Find the public notice board or agenda for the upcoming Town Council or School Board meeting.",
      "Write down one topic being discussed that impacts youth or local businesses."
    ],
    reflectionQuestion: "How do decisions made at City Hall directly influence where new businesses can open?",
    targetCategory: "civic",
    fblaAlignment: "Public Administration & Leadership"
  },
  {
    id: "quest-4",
    title: "Eco-Footprint & Sustainable Supply",
    points: 130,
    category: "Sustainability",
    icon: "leaf",
    badgeName: "Green Innovator",
    summary: "Identify three ways a local business minimizes waste or sources eco-friendly items.",
    steps: [
      "Visit the Organic Co-op or a sustainable cafe.",
      "Spot 3 eco-initiatives (e.g. compostable packaging, bulk dispensers, solar panels, or local sourcing within 50 miles).",
      "Calculate roughly how fewer transit miles reduce the carbon footprint of fresh produce."
    ],
    reflectionQuestion: "Can being green actually save a business money in the long term? Why or why not?",
    targetCategory: "sustainability",
    fblaAlignment: "Sustainable Business Practices"
  },
  {
    id: "quest-5",
    title: "Visual Merchandising & Window Display Review",
    points: 110,
    category: "Marketing",
    icon: "eye",
    badgeName: "Creative Director",
    summary: "Critique a storefront display on Main Street: colors, focal points, and lighting.",
    steps: [
      "Walk down Main Street and choose the most eye-catching storefront window.",
      "Identify the 'Focal Point'—what your eyes naturally land on in the first 3 seconds.",
      "Sketch or describe the color palette and seasonal promotional messaging used."
    ],
    reflectionQuestion: "If you were the marketing director, what one improvement would you make to attract middle school customers?",
    targetCategory: "retail",
    fblaAlignment: "Marketing & Graphic Design"
  },
  {
    id: "quest-6",
    title: "Community Service & Giving Back",
    points: 140,
    category: "Service",
    icon: "heart-handshake",
    badgeName: "Hometown Hero",
    summary: "Discover how a non-profit operates and outline a mini donation or volunteer drive.",
    steps: [
      "Visit the Hope Haven shelter, community pantry, or animal rescue.",
      "Learn about their 'Wish List' of urgent supplies or volunteer needs.",
      "Draft a 3-step action plan for your FBLA chapter to collect 50 items for them next month."
    ],
    reflectionQuestion: "Why is the 'Service' pillar of FBLA vital for building lasting community goodwill?",
    targetCategory: "nonprofit",
    fblaAlignment: "Community Service & Chapter Leadership"
  }
];
