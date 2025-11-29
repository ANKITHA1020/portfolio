export const projects = [
  {
    slug: "ai-portfolio-builder",
    title: "AI Portfolio Builder",
    tech: ["Django", "DRF", "Python", "JavaScript"],
    summary: "AI-powered portfolio generator with NLP-based resume parsing, CRUD, authentication, and real-time previews.",
    description: "Built an AI-powered portfolio generator that parses resume content and supports CRUD for projects and sections. Implemented authentication, REST APIs for scalable use, and export to PDF. The system uses natural language processing to extract key information from resumes and automatically generates professional portfolio websites. Features include real-time preview, customizable templates, and seamless integration with cloud storage.",
    images: [
      "/projects/ai-portfolio/thumb.png",
      "/projects/ai-portfolio/login.png",
      "/projects/ai-portfolio/dashboard.png",
      "/projects/ai-portfolio/analytics.png",
      "/projects/ai-portfolio/builder.png"
    ],
    features: [
      "NLP-based resume parsing",
      "Real-time portfolio preview",
      "PDF export functionality",
      "RESTful API architecture",
      "User authentication & authorization"
    ]
  },
  {
    slug: "hostel-management-system",
    title: "Hostel Management System",
    tech: ["Django", "Python", "JavaScript"],
    summary: "Modules for student records, room booking, and fee management with role-based access.",
    description: "Developed modules for student records, room allocation, fee tracking and admin workflows. Implemented secure RBAC and CSV import/export for admin efficiency. The system streamlines hostel operations with automated room assignment, fee calculation, and comprehensive reporting features. Includes a dashboard for administrators and a self-service portal for students.",
    images: [
      "/projects/hostel-home.png",
      "/projects/hostel-login.png",
      "/projects/hostel-dashboard.png",
      "/projects/hostel-students.png",
      "/projects/hostel-rooms.png"
    ],
    features: [
      "Student record management",
      "Automated room allocation",
      "Fee tracking & payment integration",
      "Role-based access control",
      "CSV import/export for bulk operations"
    ]
  },
  {
    slug: "web-portal-flat-owners",
    title: "Web Portal for Flat Owners",
    tech: ["J2EE", "Java"],
    summary: "Role-based communication system for community management with secure login and document sharing.",
    description: "Implemented a role-based portal for flat owners including maintenance requests, announcements, and document sharing to improve transparency. The platform facilitates seamless communication between residents and management, with features for tracking maintenance issues, viewing financial statements, and participating in community decisions through online voting.",
    images: ["/projects/flat-portal-1.jpg", "/projects/flat-portal-2.jpg"],
    features: [
      "Maintenance request tracking",
      "Community announcements",
      "Secure document sharing",
      "Online voting system",
      "Financial transparency dashboard"
    ]
  },
  {
    slug: "crypt-dac",
    title: "CRYPT-DAC",
    tech: ["J2EE", "Encryption", "Cloud"],
    summary: "Encryption-based access control for secure cloud data interaction.",
    description: "Built an encryption-driven access control component for cloud-stored data with role-based authorization and secure key management. The system ensures data security through advanced encryption algorithms and provides granular access control for different user roles. Features include automatic key rotation, audit logging, and compliance with industry security standards.",
    images: ["/projects/crypt-dac-1.jpg", "/projects/crypt-dac-2.jpg"],
    features: [
      "Advanced encryption algorithms",
      "Role-based access control",
      "Secure key management",
      "Audit logging & compliance",
      "Cloud storage integration"
    ]
  }
];
