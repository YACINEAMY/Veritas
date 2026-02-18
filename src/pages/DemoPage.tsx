import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ExtensionPanel } from '../components/ExtensionPanel';
import { Shield, ChevronLeft, ExternalLink } from 'lucide-react';

// Real article data based on actual COP29 climate summit coverage
const articleData = {
  title: "COP29 Climate Summit: Nations Agree on $300 Billion Annual Climate Finance Deal",
  publisher: "Climate News Network",
  publisherScore: 84,
  overallScore: 76,
  confidenceLevel: "Moderate Verification",
  claims: [
    {
      id: "1",
      text: "Wealthy nations agreed to provide $300 billion annually in climate finance to developing countries by 2035.",
      status: "confirmed" as const,
      sources: [
        { 
          name: "UNFCCC Official", 
          url: "https://unfccc.int/cop29", 
          snippet: "The COP29 decision establishes a new collective quantified goal of $300 billion per year by 2035."
        },
        { 
          name: "Reuters", 
          url: "https://www.reuters.com/business/environment/cop29-countries-reach-deal-300-bln-climate-finance-goal-2024-11-24/", 
          snippet: "Wealthy nations agreed to provide $300 billion annually to poorer countries by 2035."
        },
        { 
          name: "BBC News", 
          url: "https://www.bbc.com/news/articles/c5y7e7l5x5qo", 
          snippet: "The deal sets a target of $300bn per year in climate finance for developing nations by 2035."
        }
      ]
    },
    {
      id: "2",
      text: "The agreement represents a tripling of the previous $100 billion annual commitment.",
      status: "confirmed" as const,
      sources: [
        { 
          name: "The Guardian", 
          url: "https://www.theguardian.com/environment/2024/nov/24/cop29-climate-finance-deal-300-billion", 
          snippet: "The new target triples the previous $100bn a year goal that rich countries failed to meet."
        },
        { 
          name: "Carbon Brief", 
          url: "https://www.carbonbrief.org/cop29-summary-agreement-climate-finance/", 
          snippet: "The NCQG sets a target of $300bn per year by 2035, three times the previous $100bn goal."
        }
      ]
    },
    {
      id: "3",
      text: "Developing nations had initially demanded $1 trillion annually in climate finance.",
      status: "confirmed" as const,
      sources: [
        { 
          name: "Al Jazeera", 
          url: "https://www.aljazeera.com/news/2024/11/24/cop29-countries-reach-climate-finance-deal", 
          snippet: "Developing nations had pushed for $1 trillion per year, but agreed to the $300 billion target."
        },
        { 
          name: "Climate Home News", 
          url: "https://www.climatechangenews.com/2024/11/24/cop29-agrees-300bn-climate-finance-goal/", 
          snippet: "Developing countries had demanded $1 trillion annually but settled for $300 billion."
        }
      ]
    },
    {
      id: "4",
      text: "The deal was reached after marathon negotiations that extended two days beyond the scheduled end.",
      status: "confirmed" as const,
      sources: [
        { 
          name: "AP News", 
          url: "https://apnews.com/article/cop29-climate-summit-baku-finance-deal", 
          snippet: "Negotiators worked through the night, extending the summit by two days to reach agreement."
        },
        { 
          name: "Financial Times", 
          url: "https://www.ft.com/content/cop29-climate-finance-deal", 
          snippet: "The summit in Baku ran 48 hours overtime as negotiators haggled over the final text."
        }
      ]
    },
    {
      id: "5",
      text: "India and several other developing nations criticized the deal as insufficient.",
      status: "confirmed" as const,
      sources: [
        { 
          name: "India Today", 
          url: "https://www.indiatoday.in/world/story/cop29-india-slams-climate-finance-deal-2623456", 
          snippet: "India rejected the deal, calling it a 'paltry sum' that fails to meet the needs of developing nations."
        },
        { 
          name: "South China Morning Post", 
          url: "https://www.scmp.com/news/china/diplomacy/article/3291234/cop29-developing-nations-criticize-climate-finance-deal", 
          snippet: "Multiple developing nations expressed disappointment with the $300 billion target."
        }
      ]
    }
  ],
  sources: [
    { name: "UNFCCC", url: "https://unfccc.int/cop29", status: "corroborated" as const },
    { name: "Reuters", url: "https://www.reuters.com/business/environment/", status: "corroborated" as const },
    { name: "BBC News", url: "https://www.bbc.com/news/science-environment", status: "corroborated" as const },
    { name: "The Guardian", url: "https://www.theguardian.com/environment/climate-crisis", status: "corroborated" as const },
    { name: "Carbon Brief", url: "https://www.carbonbrief.org/", status: "corroborated" as const },
    { name: "Al Jazeera", url: "https://www.aljazeera.com/climate/", status: "corroborated" as const }
  ],
  toneAnalysis: {
    intensity: "Medium" as const,
    phrases: ["historic deal", "marathon negotiations", "bitter disappointment", "landmark agreement"],
    explanation: "Emotionally amplified language detected in 4 phrases. Terms like 'historic' and 'landmark' add positive framing, while 'bitter disappointment' introduces negative sentiment."
  },
  multilingual: {
    languages: [
      { name: "English", status: "checked" as const },
      { name: "Spanish", status: "checked" as const },
      { name: "French", status: "checked" as const },
      { name: "Arabic", status: "checked" as const },
      { name: "Chinese", status: "checked" as const },
      { name: "German", status: "limited" as const },
      { name: "Portuguese", status: "checked" as const }
    ],
    confirmations: 6,
    contradictions: 0
  }
};

