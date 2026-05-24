import type { Education } from "@/types";

export const education: Education[] = [
  {
    id: "mca",
    degree: "Master of Computer Applications",
    shortName: "MCA",
    institution: "Manipal University Jaipur",
    location: "Jaipur, Rajasthan",
    duration: "2021 - 2023",
    grade: "7.7 CGPA",
    percentage: 77,
    description: "Specialized in Advanced Software Engineering, Cloud Computing. Developed enterprise-grade applications as part of final year project.",
    highlights: [
      "First Class with Distinction",
      "Published project  on voice chat app",
    ],
  },
  {
    id: "bca",
    degree: "Bachelor of Computer Applications",
    shortName: "BCA",
    institution: "National College Basavanagudi",
    location: "Bangalore, Karnataka",
    duration: "2013 - 2016",
    grade: "First Class",
    percentage: 60,
    description: "Foundation in Computer Science with focus on Programming, Database Management, and Web Technologies. Active member of coding club.",
    highlights: [
      "First Class",
      "Lead Developer - College Event Portal Project",
    ],
  },
  {
    id: "puc",
    degree: "Pre-University Course (Science)",
    shortName: "PUC",
    institution: "State Board of Karnataka",
    location: "Bangalore, Karnataka",
    duration: "2011 - 2013",
    grade: "First Class",
    percentage: 60,
    description: "Science stream with Computer Science, Mathematics, Physics, and Chemistry. Biology.",
    highlights: [
      "First Class",
      "Winner - Inter-College Drama Competition",
      "State-level Science Exhibition Participant",
    ],
  },
];
