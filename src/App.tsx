import { useEffect, useRef, useLayoutEffect } from 'react';
import { Routes, Route, useNavigate, Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { AnalysisCard } from './components/AnalysisCard';
import { DemoPage } from './pages/DemoPage';
import { ArrowRight, Check, Globe, Download, Play, ExternalLink, ChevronRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

function LandingPage() {
  const navigate = useNavigate();
  const mainRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  
  // Section refs
  const section1Ref = useRef<HTMLDivElement>(null);
  const section2Ref = useRef<HTMLDivElement>(null);
  const section3Ref = useRef<HTMLDivElement>(null);
  const section4Ref = useRef<HTMLDivElement>(null);
  const section5Ref = useRef<HTMLDivElement>(null);
  const section6Ref = useRef<HTMLDivElement>(null);
  const section7Ref = useRef<HTMLDivElement>(null);
  const section8Ref = useRef<HTMLDivElement>(null);
  
  // Panel and card refs
  const s1PanelRef = useRef<HTMLDivElement>(null);
  const s1CardRef = useRef<HTMLDivElement>(null);
  const s2PanelRef = useRef<HTMLDivElement>(null);
  const s2CardRef = useRef<HTMLDivElement>(null);
  const s3PanelRef = useRef<HTMLDivElement>(null);
  const s3CardRef = useRef<HTMLDivElement>(null);
  const s4PanelRef = useRef<HTMLDivElement>(null);
  const s4CardRef = useRef<HTMLDivElement>(null);
  const s5PanelRef = useRef<HTMLDivElement>(null);
  const s5CardRef = useRef<HTMLDivElement>(null);
  const s6PanelRef = useRef<HTMLDivElement>(null);
  const s6CardRef = useRef<HTMLDivElement>(null);

  // Initialize Lenis smooth scrolling
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.0,
      easing: (t) => 1 - Math.pow(1 - t, 3),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
    };
  }, []);

  // Intro animation (page load)
  useEffect(() => {
    const ctx = gsap.context(() => {
      const introTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      
      introTl
        .fromTo(s1PanelRef.current, 
          { x: '-50vw', opacity: 0 }, 
          { x: 0, opacity: 1, duration: 1.0 }
        )
        .fromTo(s1CardRef.current, 
          { x: '80vw', y: '20vh', rotation: 5, opacity: 0, scale: 0.9 }, 
          { x: 0, y: 0, rotation: 0, opacity: 1, scale: 1, duration: 1.2, ease: 'power4.out' }, 
          0.15
        )
        .fromTo('.s1-micro', 
          { y: 20, opacity: 0 }, 
          { y: 0, opacity: 1, duration: 0.7 }, 
          0.5
        )
        .fromTo('.s1-headline span', 
          { y: 40, opacity: 0 }, 
          { y: 0, opacity: 1, duration: 0.9, stagger: 0.04, ease: 'power3.out' }, 
          0.6
        )
        .fromTo('.s1-body', 
          { y: 20, opacity: 0 }, 
          { y: 0, opacity: 1, duration: 0.7 }, 
          0.9
        )
        .fromTo('.s1-cta', 
          { y: 20, opacity: 0 }, 
          { y: 0, opacity: 1, duration: 0.7 }, 
          1.0
        );
    }, mainRef);
    
    return () => ctx.revert();
  }, []);

  // Scroll-driven animations - REDUCED SCROLL DISTANCE
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Section 1: Exit animation (reduced from +=130% to +=100%)
      const s1ScrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section1Ref.current,
          start: 'top top',
          end: '+=100%',
          pin: true,
          scrub: 0.5,
          onLeaveBack: () => {
            gsap.set([s1PanelRef.current, s1CardRef.current], { 
              opacity: 1, x: 0, y: 0, scale: 1 
            });
          }
        }
      });
      
      s1ScrollTl
        // ENTRANCE (0-30%): Hold position
        .to({}, { duration: 0.3 })
        // SETTLE (30-70%): Hold
        .to({}, { duration: 0.4 })
        // EXIT (70-100%) - smoother exit
        .fromTo(s1CardRef.current, 
          { x: 0, y: 0, rotation: 0, opacity: 1, scale: 1 }, 
          { x: '-25vw', y: '5vh', rotation: -3, opacity: 0.3, scale: 0.95, ease: 'power2.in' }, 
          0.7
        )
        .to(s1CardRef.current, 
          { opacity: 0, duration: 0.1 }, 
          0.95
        )
        .fromTo(s1PanelRef.current, 
          { x: 0, opacity: 1 }, 
          { x: '-40vw', opacity: 0.5, ease: 'power2.in' }, 
          0.7
        )
        .fromTo('.s1-headline', 
          { x: 0, opacity: 1 }, 
          { x: '-15vw', opacity: 0.2, ease: 'power2.in' }, 
          0.7
        )
        .to('.s1-headline', 
          { opacity: 0, duration: 0.1 }, 
          0.95
        )
        .fromTo('.s1-body, .s1-cta', 
          { y: 0, opacity: 1 }, 
          { y: '5vh', opacity: 0, ease: 'power2.in' }, 
          0.75
        );

      // Section 2: Claims (reduced to +=100%)
      const s2ScrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section2Ref.current,
          start: 'top top',
          end: '+=100%',
          pin: true,
          scrub: 0.5,
        }
      });
      
      s2ScrollTl
        // ENTRANCE (0-30%) - smoother entrance
        .fromTo(s2PanelRef.current, 
          { x: '50vw', opacity: 0 }, 
          { x: 0, opacity: 1, duration: 0.3, ease: 'power3.out' }, 
          0
        )
        .fromTo(s2CardRef.current, 
          { x: '80vw', rotation: 5, opacity: 0, scale: 0.9 }, 
          { x: 0, rotation: 0, opacity: 1, scale: 1, duration: 0.3, ease: 'power4.out' }, 
          0
        )
        .fromTo('.s2-micro', 
          { y: 20, opacity: 0 }, 
          { y: 0, opacity: 1, duration: 0.25 }, 
          0.05
        )
        .fromTo('.s2-headline span', 
          { y: 30, opacity: 0 }, 
          { y: 0, opacity: 1, duration: 0.25, stagger: 0.03, ease: 'power3.out' }, 
          0.05
        )
        .fromTo('.s2-body', 
          { y: 20, opacity: 0 }, 
          { y: 0, opacity: 1, duration: 0.2 }, 
          0.1
        )
        // SETTLE (30-70%)
        .to({}, { duration: 0.4 })
        // EXIT (70-100%)
        .fromTo(s2CardRef.current, 
          { x: 0, y: 0, rotation: 0, opacity: 1, scale: 1 }, 
          { x: '-25vw', y: '-5vh', rotation: -3, opacity: 0.3, scale: 0.95, ease: 'power2.in' }, 
          0.7
        )
        .to(s2CardRef.current, 
          { opacity: 0, duration: 0.1 }, 
          0.95
        )
        .fromTo(s2PanelRef.current, 
          { x: 0 }, 
          { x: '40vw', opacity: 0.5, ease: 'power2.in' }, 
          0.7
        )
        .fromTo('.s2-headline', 
          { x: 0, opacity: 1 }, 
          { x: '15vw', opacity: 0, ease: 'power2.in' }, 
          0.7
        )
        .fromTo('.s2-body', 
          { y: 0, opacity: 1 }, 
          { y: '5vh', opacity: 0, ease: 'power2.in' }, 
          0.75
        );

      // Section 3: Sources (reduced to +=100%)
      const s3ScrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section3Ref.current,
          start: 'top top',
          end: '+=100%',
          pin: true,
          scrub: 0.5,
        }
      });
      
      s3ScrollTl
        .fromTo(s3PanelRef.current, 
          { x: '-50vw', opacity: 0 }, 
          { x: 0, opacity: 1, duration: 0.3, ease: 'power3.out' }, 
          0
        )
        .fromTo(s3CardRef.current, 
          { x: '-80vw', rotation: -5, opacity: 0, scale: 0.9 }, 
          { x: 0, rotation: 0, opacity: 1, scale: 1, duration: 0.3, ease: 'power4.out' }, 
          0
        )
        .fromTo('.s3-micro', 
          { y: 20, opacity: 0 }, 
          { y: 0, opacity: 1, duration: 0.25 }, 
          0.05
        )
        .fromTo('.s3-headline span', 
          { y: 30, opacity: 0 }, 
          { y: 0, opacity: 1, duration: 0.25, stagger: 0.03, ease: 'power3.out' }, 
          0.05
        )
        .fromTo('.s3-body', 
          { y: 20, opacity: 0 }, 
          { y: 0, opacity: 1, duration: 0.2 }, 
          0.1
        )
        .to({}, { duration: 0.4 })
        .fromTo(s3CardRef.current, 
          { x: 0, y: 0, rotation: 0, opacity: 1, scale: 1 }, 
          { x: '25vw', y: '5vh', rotation: 3, opacity: 0.3, scale: 0.95, ease: 'power2.in' }, 
          0.7
        )
        .to(s3CardRef.current, 
          { opacity: 0, duration: 0.1 }, 
          0.95
        )
        .fromTo(s3PanelRef.current, 
          { x: 0 }, 
          { x: '-40vw', opacity: 0.5, ease: 'power2.in' }, 
          0.7
        )
        .fromTo('.s3-headline', 
          { x: 0, opacity: 1 }, 
          { x: '-15vw', opacity: 0, ease: 'power2.in' }, 
          0.7
        )
        .fromTo('.s3-body', 
          { y: 0, opacity: 1 }, 
          { y: '5vh', opacity: 0, ease: 'power2.in' }, 
          0.75
        );

      // Section 4: Publisher (reduced to +=100%)
      const s4ScrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section4Ref.current,
          start: 'top top',
          end: '+=100%',
          pin: true,
          scrub: 0.5,
        }
      });
      
      s4ScrollTl
        .fromTo(s4PanelRef.current, 
          { x: '50vw', opacity: 0 }, 
          { x: 0, opacity: 1, duration: 0.3, ease: 'power3.out' }, 
          0
        )
        .fromTo(s4CardRef.current, 
          { x: '80vw', rotation: 5, opacity: 0, scale: 0.9 }, 
          { x: 0, rotation: 0, opacity: 1, scale: 1, duration: 0.3, ease: 'power4.out' }, 
          0
        )
        .fromTo('.s4-micro', 
          { y: 20, opacity: 0 }, 
          { y: 0, opacity: 1, duration: 0.25 }, 
          0.05
        )
        .fromTo('.s4-headline span', 
          { y: 30, opacity: 0 }, 
          { y: 0, opacity: 1, duration: 0.25, stagger: 0.03, ease: 'power3.out' }, 
          0.05
        )
        .fromTo('.s4-body', 
          { y: 20, opacity: 0 }, 
          { y: 0, opacity: 1, duration: 0.2 }, 
          0.1
        )
        .to({}, { duration: 0.4 })
        .fromTo(s4CardRef.current, 
          { x: 0, y: 0, rotation: 0, opacity: 1, scale: 1 }, 
          { x: '-25vw', y: '-5vh', rotation: -3, opacity: 0.3, scale: 0.95, ease: 'power2.in' }, 
          0.7
        )
        .to(s4CardRef.current, 
          { opacity: 0, duration: 0.1 }, 
          0.95
        )
        .fromTo(s4PanelRef.current, 
          { x: 0 }, 
          { x: '40vw', opacity: 0.5, ease: 'power2.in' }, 
          0.7
        )
        .fromTo('.s4-headline', 
          { x: 0, opacity: 1 }, 
          { x: '15vw', opacity: 0, ease: 'power2.in' }, 
          0.7
        )
        .fromTo('.s4-body', 
          { y: 0, opacity: 1 }, 
          { y: '5vh', opacity: 0, ease: 'power2.in' }, 
          0.75
        );

      // Section 5: Tone (reduced to +=100%)
      const s5ScrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section5Ref.current,
          start: 'top top',
          end: '+=100%',
          pin: true,
          scrub: 0.5,
        }
      });
      
      s5ScrollTl
        .fromTo(s5PanelRef.current, 
          { x: '-50vw', opacity: 0 }, 
          { x: 0, opacity: 1, duration: 0.3, ease: 'power3.out' }, 
          0
        )
        .fromTo(s5CardRef.current, 
          { x: '-80vw', rotation: -5, opacity: 0, scale: 0.9 }, 
          { x: 0, rotation: 0, opacity: 1, scale: 1, duration: 0.3, ease: 'power4.out' }, 
          0
        )
        .fromTo('.s5-micro', 
          { y: 20, opacity: 0 }, 
          { y: 0, opacity: 1, duration: 0.25 }, 
          0.05
        )
        .fromTo('.s5-headline span', 
          { y: 30, opacity: 0 }, 
          { y: 0, opacity: 1, duration: 0.25, stagger: 0.03, ease: 'power3.out' }, 
          0.05
        )
        .fromTo('.s5-body', 
          { y: 20, opacity: 0 }, 
          { y: 0, opacity: 1, duration: 0.2 }, 
          0.1
        )
        .to({}, { duration: 0.4 })
        .fromTo(s5CardRef.current, 
          { x: 0, y: 0, rotation: 0, opacity: 1, scale: 1 }, 
          { x: '25vw', y: '5vh', rotation: 3, opacity: 0.3, scale: 0.95, ease: 'power2.in' }, 
          0.7
        )
        .to(s5CardRef.current, 
          { opacity: 0, duration: 0.1 }, 
          0.95
        )
        .fromTo(s5PanelRef.current, 
          { x: 0 }, 
          { x: '-40vw', opacity: 0.5, ease: 'power2.in' }, 
          0.7
        )
        .fromTo('.s5-headline', 
          { x: 0, opacity: 1 }, 
          { x: '-15vw', opacity: 0, ease: 'power2.in' }, 
          0.7
        )
        .fromTo('.s5-body', 
          { y: 0, opacity: 1 }, 
          { y: '5vh', opacity: 0, ease: 'power2.in' }, 
          0.75
        );

      // Section 6: Multilingual (reduced to +=100%)
      const s6ScrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section6Ref.current,
          start: 'top top',
          end: '+=100%',
          pin: true,
          scrub: 0.5,
        }
      });
      
      s6ScrollTl
        .fromTo(s6PanelRef.current, 
          { y: '-50vh', opacity: 0 }, 
          { y: 0, opacity: 1, duration: 0.3, ease: 'power3.out' }, 
          0
        )
        .fromTo(s6CardRef.current, 
          { y: '100vh', rotation: -5, opacity: 0, scale: 0.9 }, 
          { y: 0, rotation: 0, opacity: 1, scale: 1, duration: 0.3, ease: 'power4.out' }, 
          0
        )
        .fromTo('.s6-micro', 
          { y: 25, opacity: 0 }, 
          { y: 0, opacity: 1, duration: 0.25 }, 
          0.05
        )
        .fromTo('.s6-headline span', 
          { y: 35, opacity: 0 }, 
          { y: 0, opacity: 1, duration: 0.25, stagger: 0.03, ease: 'power3.out' }, 
          0.05
        )
        .fromTo('.s6-body', 
          { y: 20, opacity: 0 }, 
          { y: 0, opacity: 1, duration: 0.2 }, 
          0.1
        )
        .to({}, { duration: 0.4 })
        .fromTo(s6CardRef.current, 
          { x: 0, y: 0, rotation: 0, opacity: 1, scale: 1 }, 
          { x: '25vw', y: '-5vh', rotation: 3, opacity: 0.3, scale: 0.95, ease: 'power2.in' }, 
          0.7
        )
        .to(s6CardRef.current, 
          { opacity: 0, duration: 0.1 }, 
          0.95
        )
        .fromTo(s6PanelRef.current, 
          { y: 0 }, 
          { y: '-40vh', opacity: 0.5, ease: 'power2.in' }, 
          0.7
        )
        .fromTo('.s6-headline', 
          { y: 0, opacity: 1 }, 
          { y: '-5vh', opacity: 0, ease: 'power2.in' }, 
          0.7
        )
        .fromTo('.s6-body', 
          { y: 0, opacity: 1 }, 
          { y: '-3vh', opacity: 0, ease: 'power2.in' }, 
          0.75
        );

      // Global snap for pinned sections - smoother snap
      const pinned = ScrollTrigger.getAll().filter(st => st.vars.pin).sort((a, b) => a.start - b.start);
      const maxScroll = ScrollTrigger.maxScroll(window);
      
      if (maxScroll && pinned.length > 0) {
        const pinnedRanges = pinned.map(st => ({
          start: st.start / maxScroll,
          end: (st.end ?? st.start) / maxScroll,
          center: (st.start + ((st.end ?? st.start) - st.start) * 0.5) / maxScroll,
        }));
        
        ScrollTrigger.create({
          snap: {
            snapTo: (value: number) => {
              const inPinned = pinnedRanges.some(r => value >= r.start - 0.02 && value <= r.end + 0.02);
              if (!inPinned) return value;
              
              const target = pinnedRanges.reduce((closest, r) =>
                Math.abs(r.center - value) < Math.abs(closest - value) ? r.center : closest,
              pinnedRanges[0]?.center ?? 0);
              
              return target;
            },
            duration: { min: 0.2, max: 0.4 },
            delay: 0,
            ease: 'power2.out',
          }
        });
      }
    }, mainRef);
    
    return () => ctx.revert();
  }, []);

  // Navigation scroll handler
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div ref={mainRef} className="relative">
      {/* Grain overlay */}
      <div className="grain-overlay" />
      
      {/* Navigation */}
      <nav 
        ref={navRef}
        className="fixed top-0 left-0 right-0 z-[1000] flex items-center justify-between px-6 py-4 bg-cloud/80 backdrop-blur-md border-b border-gray-200/50 transition-all duration-300"
      >
        <Link to="/" className="text-micro text-ink font-medium tracking-[0.2em] hover:text-cobalt transition-colors">
          VERITAS
        </Link>
        <div className="hidden md:flex items-center gap-8">
          <button 
            onClick={() => scrollToSection('how-it-works')}
            className="text-sm text-ink/70 hover:text-ink transition-colors"
          >
            How it works
          </button>
          <button 
            onClick={() => scrollToSection('features')}
            className="text-sm text-ink/70 hover:text-ink transition-colors"
          >
            Features
          </button>
          <Link 
            to="/demo"
            className="flex items-center gap-1 text-sm text-cobalt hover:text-cobalt/80 transition-colors font-medium"
          >
            <Play className="w-3.5 h-3.5" />
            Try Demo
          </Link>
          <button 
            onClick={() => scrollToSection('download')}
            className="text-sm bg-ink text-white px-4 py-2 rounded-lg hover:bg-ink/90 transition-colors"
          >
            Download
          </button>
        </div>
      </nav>

      {/* Section 1: Hero */}
      <section 
        ref={section1Ref}
        id="features"
        className="section-pinned bg-cloud z-[100]"
      >
        <div 
          ref={s1PanelRef}
          className="absolute left-0 top-0 w-[34vw] h-full panel-dark will-change-transform"
        />
        <div 
          ref={s1CardRef}
          className="absolute left-[18vw] top-[18vh] w-[34vw] h-[64vh] will-change-transform transition-transform duration-500"
        >
          <AnalysisCard mode="hero" />
        </div>
        <div className="absolute left-[6vw] top-[13.5vh] w-[26vw]">
          <p className="s1-micro text-text-muted mb-6">VERITAS ANALYSIS</p>
          <h1 className="s1-headline heading-display text-cloud mb-8">
            {'See the story behind the story.'.split(' ').map((word, i) => (
              <span key={i} className="inline-block mr-[0.3em]">{word}</span>
            ))}
          </h1>
          <p className="s1-body text-text-light text-base leading-relaxed mb-8">
            Credibility scores, source checks, and claim breakdowns—without the spin.
          </p>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => navigate('/demo')}
              className="s1-cta inline-flex items-center gap-2 text-cloud text-sm font-medium group"
            >
              <span className="border-b border-cobalt pb-0.5">Try the demo</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <a 
              href="https://chrome.google.com/webstore" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-cloud/70 text-sm hover:text-cloud transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              Get the extension
            </a>
          </div>
        </div>
      </section>

      {/* Section 2: Claims */}
      <section 
        ref={section2Ref}
        className="section-pinned bg-cloud z-[200]"
      >
        <div 
          ref={s2PanelRef}
          className="absolute right-0 top-0 w-[34vw] h-full panel-dark will-change-transform"
        />
        <div 
          ref={s2CardRef}
          className="absolute left-[32vw] top-[18vh] w-[34vw] h-[64vh] will-change-transform transition-transform duration-500"
        >
          <AnalysisCard mode="claims" />
        </div>
        <div className="absolute right-[6vw] top-[13.5vh] w-[24vw]">
          <p className="s2-micro text-text-muted mb-6">KEY CLAIMS</p>
          <h2 className="s2-headline heading-section text-cloud mb-8">
            {'Claims, not noise.'.split(' ').map((word, i) => (
              <span key={i} className="inline-block mr-[0.3em]">{word}</span>
            ))}
          </h2>
          <p className="s2-body text-text-light text-base leading-relaxed">
            We extract the core assertions and label each with a verification status—so you know what's solid, what's shaky, and what's still unfolding.
          </p>
        </div>
      </section>

      {/* Section 3: Sources */}
      <section 
        ref={section3Ref}
        className="section-pinned bg-cloud z-[300]"
      >
        <div 
          ref={s3PanelRef}
          className="absolute left-0 top-0 w-[34vw] h-full panel-dark will-change-transform"
        />
        <div 
          ref={s3CardRef}
          className="absolute left-[18vw] top-[18vh] w-[34vw] h-[64vh] will-change-transform transition-transform duration-500"
        >
          <AnalysisCard mode="sources" />
        </div>
        <div className="absolute left-[6vw] top-[13.5vh] w-[26vw]">
          <p className="s3-micro text-text-muted mb-6">SOURCE CHECK</p>
          <h2 className="s3-headline heading-section text-cloud mb-8">
            {'Sources that hold up.'.split(' ').map((word, i) => (
              <span key={i} className="inline-block mr-[0.3em]">{word}</span>
            ))}
          </h2>
          <p className="s3-body text-text-light text-base leading-relaxed">
            Veritas compares reporting across outlets and highlights corroborated details—so you can trust what you read.
          </p>
        </div>
      </section>

      {/* Section 4: Publisher */}
      <section 
        ref={section4Ref}
        className="section-pinned bg-cloud z-[400]"
      >
        <div 
          ref={s4PanelRef}
          className="absolute right-0 top-0 w-[34vw] h-full panel-dark will-change-transform"
        />
        <div 
          ref={s4CardRef}
          className="absolute left-[32vw] top-[18vh] w-[34vw] h-[64vh] will-change-transform transition-transform duration-500"
        >
          <AnalysisCard mode="publisher" />
        </div>
        <div className="absolute right-[6vw] top-[13.5vh] w-[24vw]">
          <p className="s4-micro text-text-muted mb-6">PUBLISHER</p>
          <h2 className="s4-headline heading-section text-cloud mb-8">
            {'Publisher transparency.'.split(' ').map((word, i) => (
              <span key={i} className="inline-block mr-[0.3em]">{word}</span>
            ))}
          </h2>
          <p className="s4-body text-text-light text-base leading-relaxed">
            A clear read on editorial standards, transparency, and historical accuracy—no blame, just context.
          </p>
        </div>
      </section>

      {/* Section 5: Tone */}
      <section 
        ref={section5Ref}
        className="section-pinned bg-cloud z-[500]"
      >
        <div 
          ref={s5PanelRef}
          className="absolute left-0 top-0 w-[34vw] h-full panel-dark will-change-transform"
        />
        <div 
          ref={s5CardRef}
          className="absolute left-[18vw] top-[18vh] w-[34vw] h-[64vh] will-change-transform transition-transform duration-500"
        >
          <AnalysisCard mode="tone" />
        </div>
        <div className="absolute left-[6vw] top-[13.5vh] w-[26vw]">
          <p className="s5-micro text-text-muted mb-6">TONE & BIAS</p>
          <h2 className="s5-headline heading-section text-cloud mb-8">
            {'Language, decoded.'.split(' ').map((word, i) => (
              <span key={i} className="inline-block mr-[0.3em]">{word}</span>
            ))}
          </h2>
          <p className="s5-body text-text-light text-base leading-relaxed">
            We flag loaded phrasing and emotional amplification—so you can separate facts from framing.
          </p>
        </div>
      </section>

      {/* Section 6: Multilingual (Dark) */}
      <section 
        ref={section6Ref}
        className="section-pinned bg-ink z-[600]"
      >
        <div 
          ref={s6PanelRef}
          className="absolute left-0 top-0 w-full h-[28vh] panel-light will-change-transform"
        />
        <div 
          ref={s6CardRef}
          className="absolute left-[18vw] top-[22vh] w-[34vw] h-[64vh] will-change-transform transition-transform duration-500"
        >
          <AnalysisCard mode="multilingual" />
        </div>
        <div className="absolute left-[6vw] top-[4vh] w-[44vw]">
          <p className="s6-micro text-text-secondary mb-4">MULTILINGUAL CHECK</p>
          <h2 className="s6-headline heading-section text-ink mb-4">
            {'Global perspective.'.split(' ').map((word, i) => (
              <span key={i} className="inline-block mr-[0.3em]">{word}</span>
            ))}
          </h2>
          <p className="s6-body text-gray-600 text-base leading-relaxed max-w-md">
            We verify claims across languages and regions—so local reporting doesn't exist in a bubble.
          </p>
        </div>
      </section>

      {/* Section 7: How it works (Flowing) */}
      <section 
        ref={section7Ref}
        id="how-it-works"
        className="relative bg-cloud py-24 z-[700]"
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <h2 className="heading-section text-ink mb-6">How it works</h2>
              <p className="text-text-secondary text-lg leading-relaxed mb-8">
                Three steps to clearer reading. No setup, no paywall—just insight.
              </p>
              <Link 
                to="/demo"
                className="inline-flex items-center gap-2 text-cobalt font-medium hover:underline"
              >
                <Play className="w-4 h-4" />
                See it in action
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="space-y-6">
              {[
                { 
                  num: '01', 
                  title: 'Install', 
                  desc: 'Add Veritas to Chrome in one click.',
                  icon: Download
                },
                { 
                  num: '02', 
                  title: 'Browse', 
                  desc: 'Open any article. Veritas analyzes it in seconds.',
                  icon: Globe
                },
                { 
                  num: '03', 
                  title: 'Understand', 
                  desc: 'Claims, sources, tone, and score—at a glance.',
                  icon: Check
                },
              ].map((step, index) => (
                <div 
                  key={index}
                  className="flex items-start gap-4 p-6 border border-gray-200 rounded-xl bg-white hover:shadow-xl transition-all duration-500 hover:-translate-y-2 hover:border-cobalt/20"
                >
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-cobalt/10 text-cobalt font-mono text-sm font-medium transition-transform duration-300 group-hover:scale-110">
                    <step.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-micro text-text-secondary mb-1">STEP {step.num}</p>
                    <h3 className="font-display text-xl font-medium text-ink mb-2">{step.title}</h3>
                    <p className="text-text-secondary">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 8: CTA + Footer */}
      <section 
        ref={section8Ref}
        id="download"
        className="relative bg-cloud min-h-screen z-[800]"
      >
        <div className="absolute left-0 top-0 w-[34vw] h-full panel-dark" />
        <div className="relative flex items-center min-h-screen">
          <div className="absolute left-[18vw] top-[18vh] w-[34vw] h-[64vh]">
            <AnalysisCard mode="hero" />
          </div>
          <div className="absolute left-[6vw] top-[18vh] w-[26vw]">
            <h2 className="heading-section text-cloud mb-8">
              Add to Chrome.
            </h2>
            <p className="text-text-light text-base leading-relaxed mb-8">
              Start reading with confidence. Free, fast, and built for curious minds.
            </p>
            <div className="flex flex-col gap-4">
              <a 
                href="https://chrome.google.com/webstore"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-cobalt text-white rounded-lg font-medium hover:bg-cobalt/90 transition-all duration-300 hover:shadow-lg hover:shadow-cobalt/25 hover:-translate-y-1"
              >
                <Download className="w-4 h-4" />
                <span>Add to Chrome — Free</span>
              </a>
              <Link 
                to="/demo"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 border border-white/30 text-white rounded-lg font-medium hover:bg-white/10 transition-all duration-300 hover:-translate-y-1"
              >
                <Play className="w-4 h-4" />
                <span>Try the Demo</span>
              </Link>
            </div>
          </div>
        </div>
        
        {/* Footer */}
        <footer className="relative bg-cloud border-t border-gray-200 py-12">
          <div className="max-w-6xl mx-auto px-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <Link to="/" className="text-micro text-ink font-medium tracking-[0.2em] hover:text-cobalt transition-colors">
                VERITAS
              </Link>
              <div className="flex items-center gap-8">
                <a 
                  href="https://www.eff.org/issues/privacy" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-sm text-text-secondary hover:text-ink transition-colors"
                >
                  Privacy
                </a>
                <a 
                  href="https://www.mozilla.org/en-US/about/legal/terms/mozilla/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-sm text-text-secondary hover:text-ink transition-colors"
                >
                  Terms
                </a>
                <a 
                  href="mailto:hello@veritas.ai" 
                  className="text-sm text-text-secondary hover:text-ink transition-colors"
                >
                  Contact
                </a>
              </div>
              <p className="text-sm text-text-secondary">© 2026 Veritas</p>
            </div>
            <div className="mt-8 pt-6 border-t border-gray-100 text-center">
              <p className="text-xs text-text-secondary max-w-lg mx-auto">
                Veritas provides analytical assistance, not absolute truth. Users are encouraged to review sources independently.
              </p>
            </div>
          </div>
        </footer>
      </section>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/demo" element={<DemoPage />} />
    </Routes>
  );
}

export default App;
