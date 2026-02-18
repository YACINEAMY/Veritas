import { useState, useEffect } from 'react';
import { 
  X, ChevronDown, ChevronUp, CheckCircle2, AlertCircle, 
  HelpCircle, XCircle, Globe, BarChart3, FileText, 
  AlertTriangle, Languages, ExternalLink, Shield, TrendingUp
} from 'lucide-react';
import { ScoreRing } from './ScoreRing';

interface ExtensionPanelProps {
  isOpen: boolean;
  onClose: () => void;
  articleData: {
    title: string;
    publisher: string;
    publisherScore: number;
    overallScore: number;
    confidenceLevel: string;
    claims: Claim[];
    sources: Source[];
    toneAnalysis: ToneAnalysis;
    multilingual: MultilingualData;
  };
}

interface Claim {
  id: string;
  text: string;
  status: 'confirmed' | 'partially-supported' | 'unverified' | 'contradicted';
  sources: { name: string; url: string; snippet: string }[];
}

interface Source {
  name: string;
  url: string;
  status: 'corroborated' | 'partial' | 'unverified';
}

interface ToneAnalysis {
  intensity: 'Low' | 'Medium' | 'High';
  phrases: string[];
  explanation: string;
}

interface MultilingualData {
  languages: { name: string; status: 'checked' | 'limited' | 'unavailable' }[];
  confirmations: number;
  contradictions: number;
}

const statusConfig = {
  confirmed: {
    label: 'Confirmed',
    icon: CheckCircle2,
    color: 'text-green-600',
    bgColor: 'bg-green-50',
    borderColor: 'border-green-200',
  },
  'partially-supported': {
    label: 'Partially Supported',
    icon: AlertCircle,
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200',
  },
  unverified: {
    label: 'Unverified',
    icon: HelpCircle,
    color: 'text-amber-600',
    bgColor: 'bg-amber-50',
    borderColor: 'border-amber-200',
  },
  contradicted: {
    label: 'Contradicted',
    icon: XCircle,
    color: 'text-red-600',
    bgColor: 'bg-red-50',
    borderColor: 'border-red-200',
  },
};

