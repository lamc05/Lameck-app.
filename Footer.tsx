import { Mail, Phone, MapPin, ExternalLink, Heart } from "lucide-react";

interface FooterProps {
  onNavigate: (tab: "groups" | "channels" | "telegram" | "submit" | "about") => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-400 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-sm">GL</span>
              </div>
              <div>
                <span className="text-lg font-bold text-white">
                  Group<span className="text-emerald-500">Link</span>
                </span>
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-4">
              The world's largest directory of WhatsApp groups and channels. 
              Find communities, connect with people, and share your own groups with the world.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://wa.me/255784943359"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-gray-800 hover:bg-emerald-600 rounded-lg flex items-center justify-center transition-colors"
                title="WhatsApp"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </a>
              <a
                href="mailto:Chimzlam@gmail.com"
                className="w-9 h-9 bg-gray-800 hover:bg-emerald-600 rounded-lg flex items-center justify-center transition-colors"
                title="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  onClick={() => onNavigate("groups")}
                  className="hover:text-emerald-400 transition-colors flex items-center gap-1"
                >
                  WhatsApp Groups
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate("channels")}
                  className="hover:text-emerald-400 transition-colors flex items-center gap-1"
                >
                  WhatsApp Channels
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate("telegram")}
                  className="hover:text-emerald-400 transition-colors flex items-center gap-1"
                >
                  Telegram Search
                </button>
              </li>

              <li>
                <button
                  onClick={() => onNavigate("submit")}
                  className="hover:text-emerald-400 transition-colors flex items-center gap-1"
                >
                  Add Your Group
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate("about")}
                  className="hover:text-emerald-400 transition-colors flex items-center gap-1"
                >
                  About Us
                </button>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Popular Categories</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <span className="hover:text-emerald-400 transition-colors cursor-pointer">
                  Technology
                </span>
              </li>
              <li>
                <span className="hover:text-emerald-400 transition-colors cursor-pointer">
                  Business
                </span>
              </li>
              <li>
                <span className="hover:text-emerald-400 transition-colors cursor-pointer">
                  Education
                </span>
              </li>
              <li>
                <span className="hover:text-emerald-400 transition-colors cursor-pointer">
                  Jobs & Careers
                </span>
              </li>
              <li>
                <span className="hover:text-emerald-400 transition-colors cursor-pointer">
                  Entertainment
                </span>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 mt-0.5 text-emerald-500" />
                <div>
                  <p className="text-gray-500 text-xs mb-0.5">Email</p>
                  <a
                    href="mailto:Chimzlam@gmail.com"
                    className="text-white hover:text-emerald-400 transition-colors"
                  >
                    Chimzlam@gmail.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 mt-0.5 text-emerald-500" />
                <div>
                  <p className="text-gray-500 text-xs mb-0.5">WhatsApp</p>
                  <a
                    href="https://wa.me/255784943359"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-emerald-400 transition-colors flex items-center gap-1"
                  >
                    +255 784 943 359
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 text-emerald-500" />
                <div>
                  <p className="text-gray-500 text-xs mb-0.5">Location</p>
                  <span className="text-white">Tanzania</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800 mt-10 pt-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-gray-500 text-center sm:text-left">
              {currentYear} GroupLink - WhatsApp Groups & Channels Directory. All rights reserved.
            </p>
            <p className="text-xs text-gray-500 flex items-center gap-1">
              Made with <Heart className="w-3 h-3 text-red-500 fill-current" /> in Tanzania
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 mt-4 text-xs text-gray-500">
            <span className="hover:text-white transition-colors cursor-pointer">Privacy Policy</span>
            <span className="text-gray-700">|</span>
            <span className="hover:text-white transition-colors cursor-pointer">Terms of Service</span>
            <span className="text-gray-700">|</span>
            <span className="hover:text-white transition-colors cursor-pointer">Cookie Policy</span>
            <span className="text-gray-700">|</span>
            <span className="hover:text-white transition-colors cursor-pointer">DMCA</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
