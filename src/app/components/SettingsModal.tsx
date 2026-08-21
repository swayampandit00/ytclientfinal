import { X, Sun, Moon, Palette } from 'lucide-react';
import { useTheme } from './ThemeContext';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SettingsModal({ isOpen, onClose }: SettingsModalProps) {
  const { theme, setTheme } = useTheme();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-[var(--bg-primary)] rounded-2xl shadow-2xl max-w-md w-full">
        <div className="flex items-center justify-between p-6 border-b border-[var(--border-color)]">
          <h2 className="text-2xl font-bold text-[var(--text-primary)]">Settings</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-[var(--bg-hover)] rounded-lg transition-colors"
          >
            <X className="w-6 h-6 text-[var(--text-primary)]" />
          </button>
        </div>

        <div className="p-6">
          <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-4">Theme</h3>
          <div className="space-y-3">
            <button
              onClick={() => setTheme('light')}
              className={`w-full flex items-center gap-3 p-4 rounded-xl border-2 transition-all ${
                theme === 'light'
                  ? 'border-red-500 bg-red-50'
                  : 'border-[var(--border-color)] bg-[var(--bg-secondary)] hover:border-red-300'
              }`}
            >
              <div className={`p-2 rounded-lg ${theme === 'light' ? 'bg-red-100' : 'bg-[var(--bg-hover)]'}`}>
                <Sun className={`w-6 h-6 ${theme === 'light' ? 'text-red-600' : 'text-[var(--text-secondary)]'}`} />
              </div>
              <div className="flex-1 text-left">
                <div className={`font-semibold ${theme === 'light' ? 'text-red-600' : 'text-[var(--text-primary)]'}`}>
                  Light Mode
                </div>
                <div className="text-sm text-[var(--text-secondary)]">Default light theme</div>
              </div>
              {theme === 'light' && (
                <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
              )}
            </button>

            <button
              onClick={() => setTheme('dark')}
              className={`w-full flex items-center gap-3 p-4 rounded-xl border-2 transition-all ${
                theme === 'dark'
                  ? 'border-red-500 bg-red-50/10'
                  : 'border-[var(--border-color)] bg-[var(--bg-secondary)] hover:border-red-300'
              }`}
            >
              <div className={`p-2 rounded-lg ${theme === 'dark' ? 'bg-red-100/10' : 'bg-[var(--bg-hover)]'}`}>
                <Moon className={`w-6 h-6 ${theme === 'dark' ? 'text-red-400' : 'text-[var(--text-secondary)]'}`} />
              </div>
              <div className="flex-1 text-left">
                <div className={`font-semibold ${theme === 'dark' ? 'text-red-400' : 'text-[var(--text-primary)]'}`}>
                  Dark Mode
                </div>
                <div className="text-sm text-[var(--text-secondary)]">Easy on the eyes</div>
              </div>
              {theme === 'dark' && (
                <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
              )}
            </button>

            <button
              onClick={() => setTheme('white')}
              className={`w-full flex items-center gap-3 p-4 rounded-xl border-2 transition-all ${
                theme === 'white'
                  ? 'border-red-500 bg-red-50'
                  : 'border-[var(--border-color)] bg-[var(--bg-secondary)] hover:border-red-300'
              }`}
            >
              <div className={`p-2 rounded-lg ${theme === 'white' ? 'bg-red-100' : 'bg-[var(--bg-hover)]'}`}>
                <Palette className={`w-6 h-6 ${theme === 'white' ? 'text-red-600' : 'text-[var(--text-secondary)]'}`} />
              </div>
              <div className="flex-1 text-left">
                <div className={`font-semibold ${theme === 'white' ? 'text-red-600' : 'text-[var(--text-primary)]'}`}>
                  White Mode
                </div>
                <div className="text-sm text-[var(--text-secondary)]">Pure white background</div>
              </div>
              {theme === 'white' && (
                <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
