import { Video, Zap, Shield, Smartphone } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: Video,
      title: 'Multiple Platforms',
      description: 'Download videos from YouTube, Instagram, Facebook, and Twitter',
    },
    {
      icon: Zap,
      title: 'Fast & Easy',
      description: 'Just paste the URL and click download. No registration required',
    },
    {
      icon: Shield,
      title: 'Safe & Secure',
      description: 'Your privacy is our priority. We don\'t store your downloads',
    },
    {
      icon: Smartphone,
      title: 'Fully Responsive',
      description: 'Works perfectly on desktop, tablet, and mobile devices',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h2 className="text-3xl md:text-4xl font-bold text-center text-[var(--text-primary)] mb-12">
        Why Choose Our Downloader?
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <div
              key={index}
              className="bg-[var(--bg-primary)] p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 text-center"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-4">
                <Icon className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-2">{feature.title}</h3>
              <p className="text-[var(--text-secondary)]">{feature.description}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
