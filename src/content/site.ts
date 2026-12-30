/** Copy for the site. Change the spec in spec/AGENT.md before changing this file. */

export const brand = "Ebexfx";

/** Dark placeholder. Replace public/hero.jpg when the real photo arrives. */
export const heroImage = "/hero.jpg";

/** Dark placeholder banner for Gallery. Replace public/gallery/hero.jpg when a real photo arrives. */
export const galleryHero = "/gallery/hero.jpg";

export const galleryHeroLine =
  "Class photos from the sessions, and trades photos from the charts. They belong to Ebexfx, in The Gambia.";

/** Dark placeholder banner for Contact. Replace public/contact/hero.jpg when a real photo arrives. */
export const contactHero = "/contact/hero.jpg";

export const contactHeroLine =
  "Ask Ebrima Jaiteh about a class. Say if you are beginning or you already trade, and if you want to join online or in the room.";

export const contactAside = [
  "Tell Ebrima Jaiteh where you are starting from. A beginner starts at the beginning. A student who already trades is met there.",
  "Say whether you want to join online, or sit with him in the room in The Gambia.",
  "The class is in English. A local language is used only when a point is hard to follow, and then the class returns to English.",
  "The classes are for learning, and trading can lose money.",
];

/** Set to a file in public/, for example "/logo.svg", when the logo arrives. */
export const logoSrc: string | null = null;

export const contact = {
  /** Place only. Replace with a street address when Ebrima sends one. */
  address: "The Gambia",
  email: "hello@ebexfx.com",
  phoneDisplay: "+220 700 0000",
  phoneTel: "+2207000000",
  whatsapp: "https://wa.me/2207000000",
  temporary: true,
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
] as const;

export const pages = {
  home: {
    title: "Ebexfx · Ebrima Jaiteh, forex classes in The Gambia",
    description:
      "Ebrima Jaiteh, known as Ebexfx, is a full-time forex trader in The Gambia. He teaches beginner and advanced classes, online and in person.",
  },
  about: {
    title: "About Ebrima Jaiteh · Ebexfx",
    description:
      "Ebrima Jaiteh teaches forex in The Gambia under the name Ebexfx. Read who he is, and see the team behind the classes.",
  },
  gallery: {
    title: "Gallery · Ebexfx forex classes",
    description:
      "Class photos and trades photos from Ebexfx, the forex classes of Ebrima Jaiteh in The Gambia.",
  },
  contact: {
    title: "Contact Ebexfx · Ebrima Jaiteh",
    description:
      "Ask Ebrima Jaiteh about a beginner or advanced forex class with Ebexfx, online or in person in The Gambia.",
  },
} as const;

export const heroLine =
  "Ebrima Jaiteh is a full-time forex trader in The Gambia. He teaches beginners and advanced students, online and in person.";

export const welcome =
  "You have found Ebexfx. Ebrima Jaiteh is a full-time forex trader in The Gambia, and he is glad you are here. He teaches so that a student can understand the work, whether that student is just starting or has already been trading.";

export const whyJoin = [
  "Ebrima Jaiteh trades forex full time, and he teaches as well.",
  "Beginners and advanced students are both welcome.",
  "Classes are online and in person in The Gambia.",
  "He explains in English, and in a local language when that helps a student understand.",
];

export const subjects = [
  {
    name: "How the forex market works",
    line: "What the market is, and how a price moves.",
  },
  {
    name: "How to read a chart",
    line: "Looking at price without rushing to a conclusion.",
  },
  {
    name: "How to plan a trade",
    line: "Deciding what you will do before you enter.",
  },
  {
    name: "How to look back at a trade",
    line: "Reviewing what happened after the trade is done.",
  },
  {
    name: "Risk",
    line: "Losing is part of trading, and the class does not remove it.",
  },
  {
    name: "How an order works",
    line: "What it means to enter, to exit, and to stand aside.",
  },
];

export const levels = [
  {
    title: "Beginners",
    text: "They start with how the market works and how to read a chart.",
    icon: "/icons/icon-beginner.jpg",
  },
  {
    title: "Advanced",
    text: "They start with planning a trade and looking back at it.",
    icon: "/icons/icon-advanced.jpg",
  },
];

export const formats = [
  {
    title: "Online",
    text: "The student joins from wherever they are.",
    icon: "/icons/icon-online.jpg",
  },
  {
    title: "In person",
    text: "The student sits with him in The Gambia.",
    icon: "/icons/icon-room.jpg",
  },
];

