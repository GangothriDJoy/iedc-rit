export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  category: "Hackathons" | "Workshops" | "Summits" | "Campus Life";
  caption: string;
}

export const galleryData: GalleryItem[] = [
  {
    id: "gal-1",
    src: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=800&auto=format&fit=crop",
    alt: "Hackathon Night",
    category: "Hackathons",
    caption: "Students coding through the night at HackFit 2026."
  },
  {
    id: "gal-2",
    src: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=800&auto=format&fit=crop",
    alt: "Ideathon Presentations",
    category: "Summits",
    caption: "Pitching prototypes to investors at the IEDC Genesis Ideathon."
  },
  {
    id: "gal-3",
    src: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=800&auto=format&fit=crop",
    alt: "UX masterclass session",
    category: "Workshops",
    caption: "Designing wireframes during the UI/UX Figma Masterclass."
  },
  {
    id: "gal-4",
    src: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?q=80&w=800&auto=format&fit=crop",
    alt: "Panel Discussion",
    category: "Summits",
    caption: "Fireside chat with startup founders at Founder's Unplugged."
  },
  {
    id: "gal-5",
    src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800&auto=format&fit=crop",
    alt: "IEDC Executive Committee",
    category: "Campus Life",
    caption: "IEDC RIT ExeCom planning the calendar in the MakerSpace."
  },
  {
    id: "gal-6",
    src: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=800&auto=format&fit=crop",
    alt: "Seminar Hall Crowd",
    category: "Workshops",
    caption: "Packed audience attending the Web3 & DApps development kickoff."
  },
  {
    id: "gal-7",
    src: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=800&auto=format&fit=crop",
    alt: "Hardware Lab Session",
    category: "Workshops",
    caption: "IoT prototyping lab session setting up wireless sensor clusters."
  },
  {
    id: "gal-8",
    src: "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?q=80&w=800&auto=format&fit=crop",
    alt: "Smart India Hackathon Winners",
    category: "Hackathons",
    caption: "Team EcoDrive celebrating their SIH 2025 victory."
  }
];
