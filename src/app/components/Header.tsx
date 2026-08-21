import { useState } from 'react';
import { Menu, X, Download, Info, Settings, HelpCircle, ChevronDown } from 'lucide-react';
import SettingsModal from './SettingsModal';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const toggleSubmenu = (menu: string) => {
    setActiveSubmenu(activeSubmenu === menu ? null : menu);
  };

  return (
    <header className="bg-gradient-to-r from-red-600 to-red-700 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-3">
            <Download className="w-8 h-8" />
            <h1 className="text-2xl font-bold">Video Downloader</h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <div className="relative group">
              <button className="flex items-center gap-1 hover:text-red-200 transition-colors py-2">
                <Download className="w-4 h-4" />
                Download
                <ChevronDown className="w-4 h-4" />
              </button>
              <div className="absolute left-0 mt-2 w-48 bg-white text-gray-800 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <a href="#youtube" className="block px-4 py-3 hover:bg-red-50 rounded-t-lg transition-colors">YouTube Video</a>
                <a href="#instagram" className="block px-4 py-3 hover:bg-red-50 transition-colors">Instagram Reels</a>
                <a href="#facebook" className="block px-4 py-3 hover:bg-red-50 transition-colors">Facebook Video</a>
                <a href="#twitter" className="block px-4 py-3 hover:bg-red-50 rounded-b-lg transition-colors">Twitter Video</a>
              </div>
            </div>

            <div className="relative group">
              <button className="flex items-center gap-1 hover:text-red-200 transition-colors py-2">
                <Info className="w-4 h-4" />
                About
                <ChevronDown className="w-4 h-4" />
              </button>
              <div className="absolute left-0 mt-2 w-48 bg-white text-gray-800 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <a href="#how-it-works" className="block px-4 py-3 hover:bg-red-50 rounded-t-lg transition-colors">How It Works</a>
                <a href="#features" className="block px-4 py-3 hover:bg-red-50 transition-colors">Features</a>
                <a href="#privacy" className="block px-4 py-3 hover:bg-red-50 rounded-b-lg transition-colors">Privacy Policy</a>
              </div>
            </div>

            <a href="#help" className="flex items-center gap-1 hover:text-red-200 transition-colors">
              <HelpCircle className="w-4 h-4" />
              Help
            </a>

            <button
              onClick={() => setIsSettingsOpen(true)}
              className="flex items-center gap-1 hover:text-red-200 transition-colors"
            >
              <Settings className="w-4 h-4" />
              Settings
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-red-700 transition-colors"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 border-t border-red-500">
            <div className="space-y-2">
              <div>
                <button
                  onClick={() => toggleSubmenu('download')}
                  className="w-full flex items-center justify-between px-4 py-3 hover:bg-red-700 rounded-lg transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <Download className="w-4 h-4" />
                    Download
                  </span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${activeSubmenu === 'download' ? 'rotate-180' : ''}`} />
                </button>
                {activeSubmenu === 'download' && (
                  <div className="ml-6 mt-2 space-y-1">
                    <a href="#youtube" className="block px-4 py-2 hover:bg-red-700 rounded-lg transition-colors">YouTube Video</a>
                    <a href="#instagram" className="block px-4 py-2 hover:bg-red-700 rounded-lg transition-colors">Instagram Reels</a>
                    <a href="#facebook" className="block px-4 py-2 hover:bg-red-700 rounded-lg transition-colors">Facebook Video</a>
                    <a href="#twitter" className="block px-4 py-2 hover:bg-red-700 rounded-lg transition-colors">Twitter Video</a>
                  </div>
                )}
              </div>

              <div>
                <button
                  onClick={() => toggleSubmenu('about')}
                  className="w-full flex items-center justify-between px-4 py-3 hover:bg-red-700 rounded-lg transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <Info className="w-4 h-4" />
                    About
                  </span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${activeSubmenu === 'about' ? 'rotate-180' : ''}`} />
                </button>
                {activeSubmenu === 'about' && (
                  <div className="ml-6 mt-2 space-y-1">
                    <a href="#how-it-works" className="block px-4 py-2 hover:bg-red-700 rounded-lg transition-colors">How It Works</a>
                    <a href="#features" className="block px-4 py-2 hover:bg-red-700 rounded-lg transition-colors">Features</a>
                    <a href="#privacy" className="block px-4 py-2 hover:bg-red-700 rounded-lg transition-colors">Privacy Policy</a>
                  </div>
                )}
              </div>

              <a href="#help" className="flex items-center gap-2 px-4 py-3 hover:bg-red-700 rounded-lg transition-colors">
                <HelpCircle className="w-4 h-4" />
                Help
              </a>

              <button
                onClick={() => setIsSettingsOpen(true)}
                className="flex items-center gap-2 px-4 py-3 hover:bg-red-700 rounded-lg transition-colors w-full"
              >
                <Settings className="w-4 h-4" />
                Settings
              </button>
            </div>
          </nav>
        )}
      </div>

      <SettingsModal isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
    </header>
  );
}
