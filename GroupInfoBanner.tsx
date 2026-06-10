import { AlertTriangle, Plus, ExternalLink, X } from "lucide-react";
import { useState } from "react";

interface GroupInfoBannerProps {
  onAddGroup: () => void;
}

export default function GroupInfoBanner({ onAddGroup }: GroupInfoBannerProps) {
  const [dismissed, setDismissed] = useState(() => {
    return localStorage.getItem("bannerDismissed") === "true";
  });

  const handleDismiss = () => {
    setDismissed(true);
    localStorage.setItem("bannerDismissed", "true");
  };

  if (dismissed) return null;

  return (
    <div className="bg-amber-50 dark:bg-amber-900/20 border-b border-amber-200 dark:border-amber-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0 mt-0.5">
            <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm text-amber-800 dark:text-amber-300">
              <strong>Muhimu:</strong> Magroup yaliyoonyeshwa ni mifano tu. Ili kujoin group halisi, 
              mtu anapaswa kusubmit group yake na WhatsApp invite link halisi.
            </p>
            <div className="flex flex-wrap items-center gap-3 mt-2">
              <button
                onClick={onAddGroup}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-amber-600 text-white text-xs font-medium rounded-lg hover:bg-amber-700 transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                Ongeza Group Yako Halisi
              </button>
              <a
                href="https://wa.me/255784943359?text=Habari,%20nataka%20kuongeza%20group%20yangu%20kwenye%20GroupLink"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 text-white text-xs font-medium rounded-lg hover:bg-emerald-700 transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Wasiliana Nasi WhatsApp
              </a>
            </div>
          </div>
          <button
            onClick={handleDismiss}
            className="flex-shrink-0 p-1 text-amber-600 dark:text-amber-400 hover:bg-amber-100 dark:hover:bg-amber-800/50 rounded transition-colors"
            title="Dismiss"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