export const teaching =
  "The class is in English. The local language is for the moment a student is stuck, and then the class returns to English.";

export const aboutHeroLine =
  "This page is about Ebrima Jaiteh. He trades forex full time in The Gambia, and he teaches under the name Ebexfx.";

export const about = [
  "Ebrima Jaiteh trades forex as his full-time work, and he teaches under the name Ebexfx. He is based in The Gambia.",
  "A new student starts at the beginning, with how the market works and how to read a chart. A student who already trades is met there, with planning a trade and looking back at it.",
  "Some students sit with him in the room in The Gambia. Others join online from wherever they are.",
  "The class is in English. When a point is hard to follow, he explains it in a local language, and then the class returns to English. The classes are for learning, and trading can lose money.",
];

/** Dark placeholder banner. Replace public/about/hero.jpg when a real photo arrives. */
export const aboutHero = "/about/hero.jpg";

/** Placeholder portraits beside the about text. They are not photos of Ebrima Jaiteh. */
export const aboutPhotos = [
  "/about/portrait-1.jpg",
  "/about/portrait-2.jpg",
  "/about/portrait-3.jpg",
  "/about/portrait-4.jpg",
] as const;

export type TeamMember = {
  name: string;
  description: string;
  sample?: boolean;
};

export const team: TeamMember[] = [
  {
    name: "Ebrima Jaiteh",
    description:
      "Full-time forex trader in The Gambia. He leads the beginner and advanced classes, online and in person.",
  },
  {
    name: "Sample profile",
    description: "A real name and a short description will replace this card.",
    sample: true,
  },
  {
    name: "Sample profile",
    description: "A real name and a short description will replace this card.",
    sample: true,
  },
  {
    name: "Sample profile",
    description: "A real name and a short description will replace this card.",
    sample: true,
  },
  {
    name: "Sample profile",
    description: "A real name and a short description will replace this card.",
    sample: true,
  },
  {
    name: "Sample profile",
    description: "A real name and a short description will replace this card.",
    sample: true,
  },
];

export const galleries = [
  {
    id: "class-photos",
    title: "Class photos",
    text: "Sessions, rooms, and students in class.",
    images: Array.from({ length: 12 }, (_, index) => ({
      src: `/gallery/class-${index + 1}.jpg`,
      alt: "Placeholder class photograph. Replace with a real class photo.",
    })),
  },
  {
    id: "trades-photos",
    title: "Trades photos",
    text: "Charts and trade work from his sessions.",
    images: Array.from({ length: 12 }, (_, index) => ({
      src: `/gallery/trade-${index + 1}.jpg`,
      alt: "Placeholder trades photograph. Replace with a real trades photo.",
    })),
  },
];

export const footerLine =
  "The classes are for learning, and trading can lose money.";

export const footerDescription =
  "Ebexfx is Ebrima Jaiteh, a full-time forex trader in The Gambia. He teaches beginners and advanced students, online and in the room, in English and in a local language when a student needs the idea explained.";

/** Replace the profile links when the real accounts are ready. WhatsApp uses the sample number. */
export const socials = [
  { name: "WhatsApp", href: contact.whatsapp },
  { name: "Instagram", href: "https://instagram.com/ebexfx" },
  { name: "Facebook", href: "https://facebook.com/ebexfx" },
  { name: "TikTok", href: "https://www.tiktok.com/@ebexfx" },
  { name: "YouTube", href: "https://www.youtube.com/@ebexfx" },
] as const;

export const faq = [
  {
    question: "Who is Ebexfx?",
    answer:
      "Ebexfx is the public name of Ebrima Jaiteh. He is a full-time forex trader in The Gambia, and he teaches.",
  },
  {
    question: "Who are the classes for?",
    answer:
      "Beginners start with how the market works and how to read a chart. Advanced students start with planning a trade and looking back at it.",
  },
  {
    question: "Where does a student join from?",
    answer:
      "Online means joining from wherever they are. In person means sitting with him in The Gambia.",
  },
  {
    question: "What language is the class in?",
    answer:
      "The class is in English. A local language is used only when a student is stuck, and then the class returns to English.",
  },
  {
    question: "Does a class promise profit?",
    answer:
      "No. The classes are for learning, and trading can lose money. Nothing on this site is a promise of profit.",
  },
  {
    question: "How do I ask about a class?",
    answer:
      "Use the contact page. The email, phone, and WhatsApp there are temporary until the real details are added.",
  },
];
