import { Search, Plus, Heart, Clock, FolderOpen } from "lucide-react";

interface EmptyStateProps {
  type: "search" | "favorites" | "recent" | "noGroups";
  onAction?: () => void;
}

export default function EmptyState({ type, onAction }: EmptyStateProps) {
  const content = {
    search: {
      icon: <Search className="w-8 h-8" />,
      title: "No results found",
      description: "Try adjusting your search query or filters to find what you're looking for.",
      actionText: "Clear Filters",
    },
    favorites: {
      icon: <Heart className="w-8 h-8" />,
      title: "No saved groups yet",
      description: "Start exploring and save your favorite groups by clicking the heart icon.",
      actionText: "Browse Groups",
    },
    recent: {
      icon: <Clock className="w-8 h-8" />,
      title: "No recent activity",
      description: "Groups and channels you view will appear here for quick access.",
      actionText: "Start Browsing",
    },
    noGroups: {
      icon: <FolderOpen className="w-8 h-8" />,
      title: "No groups available",
      description: "Be the first to add a WhatsApp group or channel to our directory!",
      actionText: "Add Your Group",
    },
  };

  const { icon, title, description, actionText } = content[type];

  return (
    <div className="text-center py-16 sm:py-24">
      <div className="w-20 h-20 bg-gray-100 dark:bg-gray-800 rounded-2xl flex items-center justify-center mx-auto mb-5 text-gray-400 dark:text-gray-500">
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{title}</h3>
      <p className="text-sm text-gray-500 dark:text-gray-400 max-w-md mx-auto mb-6">{description}</p>
      {onAction && (
        <button
          onClick={onAction}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-600 text-white text-sm font-medium rounded-lg hover:bg-emerald-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          {actionText}
        </button>
      )}
    </div>
  );
}
