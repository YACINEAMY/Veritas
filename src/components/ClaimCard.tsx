import { useState } from 'react';
import { ChevronDown, CheckCircle2, AlertCircle, HelpCircle, XCircle } from 'lucide-react';

interface Source {
  name: string;
  snippet: string;
  url?: string;
}

interface Claim {
  id: string;
  text: string;
  status: 'confirmed' | 'partially-supported' | 'unverified' | 'contradicted';
  sources: Source[];
}

interface ClaimCardProps {
  claim: Claim;
  defaultExpanded?: boolean;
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

export function ClaimCard({ claim, defaultExpanded = false }: ClaimCardProps) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);
  const config = statusConfig[claim.status];
  const StatusIcon = config.icon;
  
  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden bg-white">
      <div className="p-4">
        <p className="text-sm text-ink leading-relaxed mb-3">
          "{claim.text}"
        </p>
        
        <div className="flex items-center justify-between">
          <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${config.bgColor} ${config.color}`}>
            <StatusIcon className="w-3.5 h-3.5" />
            <span>{config.label}</span>
          </div>
          
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="inline-flex items-center gap-1 text-xs text-cobalt hover:text-cobalt/80 font-medium transition-colors"
          >
            <span>View Sources</span>
            <ChevronDown 
              className={`w-4 h-4 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`} 
            />
          </button>
        </div>
      </div>
      
      {isExpanded && (
        <div className="border-t border-gray-100 bg-gray-50/50 p-4 animate-in slide-in-from-top-2 duration-200">
          <p className="text-micro text-text-secondary mb-3">Source Comparison</p>
          <div className="space-y-3">
            {claim.sources.map((source, index) => (
              <div 
                key={index}
                className="bg-white border border-gray-200 rounded-lg p-3"
              >
                <p className="text-xs font-medium text-ink mb-1">{source.name}</p>
                <p className="text-xs text-text-secondary leading-relaxed">
                  {source.snippet}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
