import { Toaster } from 'sonner';
import { ThemeProvider } from './components/ThemeContext';
import Header from './components/Header';
import DownloadForm from './components/DownloadForm';
import Features from './components/Features';
import Footer from './components/Footer';

export default function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen flex flex-col bg-[var(--bg-gradient)]">
        <Toaster position="top-right" richColors />
        <Header />

        <main className="flex-1 py-12 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--text-primary)] mb-4">
                Download Videos Instantly
              </h1>
              <p className="text-lg md:text-xl text-[var(--text-secondary)] max-w-2xl mx-auto">
                Free online video downloader for YouTube, Instagram, Facebook, and Twitter
              </p>
            </div>

            <DownloadForm />
            <Features />
          </div>
        </main>

        <Footer />
      </div>
    </ThemeProvider>
  );
}