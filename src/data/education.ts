import type { Education } from "@/types";

export const education: Education[] = [
  {
    id: "mca",
    degree: "Master of Computer Applications",
    shortName: "MCA",
    institution: "VTU Regional Center",
    location: "Bangalore, Karnataka",
    duration: "2018 - 2021",
    grade: "8.2 CGPA",
    percentage: 82,
    description: "Specialized in Advanced Software Engineering, Cloud Computing, and AI/ML fundamentals. Developed enterprise-grade applications as part of final year project.",
    highlights: [
      "First Class with Distinction",
      "Best Project Award - Healthcare Management System",
      "Published research paper on Cloud Architecture",
    ],
  },
  {
    id: "bca",
    degree: "Bachelor of Computer Applications",
    shortName: "BCA",
    institution: "Bangalore University",
    location: "Bangalore, Karnataka",
    duration: "2015 - 2018",
    grade: "7.8 CGPA",
    percentage: 78,
    description: "Foundation in Computer Science with focus on Programming, Database Management, and Web Technologies. Active member of coding club.",
    highlights: [
      "First Class",
      "Winner - Inter-college Hackathon 2017",
      "Lead Developer - College Event Portal",
    ],
  },
  {
    id: "puc",
    degree: "Pre-University Course (Science)",
    shortName: "PUC",
    institution: "State Board of Karnataka",
    location: "Bangalore, Karnataka",
    duration: "2013 - 2015",
    grade: "85%",
    percentage: 85,
    description: "Science stream with Computer Science, Mathematics, and Physics. First introduction to programming with C and C++.",
    highlights: [
      "Distinction",
      "School Topper in Computer Science",
      "State-level Science Exhibition Participant",
    ],
  },
];
