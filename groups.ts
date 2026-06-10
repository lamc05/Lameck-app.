export type Category =
  | "Technology"
  | "Business"
  | "Education"
  | "Entertainment"
  | "Sports"
  | "News"
  | "Health"
  | "Travel"
  | "Finance"
  | "Music"
  | "Gaming"
  | "Food"
  | "Fashion"
  | "Religion"
  | "Jobs"
  | "Real Estate"
  | "Crypto"
  | "Marketing"
  | "Fitness"
  | "Networking"
  | "Freelancing"
  | "Programming"
  | "Design"
  | "Photography"
  | "Art"
  | "Movies"
  | "Anime"
  | "Books"
  | "Science"
  | "Agriculture"
  | "Automotive"
  | "Pets"
  | "Parenting"
  | "Dating"
  | "LGBTQ"
  | "Mental Health"
  | "Motivation"
  | "Language Learning"
  | "Politics"
  | "Environment"
  | "Charity"
  | "Other";

export type Country =
  | "Global"
  | "Tanzania"
  | "Kenya"
  | "Nigeria"
  | "South Africa"
  | "India"
  | "USA"
  | "UK"
  | "Ghana"
  | "Uganda"
  | "Rwanda"
  | "Burundi"
  | "DRC"
  | "Zambia"
  | "Zimbabwe"
  | "Malawi"
  | "Mozambique"
  | "Botswana"
  | "Namibia"
  | "Angola"
  | "Cameroon"
  | "Senegal"
  | "Ivory Coast"
  | "Morocco"
  | "Algeria"
  | "Tunisia"
  | "Egypt"
  | "Sudan"
  | "Ethiopia"
  | "Somalia"
  | "Brazil"
  | "Argentina"
  | "Mexico"
  | "Colombia"
  | "Peru"
  | "Chile"
  | "Venezuela"
  | "Pakistan"
  | "Bangladesh"
  | "Indonesia"
  | "Philippines"
  | "Malaysia"
  | "Singapore"
  | "Thailand"
  | "Vietnam"
  | "Japan"
  | "South Korea"
  | "China"
  | "Germany"
  | "France"
  | "Italy"
  | "Spain"
  | "Portugal"
  | "Netherlands"
  | "Belgium"
  | "Sweden"
  | "Norway"
  | "Denmark"
  | "Poland"
  | "Russia"
  | "Ukraine"
  | "Turkey"
  | "Saudi Arabia"
  | "UAE"
  | "Qatar"
  | "Kuwait"
  | "Oman"
  | "Jordan"
  | "Lebanon"
  | "Iraq"
  | "Iran"
  | "Israel"
  | "Canada"
  | "Australia"
  | "New Zealand"
  | "Other";

export interface GroupItem {
  id: string;
  name: string;
  description: string;
  category: Category;
  country: Country;
  memberCount: string;
  type: "group" | "channel";
  inviteLink: string;
  dateAdded: string;
  verified: boolean;
  featured: boolean;
  views: number;
  likes: number;
  reports: number;
  language: string;
  tags: string[];
  submittedBy?: string;
}

export const categories: Category[] = [
  "Technology",
  "Business",
  "Education",
  "Entertainment",
  "Sports",
  "News",
  "Health",
  "Travel",
  "Finance",
  "Music",
  "Gaming",
  "Food",
  "Fashion",
  "Religion",
  "Jobs",
  "Real Estate",
  "Crypto",
  "Marketing",
  "Fitness",
  "Networking",
  "Freelancing",
  "Programming",
  "Design",
  "Photography",
  "Art",
  "Movies",
  "Anime",
  "Books",
  "Science",
  "Agriculture",
  "Automotive",
  "Pets",
  "Parenting",
  "Dating",
  "LGBTQ",
  "Mental Health",
  "Motivation",
  "Language Learning",
  "Politics",
  "Environment",
  "Charity",
  "Other",
];

export const countries: Country[] = [
  "Global",
  "Tanzania",
  "Kenya",
  "Nigeria",
  "South Africa",
  "India",
  "USA",
  "UK",
  "Ghana",
  "Uganda",
  "Rwanda",
  "Burundi",
  "DRC",
  "Zambia",
  "Zimbabwe",
  "Malawi",
  "Mozambique",
  "Botswana",
  "Namibia",
  "Angola",
  "Cameroon",
  "Senegal",
  "Ivory Coast",
  "Morocco",
  "Algeria",
  "Tunisia",
  "Egypt",
  "Sudan",
  "Ethiopia",
  "Somalia",
  "Brazil",
  "Argentina",
  "Mexico",
  "Colombia",
  "Peru",
  "Chile",
  "Venezuela",
  "Pakistan",
  "Bangladesh",
  "Indonesia",
  "Philippines",
  "Malaysia",
  "Singapore",
  "Thailand",
  "Vietnam",
  "Japan",
  "South Korea",
  "China",
  "Germany",
  "France",
  "Italy",
  "Spain",
  "Portugal",
  "Netherlands",
  "Belgium",
  "Sweden",
  "Norway",
  "Denmark",
  "Poland",
  "Russia",
  "Ukraine",
  "Turkey",
  "Saudi Arabia",
  "UAE",
  "Qatar",
  "Kuwait",
  "Oman",
  "Jordan",
  "Lebanon",
  "Iraq",
  "Iran",
  "Israel",
  "Canada",
  "Australia",
  "New Zealand",
  "Other",
];

export const languages = [
  "English",
  "Swahili",
  "French",
  "Spanish",
  "Portuguese",
  "Arabic",
  "Hindi",
  "Urdu",
  "Bengali",
  "Chinese",
  "Japanese",
  "Korean",
  "German",
  "Italian",
  "Russian",
  "Turkish",
  "Indonesian",
  "Malay",
  "Thai",
  "Vietnamese",
  "Filipino",
  "Dutch",
  "Polish",
  "Hausa",
  "Yoruba",
  "Igbo",
  "Amharic",
  "Zulu",
  "Afrikaans",
  "Other",
];

let nextId = 1000;
export function generateId(): string {
  return `grp_${++nextId}_${Date.now()}`;
}

// Import sample groups to populate the directory
import { sampleGroups } from "./sampleGroups";

// Initial groups are sample groups - real groups should be submitted by users
// Each user should submit their actual WhatsApp invite links
export const initialGroups: GroupItem[] = sampleGroups;