export function ExtensionPanel({ isOpen, onClose, articleData }: ExtensionPanelProps) {
  const [activeSection, setActiveSection] = useState<string>('overview');
  const [expandedClaims, setExpandedClaims] = useState<string[]>([]);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => setIsVisible(true), 50);
    } else {
      setIsVisible(false);
    }
  }, [isOpen]);

  const toggleClaim = (claimId: string) => {
    setExpandedClaims(prev => 
      prev.includes(claimId) 
        ? prev.filter(id => id !== claimId)
        : [...prev, claimId]
    );
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(sectionId);
    }
  };

  if (!isOpen) return null;

  return (
    <div 
      className={`fixed right-0 top-0 h-full w-[400px] max-w-full bg-white shadow-2xl z-[9999] transform transition-transform duration-500 ease-out ${
        isVisible ? 'translate-x-0' : 'translate-x-full'
      }`}
    >
      {/* Header */}
      <div className="sticky top-0 bg-white border-b border-gray-200 z-10">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-cobalt" />
            <span className="font-display font-medium text-ink">Veritas Analysis</span>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-text-secondary" />
          </button>
        </div>
        
        {/* Score Overview */}
        <div className="px-4 pb-4">
          <div className="flex items-center gap-4">
            <ScoreRing score={articleData.overallScore} size={70} strokeWidth={5} />
            <div>
              <p className="text-xs text-text-secondary">Credibility Score</p>
              <p className="text-sm font-medium text-ink">{articleData.confidenceLevel}</p>
            </div>
          </div>
        </div>
        
        {/* Navigation Tabs */}
        <div className="flex border-b border-gray-200 overflow-x-auto">
          {[
            { id: 'overview', label: 'Overview', icon: Shield },
            { id: 'claims', label: 'Claims', icon: FileText },
            { id: 'sources', label: 'Sources', icon: Globe },
            { id: 'publisher', label: 'Publisher', icon: BarChart3 },
            { id: 'tone', label: 'Tone', icon: AlertTriangle },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => scrollToSection(tab.id)}
              className={`flex items-center gap-1.5 px-3 py-2 text-xs font-medium whitespace-nowrap border-b-2 transition-colors ${
                activeSection === tab.id 
                  ? 'border-cobalt text-cobalt' 
                  : 'border-transparent text-text-secondary hover:text-ink'
              }`}
            >
              <tab.icon className="w-3.5 h-3.5" />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="h-[calc(100%-180px)] overflow-y-auto">
        {/* Overview Section */}
        <div id="overview" className="p-4 border-b border-gray-100">
          <h3 className="font-display font-medium text-ink mb-2">{articleData.title}</h3>
          <p className="text-xs text-text-secondary mb-4">Published by {articleData.publisher}</p>
          
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-gray-50 rounded-lg p-3">
              <p className="text-xs text-text-secondary mb-1">Claims Analyzed</p>
              <p className="text-lg font-medium text-ink">{articleData.claims.length}</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-3">
              <p className="text-xs text-text-secondary mb-1">Sources Checked</p>
              <p className="text-lg font-medium text-ink">{articleData.sources.length}</p>
            </div>
          </div>
          
          <div className="mt-4 p-3 bg-cobalt/5 rounded-lg border border-cobalt/10">
            <p className="text-xs text-cobalt leading-relaxed">
              <strong>Quick Summary:</strong> This article contains a mix of verified and partially supported claims. 
              Key claims about emission targets are confirmed by multiple sources.
            </p>
          </div>
        </div>

        {/* Claims Section */}
        <div id="claims" className="p-4 border-b border-gray-100">
          <div className="flex items-center gap-2 mb-4">
            <FileText className="w-4 h-4 text-cobalt" />
            <h3 className="font-display font-medium text-ink">Key Claims</h3>
          </div>
          
          <div className="space-y-3">
            {articleData.claims.map((claim) => {
              const config = statusConfig[claim.status];
              const StatusIcon = config.icon;
              const isExpanded = expandedClaims.includes(claim.id);
              
              return (
                <div key={claim.id} className="border border-gray-200 rounded-xl overflow-hidden">
                  <div className="p-3">
                    <p className="text-sm text-ink leading-relaxed mb-2">"{claim.text}"</p>
                    <div className="flex items-center justify-between">
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${config.bgColor} ${config.color}`}>
                        <StatusIcon className="w-3 h-3" />
                        {config.label}
                      </span>
                      <button
                        onClick={() => toggleClaim(claim.id)}
                        className="flex items-center gap-1 text-xs text-cobalt hover:text-cobalt/80"
                      >
                        {isExpanded ? 'Hide' : 'View'} Sources
                        {isExpanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                      </button>
                    </div>
                  </div>
                  
                  {isExpanded && (
                    <div className="border-t border-gray-100 bg-gray-50/50 p-3">
                      <p className="text-micro text-text-secondary mb-2">SOURCE COMPARISON</p>
                      <div className="space-y-2">
                        {claim.sources.map((source, idx) => (
                          <a
                            key={idx}
                            href={source.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block bg-white border border-gray-200 rounded-lg p-2.5 hover:border-cobalt/30 transition-colors group"
                          >
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-xs font-medium text-ink">{source.name}</span>
                              <ExternalLink className="w-3 h-3 text-text-secondary group-hover:text-cobalt" />
                            </div>
                            <p className="text-xs text-text-secondary leading-relaxed">{source.snippet}</p>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Sources Section */}
        <div id="sources" className="p-4 border-b border-gray-100">
          <div className="flex items-center gap-2 mb-4">
            <Globe className="w-4 h-4 text-cobalt" />
            <h3 className="font-display font-medium text-ink">Source Verification</h3>
          </div>
          
          <div className="space-y-3">
            <div className="bg-green-50 border border-green-200 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-1">
                <CheckCircle2 className="w-4 h-4 text-green-600" />
                <span className="text-sm font-medium text-green-800">Corroborated</span>
              </div>
              <p className="text-xs text-green-700">
                Found in {articleData.sources.filter(s => s.status === 'corroborated').length} independent sources
              </p>
            </div>
            
            <div className="border border-gray-200 rounded-lg p-3">
              <p className="text-micro text-text-secondary mb-2">PRIMARY SOURCES</p>
              <div className="space-y-2">
                {articleData.sources.map((source, idx) => (
                  <a
                    key={idx}
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between py-1.5 group"
                  >
                    <span className="text-sm text-ink group-hover:text-cobalt transition-colors">{source.name}</span>
                    <div className="flex items-center gap-2">
                      {source.status === 'corroborated' && <CheckCircle2 className="w-4 h-4 text-green-600" />}
                      <ExternalLink className="w-3 h-3 text-text-secondary" />
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Publisher Section */}
        <div id="publisher" className="p-4 border-b border-gray-100">
          <div className="flex items-center gap-2 mb-4">
            <BarChart3 className="w-4 h-4 text-cobalt" />
            <h3 className="font-display font-medium text-ink">Publisher Analysis</h3>
          </div>
          
          <div className="text-center mb-4">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-cobalt/10 mb-2">
              <span className="font-display text-2xl font-medium text-cobalt">
                {articleData.publisherScore}
              </span>
            </div>
            <p className="text-micro text-text-secondary">Publisher Trust Index</p>
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center justify-between py-2 border-b border-gray-100">
              <span className="text-sm text-text-secondary">Transparency</span>
              <span className="text-sm font-medium text-green-600">High</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-gray-100">
              <span className="text-sm text-text-secondary">Editorial Leaning</span>
              <span className="text-sm font-medium text-ink">Centrist</span>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-sm text-text-secondary">Fact-Check History</span>
              <span className="text-sm font-medium text-green-600">Strong</span>
            </div>
          </div>
        </div>

        {/* Tone Section */}
        <div id="tone" className="p-4 border-b border-gray-100">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="w-4 h-4 text-cobalt" />
            <h3 className="font-display font-medium text-ink">Language & Tone</h3>
          </div>
          
          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-text-secondary">Bias Intensity</span>
              <span className={`text-sm font-medium ${
                articleData.toneAnalysis.intensity === 'Low' ? 'text-green-600' :
                articleData.toneAnalysis.intensity === 'Medium' ? 'text-amber-600' : 'text-red-600'
              }`}>
                {articleData.toneAnalysis.intensity}
              </span>
            </div>
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div 
                className={`h-full rounded-full transition-all duration-500 ${
                  articleData.toneAnalysis.intensity === 'Low' ? 'w-1/4 bg-green-500' :
                  articleData.toneAnalysis.intensity === 'Medium' ? 'w-1/2 bg-amber-500' : 'w-3/4 bg-red-500'
                }`} 
              />
            </div>
          </div>
          
          <div className="mb-4">
            <p className="text-micro text-text-secondary mb-2">HIGHLIGHTED PHRASES</p>
            <div className="flex flex-wrap gap-2">
              {articleData.toneAnalysis.phrases.map((phrase, idx) => (
                <span 
                  key={idx}
                  className="inline-block px-2.5 py-1 bg-amber-100 text-amber-800 text-xs rounded-full"
                >
                  {phrase}
                </span>
              ))}
            </div>
          </div>
          
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
            <p className="text-xs text-amber-800">{articleData.toneAnalysis.explanation}</p>
          </div>
        </div>

        {/* Multilingual Section */}
        <div id="multilingual" className="p-4">
          <div className="flex items-center gap-2 mb-4">
            <Languages className="w-4 h-4 text-cobalt" />
            <h3 className="font-display font-medium text-ink">Multilingual Check</h3>
          </div>
          
          <div className="mb-4">
            <p className="text-micro text-text-secondary mb-2">LANGUAGES CHECKED</p>
            <div className="space-y-1.5">
              {articleData.multilingual.languages.map((lang) => (
                <div key={lang.name} className="flex items-center gap-2">
                  {lang.status === 'checked' ? (
                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                  ) : lang.status === 'limited' ? (
                    <AlertCircle className="w-4 h-4 text-amber-500" />
                  ) : (
                    <HelpCircle className="w-4 h-4 text-gray-400" />
                  )}
                  <span className={`text-sm ${
                    lang.status === 'checked' ? 'text-ink' : 
                    lang.status === 'limited' ? 'text-amber-700' : 'text-gray-500'
                  }`}>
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
              <TrendingUp className="w-4 h-4 text-cobalt" />
              <span className="text-ink">
                <strong>{articleData.multilingual.confirmations}</strong> international confirmations
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-green-600" />
              <span className="text-ink">No major contradictions detected</span>
            </div>
          </div>
        </div>

        {/* Footer Disclaimer */}
        <div className="p-4 bg-gray-50 border-t border-gray-200">
          <p className="text-xs text-text-secondary leading-relaxed text-center">
            Veritas provides analytical assistance, not absolute truth. 
            Users are encouraged to review sources independently.
          </p>
        </div>
      </div>
    </div>
  );
}
