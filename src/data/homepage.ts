export interface CarouselSettings {
  autoplay: boolean;
  autoplayInterval: number;
  pauseOnHover: boolean;
  showArrows: boolean;
  showDots: boolean;
  enableHeroVideo?: boolean;
  heroVideoUrl?: string;
}

export interface TrustMarqueeItem {
  name: string;
  subtitle?: string;
  logoUrl?: string;
}

export interface WorkCarouselSettings extends CarouselSettings {
  loop: boolean;
  slidesPerViewDesktop: 2 | 3 | 4;
}

export interface WorkHighlightSlide {
  title: string;
  category?: string;
  image: string;
  alt: string;
  href: string;
}

export interface HeroSlide {
  src: string;
  alt: string;
  caption: string;
}

export const DEFAULT_HERO_SLIDES: HeroSlide[] = [
  {
    src: "/images/mice-event.jpg",
    alt: "Maagoi India corporate conference and leadership summit production",
    caption: "Corporate Conferences & Leadership Summits",
  },
  {
    src: "/images/event-gala-1.jpg",
    alt: "Maagoi India corporate annual day gala and awards stage",
    caption: "Annual Day Galas & Recognition Nights",
  },
  {
    src: "/images/event-conference-1.jpg",
    alt: "Maagoi India enterprise dealer meet and delegate auditorium",
    caption: "Pan-India Dealer Meets & Conventions",
  },
  {
    src: "/images/event-exhibition-1.jpg",
    alt: "Maagoi India custom trade exhibition stall and brand pavilion",
    caption: "Custom Exhibitions & Brand Pavilions",
  },
];

export const DEFAULT_WORK_HIGHLIGHTS: WorkHighlightSlide[] = [
  {
    title: "Corporate Conferences",
    category: "MICE & Summits",
    image: "/images/mice-event.jpg",
    alt: "Maagoi India corporate conference stage and delegate seating",
    href: "/portfolio",
  },
  {
    title: "Exhibitions & Trade Shows",
    category: "Brand Pavilions",
    image: "/images/event-exhibition-1.jpg",
    alt: "Custom trade exhibition stall and brand pavilion by Maagoi India",
    href: "/portfolio",
  },
  {
    title: "Team Engagement Events",
    category: "Employee Culture",
    image: "/images/event-team-1.jpg",
    alt: "Corporate team building and engagement activities",
    href: "/portfolio",
  },
  {
    title: "Annual Days & Celebrations",
    category: "Galas & Awards",
    image: "/images/event-gala-1.jpg",
    alt: "Corporate annual day gala and cultural celebration",
    href: "/portfolio",
  },
  {
    title: "Product Launches & Reveals",
    category: "Stage Production",
    image: "/images/event-launch-1.jpg",
    alt: "Corporate product launch and AV stage production by Maagoi India",
    href: "/portfolio",
  },
  {
    title: "Destination Offsites",
    category: "Corporate Travel",
    image: "/images/event-destination-1.jpg",
    alt: "Corporate destination offsite and group travel logistics",
    href: "/portfolio",
  },
];

export const DEFAULT_HERO_CAROUSEL_SETTINGS: CarouselSettings = {
  autoplay: true,
  autoplayInterval: 5000,
  pauseOnHover: true,
  showArrows: true,
  showDots: true,
  enableHeroVideo: false,
  heroVideoUrl: "",
};

export const DEFAULT_TRUST_MARQUEE_ITEMS: TrustMarqueeItem[] = [
  { name: "4,500+ Events Delivered", subtitle: "Since 2012" },
  { name: "Nandi Puraskaralu 2021", subtitle: "Govt. of Telangana Recognition" },
  { name: "800+ Pax Single-Venue Scale", subtitle: "Enterprise Galas & Summits" },
  { name: "IT & Software Enterprises", subtitle: "Conferences & Offsites" },
  { name: "Pharmaceuticals & Healthcare", subtitle: "Compliant Medical MICE" },
  { name: "Banking & Financial Services", subtitle: "Leadership & Dealer Meets" },
  { name: "FMCG & Retail Leaders", subtitle: "Product Launches & Trade Shows" },
  { name: "Pan-India & Asia Delivery", subtitle: "Hyderabad • Mumbai • Delhi • Bengaluru" },
];

export const DEFAULT_WORK_CAROUSEL_SETTINGS: WorkCarouselSettings = {
  autoplay: true,
  autoplayInterval: 4500,
  pauseOnHover: true,
  loop: true,
  showArrows: true,
  showDots: true,
  slidesPerViewDesktop: 3,
};
