export interface EventItem {
  id: string;
  title: string;
  description: string;
  category: "workshops" | "hackathons" | "ideathons" | "talks" | "bootcamps" | "competitions";
  date: string;
  status: "upcoming" | "ongoing" | "completed";
  image: string;
  link: string;
}

export const eventsData: EventItem[] = [
  {
    id: "ev-1",
    title: "HackFit 2026: 24-Hour Design Sprint",
    description: "A fast-paced overnight product design and development hackathon for engineers and designers to build solutions for real-world municipal challenges.",
    category: "hackathons",
    date: "July 15-16, 2026",
    status: "upcoming",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=600&auto=format&fit=crop",
    link: "#join"
  },
  {
    id: "ev-2",
    title: "Web3 & Decentralized Apps Workshop",
    description: "Dive deep into Ethereum development, smart contracts with Solidity, and building responsive React frontends for decentralized protocols.",
    category: "workshops",
    date: "June 25, 2026",
    status: "upcoming",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=600&auto=format&fit=crop",
    link: "#join"
  },
  {
    id: "ev-3",
    title: "Idea Genesis: College-level Ideathon",
    description: "Pitch your revolutionary startup idea to Kerala Startup Mission (KSUM) officers and secure pre-seed grants of up to ₹1,00,000 for product prototyping.",
    category: "ideathons",
    date: "May 10, 2026",
    status: "completed",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=600&auto=format&fit=crop",
    link: "#"
  },
  {
    id: "ev-4",
    title: "Founder's Unplugged: Scaling to 10M Users",
    description: "An interactive fireside chat with RIT alumnus and tech unicorn founder discussing early stage PMF (Product Market Fit) and raising seed capital.",
    category: "talks",
    date: "April 18, 2026",
    status: "completed",
    image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?q=80&w=600&auto=format&fit=crop",
    link: "#"
  },
  {
    id: "ev-5",
    title: "Design Systems & UI/UX Bootcamp",
    description: "A 3-day immersive masterclass on Figma variables, auto layouts, and component engineering for building scalable production-ready web interfaces.",
    category: "bootcamps",
    date: "March 12-14, 2026",
    status: "completed",
    image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=600&auto=format&fit=crop",
    link: "#"
  },
  {
    id: "ev-6",
    title: "RIT Startup Pitch Championship",
    description: "The ultimate pitch battle where RIT students present their prototypes before a panel of venture capitalists, angel investors, and startup mentors.",
    category: "competitions",
    date: "February 28, 2026",
    status: "completed",
    image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?q=80&w=600&auto=format&fit=crop",
    link: "#"
  },
  {
    id: "ev-7",
    title: "AI & LLM Integration Workshop",
    description: "Hands-on coding lab covering OpenAI API, LangChain, vector databases, and constructing context-aware AI agents for complex business automation.",
    category: "workshops",
    date: "May 22, 2026",
    status: "completed",
    image: "https://images.unsplash.com/photo-1677442136019-21780efad99a?q=80&w=600&auto=format&fit=crop",
    link: "#"
  },
  {
    id: "ev-8",
    title: "Eco-Innovate: Green Tech Hackathon",
    description: "Design and implement working software or hardware solutions targeting local waste management, renewable energy, or sustainable farming in Kottayam.",
    category: "hackathons",
    date: "April 02-03, 2026",
    status: "completed",
    image: "https://images.unsplash.com/photo-1518173946687-a4c8a383392e?q=80&w=600&auto=format&fit=crop",
    link: "#"
  }
];
