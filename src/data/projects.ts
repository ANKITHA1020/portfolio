export const projects = [
  {
    slug: "ai-portfolio-builder",
    title: "AI Portfolio Builder",
    tech: ["Django", "Python", "JavaScript", "NLP", "Bootstrap"],
    summary: "AI-powered platform that generates professional portfolios from resumes using NLP.",
    description: "Designed and developed an intelligent portfolio generation tool that automates the creation of personal websites. The system leverages Natural Language Processing (NLP) to parse resumes and extract key details, instantly building a fully functional, aesthetically pleasing portfolio. This solution addresses the challenge of manual portfolio coding, significantly reducing time-to-deployment for job seekers.",
    problem: "Job seekers often struggle to create professional portfolios due to a lack of coding skills or time, leading to missed career opportunities.",
    solution: "Built a web application where users upload their resume, and the system automatically parses content to generate a customizable, responsive portfolio website.",
    impact: "Reduced portfolio creation time by 95%, enabling non-technical users to launch a professional online presence in under 5 minutes.",
    images: [
      "/projects/ai-portfolio/thumb.png", // Assuming this exists based on directory structure
      "/projects/ai-portfolio/login.png",
      "/projects/ai-portfolio/dashboard.png",
      "/projects/ai-portfolio/analytics.png",
      "/projects/ai-portfolio/builder.png"
    ],
    features: [
      "Automated Resume Parsing using NLP",
      "Real-time Portfolio Preview & Editing",
      "Secure User Authentication & Data Management",
      "PDF Export & SEO-Optimized Templates",
      "RESTful API for Scalable Data Handling"
    ]
  },
  {
    slug: "hostel-management-system",
    title: "Hostel Management System",
    tech: ["Django", "Python", "MySQL", "JavaScript", "HTML/CSS"],
    summary: "Comprehensive management system for student accommodation, streamlining administrative workflows.",
    description: "Engineered a robust Hostel Management System to digitize and automate manual administrative tasks. The platform manages the entire student lifecycle within the hostel, from room allocation to fee payments. It features role-based access control for administrators, staff, and students, ensuring data security and operational efficiency.",
    problem: "Manual management of hostel records, room allocations, and fee collections led to data redundancy, errors, and administrative bottlenecks.",
    solution: "Developed a centralized web platform with modules for student records, automated room allocation, fee tracking, and grievance redressal.",
    impact: "Improved administrative efficiency by 40% and eliminated manual data entry errors through automated fee calculation and reporting.",
    images: [
      "/projects/hostel-home.png",
      "/projects/hostel-login.png",
      "/projects/hostel-dashboard.png",
      "/projects/hostel-students.png",
      "/projects/hostel-rooms.png"
    ],
    features: [
      "Role-Based Access Control (Admin, Student, Staff)",
      "Automated Room Allocation Algorithm",
      "Digital Fee Management & Receipt Generation",
      "Complaint Management System",
      "Bulk Data Import/Export via CSV"
    ]
  },
  {
    slug: "web-portal-flat-owners",
    title: "web-portal-flat-owners",
    tech: ["J2EE", "Java", "JSP", "MySQL", "Apache Tomcat"],
    summary: "Secure web portal facilitating communication and management for residential communities.",
    description: "Developed a secure web portal tailored for residential communities to enhance transparency and communication between flat owners and management. The system facilitates maintenance requests, digital notice boards, and secure document sharing, fostering a connected and well-managed living environment.",
    problem: "Lack of transparent communication and efficient tracking for maintenance issues caused friction between residents and management.",
    solution: "Implemented a digital platform allowing residents to log maintenance requests, view financial reports, and participate in community polls.",
    impact: "Enhanced resident satisfaction by providing real-time updates on maintenance requests and transparent access to community financial records.",
    images: [],
    features: [
      "Maintenance Ticket Tracking System",
      "Digital Notice Board & Announcements",
      "Secure Document Repository",
      "Online Voting & Polling Mechanism",
      "Financial Transparency Dashboard"
    ]
  },
  {
    slug: "crypt-dac",
    title: "CRYPT-DAC: Secure Cloud Storage",
    tech: ["Java", "Cryptography", "Cloud Computing", "MySQL"],
    summary: "Encryption-based access control system ensuring data security in cloud environments.",
    description: "Implemented CRYPT-DAC, a security framework designed to protect sensitive data stored in the cloud. The system utilizes advanced encryption algorithms and a dynamic access control mechanism to ensure that only authorized users can decrypt and access specific data files, addressing critical concerns regarding cloud data privacy.",
    problem: "Data breaches and unauthorized access in cloud storage environments pose significant risks to sensitive information.",
    solution: "Created a middleware solution that encrypts data before upload and manages decryption keys based on strict user role policies.",
    impact: "Strengthened data security by implementing AES encryption and role-based key management, ensuring zero unauthorized data exposure.",
    images: [],
    features: [
      "AES Encryption for Data at Rest",
      "Dynamic Role-Based Access Control",
      "Secure Key Management System",
      "User Activity Audit Logging",
      "Seamless Cloud Storage Integration"
    ]
  }
];
