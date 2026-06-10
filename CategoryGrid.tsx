import { categories } from "../data/groups";
import {
  Cpu,
  Briefcase,
  GraduationCap,
  Film,
  Trophy,
  Newspaper,
  Heart,
  Plane,
  DollarSign,
  Music,
  Gamepad2,
  UtensilsCrossed,
  Shirt,
  BookOpen,
  BriefcaseBusiness,
  Home,
  Coins,
  Megaphone,
  Dumbbell,
  Users,
  Laptop,
  Code,
  Palette,
  Camera,
  Brush,
  Clapperboard,
  Sparkles,
  Book,
  FlaskConical,
  Tractor,
  Car,
  PawPrint,
  Baby,
  HeartHandshake,
  Brain,
  Flame,
  Languages,
  Landmark,
  Leaf,
  HandHeart,
  MoreHorizontal,
} from "lucide-react";

const categoryIcons: Record<string, React.ReactNode> = {
  Technology: <Cpu className="w-5 h-5" />,
  Business: <Briefcase className="w-5 h-5" />,
  Education: <GraduationCap className="w-5 h-5" />,
  Entertainment: <Film className="w-5 h-5" />,
  Sports: <Trophy className="w-5 h-5" />,
  News: <Newspaper className="w-5 h-5" />,
  Health: <Heart className="w-5 h-5" />,
  Travel: <Plane className="w-5 h-5" />,
  Finance: <DollarSign className="w-5 h-5" />,
  Music: <Music className="w-5 h-5" />,
  Gaming: <Gamepad2 className="w-5 h-5" />,
  Food: <UtensilsCrossed className="w-5 h-5" />,
  Fashion: <Shirt className="w-5 h-5" />,
  Religion: <BookOpen className="w-5 h-5" />,
  Jobs: <BriefcaseBusiness className="w-5 h-5" />,
  "Real Estate": <Home className="w-5 h-5" />,
  Crypto: <Coins className="w-5 h-5" />,
  Marketing: <Megaphone className="w-5 h-5" />,
  Fitness: <Dumbbell className="w-5 h-5" />,
  Networking: <Users className="w-5 h-5" />,
  Freelancing: <Laptop className="w-5 h-5" />,
  Programming: <Code className="w-5 h-5" />,
  Design: <Palette className="w-5 h-5" />,
  Photography: <Camera className="w-5 h-5" />,
  Art: <Brush className="w-5 h-5" />,
  Movies: <Clapperboard className="w-5 h-5" />,
  Anime: <Sparkles className="w-5 h-5" />,
  Books: <Book className="w-5 h-5" />,
  Science: <FlaskConical className="w-5 h-5" />,
  Agriculture: <Tractor className="w-5 h-5" />,
  Automotive: <Car className="w-5 h-5" />,
  Pets: <PawPrint className="w-5 h-5" />,
  Parenting: <Baby className="w-5 h-5" />,
  Dating: <HeartHandshake className="w-5 h-5" />,
  LGBTQ: <HeartHandshake className="w-5 h-5" />,
  "Mental Health": <Brain className="w-5 h-5" />,
  Motivation: <Flame className="w-5 h-5" />,
  "Language Learning": <Languages className="w-5 h-5" />,
  Politics: <Landmark className="w-5 h-5" />,
  Environment: <Leaf className="w-5 h-5" />,
  Charity: <HandHeart className="w-5 h-5" />,
  Other: <MoreHorizontal className="w-5 h-5" />,
};

interface CategoryGridProps {
  onSelectCategory: (category: string) => void;
  groupCounts: Record<string, number>;
}

export default function CategoryGrid({ onSelectCategory, groupCounts }: CategoryGridProps) {
  const categoriesWithCounts = categories.filter((cat) => (groupCounts[cat] || 0) > 0);

  if (categoriesWithCounts.length === 0) {
    return null;
  }

  return (
    <div className="mb-8">
      <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Browse by Category</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
        {categoriesWithCounts.slice(0, 12).map((category) => (
          <button
            key={category}
            onClick={() => onSelectCategory(category)}
            className="flex flex-col items-center gap-2 p-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl hover:border-emerald-300 dark:hover:border-emerald-700 hover:shadow-md transition-all group"
          >
            <div className="w-10 h-10 bg-emerald-50 dark:bg-emerald-900/30 rounded-lg flex items-center justify-center text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform">
              {categoryIcons[category] || <MoreHorizontal className="w-5 h-5" />}
            </div>
            <span className="text-xs font-medium text-gray-700 dark:text-gray-300 text-center">
              {category}
            </span>
            <span className="text-[10px] text-gray-400 dark:text-gray-500">
              {groupCounts[category] || 0} groups
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
