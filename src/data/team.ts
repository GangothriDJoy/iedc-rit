export interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: "Executive" | "Technical" | "Design & Creative" | "Operations & Content" | "Department Leads";
  image: string;
  linkedin: string;
  github?: string;
  instagram?: string;
  email: string;
}

export const teamData: TeamMember[] = [
  // Executive Committee
  {
    id: "t-1",
    name: "Akshay Kumar S",
    role: "Chief Executive Officer (CEO)",
    department: "Executive",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop",
    linkedin: "https://linkedin.com",
    github: "https://github.com",
    instagram: "https://instagram.com",
    email: "ceo.iedc@rit.ac.in"
  },
  {
    id: "t-2",
    name: "Anjana Sen",
    role: "Chief Operating Officer (COO)",
    department: "Executive",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&auto=format&fit=crop",
    linkedin: "https://linkedin.com",
    instagram: "https://instagram.com",
    email: "coo.iedc@rit.ac.in"
  },
  {
    id: "t-3",
    name: "Justin Joseph",
    role: "Chief Technology Officer (CTO)",
    department: "Executive",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop",
    linkedin: "https://linkedin.com",
    github: "https://github.com",
    instagram: "https://instagram.com",
    email: "cto.iedc@rit.ac.in"
  },
  {
    id: "t-4",
    name: "Gouri Priya M",
    role: "Chief Financial Officer (CFO)",
    department: "Executive",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop",
    linkedin: "https://linkedin.com",
    instagram: "https://instagram.com",
    email: "cfo.iedc@rit.ac.in"
  },
  {
    id: "t-5",
    name: "Nithin George",
    role: "Chief Marketing Officer (CMO)",
    department: "Executive",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=400&auto=format&fit=crop",
    linkedin: "https://linkedin.com",
    github: "https://github.com",
    instagram: "https://instagram.com",
    email: "cmo.iedc@rit.ac.in"
  },

  // Technical Team
  {
    id: "t-6",
    name: "Aditya Mohan",
    role: "Lead Full-Stack Developer",
    department: "Technical",
    image: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=400&auto=format&fit=crop",
    linkedin: "https://linkedin.com",
    github: "https://github.com",
    email: "aditya.tech@rit.ac.in"
  },
  {
    id: "t-7",
    name: "Sneha Rachel",
    role: "AI/ML Lead",
    department: "Technical",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop",
    linkedin: "https://linkedin.com",
    github: "https://github.com",
    email: "sneha.ai@rit.ac.in"
  },

  // Design & Creative
  {
    id: "t-8",
    name: "Abhinav Krishna",
    role: "Design Lead / UI Designer",
    department: "Design & Creative",
    image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=400&auto=format&fit=crop",
    linkedin: "https://linkedin.com",
    instagram: "https://instagram.com",
    email: "creative.iedc@rit.ac.in"
  },
  {
    id: "t-9",
    name: "Maria Theresa",
    role: "Creative Director",
    department: "Design & Creative",
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=400&auto=format&fit=crop",
    linkedin: "https://linkedin.com",
    instagram: "https://instagram.com",
    email: "maria.creative@rit.ac.in"
  },

  // Operations & Content
  {
    id: "t-10",
    name: "Rohit R",
    role: "Event Operations Head",
    department: "Operations & Content",
    image: "https://images.unsplash.com/photo-1489980508314-941910ded1f4?q=80&w=400&auto=format&fit=crop",
    linkedin: "https://linkedin.com",
    email: "rohit.events@rit.ac.in"
  },
  {
    id: "t-11",
    name: "Meenakshi Nair",
    role: "Content & PR Lead",
    department: "Operations & Content",
    image: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?q=80&w=400&auto=format&fit=crop",
    linkedin: "https://linkedin.com",
    instagram: "https://instagram.com",
    email: "meenakshi.pr@rit.ac.in"
  },

  // Department Leads
  {
    id: "t-12",
    name: "Hariprasad K",
    role: "Computer Science Lead",
    department: "Department Leads",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=400&auto=format&fit=crop",
    linkedin: "https://linkedin.com",
    github: "https://github.com",
    email: "cse.iedc@rit.ac.in"
  },
  {
    id: "t-13",
    name: "Divya Lakshmi",
    role: "Electronics & Comm. Lead",
    department: "Department Leads",
    image: "https://images.unsplash.com/photo-1554151228-14d9def656e4?q=80&w=400&auto=format&fit=crop",
    linkedin: "https://linkedin.com",
    email: "ece.iedc@rit.ac.in"
  },
  {
    id: "t-14",
    name: "Muhammed Shafi",
    role: "Mechanical Engg. Lead",
    department: "Department Leads",
    image: "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?q=80&w=400&auto=format&fit=crop",
    linkedin: "https://linkedin.com",
    email: "me.iedc@rit.ac.in"
  }
];
export const departments = ["Executive", "Technical", "Design & Creative", "Operations & Content", "Department Leads"] as const;
export type DepartmentType = typeof departments[number];
