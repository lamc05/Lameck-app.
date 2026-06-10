import { useState } from "react";
import { Send, CheckCircle, AlertCircle, HelpCircle, Link as LinkIcon } from "lucide-react";
import {
  categories,
  countries,
  languages,
  generateId,
  type Category,
  type Country,
  type GroupItem,
} from "../data/groups";

interface SubmitFormProps {
  onSubmit: (group: GroupItem) => void;
}

export default function SubmitForm({ onSubmit }: SubmitFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "" as Category | "",
    country: "" as Country | "",
    type: "" as "group" | "channel" | "",
    inviteLink: "",
    memberCount: "",
    language: "English",
    tags: "",
    submitterName: "",
    submitterEmail: "",
  });

  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [showHelp, setShowHelp] = useState(false);

  const validateLink = (link: string) => {
    return link.startsWith("https://chat.whatsapp.com/");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (
      !formData.name.trim() ||
      !formData.description.trim() ||
      !formData.category ||
      !formData.country ||
      !formData.type ||
      !formData.inviteLink.trim() ||
      !formData.memberCount.trim()
    ) {
      setStatus("error");
      setErrorMsg("Please fill in all required fields.");
      return;
    }

    if (!validateLink(formData.inviteLink)) {
      setStatus("error");
      setErrorMsg(
        "Invalid WhatsApp invite link. It must start with https://chat.whatsapp.com/"
      );
      return;
    }

    const tagsArray = formData.tags
      .split(",")
      .map((t) => t.trim().toLowerCase())
      .filter((t) => t.length > 0)
      .slice(0, 5);

    const newGroup: GroupItem = {
      id: generateId(),
      name: formData.name.trim(),
      description: formData.description.trim(),
      category: formData.category as Category,
      country: formData.country as Country,
      type: formData.type as "group" | "channel",
      inviteLink: formData.inviteLink.trim(),
      memberCount: formData.memberCount.trim(),
      dateAdded: new Date().toISOString().split("T")[0],
      verified: false,
      featured: false,
      views: 0,
      likes: 0,
      reports: 0,
      language: formData.language || "English",
      tags: tagsArray,
      submittedBy: formData.submitterName || "Anonymous",
    };

    onSubmit(newGroup);
    setStatus("success");
    setFormData({
      name: "",
      description: "",
      category: "",
      country: "",
      type: "",
      inviteLink: "",
      memberCount: "",
      language: "English",
      tags: "",
      submitterName: "",
      submitterEmail: "",
    });

    setTimeout(() => setStatus("idle"), 5000);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden shadow-sm">
        <div className="px-6 py-5 border-b border-gray-100 dark:border-gray-700">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                Submit Your Group or Channel
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                Share your WhatsApp community with people around the world. It will be listed immediately.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowHelp(!showHelp)}
              className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
              title="How to get invite link"
            >
              <HelpCircle className="w-5 h-5" />
            </button>
          </div>

          {showHelp && (
            <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-100 dark:border-blue-800">
              <h4 className="font-medium text-blue-800 dark:text-blue-300 mb-2 flex items-center gap-2">
                <LinkIcon className="w-4 h-4" />
                How to Get Your WhatsApp Invite Link
              </h4>
              <ol className="text-sm text-blue-700 dark:text-blue-400 space-y-1 list-decimal list-inside">
                <li>Open your WhatsApp group or channel</li>
                <li>Tap on the group/channel name at the top</li>
                <li>Scroll down and tap "Invite via link"</li>
                <li>Tap "Copy link" to copy your invite link</li>
                <li>Paste the link in the form below</li>
              </ol>
              <p className="text-xs text-blue-600 dark:text-blue-500 mt-2">
                Note: You must be an admin to get the invite link for groups.
              </p>
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Status Messages */}
          {status === "success" && (
            <div className="flex items-center gap-2 p-4 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-lg text-sm text-emerald-700 dark:text-emerald-400">
              <CheckCircle className="w-5 h-5 flex-shrink-0" />
              <div>
                <p className="font-medium">Submitted successfully!</p>
                <p className="text-emerald-600 dark:text-emerald-500">Your group/channel is now live and visible to everyone.</p>
              </div>
            </div>
          )}
          {status === "error" && (
            <div className="flex items-center gap-2 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-sm text-red-700 dark:text-red-400">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              {errorMsg}
            </div>
          )}

          {/* Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Type <span className="text-red-500">*</span>
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label
                className={`flex items-center justify-center gap-2 px-4 py-3 border-2 rounded-xl cursor-pointer transition-all text-sm font-medium ${
                  formData.type === "group"
                    ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400"
                    : "border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 text-gray-600 dark:text-gray-400"
                }`}
              >
                <input
                  type="radio"
                  name="type"
                  value="group"
                  checked={formData.type === "group"}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value as "group" })}
                  className="sr-only"
                />
                WhatsApp Group
              </label>
              <label
                className={`flex items-center justify-center gap-2 px-4 py-3 border-2 rounded-xl cursor-pointer transition-all text-sm font-medium ${
                  formData.type === "channel"
                    ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400"
                    : "border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 text-gray-600 dark:text-gray-400"
                }`}
              >
                <input
                  type="radio"
                  name="type"
                  value="channel"
                  checked={formData.type === "channel"}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value as "channel" })}
                  className="sr-only"
                />
                WhatsApp Channel
              </label>
            </div>
          </div>

          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
              Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g. Tech Innovators Hub"
              maxLength={60}
              className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-400"
            />
            <p className="text-xs text-gray-400 mt-1">{formData.name.length}/60 characters</p>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
              Description <span className="text-red-500">*</span>
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Describe what this group/channel is about, who it's for, and what members can expect..."
              rows={4}
              maxLength={500}
              className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent resize-none bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-400"
            />
            <p className="text-xs text-gray-400 mt-1">{formData.description.length}/500 characters</p>
          </div>

          {/* Category + Country */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                Category <span className="text-red-500">*</span>
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value as Category })}
                className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-200"
              >
                <option value="">Select category</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                Country / Region <span className="text-red-500">*</span>
              </label>
              <select
                value={formData.country}
                onChange={(e) => setFormData({ ...formData, country: e.target.value as Country })}
                className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-200"
              >
                <option value="">Select country</option>
                {countries.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Language + Members */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                Primary Language
              </label>
              <select
                value={formData.language}
                onChange={(e) => setFormData({ ...formData, language: e.target.value })}
                className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-200"
              >
                {languages.map((lang) => (
                  <option key={lang} value={lang}>
                    {lang}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                Approx. Members <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.memberCount}
                onChange={(e) => setFormData({ ...formData, memberCount: e.target.value })}
                placeholder="e.g. 1.2K or 500"
                className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-400"
              />
            </div>
          </div>

          {/* Invite Link */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
              WhatsApp Invite Link <span className="text-red-500">*</span>
            </label>
            <input
              type="url"
              value={formData.inviteLink}
              onChange={(e) => setFormData({ ...formData, inviteLink: e.target.value })}
              placeholder="https://chat.whatsapp.com/your-invite-code"
              className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-400 font-mono"
            />
            <p className="text-xs text-gray-400 mt-1">
              Must start with https://chat.whatsapp.com/
            </p>
          </div>

          {/* Tags */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
              Tags (optional)
            </label>
            <input
              type="text"
              value={formData.tags}
              onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
              placeholder="e.g. tech, startup, coding (comma separated)"
              className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-400"
            />
            <p className="text-xs text-gray-400 mt-1">Add up to 5 tags to help people find your group</p>
          </div>

          {/* Submitter Info */}
          <div className="pt-4 border-t border-gray-100 dark:border-gray-700">
            <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Your Information (optional)</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <input
                  type="text"
                  value={formData.submitterName}
                  onChange={(e) => setFormData({ ...formData, submitterName: e.target.value })}
                  placeholder="Your name"
                  className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-400"
                />
              </div>
              <div>
                <input
                  type="email"
                  value={formData.submitterEmail}
                  onChange={(e) => setFormData({ ...formData, submitterEmail: e.target.value })}
                  placeholder="Your email"
                  className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-400"
                />
              </div>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 px-4 py-3.5 bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-sm font-semibold rounded-xl hover:from-emerald-700 hover:to-teal-700 active:from-emerald-800 active:to-teal-800 transition-all shadow-lg shadow-emerald-500/25"
          >
            <Send className="w-4 h-4" />
            Submit for Listing
          </button>

          <p className="text-xs text-center text-gray-400 dark:text-gray-500">
            By submitting, you agree that your group follows WhatsApp's Terms of Service.
            Groups with inappropriate content will be removed.
          </p>
        </form>
      </div>
    </div>
  );
}
