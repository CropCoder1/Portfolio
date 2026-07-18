export const portfolioData = {
  // 1. Personal Information (Home & About Sections)
  personalInfo: {
    name: "Shiv Thakare",
    role: "B.Tech 2nd Year Student",
    shortDescription: "I am a B.Tech second-year engineering student who is interested in technology, programming, and AI tools. I enjoy learning new technologies and working on practical projects. My goal is to improve my technical skills and build useful applications.",
    aboutGreeting: "Hi there! 👋",
    aboutIntro: "I am a B.Tech second-year engineering student at St. Vincent Pallotti College of Engineering and Technology, Nagpur. I am deeply interested in technology, programming, and AI tools. My goal is to improve my technical skills and build useful applications while learning new technologies.",
    education: "B.Tech (2nd Year)",
    institution: "St. Vincent Pallotti College of Engineering and Technology, Nagpur",
    location: "Maharashtra, India",
    // Initials for the floating avatar
    initials:"ST"
  },

  // 2. Skills
  skillsCategories: [
    {
      title: "Programming",
      skills: ["C", "Java", "Python (Basic)"],
      icon: "💻"
    },
    {
      title: "Web Development",
      skills: ["HTML", "CSS", "JavaScript", "React (Basic)"],
      icon: "🌐"
    },
    {
      title: "Database",
      skills: ["SQL", "PostgreSQL"],
      icon: "🗄️"
    },
    {
      title: "Tools",
      skills: ["Git", "GitHub", "VS Code"],
      icon: "🛠️"
    }
  ],

  // 3. Education
  educationHistory: [
    {
      degree: "Bachelor of Technology (B.Tech)",
      field: "Engineering",
      institution: "St. Vincent Pallotti College of Engineering and Technology, Nagpur",
      year: "Second Year",
      description: "Currently pursuing B.Tech with a focus on core programming, AI technologies, and modern web development."
    },
    {
      degree: "Higher Secondary (11th & 12th Grade)",
      field: "Science Stream",
      institution: "[Your Junior College Name]",
      year: "2021 - 2023",
      description: "Completed higher secondary education. (Add any specific details here later)."
    },
    {
      degree: "Secondary School (10th Grade)",
      field: "General Board",
      institution: "[Your School Name]",
      year: "2020 - 2021",
      description: "Completed secondary education. (Add any specific details here later)."
    }
  ],

  // 4. Academic Subjects & Computer Architecture
  academics: {
    subjects: [
      "Digital Circuits and Fundamentals",
      "Microprocessor",
      "Computer Architecture",
      "Value Education"
    ],
    architectureTopics: [
      "Booth Multiplication",
      "Restoring Division",
      "Non-Restoring Division"
    ]
  },

  // 5. Projects
  projects: [
    {
      title: "Emoji Shooter Game",
      description: "A simple browser-based game where the player shoots emojis to score points.",
      technologies: ["HTML", "Tailwind CSS", "JavaScript"],
      githubLink: "#",
      demoLink: "#"
    },
    {
      title: "LAN Messaging System",
      description: "A simple messaging system where messages can be sent between two computers in the same LAN network using command-line tools (Netcat concept).",
      technologies: ["Networking commands", "Windows CMD"],
      githubLink: "#",
      demoLink: "#"
    }
  ],

  // 6. Interests & Extracurriculars
  interests: [
    { name: "Programming", icon: "💻" },
    { name: "Artificial Intelligence Tools", icon: "🤖" },
    { name: "Game Development", icon: "🎮" },
    { name: "Learning new technologies", icon: "🚀" },
    { name: "Sports (Cricket/Football/Badminton etc.)", icon: "🏆" }
  ],

  // 7. Contact Information
  contact: {
    email: "shivnayanthakare8@gmail.com",
    locationDisplay: "Maharashtra, India",
    linkedinUrl: "#", // Replace if needed
    linkedinDisplay: "LinkedIn Profile",
    githubUrl: "#", // Replace if needed
    githubDisplay: "GitHub Profile",
    phoneUrl: "",
    phoneDisplay: "",
    intro: "I'm currently looking for new opportunities, and my inbox is always open. Whether you have a question or just want to say hi, I'll try my best to get back to you!"
  }
  ,
  // 8. Videos (video editing portfolio)
  videos: [
    /* Example objects will be loaded from uploads; leave empty for user uploads */
  ]
};
