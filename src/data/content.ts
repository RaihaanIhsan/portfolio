export const profile = {
  name: "Fathima Raihaan Ihsan",
  displayName: "Rai",
  role: "Software Engineer",
  tagline: "I build across ML systems, computer vision research, and applied AI.",
  bio: "Final-year Software Engineering student at NED University of Engineering and Technology, Karachi, working across research, full-stack development, and ML engineering. My focus spans Green AI, multilingual LLM safety, computer vision, and IoT systems — with hands-on work ranging from a funded agricultural AI startup to safety research fellowships.",
  location: "Karachi, Pakistan",
  email: "your.email@example.com", // TODO: replace
  github: "https://github.com/RaihaanIhsan",
  linkedin: "https://linkedin.com/in/raihaan-ihsan",
};

export type Project = {
  slug: string;
  title: string;
  category: "Startup" | "Research" | "Final Year Project" | "Hackathon" | "Product";
  description: string;
  details: string[];
  tech: string[];
  featured: boolean;
  link?: string;
  repo?: string;
};

export const projects: Project[] = [
  {
    slug: "yellowleaf",
    title: "YellowLeaf (CGANX)",
    category: "Startup",
    description:
      "Agricultural AI startup using a Conditional GAN to generate region-aware synthetic crop disease images, conditioned on environmental metadata.",
    details: [
      "Co-founded and building the ML core: a Conditional GAN generating synthetic crop disease imagery conditioned on temperature, humidity, and soil pH.",
      "Regional Finalist, Stanford Global Sustainability Challenge.",
      "Funded via Ignite / National Incubation Center (NIC) Karachi.",
      "Contributed to the CGANX paper, compiling and integrating the literature review.",
    ],
    tech: ["PyTorch", "Conditional GAN", "Computer Vision"],
    featured: true,
    repo: "", // TODO
  },
  {
    slug: "leaksense",
    title: "LeakSense",
    category: "Final Year Project",
    description:
      "IoT acoustic pipe leak detection system using ESP32 microcontrollers, piezoelectric sensors, and a teacher-student CNN.",
    details: [
      "Detects pipe leaks acoustically using piezoelectric sensors and ESP32 microcontrollers for edge data capture.",
      "Teacher-student CNN architecture for lightweight, deployable inference.",
      "Real-world data partnership with KWSC (Karachi Water & Sewerage Corporation).",
    ],
    tech: ["ESP32", "CNN", "Signal Processing", "IoT"],
    featured: true,
    repo: "", // TODO
  },
  {
    slug: "keyframe-retrieval",
    title: "Hybrid Keyframe Retrieval",
    category: "Research",
    description:
      "Hybrid dense-sparse retrieval system for video keyframes, combining vector search with classical IR techniques.",
    details: [
      "Combines Milvus/Zilliz vector search with E5 dense embeddings and TF-IDF sparse vectors.",
      "Uses Reciprocal Rank Fusion (RRF) reranking and Pseudo-Relevance Feedback (PRF) expansion.",
      "Part of ongoing research interest in computer vision and multimodal retrieval.",
    ],
    tech: ["Milvus", "E5 Embeddings", "TF-IDF", "RRF"],
    featured: true,
    repo: "", // TODO
  },
  {
    slug: "multilingual-llm-safety",
    title: "Multilingual LLM Safety Evaluation",
    category: "Research",
    description:
      "Safety evaluation research for Tamil and Sinhala LLM outputs, built during the PRISM AI Safety Fellowship.",
    details: [
      "PRISM AI Safety Fellowship (started June 2026), evaluating Tamil and Sinhala LLM safety.",
      "Built a Sinhala-language safety benchmark: 50 prompts across political and religious harm categories.",
      "Produced literature reviews and culture-specific harm taxonomies.",
      "Case studies included Sri Lanka election AI testing and deepfake audio risks.",
    ],
    tech: ["LLM Evaluation", "NLP", "Multilingual Safety"],
    featured: true,
    repo: "", // TODO
  },
  {
    slug: "green-prompting",
    title: "Green Prompting: Energy Benchmarking of LLM Inference",
    category: "Research",
    description:
      "Study measuring how prompt design and role framing affect the energy cost of LLM inference.",
    details: [
      "Benchmarked energy consumption across roles (developer, researcher, writer, student) and prompt variants.",
      "Built a full Python evaluation pipeline scoring 54 responses across 9 prompt categories using an LLM-as-judge approach.",
      "Key finding: energy savings from 'green' prompts are largely an artifact of shorter output length, not genuine per-token efficiency.",
      "Paper: \"Prompting for Sustainability: How Role, Model Specialization, and Green Instructions Shape LLM Inference Cost.\"",
    ],
    tech: ["CodeCarbon", "LM Studio", "Python", "LLM-as-Judge"],
    featured: false,
    repo: "", // TODO
  },
  {
    slug: "amd-hackathon",
    title: "AMD Hackathon — Video Understanding Pipeline",
    category: "Hackathon",
    description:
      "A video understanding pipeline using Google's Gemma multimodal model for scene- and video-level captioning.",
    details: [
      "Built in Google Colab for AMD Hackathon Track 2.",
      "Uses Gemma for multimodal scene- and video-level captioning across multiple tones.",
      "Built with teammate Sadain.",
    ],
    tech: ["Gemma", "Multimodal ML", "Google Colab"],
    featured: false,
    repo: "", // TODO
  },
  {
    slug: "paanpaan-oms",
    title: "PaanPaan Order Management System",
    category: "Product",
    description: "Streamlit/Supabase order management system built for a bakery business.",
    details: [
      "Full order management workflow for a bakery, from order intake to fulfillment tracking.",
      "Built with Streamlit for the interface and Supabase as the backend.",
    ],
    tech: ["Streamlit", "Supabase", "Python"],
    featured: false,
    repo: "", // TODO
  },
  {
    slug: "weatherlens",
    title: "WeatherLens",
    category: "Product",
    description:
      "Streamlit app predicting traffic, energy, and retail impacts from live weather data.",
    details: [
      "Predicts downstream traffic, energy, and retail impacts using live weather data.",
      "Uses Random Forest models built with five OOP design patterns, for a software engineering course.",
    ],
    tech: ["Streamlit", "Random Forest", "Python"],
    featured: false,
    repo: "", // TODO
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const otherProjects = projects.filter((p) => !p.featured);