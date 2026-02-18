import { useState } from 'react';
import { ScoreRing } from './ScoreRing';
import { ClaimCard } from './ClaimCard';
import { Check, AlertTriangle, Globe, FileText, BarChart3, Languages } from 'lucide-react';

interface AnalysisCardProps {
  mode: 'hero' | 'claims' | 'sources' | 'publisher' | 'tone' | 'multilingual';
  className?: string;
}

const images = {
  hero: '/hero-image.jpg',
  claims: '/claims-image.jpg',
  sources: '/sources-image.jpg',
  publisher: '/publisher-image.jpg',
  tone: '/tone-image.jpg',
  multilingual: '/multilingual-image.jpg',
};

const claims = [
  {
    id: '1',
    text: 'Climate summit delegates reached a draft agreement on emission reductions by 2030.',
    status: 'confirmed' as const,
    sources: [
      { name: 'Reuters', snippet: 'Draft agreement proposes 45% emission cut by 2030, pending final approval.' },
      { name: 'BBC News', snippet: 'Delegates confirmed preliminary consensus on emission targets.' },
    ],
  },
  {
    id: '2',
    text: 'Developing nations will receive $100 billion annually in climate financing.',
    status: 'partially-supported' as const,
    sources: [
      { name: 'The Guardian', snippet: 'Funding mechanism agreed in principle, specific amounts still under negotiation.' },
      { name: 'AP News', snippet: 'Annual financing targets mentioned but not formally committed.' },
    ],
  },
  {
    id: '3',
    text: 'All G20 nations have committed to net-zero targets by 2050.',
    status: 'unverified' as const,
    sources: [
      { name: 'Climate Action Tracker', snippet: 'Some G20 members have not formally submitted updated NDCs.' },
    ],
  },
];

const publisherData = {
  name: 'Global News Network',
  trustIndex: 82,
  transparency: 'High',
  leaning: 'Centrist',
  summary: 'Established outlet with strong editorial standards. Occasionally mixes opinion pieces with news content.',
};

const toneData = {
  intensity: 'Medium' as const,
  phrases: ['groundbreaking agreement', 'historic moment', 'unprecedented cooperation'],
  explanation: 'Emotionally amplified language detected in 3 phrases.',
};

const multilingualData = {
  languages: [
    { name: 'English', status: 'checked' as const },
    { name: 'French', status: 'checked' as const },
    { name: 'Arabic', status: 'checked' as const },
    { name: 'German', status: 'limited' as const },
    { name: 'Spanish', status: 'checked' as const },
  ],
  confirmations: 5,
  contradictions: 0,
};

