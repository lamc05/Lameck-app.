import { Filter, X, SortAsc, Grid, List, RefreshCw } from "lucide-react";
import { categories, countries, languages, type Category, type Country } from "../data/groups";

export type SortOption = "newest" | "oldest" | "name_asc" | "name_desc" | "members" | "views" | "likes";
export type ViewMode = "grid" | "list";

interface FilterBarProps {
  selectedCategory: Category | "All";
  selectedCountry: Country | "All";
  selectedLanguage: string;
  sortBy: SortOption;
  viewMode: ViewMode;
  onCategoryChange: (cat: Category | "All") => void;
  onCountryChange: (country: Country | "All") => void;
  onLanguageChange: (lang: string) => void;
  onSortChange: (sort: SortOption) => void;
  onViewModeChange: (mode: ViewMode) => void;
  onRefresh: () => void;
  totalResults: number;
  showVerifiedOnly: boolean;
  onVerifiedToggle: () => void;
}

export default function FilterBar({
  selectedCategory,
  selectedCountry,
  selectedLanguage,
  sortBy,
  viewMode,
  onCategoryChange,
  onCountryChange,
  onLanguageChange,
  onSortChange,
  onViewModeChange,
  onRefresh,
  totalResults,
  showVerifiedOnly,
  onVerifiedToggle,
}: FilterBarProps) {
  const hasFilters = selectedCategory !== "All" || selectedCountry !== "All" || selectedLanguage !== "All" || showVerifiedOnly;

  return (
    <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-col gap-3">
          {/* First row: Filters */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 mr-2">
              <Filter className="w-4 h-4" />
              <span className="text-sm font-medium hidden sm:inline">Filters:</span>
            </div>

            <select
              value={selectedCategory}
              onChange={(e) => onCategoryChange(e.target.value as Category | "All")}
              className="px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-sm bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-gray-700 dark:text-gray-200"
            >
              <option value="All">All Categories</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>

            <select
              value={selectedCountry}
              onChange={(e) => onCountryChange(e.target.value as Country | "All")}
              className="px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-sm bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-gray-700 dark:text-gray-200"
            >
              <option value="All">All Countries</option>
              {countries.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            <select
              value={selectedLanguage}
              onChange={(e) => onLanguageChange(e.target.value)}
              className="px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-sm bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-gray-700 dark:text-gray-200"
            >
              <option value="All">All Languages</option>
              {languages.map((lang) => (
                <option key={lang} value={lang}>
                  {lang}
                </option>
              ))}
            </select>

            <button
              onClick={onVerifiedToggle}
              className={`px-3 py-2 rounded-lg text-sm font-medium border transition-colors ${
                showVerifiedOnly
                  ? "bg-emerald-50 dark:bg-emerald-900/30 border-emerald-300 dark:border-emerald-700 text-emerald-700 dark:text-emerald-400"
                  : "border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
              }`}
            >
              Verified Only
            </button>

            {hasFilters && (
              <button
                onClick={() => {
                  onCategoryChange("All");
                  onCountryChange("All");
                  onLanguageChange("All");
                  if (showVerifiedOnly) onVerifiedToggle();
                }}
                className="flex items-center gap-1 px-3 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
              >
                <X className="w-3.5 h-3.5" />
                Clear
              </button>
            )}
          </div>

          {/* Second row: Sort, View, Results count */}
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 text-gray-500 dark:text-gray-400">
                <SortAsc className="w-4 h-4" />
              </div>
              <select
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value as SortOption)}
                className="px-3 py-1.5 border border-gray-200 dark:border-gray-700 rounded-lg text-sm bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-gray-700 dark:text-gray-200"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="name_asc">Name (A-Z)</option>
                <option value="name_desc">Name (Z-A)</option>
                <option value="members">Most Members</option>
                <option value="views">Most Views</option>
                <option value="likes">Most Liked</option>
              </select>

              <div className="flex items-center border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
                <button
                  onClick={() => onViewModeChange("grid")}
                  className={`p-1.5 transition-colors ${
                    viewMode === "grid"
                      ? "bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400"
                      : "text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
                  }`}
                  title="Grid view"
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onViewModeChange("list")}
                  className={`p-1.5 transition-colors ${
                    viewMode === "list"
                      ? "bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400"
                      : "text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
                  }`}
                  title="List view"
                >
                  <List className="w-4 h-4" />
                </button>
              </div>

              <button
                onClick={onRefresh}
                className="p-1.5 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
                title="Refresh"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>

            <div className="text-sm text-gray-500 dark:text-gray-400">
              <span className="font-medium text-gray-700 dark:text-gray-200">{totalResults}</span> result{totalResults !== 1 ? "s" : ""} found
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
