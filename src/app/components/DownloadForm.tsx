import { useState } from 'react';
import { Download, Loader2, CheckCircle, AlertCircle, Link as LinkIcon, Music, Video, Image } from 'lucide-react';
import { toast } from 'sonner';

interface MediaFormat {
  quality?: string;
  url: string;
  format?: string;
  ext?: string;
  filesize?: number;
  headers?: {
    Referer?: string;
    Origin?: string;
    UserAgent?: string;
    Cookie?: string;
    Authorization?: string;
  };
}

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000';

function downloadHref(format: MediaFormat): string {
  const referer = format.headers?.Referer;
  if (referer) {
    const params = new URLSearchParams({ url: format.url, referer, filename: `video.${format.ext || 'mp4'}` });
    return `${API_BASE}/api/proxy?${params.toString()}`;
  }
  return format.url;
}

interface DownloadResponse {
  thumbnail?: string;
  title?: string;
  webpage_url?: string;
  videos?: MediaFormat[];
  audios?: MediaFormat[];
}

export default function DownloadForm() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [downloadData, setDownloadData] = useState<DownloadResponse | null>(null);
  const [error, setError] = useState('');

  const handleDownload = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!url.trim()) {
      toast.error('Please enter a valid URL');
      return;
    }

    setLoading(true);
    setError('');
    setDownloadData(null);

    try {
      const response = await fetch(`${API_BASE}/api/download`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ url: url.trim() }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || data.message || 'Failed to process video');
      }

      setDownloadData(data);
      toast.success('Video processed successfully!');
    } catch (err: any) {
      const errorMessage = err.message || 'Failed to download video. Please check the URL and try again.';
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <form onSubmit={handleDownload} className="bg-[var(--bg-primary)] rounded-2xl shadow-2xl p-6 sm:p-8 md:p-10">
        <div className="flex items-center gap-3 mb-6">
          <Download className="w-8 h-8 text-red-600" />
          <h2 className="text-2xl md:text-3xl font-bold text-[var(--text-primary)]">Download Video</h2>
        </div>

        <div className="space-y-4">
          <div>
            <label htmlFor="video-url" className="block text-sm font-medium text-[var(--text-secondary)] mb-2">
              Enter Video URL
            </label>
            <div className="relative">
              <LinkIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--text-muted)]" />
              <input
                id="video-url"
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="Paste YouTube, Instagram, Facebook or Twitter video URL here..."
                className="w-full pl-12 pr-4 py-4 border-2 border-[var(--border-color)] bg-[var(--input-bg)] text-[var(--text-primary)] rounded-xl focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-200 transition-all"
                disabled={loading}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading || !url.trim()}
            className="w-full bg-gradient-to-r from-red-600 to-red-700 text-white py-4 rounded-xl hover:from-red-700 hover:to-red-800 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <Download className="w-5 h-5" />
                Download Video
              </>
            )}
          </button>
        </div>

        {error && (
          <div className="mt-6 p-4 bg-red-50 border-l-4 border-red-500 rounded-lg flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-red-800">Error</h3>
              <p className="text-red-700 text-sm mt-1">{error}</p>
            </div>
          </div>
        )}

        {downloadData && (
          <div className="mt-6 p-6 bg-[var(--success-bg)] border-l-4 border-green-500 rounded-lg">
            <div className="flex items-start gap-3 mb-4">
              <CheckCircle className="w-6 h-6 text-green-600 mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <h3 className="font-semibold text-green-800 text-lg">Media Ready!</h3>
                <p className="text-green-700 text-sm mt-1">Your media has been processed successfully.</p>
              </div>
            </div>

            {downloadData.thumbnail && (
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-3">
                  <Image className="w-5 h-5 text-gray-700" />
                  <h4 className="font-semibold text-gray-800">Thumbnail</h4>
                </div>
                <img
                  src={downloadData.thumbnail}
                  alt="Video thumbnail"
                  className="w-full rounded-lg shadow-md"
                />
              </div>
            )}

            {downloadData.title && (
              <p className="font-medium text-gray-800 mb-6 text-lg">{downloadData.title}</p>
            )}

            {downloadData.webpage_url && (
              <a
                href={`${API_BASE}/api/download-file?url=${encodeURIComponent(downloadData.webpage_url)}`}
                className="mb-6 flex items-center justify-center gap-2 w-full bg-gradient-to-r from-green-600 to-green-700 text-white py-3.5 rounded-xl hover:from-green-700 hover:to-green-800 transition-all shadow-md"
              >
                <Download className="w-5 h-5" />
                Download MP4 (video + audio merged)
              </a>
            )}

            {downloadData.videos && downloadData.videos.length > 0 && (
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-3">
                  <Video className="w-5 h-5 text-blue-600" />
                  <h4 className="font-semibold text-gray-800">Video Formats <span className="text-xs font-normal text-gray-500">(video only — no audio)</span></h4>
                </div>
                <div className="space-y-2">
                  {downloadData.videos.map((format, index) => (
                    <a
                      key={index}
                      href={downloadHref(format)}
                      download
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between w-full bg-blue-50 hover:bg-blue-100 border border-blue-200 text-gray-800 py-3 px-4 rounded-lg transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-100 rounded-lg group-hover:bg-blue-200 transition-colors">
                          <Download className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <div className="font-medium">
                            {format.quality || `Video ${index + 1}`}
                          </div>
                          {format.ext && (
                            <div className="text-xs text-gray-600">
                              {format.ext.toUpperCase()}
                              {format.filesize && ` • ${(format.filesize / 1024 / 1024).toFixed(2)} MB`}
                            </div>
                          )}
                        </div>
                      </div>
                      <Download className="w-5 h-5 text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  ))}
                </div>
              </div>
            )}

            {downloadData.audios && downloadData.audios.length > 0 && (
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Music className="w-5 h-5 text-purple-600" />
                  <h4 className="font-semibold text-gray-800">Audio Formats</h4>
                </div>
                <div className="space-y-2">
                  {downloadData.audios.map((format, index) => (
                    <a
                      key={index}
                      href={downloadHref(format)}
                      download
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between w-full bg-purple-50 hover:bg-purple-100 border border-purple-200 text-gray-800 py-3 px-4 rounded-lg transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-purple-100 rounded-lg group-hover:bg-purple-200 transition-colors">
                          <Download className="w-5 h-5 text-purple-600" />
                        </div>
                        <div>
                          <div className="font-medium">
                            {format.quality || `Audio ${index + 1}`}
                          </div>
                          {format.ext && (
                            <div className="text-xs text-gray-600">
                              {format.ext.toUpperCase()}
                              {format.filesize && ` • ${(format.filesize / 1024 / 1024).toFixed(2)} MB`}
                            </div>
                          )}
                        </div>
                      </div>
                      <Download className="w-5 h-5 text-purple-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </form>

      <div className="mt-8 text-center text-sm text-[var(--text-secondary)]">
        <p>Supported platforms: YouTube, Instagram, Facebook, Twitter</p>
      </div>
    </div>
  );
}
