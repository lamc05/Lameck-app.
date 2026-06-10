import { Globe, Users, Megaphone, TrendingUp, Search, Plus } from "lucide-react";

interface HeroProps {
  totalGroups: number;
  totalChannels: number;
  totalCountries: number;
  onAddClick: () => void;
}

export default function HeroSection({ totalGroups, totalChannels, totalCountries, onAddClick }: HeroProps) {
  return (
    <div className="bg-gradient-to-br from-emerald-600 via-emerald-700 to-teal-800 text-white relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 relative">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full text-emerald-100 text-sm mb-4">
            <TrendingUp className="w-4 h-4" />
            The Largest WhatsApp Directory
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 tracking-tight leading-tight">
            Find & Join WhatsApp Groups and Channels Worldwide
          </h1>
          <p className="text-emerald-100 text-base sm:text-lg leading-relaxed mb-8 max-w-2xl mx-auto">
            Discover communities from around the world. Search by category, country, or topic. 
            Join instantly with one click. Share your own group or channel with the world.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-10">
            <button
              onClick={onAddClick}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-emerald-700 font-semibold rounded-xl hover:bg-emerald-50 transition-colors shadow-lg"
            >
              <Plus className="w-5 h-5" />
              Add Your Group/Channel
            </button>
            <a
              href="#browse"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/20 transition-colors border border-white/20"
            >
              <Search className="w-5 h-5" />
              Browse Directory
            </a>
          </div>
        </div>

        <div className="flex justify-center gap-6 sm:gap-12">
          <div className="text-center">
            <div className="flex items-center justify-center w-12 h-12 bg-white/15 rounded-xl mx-auto mb-2 backdrop-blur-sm">
              <Users className="w-6 h-6" />
            </div>
            <div className="text-2xl sm:text-3xl font-bold">{totalGroups}</div>
            <div className="text-xs sm:text-sm text-emerald-200 mt-0.5">Groups</div>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center w-12 h-12 bg-white/15 rounded-xl mx-auto mb-2 backdrop-blur-sm">
              <Megaphone className="w-6 h-6" />
            </div>
            <div className="text-2xl sm:text-3xl font-bold">{totalChannels}</div>
            <div className="text-xs sm:text-sm text-emerald-200 mt-0.5">Channels</div>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center w-12 h-12 bg-white/15 rounded-xl mx-auto mb-2 backdrop-blur-sm">
              <Globe className="w-6 h-6" />
            </div>
            <div className="text-2xl sm:text-3xl font-bold">{totalCountries}</div>
            <div className="text-xs sm:text-sm text-emerald-200 mt-0.5">Countries</div>
          </div>
        </div>
      </div>
    </div>
  );
}
