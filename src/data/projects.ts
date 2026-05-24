import type { ProjectItem } from "@/types";

export const projects: ProjectItem[] = [
  {
    id: "proj-1",
    name: "NH Care",
    tagline: "Flagship healthcare application serving 1M+ users with appointment booking, health records management, telemedicine features",
    description:
      "Architected and led development of a large-scale Flutter application across iOS and Android. Designed the modular feature structure, offline-first sync strategy, and integrated a custom state management system for complex user flows.",
    role: "Technical Lead",
    stack: ["Flutter", "Dart", "Bloc", "Java", "Spring Boot", "PostgreSQL", "Firebase", "CI/CD", "GCP"],
    category: "mobile",
    image: "/images/nhcare.webp",
    androidUrl: "https://play.google.com/store/apps/details?id=org.narayanahealth.nhcare&hl=en_IN",
    iosUrl: "https://apps.apple.com/in/app/nh-care-consult-a-doctor/id1527084992",
    webUrl: "https://narayana.health/phrportal/",
    repoUrl: undefined,
    featured: true,
    outcome:
      "Reduced crash rate to <0.1%, improved app store rating from 3.8 to 4.5, shipped 40+ features over 2 years.",
  },
  {
    id: "proj-2",
    name: "King's College Hospital – Jeddah",
    tagline: "Healthcare app to book and manage appointments across 20+ specialties",
    description:
      "Built and led cross-platform mobile application for King's College Hospital Jeddah, enabling patients to find doctors by name, specialty, or location and book same-day or future appointments. Designed to serve patients and their families across 20+ medical specialties with a smooth, accessible booking experience.",
    role: "Technical Lead",
    stack: ["Flutter", "Dart", "Bloc", "REST APIs", "Java", "Spring Boot", "PostgreSQL"],
    category: "mobile",
    image: "/images/kings_app.webp",
    androidUrl: "https://play.google.com/store/apps/details?id=com.athmahealth.kings.patientapp&hl=en_IN",
    iosUrl: "https://apps.apple.com/us/app/kings-hospital-jeddah/id6670466551",
    webUrl: "https://kch.sa/",
    repoUrl: undefined,
    featured: true,
    outcome:
      "Delivered a seamless appointment booking experience across 20+ specialties, improving patient access and reducing front-desk scheduling load.",
  },
  {
    id: "proj-3",
    name: "NH Care Kiosk",
    tagline: "Self-service Flutter kiosk app generating ₹20Cr+ revenue per month for Narayana Health",
    description:
      "Designed and built a Flutter-based self-service kiosk application deployed across Narayana Health facilities. The app enables patients to independently book appointments, complete payments, and check in — all without front-desk assistance. Integrated Face ID for frictionless patient identification and implemented a seamless end-to-end flow from doctor selection to payment confirmation.",
    role: "Flutter Developer",
    stack: ["Flutter", "Dart", "Bloc", "Clean Architecture", "Face ID", "Payment Gateway", "REST APIs", "Spring Boot"],
    category: "mobile",
    image: "/images/nh_care_kiosk.jpg",
    androidUrl: undefined,
    iosUrl: undefined,
    webUrl: undefined,
    repoUrl: undefined,
    featured: true,
    outcome:
      "Crossed ₹20 crore in monthly revenue processed through the kiosk. Significantly reduced front-desk queues and improved patient experience across multiple hospital locations.",
  },
  {
    id: "proj-4",
    name: "ICU Patient Monitoring Dashboard",
    tagline: "Real-time Flutter dashboard monitoring ICU patient vitals, lab reports, ventilation and trends",
    description:
      "Built a comprehensive Flutter-based ICU patient monitoring dashboard for clinical teams. The app provides real-time visibility into critical patient data — vitals, lab and radiology reports, intake/output records, and ventilation parameters — all rendered as interactive charts, graphs, and trend lines. Designed for high-stakes clinical environments where speed, clarity, and data accuracy are non-negotiable.",
    role: "Flutter Developer",
    stack: ["Flutter", "Dart", "GetX", "REST APIs", "Charts", "WebSockets", "Spring Boot"],
    category: "mobile",
    image: "/images/icu-app.png",
    androidUrl: undefined,
    iosUrl: undefined,
    webUrl: undefined,
    repoUrl: undefined,
    featured: true,
    outcome:
      "Gave ICU teams instant access to patient vitals and trends at a glance, reducing time spent switching between systems and improving clinical decision-making speed.",
  },
  {
    id: "proj-5",
    name: "Seva Exchange",
    tagline: "Timebanking platform connecting communities through skill sharing and volunteer coordination",
    description:
      "Built the mobile application for Seva Exchange, a free timebanking platform that enables communities, organizations, and individuals to share skills and services globally. The app allows volunteers to discover opportunities matched to their interests, contribute to community needs, and earn Seva time credits in return — making community sharing truly scalable. Used by nonprofits and community organizations to mobilize volunteers and cultivate assets beyond financial wealth.",
    role: "Flutter Developer",
    stack: ["Flutter", "Dart", "Firebase", "Node.js"],
    category: "mobile",
    image: "/images/seva-exchange.png",
    androidUrl: "https://play.google.com/store/apps/details?id=com.sevaexchange.sevax",
    iosUrl: "https://apps.apple.com/us/app/sevax/id1451705907",
    webUrl: "https://www.sevaexchange.com/",
    repoUrl: undefined,
    featured: true,
    outcome:
      "Enabled communities and nonprofits globally to mobilize volunteers, match skills to needs, and operate a scalable timebanking economy through a single mobile platform.",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