export function AnalysisCard({ mode, className = '' }: AnalysisCardProps) {
  const [activeClaim] = useState<string | null>(null);

  const renderHeroOverlay = () => (
    <div className="p-5">
      <h3 className="font-display text-lg font-medium text-ink mb-2 leading-tight">
        Article Analysis Complete
      </h3>
      <div className="flex items-center gap-3 text-micro text-text-secondary mb-4">
        <span>• 8 min read</span>
        <span>• 12 claims analyzed</span>
      </div>
      <div className="flex items-center gap-4">
        <ScoreRing score={78} size={70} strokeWidth={5} />
        <div>
          <p className="text-xs text-text-secondary mb-0.5">Credibility score</p>
          <p className="text-sm font-medium text-ink">Moderate Verification</p>
        </div>
      </div>
      <button className="mt-4 text-sm text-cobalt font-medium hover:underline">
        Read analysis
      </button>
    </div>
  );

  const renderClaimsOverlay = () => (
    <div className="p-4 max-h-full overflow-auto">
      <div className="flex items-center gap-2 mb-4">
        <FileText className="w-4 h-4 text-cobalt" />
        <h3 className="font-display text-base font-medium text-ink">Key Claims</h3>
      </div>
      <div className="space-y-3">
        {claims.map((claim) => (
          <ClaimCard 
            key={claim.id} 
            claim={claim} 
            defaultExpanded={activeClaim === claim.id}
          />
        ))}
      </div>
    </div>
  );

  const renderSourcesOverlay = () => (
    <div className="p-4 max-h-full overflow-auto">
      <div className="flex items-center gap-2 mb-4">
        <Globe className="w-4 h-4 text-cobalt" />
        <h3 className="font-display text-base font-medium text-ink">Source Check</h3>
      </div>
      <div className="space-y-3">
        <div className="bg-green-50 border border-green-200 rounded-lg p-3">
          <div className="flex items-center gap-2 mb-2">
            <Check className="w-4 h-4 text-green-600" />
            <span className="text-sm font-medium text-green-800">Corroborated</span>
          </div>
          <p className="text-xs text-green-700">
            Found in 4 independent sources including Reuters, BBC, and AP News.
          </p>
        </div>
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="w-4 h-4 text-amber-600" />
            <span className="text-sm font-medium text-amber-800">Partial Match</span>
          </div>
          <p className="text-xs text-amber-700">
            Some details vary across sources. Recommended to verify specific figures.
          </p>
        </div>
        <div className="border border-gray-200 rounded-lg p-3">
          <p className="text-micro text-text-secondary mb-2">Primary Sources</p>
          <div className="space-y-2">
            {['Reuters', 'BBC News', 'Associated Press', 'The Guardian'].map((source) => (
              <div key={source} className="flex items-center justify-between text-sm">
                <span className="text-ink">{source}</span>
                <Check className="w-3.5 h-3.5 text-green-600" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderPublisherOverlay = () => (
    <div className="p-4">
      <div className="flex items-center gap-2 mb-4">
        <BarChart3 className="w-4 h-4 text-cobalt" />
        <h3 className="font-display text-base font-medium text-ink">Publisher Analysis</h3>
      </div>
      <div className="text-center mb-4">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-cobalt/10 mb-2">
          <span className="font-display text-2xl font-medium text-cobalt">
            {publisherData.trustIndex}
          </span>
        </div>
        <p className="text-micro text-text-secondary">Publisher Trust Index</p>
      </div>
      <div className="space-y-3">
        <div className="flex items-center justify-between py-2 border-b border-gray-100">
          <span className="text-sm text-text-secondary">Transparency</span>
          <span className="text-sm font-medium text-green-600">{publisherData.transparency}</span>
        </div>
        <div className="flex items-center justify-between py-2 border-b border-gray-100">
          <span className="text-sm text-text-secondary">Editorial Leaning</span>
          <span className="text-sm font-medium text-ink">{publisherData.leaning}</span>
        </div>
        <div className="bg-gray-50 rounded-lg p-3 mt-3">
          <p className="text-xs text-text-secondary leading-relaxed">
            {publisherData.summary}
          </p>
        </div>
      </div>
    </div>
  );

  const renderToneOverlay = () => (
    <div className="p-4">
      <div className="flex items-center gap-2 mb-4">
        <AlertTriangle className="w-4 h-4 text-cobalt" />
        <h3 className="font-display text-base font-medium text-ink">Language & Tone</h3>
      </div>
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-text-secondary">Bias Intensity</span>
          <span className="text-sm font-medium text-amber-600">{toneData.intensity}</span>
        </div>
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <div className="h-full w-1/2 bg-amber-500 rounded-full" />
        </div>
      </div>
      <div className="mb-4">
        <p className="text-micro text-text-secondary mb-2">Highlighted Phrases</p>
        <div className="flex flex-wrap gap-2">
          {toneData.phrases.map((phrase, index) => (
            <span 
              key={index}
              className="inline-block px-2.5 py-1 bg-amber-100 text-amber-800 text-xs rounded-full"
            >
              {phrase}
            </span>
          ))}
        </div>
      </div>
      <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
        <p className="text-xs text-amber-800">
          {toneData.explanation}
        </p>
      </div>
    </div>
  );

  const renderMultilingualOverlay = () => (
    <div className="p-4">
      <div className="flex items-center gap-2 mb-4">
        <Languages className="w-4 h-4 text-cobalt" />
        <h3 className="font-display text-base font-medium text-ink">Multilingual Verification</h3>
      </div>
      <div className="mb-4">
        <p className="text-micro text-text-secondary mb-2">Languages Checked</p>
        <div className="space-y-1.5">
          {multilingualData.languages.map((lang) => (
            <div key={lang.name} className="flex items-center gap-2">
              {lang.status === 'checked' ? (
                <Check className="w-4 h-4 text-green-600" />
              ) : (
                <AlertTriangle className="w-4 h-4 text-amber-500" />
              )}
              <span className={`text-sm ${lang.status === 'checked' ? 'text-ink' : 'text-amber-700'}`}>
                {lang.name}
              </span>
              {lang.status === 'limited' && (
                <span className="text-xs text-amber-600">(limited coverage)</span>
              )}
            </div>
          ))}
        </div>
      </div>
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-sm">
          <Globe className="w-4 h-4 text-cobalt" />
          <span className="text-ink">
            <strong>{multilingualData.confirmations}</strong> international confirmations
          </span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Check className="w-4 h-4 text-green-600" />
          <span className="text-ink">No major contradictions detected</span>
        </div>
      </div>
    </div>
  );

  const renderOverlay = () => {
    switch (mode) {
      case 'hero':
        return renderHeroOverlay();
      case 'claims':
        return renderClaimsOverlay();
      case 'sources':
        return renderSourcesOverlay();
      case 'publisher':
        return renderPublisherOverlay();
      case 'tone':
        return renderToneOverlay();
      case 'multilingual':
        return renderMultilingualOverlay();
      default:
        return renderHeroOverlay();
    }
  };

  return (
    <div 
      className={`bg-white rounded-2xl overflow-hidden card-shadow will-change-transform transition-transform duration-500 hover:scale-[1.02] ${className}`}
      style={{ width: '100%', height: '100%' }}
    >
      <div className="relative h-[55%] overflow-hidden">
        <img 
          src={images[mode]} 
          alt={`${mode} illustration`}
          className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
      </div>
      <div className="h-[45%] overflow-auto">
        {renderOverlay()}
      </div>
    </div>
  );
}