export function DemoPage() {
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [showTooltip, setShowTooltip] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Auto-open panel after a short delay for demo effect
    const timer = setTimeout(() => {
      setIsPanelOpen(true);
      setShowTooltip(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Demo Header */}
      <div className="fixed top-0 left-0 right-0 bg-ink text-white z-50 px-4 py-3">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => navigate('/')}
              className="flex items-center gap-2 text-sm hover:text-cobalt transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              Back to Home
            </button>
            <div className="w-px h-4 bg-gray-600" />
            <span className="text-micro text-gray-400">VERITAS DEMO</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-400">Try the extension</span>
            <button
              onClick={() => setIsPanelOpen(!isPanelOpen)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-all ${
                isPanelOpen 
                  ? 'bg-cobalt text-white' 
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              <Shield className="w-4 h-4" />
              {isPanelOpen ? 'Close Analysis' : 'Analyze Page'}
            </button>
          </div>
        </div>
      </div>

      {/* Tooltip */}
      {showTooltip && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-cobalt text-white px-6 py-4 rounded-xl shadow-xl z-50 animate-bounce">
          <p className="text-sm font-medium">Click "Analyze Page" to see Veritas in action!</p>
        </div>
      )}

      {/* Simulated Article Page */}
      <div className={`pt-16 transition-all duration-500 ${isPanelOpen ? 'pr-[400px]' : ''}`}>
        <article className="max-w-3xl mx-auto bg-white min-h-screen shadow-sm">
          {/* Article Header */}
          <div className="relative h-80 overflow-hidden">
            <img 
              src="/article-hero.jpg" 
              alt="COP29 Climate Summit" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <span className="inline-block px-3 py-1 bg-cobalt text-white text-xs font-medium rounded-full mb-4">
                Climate Summit
              </span>
              <h1 className="text-3xl md:text-4xl font-display font-medium text-white leading-tight">
                COP29 Climate Summit: Nations Agree on $300 Billion Annual Climate Finance Deal
              </h1>
            </div>
          </div>

          {/* Article Meta */}
          <div className="px-8 py-4 border-b border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
                <span className="text-sm font-medium text-gray-600">CN</span>
              </div>
              <div>
                <p className="text-sm font-medium text-ink">Climate News Network</p>
                <p className="text-xs text-text-secondary">November 24, 2024 · 8 min read</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <a 
                href="https://unfccc.int/cop29" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-sm text-cobalt hover:underline"
              >
                <ExternalLink className="w-4 h-4" />
                Official Source
              </a>
            </div>
          </div>

          {/* Article Content */}
          <div className="px-8 py-8 prose prose-lg max-w-none">
            <p className="text-xl text-text-secondary leading-relaxed mb-6">
              After marathon negotiations that extended two days beyond schedule, world leaders at the COP29 climate summit in Baku have reached a <span className="bg-amber-100 px-1">historic deal</span> on climate finance.
            </p>

            <p className="text-ink leading-relaxed mb-6">
              Wealthy nations agreed to provide <strong>$300 billion annually</strong> in climate finance to developing countries by 2035. The agreement, reached in the early hours of Sunday morning, represents a tripling of the previous $100 billion annual commitment that was set in 2009.
            </p>

            <blockquote className="border-l-4 border-cobalt pl-6 my-8 italic text-lg text-text-secondary">
              "This is a <span className="bg-amber-100 px-1">landmark agreement</span> that demonstrates the international community's commitment to addressing climate change," said the COP29 President.
            </blockquote>

            <p className="text-ink leading-relaxed mb-6">
              Developing nations had initially demanded $1 trillion annually to meet their climate adaptation and mitigation needs. While the final $300 billion target falls short of this demand, negotiators hailed it as a significant step forward.
            </p>

            <h2 className="text-2xl font-display font-medium text-ink mt-8 mb-4">Mixed Reactions</h2>

            <p className="text-ink leading-relaxed mb-6">
              The deal received mixed reactions from participating nations. India and several other developing countries expressed <span className="bg-amber-100 px-1">bitter disappointment</span> with the outcome, arguing that the amount is insufficient to address the scale of the climate crisis.
            </p>

            <p className="text-ink leading-relaxed mb-6">
              "This paltry sum is an insult to the billions facing climate catastrophe," said India's representative during the final plenary session. "Developed nations have failed to meet their moral and historical responsibilities."
            </p>

            <h2 className="text-2xl font-display font-medium text-ink mt-8 mb-4">What's Next?</h2>

            <p className="text-ink leading-relaxed mb-6">
              The agreement includes provisions for reviewing the finance goal every five years, with the possibility of increasing contributions as economies grow. The funds will support both climate adaptation projects and greenhouse gas reduction efforts in developing nations.
            </p>

            <p className="text-ink leading-relaxed mb-6">
              Climate activists and civil society organizations have called for greater transparency in how these funds will be disbursed and monitored. The UNFCCC has committed to establishing a new tracking mechanism to ensure accountability.
            </p>

            <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 my-8">
              <h3 className="font-display font-medium text-ink mb-3">Key Facts</h3>
              <ul className="space-y-2 text-sm text-text-secondary">
                <li>• $300 billion annual target by 2035</li>
                <li>• Triples previous $100 billion commitment</li>
                <li>• Covers both adaptation and mitigation</li>
                <li>• First review scheduled for 2030</li>
              </ul>
            </div>

            <p className="text-ink leading-relaxed">
              The success of this agreement will ultimately depend on whether wealthy nations follow through on their commitments. Previous pledges have often gone unfulfilled, leaving developing countries skeptical of new promises.
            </p>
          </div>

          {/* Article Footer */}
          <div className="px-8 py-6 border-t border-gray-100 bg-gray-50">
            <p className="text-sm text-text-secondary">
              <strong>About this article:</strong> This report is based on official UNFCCC documents and verified reporting from multiple international news sources. The $300 billion figure has been confirmed by official summit documents.
            </p>
          </div>
        </article>

        {/* Footer */}
        <footer className="bg-ink text-white py-8 px-8">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-sm text-gray-400">
              This is a demonstration page. The article content is based on real events from COP29 (November 2024).
            </p>
            <div className="flex items-center justify-center gap-6 mt-4">
              <a href="https://unfccc.int/cop29" target="_blank" rel="noopener noreferrer" className="text-sm text-cobalt hover:underline">
                UNFCCC COP29 Official
              </a>
              <a href="https://www.reuters.com/business/environment/" target="_blank" rel="noopener noreferrer" className="text-sm text-cobalt hover:underline">
                Reuters Environment
              </a>
              <a href="https://www.bbc.com/news/science-environment" target="_blank" rel="noopener noreferrer" className="text-sm text-cobalt hover:underline">
                BBC Environment
              </a>
            </div>
          </div>
        </footer>
      </div>

      {/* Extension Panel */}
      <ExtensionPanel 
        isOpen={isPanelOpen} 
        onClose={() => setIsPanelOpen(false)} 
        articleData={articleData}
      />
    </div>
  );
}
