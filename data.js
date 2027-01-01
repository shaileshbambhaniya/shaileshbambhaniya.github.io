// Portfolio data extracted from Shailesh C Bambhaniya's resume.
// Aap website ke andar "Edit Details" button se aur bhi details add/change kar sakte hain.

window.PORTFOLIO_DATA = {
  settings: {
    theme: "dark",
    accent: "sky", // indigo | emerald | amber | rose | sky
    enableEditor: false, // Normal visitors ko clean site dikhegi
    adminMode: true, // Footer "Admin", Ctrl+Shift+E, ya ?admin=1 se edit unlock hoga
    adminPinHash: "589c77ca" // Starter PIN: 1234 (Admin panel -> Save & List se kabhi bhi change karein)
  },
  profile: {
    name: "Shailesh C Bambhaniya",
    initials: "SB",
    role: "IT Operations · Networking · Cloud Support · Data Analysis",
    availability: "Open for Opportunities & Apprenticeships",
    showAvailability: true,
    location: "Vadodara, Gujarat (from Jafrabad, Amreli)",
    tagline: "B.Tech IT graduate passionate about IT operations, networking fundamentals, cloud computing, and turning data into actionable insights.",
    bio: "B.Tech Information Technology graduate from Parul Institute of Engineering and Technology, Vadodara (originally from Jafrabad, Amreli, Gujarat). I have a strong interest in IT operations, technology support, networking fundamentals, and cloud computing.\n\nFamiliar with Python, SQL, Excel, Power BI, and core database concepts, backed by hands-on internships at Slash Mark and ByteXL and academic projects like Quiz Master. Languages: English (Working Proficiency), Hindi (Fluent), Gujarati (Fluent).",
    photoUrl: "",
    resumeUrl: "https://drive.google.com/file/d/1AqinMI46GtJ6A90BkHbrG-N_BRA_AfPd/view?usp=sharing",
    yearsExp: "2",
    projectsCount: "4",
    clientsCount: "6.57"
  },
  contact: {
    email: "bambhaniyashailesh560@gmail.com",
    phone: "+91-8758682267",
    location: "Vadodara, Gujarat 390001",
    socials: {
      github: "https://github.com/shaileshbambhaniya",
      linkedin: "https://www.linkedin.com/in/shailesh-bambhaniya",
      twitter: "",
      instagram: "",
      youtube: "",
      website: ""
    }
  },
  skills: [
    // Networking
    { name: "Networking Fundamentals", category: "Networking", level: 82 },
    { name: "TCP/IP, DNS, DHCP, LAN/WAN", category: "Networking", level: 80 },
    { name: "4G/5G & Network Operations", category: "Networking", level: 74 },
    { name: "Cisco Packet Tracer", category: "Networking", level: 78 },
    // Cloud
    { name: "Cloud Computing & Architecture", category: "Cloud", level: 78 },
    { name: "Google Cloud Fundamentals", category: "Cloud", level: 76 },
    // IT Operations
    { name: "IT Support & Troubleshooting", category: "IT Ops", level: 84 },
    { name: "Server Monitoring", category: "IT Ops", level: 75 },
    { name: "Windows & Linux Basics", category: "IT Ops", level: 78 },
    // Programming & Data
    { name: "Python (Basic)", category: "Programming & Data", level: 72 },
    { name: "SQL & Databases (Basic)", category: "Programming & Data", level: 74 },
    { name: "C / C++ (Basic)", category: "Programming & Data", level: 68 },
    { name: "HTML, CSS & JavaScript", category: "Programming & Data", level: 76 },
    { name: "Power BI & Tableau", category: "Programming & Data", level: 78 },
    { name: "Microsoft Office & Excel", category: "Tools", level: 85 },
    { name: "MongoDB & Java (Exposure)", category: "Tools", level: 66 }
  ],
  projects: [
    {
      id: "proj-quiz-master",
      title: "Quiz Master",
      category: "Web Development",
      summary: "Interactive quiz website built with HTML, CSS, JavaScript, and Python featuring multiple categories and a scoring system.",
      description: "Duration: Dec 2023 – Mar 2025\n\nDeveloped a web-based quiz platform supporting multiple quiz categories and an automated scoring system.\n\n• Led a team of 4 members and managed project workflow and task distribution.\n• Designed and implemented the frontend interface and quiz logic using HTML, CSS, JavaScript, and Python.\n• Add screenshot or live link from Edit Details panel anytime!",
      imageUrl: "",
      tech: ["HTML/CSS", "JavaScript", "Python", "Java"],
      liveUrl: "",
      githubUrl: "https://github.com/shaileshbambhaniya/quizmaster",
      featured: true
    }
  ],
  experience: [
    {
      id: "exp-slash-mark",
      type: "Work",
      role: "Data Analysis Intern",
      organization: "SLASH MARK",
      period: "Jan 2025 — Apr 2025",
      description: "Performed exploratory data analysis (EDA) to identify trends, patterns, and anomalies in business data. Built interactive dashboards and KPI reports using Power BI and Tableau. Worked on data cleaning, SQL queries, statistical analysis, and data visualization."
    },
    {
      id: "exp-bytexl",
      type: "Work",
      role: "Summer Intern",
      organization: "ByteXL",
      period: "Apr 2024 — Jul 2024",
      description: "Completed a Summer Internship program with practical exposure to core IT concepts and real-world problem solving. Worked with Python, Cloud Computing, Java, SQL, MongoDB, Power BI, JavaScript, and HTML/CSS."
    },
    {
      id: "edu-btech",
      type: "Education",
      role: "B.Tech / B.E. — Information Technology",
      organization: "Parul Institute of Engineering and Technology, Vadodara",
      period: "Completed · 6.57 CGPA",
      description: "Achievement: All Rounder. Built strong foundations in IT operations, networking fundamentals, cloud computing, databases, and web development."
    },
    {
      id: "cert-all-drive",
      type: "Certificate",
      role: "All Certificates & Achievements",
      organization: "Google Drive Portfolio Vault",
      period: "Verified Docs",
      description: "Browse my complete collection of technical, cloud, AI, data analysis, and internship certificates stored in one place.",
      link: "https://drive.google.com/drive/folders/1UntNyhXufHfVuGI7GZOXWUf4_7sgSsCt?usp=sharing"
    },
    {
      id: "cert-gcp",
      type: "Certificate",
      role: "Google Cloud Arcade",
      organization: "Google Cloud",
      period: "Certification",
      description: "Hands-on cloud learning labs covering Google Cloud fundamentals and architecture."
    },
    {
      id: "cert-qualcomm",
      type: "Certificate",
      role: "AI Upskilling Certificate: Technical Foundation",
      organization: "Qualcomm Academy",
      period: "Certification",
      description: "Technical foundation course covering core artificial intelligence concepts."
    },
    {
      id: "cert-python",
      type: "Certificate",
      role: "Basics of Python",
      organization: "Infosys Springboard",
      period: "2022",
      description: "Foundational certification in Python programming concepts."
    },
    {
      id: "cert-excel",
      type: "Certificate",
      role: "Excel in Hour",
      organization: "Certification Course",
      period: "Certification",
      description: "Practical spreadsheet and data handling essentials."
    },
    {
      id: "edu-12th",
      type: "Education",
      role: "Class XII — Gujarat Board",
      organization: "Gujarat",
      period: "2021",
      description: "Higher Secondary Certificate."
    },
    {
      id: "edu-10th",
      type: "Education",
      role: "Class X — Gujarat Board",
      organization: "Gujarat",
      period: "2019",
      description: "Secondary School Certificate."
    }
  ]
};
