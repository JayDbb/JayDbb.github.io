export type SocialLink = {
  label: string;
  href: string;
};

export type NowItem = {
  name: string;
  description: string;
  status?: string;
  href?: string;
  featured?: boolean;
};

export type NowPrint = {
  src: string;
  alt: string;
  caption?: string;
  href?: string;
  /** CSS aspect ratio, e.g. "960/1219" */
  aspect?: string;
  /** object-fit behaviour inside the frame */
  fit?: "cover" | "contain";
  /** Optional background behind transparent logos */
  background?: string;
};

export type Project = {
  name: string;
  description: string;
  year: string;
  technologies?: string[];
  href?: string;
  hrefLabel?: string;
  thumbnail?: string;
  thumbnailAlt?: string;
  note?: string;
  featured?: boolean;
};

export type SiteContent = {
  name: string;
  shortName: string;
  title: string;
  description: string;
  email: string;
  location: string;
  showPhoto: boolean;
  photoSrc: string;
  photoAlt: string;
  photoAnnotation: string;
  nav: { label: string; href: string }[];
  hero: {
    greeting: string;
    intro: string;
    annotation: string;
    circledWord: string;
  };
  about: {
    paragraphs: string[];
    marginNote: string;
  };
  curiosities?: string[];
  quote?: {
    text: string;
    attribution?: string;
  };
  now: {
    heading: string;
    items: NowItem[];
    prints?: NowPrint[];
  };
  work: {
    heading: string;
    intro: string;
    featuredIntro: string;
    marginNote?: string;
    prints?: NowPrint[];
    projects: Project[];
  };
  contact: {
    heading: string;
    blurb: string;
    signOff: string;
  };
  socials: SocialLink[];
};

/**
 * Central place to update personal info, projects, and links.
 *
 * Photo: set showPhoto to true and place an image at public/photo.png
 * Project screenshots: add files under public/projects/ and set thumbnail paths
 */
