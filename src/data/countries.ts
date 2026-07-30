export interface Country {
  id: string;
  name: string;
  slug: string;
  flag: string;
  flagEmoji: string;
  backgroundImage: string;
  description: string;
}

export const countries: Country[] = [
  {
    id: "usa",
    name: "USA",
    slug: "usa",
    flag: "https://flagcdn.com/w640/us.png",
    flagEmoji: "🇺🇸",
    backgroundImage: "/images/countries/usa-business.jpg",
    description: " Services We Offer in USA",
  },
  {
    id: "uk",
    name: "United Kingdom",
    slug: "uk",
    flag: "https://flagcdn.com/w640/gb.png",
    flagEmoji: "🇬🇧",
    backgroundImage: "/images/countries/uk-business.jpg",
    description: " Services We Offer in UK",
  },
  {
    id: "canada",
    name: "Canada",
    slug: "canada",
    flag: "https://flagcdn.com/w640/ca.png",
    flagEmoji: "🇨🇦",
    backgroundImage: "/images/countries/canada-business.jpg",
    description: "Services We Offer in Canada",
  },
  {
    id: "australia",
    name: "Australia",
    slug: "australia",
    flag: "https://flagcdn.com/w640/au.png",
    flagEmoji: "🇦🇺",
    backgroundImage: "/images/countries/australia-business.jpg",
    description: "Services We Offer in Australia",
  },
  {
    id: "india",
    name: "India",
    slug: "india",
    flag: "https://flagcdn.com/w640/in.png",
    flagEmoji: "🇮🇳",
    backgroundImage: "/images/countries/india-business.jpg",
    description: "Services We Offer in India",
  },
  {
    id: "uae",
    name: "United Arab Emirates",
    slug: "uae",
    flag: "https://flagcdn.com/w640/ae.png",
    flagEmoji: "🇦🇪",
    backgroundImage: "/images/countries/uae-business.jpg",
    description: "Services We Offer in UAE",
  },
  {
    id: "new-zealand",
    name: "New Zealand",
    slug: "new-zealand",
    flag: "https://flagcdn.com/w640/nz.png",
    flagEmoji: "🇳🇿",
    backgroundImage: "/images/countries/new-zealand-business.jpg",
    description: "Services We Offer in New Zealand",
  },
];

export const getCountry = (slug: string) => countries.find((c) => c.slug === slug);
