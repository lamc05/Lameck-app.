import { useState, useMemo, useCallback, useEffect } from "react";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import FilterBar, { type SortOption, type ViewMode } from "./components/FilterBar";
import GroupCard from "./components/GroupCard";
import SubmitForm from "./components/SubmitForm";
import Footer from "./components/Footer";
import AboutPage from "./components/AboutPage";
import EmptyState from "./components/EmptyState";
import CategoryGrid from "./components/CategoryGrid";
import ReportModal from "./components/ReportModal";
import GroupInfoBanner from "./components/GroupInfoBanner";
import FloatingButtons from "./components/FloatingButtons";
import TelegramSearch from "./components/TelegramSearch";
import { useLocalStorage, useFavorites, useRecentlyViewed, useTheme } from "./hooks/useLocalStorage";
import {
  initialGroups,
  type GroupItem,
  type Category,
  type Country,
} from "./data/groups";
import { ChevronLeft, ChevronRight } from "lucide-react";

type TabType = "groups" | "channels" | "telegram" | "submit" | "favorites" | "recent" | "about";

export default function App() {
  // Persisted state
  const [storedGroups, setStoredGroups] = useLocalStorage<GroupItem[]>("groups", initialGroups);
  const { favorites, toggleFavorite, isFavorite } = useFavorites();
  const { recentlyViewed, addToRecent } = useRecentlyViewed();
  const { theme, toggleTheme } = useTheme();

  // UI state
  const [activeTab, setActiveTab] = useState<TabType>("groups");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<Category | "All">("All");
  const [selectedCountry, setSelectedCountry] = useState<Country | "All">("All");
  const [selectedLanguage, setSelectedLanguage] = useState("All");
  const [sortBy, setSortBy] = useState<SortOption>("newest");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [showVerifiedOnly, setShowVerifiedOnly] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [reportingGroup, setReportingGroup] = useState<GroupItem | null>(null);
  const itemsPerPage = 12;

  // Keyboard shortcut for search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        document.querySelector<HTMLInputElement>("input[type='text']")?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Parse member count for sorting
  const parseMemberCount = (count: string): number => {
    const num = parseFloat(count.replace(/[^0-9.]/g, ""));
    if (count.toLowerCase().includes("k")) return num * 1000;
    if (count.toLowerCase().includes("m")) return num * 1000000;
    return num || 0;
  };

  // Get items based on active tab
  const getBaseItems = useCallback(() => {
    if (activeTab === "favorites") {
      return storedGroups.filter((g) => favorites.includes(g.id));
    }
    if (activeTab === "recent") {
      return recentlyViewed
        .map((id) => storedGroups.find((g) => g.id === id))
        .filter((g): g is GroupItem => g !== undefined);
    }
    if (activeTab === "groups") {
      return storedGroups.filter((g) => g.type === "group");
    }
    if (activeTab === "channels") {
      return storedGroups.filter((g) => g.type === "channel");
    }
    return storedGroups;
  }, [activeTab, storedGroups, favorites, recentlyViewed]);

  // Filter and sort items
  const filteredItems = useMemo(() => {
    let items = getBaseItems();

    // Search filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      items = items.filter(
        (g) =>
          g.name.toLowerCase().includes(q) ||
          g.description.toLowerCase().includes(q) ||
          g.category.toLowerCase().includes(q) ||
          g.country.toLowerCase().includes(q) ||
          g.tags?.some((t) => t.toLowerCase().includes(q))
      );
    }

    // Category filter
    if (selectedCategory !== "All") {
      items = items.filter((g) => g.category === selectedCategory);
    }

    // Country filter
    if (selectedCountry !== "All") {
      items = items.filter((g) => g.country === selectedCountry);
    }

    // Language filter
    if (selectedLanguage !== "All") {
      items = items.filter((g) => g.language === selectedLanguage);
    }

    // Verified filter
    if (showVerifiedOnly) {
      items = items.filter((g) => g.verified);
    }

    // Sorting
    items = [...items].sort((a, b) => {
      switch (sortBy) {
        case "newest":
          return new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime();
        case "oldest":
          return new Date(a.dateAdded).getTime() - new Date(b.dateAdded).getTime();
        case "name_asc":
          return a.name.localeCompare(b.name);
        case "name_desc":
          return b.name.localeCompare(a.name);
        case "members":
          return parseMemberCount(b.memberCount) - parseMemberCount(a.memberCount);
        case "views":
          return b.views - a.views;
        case "likes":
          return b.likes - a.likes;
        default:
          return 0;
      }
    });

    return items;
  }, [
    getBaseItems,
    searchQuery,
    selectedCategory,
    selectedCountry,
    selectedLanguage,
    showVerifiedOnly,
    sortBy,
  ]);

  // Pagination
  const totalPages = Math.ceil(filteredItems.length / itemsPerPage);
  const paginatedItems = filteredItems.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Reset page when filters change
  const resetPage = () => setCurrentPage(1);

  const handleCategoryChange = (cat: Category | "All") => {
    setSelectedCategory(cat);
    resetPage();
  };

  const handleCountryChange = (country: Country | "All") => {
    setSelectedCountry(country);
    resetPage();
  };

  const handleLanguageChange = (lang: string) => {
    setSelectedLanguage(lang);
    resetPage();
  };

  const handleSortChange = (sort: SortOption) => {
    setSortBy(sort);
    resetPage();
  };

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    resetPage();
  };

  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
    resetPage();
    setSearchQuery("");
    setSelectedCategory("All");
    setSelectedCountry("All");
    setSelectedLanguage("All");
    setShowVerifiedOnly(false);
  };

  const handleSubmitGroup = (newGroup: GroupItem) => {
    setStoredGroups((prev) => [newGroup, ...prev]);
  };

  const handleViewGroup = (groupId: string) => {
    addToRecent(groupId);
    setStoredGroups((prev) =>
      prev.map((g) => (g.id === groupId ? { ...g, views: g.views + 1 } : g))
    );
  };

  const handleReport = (groupId: string, reason: string, _details: string) => {
    setStoredGroups((prev) =>
      prev.map((g) =>
        g.id === groupId ? { ...g, reports: g.reports + 1 } : g
      )
    );
    // In a real app, this would send to a server
    console.log(`Report submitted for ${groupId}: ${reason}`);
  };

  const handleRefresh = () => {
    // Simulate refresh
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const clearAllFilters = () => {
    setSelectedCategory("All");
    setSelectedCountry("All");
    setSelectedLanguage("All");
    setSearchQuery("");
    setShowVerifiedOnly(false);
    resetPage();
  };

  // Stats
  const allGroups = storedGroups.filter((g) => g.type === "group");
  const allChannels = storedGroups.filter((g) => g.type === "channel");
  const totalCountries = new Set(storedGroups.map((g) => g.country)).size;

  // Category counts for grid
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    storedGroups.forEach((g) => {
      counts[g.category] = (counts[g.category] || 0) + 1;
    });
    return counts;
  }, [storedGroups]);

  const showFilters = ["groups", "channels", "favorites", "recent"].includes(activeTab);
  const showCategoryGrid = ["groups", "channels"].includes(activeTab) && selectedCategory === "All" && !searchQuery;

  return (
    <div className={`min-h-screen flex flex-col ${theme === "dark" ? "dark bg-gray-950" : "bg-gray-50"}`}>
      <Header
        activeTab={activeTab}
        onTabChange={handleTabChange}
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        theme={theme}
        onThemeToggle={toggleTheme}
        favoritesCount={favorites.length}
      />

      {activeTab !== "about" && (
        <HeroSection
          totalGroups={allGroups.length}
          totalChannels={allChannels.length}
          totalCountries={totalCountries}
          onAddClick={() => handleTabChange("submit")}
        />
      )}

      {/* Info Banner */}
      {(activeTab === "groups" || activeTab === "channels") && (
        <GroupInfoBanner onAddGroup={() => handleTabChange("submit")} />
      )}

      {showFilters && (
        <FilterBar
          selectedCategory={selectedCategory}
          selectedCountry={selectedCountry}
          selectedLanguage={selectedLanguage}
          sortBy={sortBy}
          viewMode={viewMode}
          onCategoryChange={handleCategoryChange}
          onCountryChange={handleCountryChange}
          onLanguageChange={handleLanguageChange}
          onSortChange={handleSortChange}
          onViewModeChange={setViewMode}
          onRefresh={handleRefresh}
          totalResults={filteredItems.length}
          showVerifiedOnly={showVerifiedOnly}
          onVerifiedToggle={() => setShowVerifiedOnly(!showVerifiedOnly)}
        />
      )}

      <main id="browse" className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === "telegram" ? (
          <TelegramSearch />
        ) : activeTab === "submit" ? (
          <SubmitForm onSubmit={handleSubmitGroup} />
        ) : activeTab === "about" ? (
          <AboutPage />
        ) : (
          <>
            {/* Category Grid */}
            {showCategoryGrid && (
              <CategoryGrid
                onSelectCategory={(cat) => handleCategoryChange(cat as Category)}
                groupCounts={categoryCounts}
              />
            )}

            {/* Results */}
            {paginatedItems.length > 0 ? (
              <>
                <div
                  className={
                    viewMode === "grid"
                      ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
                      : "flex flex-col gap-4"
                  }
                >
                  {paginatedItems.map((group) => (
                    <GroupCard
                      key={group.id}
                      group={group}
                      isFavorite={isFavorite(group.id)}
                      onToggleFavorite={() => toggleFavorite(group.id)}
                      onView={() => handleViewGroup(group.id)}
                      onReport={() => setReportingGroup(group)}
                      viewMode={viewMode}
                    />
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-center gap-2 mt-10">
                    <button
                      onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                      disabled={currentPage === 1}
                      className="flex items-center gap-1 px-4 py-2 text-sm font-medium border border-gray-200 dark:border-gray-700 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      Previous
                    </button>

                    <div className="flex items-center gap-1">
                      {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                        let pageNum: number;
                        if (totalPages <= 5) {
                          pageNum = i + 1;
                        } else if (currentPage <= 3) {
                          pageNum = i + 1;
                        } else if (currentPage >= totalPages - 2) {
                          pageNum = totalPages - 4 + i;
                        } else {
                          pageNum = currentPage - 2 + i;
                        }
                        return (
                          <button
                            key={pageNum}
                            onClick={() => setCurrentPage(pageNum)}
                            className={`w-9 h-9 text-sm font-medium rounded-lg transition-colors ${
                              currentPage === pageNum
                                ? "bg-emerald-600 text-white"
                                : "border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                            }`}
                          >
                            {pageNum}
                          </button>
                        );
                      })}
                    </div>

                    <button
                      onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                      disabled={currentPage === totalPages}
                      className="flex items-center gap-1 px-4 py-2 text-sm font-medium border border-gray-200 dark:border-gray-700 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                    >
                      Next
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </>
            ) : (
              <EmptyState
                type={
                  activeTab === "favorites"
                    ? "favorites"
                    : activeTab === "recent"
                    ? "recent"
                    : storedGroups.length === 0
                    ? "noGroups"
                    : "search"
                }
                onAction={
                  activeTab === "favorites" || activeTab === "recent" || storedGroups.length === 0
                    ? () => handleTabChange("submit")
                    : clearAllFilters
                }
              />
            )}
          </>
        )}
      </main>

      <Footer onNavigate={handleTabChange} />

      {/* Floating Buttons (AI + WhatsApp) */}
      <FloatingButtons />

      {/* Report Modal */}
      {reportingGroup && (
        <ReportModal
          groupName={reportingGroup.name}
          onClose={() => setReportingGroup(null)}
          onSubmit={(reason, details) => {
            handleReport(reportingGroup.id, reason, details);
            setReportingGroup(null);
          }}
        />
      )}
    </div>
  );
}
