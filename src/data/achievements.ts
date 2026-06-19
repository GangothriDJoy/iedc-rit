export interface AchievementItem {
  id: string;
  year: string;
  title: string;
  description: string;
  category: "award" | "milestone" | "summit" | "funding";
}

export const achievementsData: AchievementItem[] = [
  {
    id: "ach-1",
    year: "2026",
    title: "Best Performing IEDC in Kottayam Zone",
    description: "Awarded by Kerala Startup Mission (KSUM) for conducting over 45+ skill bootcamps and fostering 8 student-led startups in a single academic year.",
    category: "award"
  },
  {
    id: "ach-2",
    year: "2025",
    title: "₹5,00,000 Ecosystem Development Grant",
    description: "Secured special scale-up funding from KSUM to establish a state-of-the-art IoT prototyping lab and MakerSpace inside the RIT campus.",
    category: "funding"
  },
  {
    id: "ach-3",
    year: "2025",
    title: "First Prize at Smart India Hackathon (SIH)",
    description: "Our student team 'EcoDrive' won the national first prize under the Green Energy category, developing retrofitted PCM coolant battery grids.",
    category: "award"
  },
  {
    id: "ach-4",
    year: "2024",
    title: "Host of State-Level Ideation Boot Camp",
    description: "Successfully organized KSUM's state-level ideation boot camp at RIT, hosting 250+ aspiring student founders from 40+ engineering colleges.",
    category: "summit"
  },
  {
    id: "ach-5",
    year: "2024",
    title: "IEDC Summit Kerala Participation",
    description: "Represented RIT with a 50+ student delegation at Asia's largest student entrepreneurship summit, showcasing 4 active product prototypes.",
    category: "summit"
  },
  {
    id: "ach-6",
    year: "2023",
    title: "Inception of IEDC RIT MakerSpace",
    description: "Officially inaugurated our dedicated innovation coworking space and pre-incubation facility, providing 24/7 access to development tools.",
    category: "milestone"
  }
];
