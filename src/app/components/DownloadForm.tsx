import { useState } from 'react';
import { Download, Loader2, CheckCircle, AlertCircle, Link as LinkIcon, Music, Video, Image } from 'lucide-react';
import { toast } from 'sonner';

interface MediaFormat {
  id?: string;
  quality?: string;
  url: string;
  format?: string;
  ext?: string;
  filesize?: number;
  has_audio?: boolean;
  headers?: {
    Referer?: string;
    Origin?: string;
    UserAgent?: string;
    Cookie?: string;
    Authorization?: string;
  };
}

const API_BASE = import.meta.env.VITE_API_URL || 'https://downloadapiv1.onrender.com';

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
  duration?: number;
  videos?: MediaFormat[];
  audios?: MediaFormat[];
}

export default function DownloadForm() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [downloadData, setDownloadData] = useState<DownloadResponse | null>(null);
  const [error, setError] = useState('');
  const [trimStart, setTrimStart] = useState('');
  const [trimEnd, setTrimEnd] = useState('');
  const [preview, setPreview] = useState<{ src: string; name: string; downloadUrl: string; hasAudio?: boolean | null } | null>(null);
  const [preparing, setPreparing] = useState(false);

  const trimParams = (): URLSearchParams => {
    const params = new URLSearchParams();
    if (trimStart.trim()) params.set('start', trimStart.trim());
    if (trimEnd.trim()) params.set('end', trimEnd.trim());
    return params;
  };

  const formatParams = (format?: MediaFormat): URLSearchParams => {
    const params = new URLSearchParams();
    if (downloadData?.webpage_url) params.set('url', downloadData.webpage_url);
    if (format?.id) {
      params.set('format_id', format.id);
      params.set('ext', format.ext || 'mp4');
      params.set('has_audio', format.has_audio ? '1' : '0');
    }
    trimParams().forEach((value, key) => params.set(key, value));
    return params;
  };

  const videoDownloadHref = (format: MediaFormat): string => {
    const pageUrl = downloadData?.webpage_url;
    if (!pageUrl || !format.id) {
      return downloadHref(format);
    }
    return `${API_BASE}/api/download-file?${formatParams(format).toString()}`;
  };

  const prepareMedia = async (params: URLSearchParams) => {
    setPreparing(true);
    toast.info('Preparing video — download, merge and trim ho raha hai, thoda wait karo...');
    try {
      const response = await fetch(`${API_BASE}/api/prepare?${params.toString()}`);
      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Failed to prepare video');
      }
      setPreview({
        src: `${API_BASE}${data.preview_url}`,
        name: data.name || 'video',
        downloadUrl: `${API_BASE}/api/download-file?${params.toString()}`,
        hasAudio: data.has_audio,
      });
      if (data.has_audio === false) {
        toast.warning('Preview ready — lekin is video me audio track nahi mili (source me hi audio nahi hai)');
      } else {
        toast.success('Preview ready — neeche video check karo, phir save karo');
      }
    } catch (err: any) {
      toast.error(err.message || 'Failed to prepare video');
    } finally {
      setPreparing(false);
    }
  };

  const handleVideoClick = (e: React.MouseEvent, format: MediaFormat) => {
    const pageUrl = downloadData?.webpage_url;
    if (!pageUrl || !format.id) return;
    e.preventDefault();
    if (preparing) return;
    prepareMedia(formatParams(format));
  };

  const handleDownload = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!url.trim()) {
      toast.error('Please enter a valid URL');
      return;
    }

    setLoading(true);
    setError('');
    setDownloadData(null);
    setTrimStart('');
    setTrimEnd('');
    setPreview(null);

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
              <>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Trim video (optional)
                    {downloadData.duration ? ` — duration ${Math.floor(downloadData.duration / 60)}:${String(Math.floor(downloadData.duration % 60)).padStart(2, '0')}` : ''}
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={trimStart}
                      onChange={(e) => { setTrimStart(e.target.value); setPreview(null); }}
                      placeholder="Start (e.g. 0:30 or 90)"
                      className="w-full px-3 py-2.5 border-2 border-[var(--border-color)] bg-[var(--input-bg)] text-[var(--text-primary)] rounded-lg focus:border-red-500 focus:outline-none text-sm"
                    />
                    <input
                      type="text"
                      value={trimEnd}
                      onChange={(e) => { setTrimEnd(e.target.value); setPreview(null); }}
                      placeholder="End (e.g. 1:30 or 120)"
                      className="w-full px-3 py-2.5 border-2 border-[var(--border-color)] bg-[var(--input-bg)] text-[var(--text-primary)] rounded-lg focus:border-red-500 focus:outline-none text-sm"
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-1.5">Seconds ya mm:ss format. Khali chhodo to full video milega.</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (preparing || !downloadData.webpage_url) return;
                    prepareMedia(formatParams());
                  }}
                  disabled={preparing}
                  className="mb-6 flex items-center justify-center gap-2 w-full bg-gradient-to-r from-green-600 to-green-700 text-white py-3.5 rounded-xl hover:from-green-700 hover:to-green-800 disabled:opacity-60 transition-all shadow-md"
                >
                  {preparing ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <Download className="w-5 h-5" />
                  )}
                  {preparing ? 'Preparing...' : `Preview MP4 (best quality${trimStart.trim() || trimEnd.trim() ? ', trimmed' : ''})`}
                </button>
              </>
            )}

            {preview && (
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-3">
                  <Video className="w-5 h-5 text-green-600" />
                  <h4 className="font-semibold text-gray-800">Preview — {preview.name}</h4>
                </div>
                <video
                  key={preview.src}
                  src={preview.src}
                  controls
                  autoPlay
                  playsInline
                  className="w-full rounded-lg shadow-md bg-black"
                />
                {preview.hasAudio === false && (
                  <p className="text-sm text-amber-600 mt-2">
                    Warning: is video me audio nahi hai — source video me audio track available nahi tha.
                  </p>
                )}
                <a
                  href={preview.downloadUrl}
                  download={preview.name}
                  className="mt-3 flex items-center justify-center gap-2 w-full bg-gradient-to-r from-green-600 to-green-700 text-white py-3 rounded-xl hover:from-green-700 hover:to-green-800 transition-all shadow-md"
                >
                  <Download className="w-5 h-5" />
                  Save video
                </a>
              </div>
            )}

            {downloadData.videos && downloadData.videos.length > 0 && (
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-3">
                  <Video className="w-5 h-5 text-blue-600" />
                  <h4 className="font-semibold text-gray-800">Video Formats <span className="text-xs font-normal text-gray-500">(video + audio merged)</span></h4>
                </div>
                <div className="space-y-2">
                  {downloadData.videos.map((format, index) => (
                    <a
                      key={index}
                      href={videoDownloadHref(format)}
                      onClick={(e) => handleVideoClick(e, format)}
                      download
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center justify-between w-full bg-blue-50 hover:bg-blue-100 border border-blue-200 text-gray-800 py-3 px-4 rounded-lg transition-colors group ${preparing ? 'opacity-60 pointer-events-none' : ''}`}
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