export const site: SiteContent = {
  name: "Justin D. Brown",
  shortName: "Justin",
  title: "Justin Brown, Personal Portfolio",
  description:
    "Jamaican problem solver. McCall MacBain Scholar at McGill, building products with software and AI.",
  email: "justin670brown@gmail.com",
  location: "Montreal, Canada",

  showPhoto: true,
  photoSrc: "/portrait-v3.png",
  photoAlt: "Portrait of Justin Brown",
  photoAnnotation: "that's me",

  nav: [
    { label: "About", href: "#about" },
    { label: "Now", href: "#now" },
    { label: "Work", href: "#work" },
    { label: "Contact", href: "#contact" },
  ],

  hero: {
    greeting: "Hey, I'm Justin.",
    intro:
      "Jamaican problem solver. I enjoy turning ideas into products people can actually use.",
    annotation: "always seeking to learn",
    circledWord: "products",
  },

  about: {
    paragraphs: [
      "I'm a McCall MacBain Scholar pursuing a Master of Management in Analytics at McGill, with a BSc in Computer Science from the University of Technology, Jamaica. I care about software, AI, and building things that help people.",
      "Outside of tech I'm into chess, music production, teaching, the gym, graphic design and tennis",
    ],
    marginNote: "chess, beats ",
  },

  curiosities: [
    "speech recognition for underserved languages",
    "how early-stage startups actually get built",
    "venture capital & founder support",
  ],

  // quote: {
  //   text: "There's always room to enjoy the process.",
  // },

  now: {
    heading: "What I'm up to lately.",
    prints: [
      {
        src: "/mcgill-logo.png",
        alt: "McGill University coat of arms",
        caption: "McGill",
        aspect: "4/5",
        fit: "contain",
        background: "#ffffff",
      },
      {
        src: "/jamaica-flag.png",
        alt: "Flag of Jamaica",
        caption: "home",
        aspect: "2/1",
        fit: "cover",
      },
      {
        src: "/posterboy-logo.png",
        alt: "PosterBoy logo",
        caption: "PosterBoy",
        href: "https://poster-boy.co",
        aspect: "1/1",
        fit: "contain",
        background: "#ffffff",
      },
    ],
    items: [
      {
        name: "Patois transcription",
        description:
          "Building a real-time speech model for Jamaican Patois, a language most existing tools still ignore. Personal project, still early.",
        status: "building",
        featured: true,
      },
      {
        name: "MMA @ McGill",
        description:
          "Exploring the intersection of data, AI, and business.",
      },
      {
        name: "Data Engineer @ L'Oréal",
        description:
          "Building an Observed State Markov Chain Model and its pipelines for near real time budget optimization for marketing.",
      },
      {
        name: "PosterBoy",
        description:
          "What started as a graphic design hobby turned into a small business selling +200 posters both in Jamaica and internationally.",
        href: "https://poster-boy.co",
      },
    ],
  },

  work: {
    heading: "Things I've worked on.",
    intro: "A few things that shaped how I think about building.",
    featuredIntro: "Ones I'm especially proud of.",
    marginNote: "the result of these hands",
    prints: [
      {
        src: "/rankedout_landing.png",
        alt: "RankedOut landing page",
        caption: "RankedOut",
        href: "https://rankedout.com",
        aspect: "16/9",
        fit: "cover",
      },
      {
        src: "/mcgill_sim.png",
        alt: "McGill Simulator campus scene",
        caption: "McGill Sim",
        href: "https://mcgillsimulator.com",
        aspect: "16/10",
        fit: "cover",
      },
      {
        src: "/drive-image-4.jpeg",
        alt: "LEGO Batman poster by PosterBoy",
        caption: "PosterBoy",
        href: "https://poster-boy.co",
        aspect: "1788/2083",
        fit: "cover",
      },
      {
        src: "/varse_landing.png",
        alt: "Varse landing page with phone mockup",
        caption: "Varse",
        aspect: "2774/1968",
        fit: "cover",
        href: "https://varse.app",
      },
    ],
    projects: [
      {
        name: "License plate recognition",
        description:
          "Supervised ML system to identify uninsured vehicles through street cameras, built to help Jamaican police improve road safety.",
        year: "2025",
        technologies: ["Python", "Flask", "MySQL", "ML"],
        featured: true,
      },
      {
        name: "Varse",
        description:
          "A Shazam-style app for movies and TV, built a one-click recognition flow that vectorizes short clips and uses fuzzy search to name titles from just 5–10 seconds of footage.",
        year: "2026",
        technologies: ["Vector search", "Fuzzy matching"],
        featured: true,
        href: "https://varse.app",
      },
      {
        name: "Knock Knock",
        description:
          "A small CNN that listens for wooden door knocks in noisy rooms, turns short clips into mel spectrograms and scores whether that sound was actually someone at the door.",
        year: "2026",
        technologies: ["PyTorch", "CNN", "Audio ML"],
        href: "https://github.com/JayDbb/knock-knock",
        hrefLabel: "View on GitHub",
        featured: true,
      },
      {
        name: "McGill Simulator",
        description:
          "A playful 3D campus world where you can explore McGill, have snowball fights, ride bikes, ski, sled, and fly around, built with a friend while waiting for Montréal snow that never quite arrived.",
        year: "2026",
        href: "https://mcgillsimulator.com",
      },
      {
        name: "Campus digital wallet",
        description:
          "Digital wallet for university students at Sagicor Innovation Lab, used by +15,000 students on campus.",
        year: "2023–25",
        technologies: ["Angular", "Node.js", "MongoDB", "Ionic"],
      },    
      {
        name: "RankedOut",
        description:
          "Co-founded a student network for the universities in Jamaica serving +1,000 students, learning the messy middle of turning an idea into something real.",
        year: "2024–25",
        note: "co-founder",
        href: "https://rankedout.com",
      }, 
      {
        name: "Geospatial APIs",
        description:
          "At Y Smart Data IO, contributed to API infrastructure for spatial mappings and zip-code data across Jamaica, allowing access to location-based services to +90,000 citizens.",
        year: "2024–26",
        technologies: ["APIs", "Geospatial"],
      },
    ],
  },

  contact: {
    heading: "Let's talk.",
    blurb:
      "Happy to connect with founders, builders, and people working in AI or venture capital. Say hello anytime.",
    signOff: "talk soon,",
  },

  socials: [
    { label: "Email", href: "mailto:justin670brown@gmail.com" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/justiinb/" },
    { label: "GitHub", href: "https://github.com/JayDbb" },
  ],
};
