export interface ProjectItem {
  id: string;
  name: string;
  domain: string;
  description: string;
  team: string[];
  techStack: string[];
  status: "Incubated" | "Prototype" | "MVP" | "Funded";
  image: string;
  link?: string;
}

export const projectsData: ProjectItem[] = [
  {
    id: "proj-1",
    name: "AgroPulse AI",
    domain: "IoT & Agritech",
    description: "An automated soil analytics device powered by machine learning that diagnoses crop health, soil moisture levels, and predicts yield optimizer patterns in real time.",
    team: ["Adithya S", "Meera Nair", "Rahul Krishna"],
    techStack: ["React Native", "Python", "TensorFlow", "Raspberry Pi", "AWS"],
    status: "MVP",
    image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=600&auto=format&fit=crop",
    link: "#"
  },
  {
    id: "proj-2",
    name: "MedLedger",
    domain: "Healthcare & Web3",
    description: "A decentralized, cryptographically secure patient records portal ensuring interoperability and tamper-proof medical history sharing between hospitals.",
    team: ["George Mathew", "Fathima R", "Anandu K V"],
    techStack: ["Next.js", "Solidity", "Ether.js", "IPFS", "Hardhat"],
    status: "Incubated",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=600&auto=format&fit=crop",
    link: "#"
  },
  {
    id: "proj-3",
    name: "EcoDrive Solutions",
    domain: "Clean Energy",
    description: "Smart retrofitted conversion kits that optimize electric vehicle battery efficiency and heat dissipation using active PCM coolant grids.",
    team: ["Siddharth Menon", "Gautham Jaypal"],
    techStack: ["C++", "Embedded C", "SolidWorks", "MATLAB"],
    status: "Funded",
    image: "https://images.unsplash.com/photo-1563720223185-11003d516935?q=80&w=600&auto=format&fit=crop",
    link: "#"
  },
  {
    id: "proj-4",
    name: "AeroInspect",
    domain: "Robotics & Drones",
    description: "Autonomous drone mapping and computer vision pipeline for inspecting high-voltage power grids, concrete dams, and structural cracks without manual risks.",
    team: ["Karthik Mohan", "Anjali Bose"],
    techStack: ["Python", "OpenCV", "ROS", "DJI SDK", "Flask"],
    status: "Prototype",
    image: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?q=80&w=600&auto=format&fit=crop",
    link: "#"
  },
  {
    id: "proj-5",
    name: "EduSync VR",
    domain: "EdTech & XR",
    description: "An interactive Virtual Reality laboratory application that simulates complex chemistry and physics experiments for higher secondary students.",
    team: ["Nihal Shaji", "Devika Sunil", "Rohan P"],
    techStack: ["Unity 3D", "C#", "Oculus SDK", "Blender"],
    status: "Incubated",
    image: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?q=80&w=600&auto=format&fit=crop",
    link: "#"
  },
  {
    id: "proj-6",
    name: "SignSpeak",
    domain: "Assistive Technology",
    description: "Real-time sign language interpreter glove and mobile app that translates complex hand gestures to spoken voice and textual subtitles.",
    team: ["Sandra Joseph", "Abhijith Raj"],
    techStack: ["Arduino", "Python", "Keras", "Flutter", "Firebase"],
    status: "Prototype",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=600&auto=format&fit=crop",
    link: "#"
  }
];
