import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle2, 
  Rocket, 
  Clock, 
  ShieldCheck, 
  ArrowRight, 
  Zap, 
  Target, 
  Users, 
  MessageCircle, 
  FileText, 
  Code2, 
  Layout, 
  ChevronRight,
  Star,
  Quote,
  XCircle,
  AlertCircle
} from 'lucide-react';
import { Sticker, Tape, ScrapbookCard, Doodle } from './components/Scrapbook';

// --- Types ---
type Page = 'landing-a' | 'landing-b' | 'thank-you';

// --- Shared Components ---
const UrgencyBar = () => (
  <div className="bg-ink text-white py-2 text-center text-xs font-bold uppercase tracking-[0.2em] relative z-[60]">
    LIMITED SPOTS THIS MONTH
  </div>
);

const Nav = ({ onNavigate }: { onNavigate: (page: Page) => void }) => (
  <div className="fixed top-0 left-0 right-0 z-50">
    <UrgencyBar />
    <nav className="bg-white/80 backdrop-blur-md border-b-2 border-ink px-6 py-4 flex justify-between items-center">
      <div className="font-display text-2xl font-bold tracking-tighter flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('landing-a')}>
        <div className="w-8 h-8 bg-electric-blue border-2 border-ink shadow-[2px_2px_0px_0px_rgba(26,26,26,1)]" />
        ELDEN DEV
      </div>
      <div className="hidden md:flex gap-8 font-medium text-sm uppercase tracking-widest">
        <button onClick={() => onNavigate('landing-a')} className="hover:text-electric-blue transition-colors">Variant A</button>
        <button onClick={() => onNavigate('landing-b')} className="hover:text-electric-blue transition-colors">Variant B</button>
      </div>
      <button onClick={() => onNavigate('thank-you')} className="px-4 py-2 border-2 border-ink bg-soft-yellow text-xs font-bold uppercase shadow-[2px_2px_0px_0px_rgba(26,26,26,1)] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[3px_3px_0px_0px_rgba(26,26,26,1)] transition-all">
        Book Call
      </button>
    </nav>
  </div>
);

const SocialProofBar = () => (
  <div className="bg-white border-y-2 border-ink py-6 overflow-hidden">
    <div className="flex justify-center items-center gap-4 font-bold text-lg">
      <div className="flex gap-1">
        {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-soft-yellow text-ink" />)}
      </div>
      <span>50+ founders have launched with MVP Sprint</span>
    </div>
  </div>
);

const CountdownTimer = () => {
  const [timeLeft, setTimeLeft] = useState({ hours: 12, minutes: 45, seconds: 30 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex gap-4 justify-center items-center font-display font-bold text-2xl">
      <div className="flex flex-col items-center">
        <div className="bg-ink text-white px-3 py-2 rounded border-2 border-ink min-w-[3rem]">{String(timeLeft.hours).padStart(2, '0')}</div>
        <span className="text-[10px] uppercase tracking-widest mt-1">Hours</span>
      </div>
      <span className="text-ink">:</span>
      <div className="flex flex-col items-center">
        <div className="bg-ink text-white px-3 py-2 rounded border-2 border-ink min-w-[3rem]">{String(timeLeft.minutes).padStart(2, '0')}</div>
        <span className="text-[10px] uppercase tracking-widest mt-1">Minutes</span>
      </div>
      <span className="text-ink">:</span>
      <div className="flex flex-col items-center">
        <div className="bg-ink text-white px-3 py-2 rounded border-2 border-ink min-w-[3rem]">{String(timeLeft.seconds).padStart(2, '0')}</div>
        <span className="text-[10px] uppercase tracking-widest mt-1">Seconds</span>
      </div>
    </div>
  );
};

const FAQ = () => {
  const faqs = [
    { q: "What exactly do you build in 14 days?", a: "We build a working MVP. Not a mockup. Not a concept. A real product with the core features needed to validate your idea, demo to investors, and onboard early users." },
    { q: "How do you build something that fast?", a: "We use a structured system and focused scope. Most projects take months because scope keeps changing and there's no clear plan. We eliminate that upfront." },
    { q: "What if my idea is complex?", a: "We simplify it. You don't need a full product to launch. You need the smallest version that proves the idea works. We define that with you." },
    { q: "What happens during the Blueprint phase?", a: "We map out what to build, what NOT to build, and how everything connects. This removes guesswork and prevents delays." },
    { q: "Do you handle design and development?", a: "Yes. We handle everything: UI/UX, backend, core systems, and deployment. You don't need multiple vendors." },
    { q: "What if you don't deliver in 14 days?", a: "We keep building for free. Simple." },
    { q: "What if I don't like the direction?", a: "By Day 5, you'll see real progress. If you're not happy, you can walk away with a full refund and keep the designs." }
  ];

  return (
    <section className="px-6 py-24 bg-white border-t-2 border-ink">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <h4 className="font-bold uppercase tracking-widest text-sm mb-4 text-electric-blue">GOT QUESTIONS?</h4>
          <h2 className="font-display text-4xl md:text-6xl font-bold">Frequently Asked Questions</h2>
        </div>
        <div className="space-y-6">
          {faqs.map((faq, i) => (
            <div key={i} className="p-8 border-2 border-ink bg-white shadow-[4px_4px_0px_0px_rgba(26,26,26,1)]">
              <h3 className="text-xl font-bold mb-4">{faq.q}</h3>
              <p className="text-lg text-ink/70">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="bg-ink text-white py-20 px-6">
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
      <div className="col-span-2">
        <div className="font-display text-3xl font-bold tracking-tighter mb-6 uppercase">ELDEN DEV — MVP SPRINT</div>
        <p className="text-white/60 max-w-md">
          Your idea doesn't need more time. It needs execution. And you could be live in 14 days.
        </p>
      </div>
      <div>
        <h4 className="font-bold uppercase tracking-widest text-sm mb-6 text-pastel-mint">Quick Links</h4>
        <ul className="space-y-4 text-white/80">
          <li><a href="#" className="hover:text-electric-blue transition-colors">Blueprint</a></li>
          <li><a href="#" className="hover:text-electric-blue transition-colors">Process</a></li>
          <li><a href="#" className="hover:text-electric-blue transition-colors">Guarantee</a></li>
        </ul>
      </div>
      <div>
        <h4 className="font-bold uppercase tracking-widest text-sm mb-6 text-soft-yellow">Legal</h4>
        <ul className="space-y-4 text-white/80">
          <li><a href="#" className="hover:text-electric-blue transition-colors">Privacy Policy</a></li>
          <li><a href="#" className="hover:text-electric-blue transition-colors">Terms of Service</a></li>
        </ul>
      </div>
    </div>
    <div className="max-w-7xl mx-auto mt-20 pt-10 border-t border-white/10 text-center text-white/40 text-sm">
      © {new Date().getFullYear()} ELDEN DEV. All rights reserved.
    </div>
  </footer>
);

// --- Landing Page A ---
const LandingPageA = ({ onNext }: { onNext: () => void }) => {
  return (
    <div className="pt-32">
      {/* Hero */}
      <section className="px-6 py-20 bg-soft-yellow relative overflow-hidden">
        <Doodle className="absolute top-20 right-20 text-4xl rotate-12 hidden lg:block">Ship it! 🚀</Doodle>
        <Doodle className="absolute bottom-20 left-20 text-3xl -rotate-12 hidden lg:block">14 Days Only</Doodle>
        
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-block px-4 py-2 border-2 border-ink bg-white mb-8 rotate-[-1deg] shadow-[4px_4px_0px_0px_rgba(26,26,26,1)]"
          >
            <span className="font-bold uppercase tracking-widest text-sm">MVP Sprint</span>
          </motion.div>
          
          <h1 className="font-display text-5xl md:text-8xl font-bold tracking-tighter leading-none mb-8">
            Launch Your MVP in 14 Days — <span className="text-electric-blue italic text-4xl md:text-6xl block mt-4">Or We Keep Building for Free</span>
          </h1>
          
          <p className="text-xl md:text-2xl font-bold max-w-3xl mx-auto mb-6 text-ink">
            For founders who are serious about launching, validating, or raising without wasting months on development
          </p>
          
          <p className="text-lg md:text-xl font-medium max-w-2xl mx-auto mb-12 text-ink/70">
            Turn your idea into a working product in just 14 days. No hiring. No delays. No guesswork.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <button onClick={onNext} className="btn-primary flex items-center gap-2 group text-xl px-8 py-4">
              Get My MVP Blueprint →
            </button>
          </div>

          <div className="flex flex-wrap justify-center gap-8 text-sm font-bold uppercase tracking-widest opacity-60">
            <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4" /> 14-day delivery</div>
            <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4" /> Ship-It guarantee</div>
            <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4" /> Full-stack build</div>
          </div>
        </div>
      </section>

      <SocialProofBar />

      {/* Countdown */}
      <section className="px-6 py-12 bg-white text-center">
        <h3 className="font-display text-2xl font-bold mb-6">
          ⏰ Spots Closing for <span className="text-electric-blue">This Month's Sprint Cohort</span>
        </h3>
        <CountdownTimer />
      </section>

      {/* Visual Hero Showcase */}
      <section className="px-6 py-20 bg-pastel-mint border-y-2 border-ink overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 relative">
            <Tape className="top-0 left-0 z-10" />
            <ScrapbookCard className="bg-white p-4 rotate-[-2deg] shadow-[12px_12px_0px_0px_rgba(26,26,26,1)]">
              <img 
                src="https://picsum.photos/seed/app-ui/800/600" 
                alt="App UI Showcase" 
                className="w-full h-auto border-2 border-ink"
                referrerPolicy="no-referrer"
              />
            </ScrapbookCard>
            <Sticker className="bottom-10 -right-10 bg-soft-yellow text-ink rotate-12">14 days — idea to live product</Sticker>
            <Sticker className="-bottom-10 left-10 bg-electric-blue text-white -rotate-6">$9,000+ — in bonuses included</Sticker>
          </div>
          <div className="lg:w-1/2 space-y-8">
            <h2 className="font-display text-4xl md:text-6xl font-bold leading-tight">
              Ready to scale from Day 1.
            </h2>
            <ul className="space-y-4">
              {["Full-stack web app", "Mobile-responsive", "Ready to scale"].map((item, i) => (
                <li key={i} className="flex items-center gap-4 text-2xl font-bold">
                  <div className="w-8 h-8 bg-ink text-white flex items-center justify-center rounded-full text-sm">✓</div>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Pain / Urgency */}
      <section className="px-6 py-24 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display text-4xl md:text-7xl font-bold mb-12 tracking-tighter">
            Time is working against you.
          </h2>
          <p className="text-2xl font-bold mb-12 text-ink/60">Every week you don't launch:</p>
          
          <div className="space-y-6 mb-16">
            {["— you lose momentum", "— you lose potential users", "— you lose opportunities"].map((item, i) => (
              <div key={i} className="text-3xl md:text-4xl font-display font-bold text-red-500 italic">
                {item}
              </div>
            ))}
          </div>

          <div className="p-12 border-2 border-ink bg-soft-yellow relative">
            <Doodle className="absolute -top-6 -left-6 text-3xl rotate-[-15deg]">Meanwhile...</Doodle>
            <p className="text-2xl font-medium leading-relaxed">
              Most founders are stuck waiting months for developers to "finish" their product. And by the time it's ready?
            </p>
            <p className="text-4xl font-display font-bold mt-6 text-red-500">It's already too late.</p>
          </div>
        </div>
      </section>

      {/* Why Founders Fail - Infographic */}
      <section className="px-6 py-24 bg-ink text-white">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="font-display text-4xl md:text-6xl font-bold mb-8">Why Most Startups Never Launch</h2>
          <p className="text-xl text-white/60 mb-16 max-w-3xl mx-auto">
            Founders pour money into development, but without a structured process, that investment disappears into endless revisions, missed deadlines, and half-built products.
          </p>

          <div className="relative py-20">
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-white/10 -translate-y-1/2 hidden md:block" />
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
              {[
                { step: "1", title: "Idea", desc: "Founder has a great idea", icon: "🏢" },
                { step: "2", title: "Hire", desc: "Hires a dev team or freelancer", icon: "💸" },
                { step: "3", title: "Delays", desc: "Months of delays, scope creep, rising costs", icon: "❌" },
                { step: "4", title: "Burn", desc: "Burns through runway. Still no product.", icon: "🔥" }
              ].map((item, i) => (
                <div key={i} className="flex flex-col items-center">
                  <div className="w-16 h-16 bg-white text-ink border-2 border-white flex items-center justify-center text-3xl mb-6 shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)]">
                    {item.icon}
                  </div>
                  <h4 className="font-bold mb-2">{item.title}</h4>
                  <p className="text-sm text-white/60">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 p-8 border-2 border-white bg-white/5 inline-block rotate-[-1deg]">
            <p className="text-2xl font-bold text-soft-yellow mb-2">90% of startups fail</p>
            <p className="text-lg italic opacity-60">(Here's why...)</p>
          </div>

          <div className="mt-12 flex justify-center items-center gap-4 text-3xl font-display font-bold text-pastel-mint">
            <span>✓ 14 days</span>
            <ArrowRight className="w-8 h-8" />
            <span>Live product</span>
          </div>
        </div>
      </section>

      {/* Truth & Promise */}
      <section className="px-6 py-24 bg-white text-center">
        <div className="max-w-4xl mx-auto">
          <h4 className="font-bold uppercase tracking-widest text-sm mb-6 text-ink/40">THE TRUTH IS…</h4>
          <h2 className="font-display text-4xl md:text-7xl font-bold mb-20 tracking-tighter">
            Startups don't fail because of bad ideas. <span className="text-red-500 italic">They fail because they never ship.</span>
          </h2>

          <div className="p-12 md:p-24 bg-pastel-mint border-2 border-ink relative">
            <Sticker className="-top-6 -right-6 bg-electric-blue text-white">Our Promise</Sticker>
            <h3 className="font-display text-4xl md:text-6xl font-bold mb-8">In the next 14 days… You could have a real, working product.</h3>
            <p className="text-2xl font-medium mb-12 text-ink/70">Not a mockup. Not a prototype.</p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
              {[
                { text: "show investors", icon: "→" },
                { text: "onboard users", icon: "→" },
                { text: "start growing immediately", icon: "→" }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-xl font-bold">
                  <span className="text-electric-blue">{item.icon}</span>
                  {item.text}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Problems */}
      <section className="px-6 py-24 bg-soft-yellow border-y-2 border-ink">
        <div className="max-w-4xl mx-auto text-center">
          <h4 className="font-bold uppercase tracking-widest text-sm mb-6 text-ink/40">BUT INSTEAD…</h4>
          <h2 className="font-display text-4xl md:text-6xl font-bold mb-12">You're probably dealing with:</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {[
              "✕ unclear timelines",
              "✕ rising costs",
              "✕ constant back-and-forth",
              "✕ developers who disappear or delay"
            ].map((item, i) => (
              <div key={i} className="p-6 border-2 border-ink bg-white text-xl font-bold rotate-[1deg] even:rotate-[-1deg]">
                {item}
              </div>
            ))}
          </div>
          <p className="text-2xl font-handwriting text-ink/60">That's exactly why we built this.</p>
        </div>
      </section>

      {/* Introducing */}
      <section className="px-6 py-24 bg-white relative overflow-hidden">
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <h4 className="font-bold uppercase tracking-widest text-sm mb-6 text-electric-blue">INTRODUCING</h4>
          <h2 className="font-display text-6xl md:text-9xl font-bold mb-8 tracking-tighter">MVP Sprint</h2>
          <p className="text-2xl md:text-3xl font-medium mb-12 max-w-3xl mx-auto">
            A structured system designed to take you from idea → working product in 14 days.
          </p>
          
          <ScrapbookCard className="bg-ink text-white p-12 md:p-20 rotate-[1deg] relative">
            <Tape className="-top-4 left-1/2 -translate-x-1/2" />
            <p className="text-2xl md:text-4xl font-display font-bold mb-8 italic">
              "This is NOT a typical dev service. We don't sell hours. We deliver outcomes."
            </p>
          </ScrapbookCard>
        </div>
      </section>

      {/* Where You Are vs Where You'll Be */}
      <section className="px-6 py-24 bg-pastel-mint border-y-2 border-ink">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h4 className="font-bold uppercase tracking-widest text-sm mb-4">THE MVP SPRINT</h4>
            <h2 className="font-display text-4xl md:text-6xl font-bold">is a <span className="italic underline decoration-electric-blue">Shortcut</span></h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border-2 border-ink bg-white shadow-[12px_12px_0px_0px_rgba(26,26,26,1)]">
            <div className="p-12 border-b-2 md:border-b-0 md:border-r-2 border-ink bg-red-50/50">
              <h3 className="font-display text-2xl font-bold mb-8 flex items-center gap-2">
                <XCircle className="text-red-500" /> Where You Are Now:
              </h3>
              <ul className="space-y-4">
                {[
                  "Searching for reliable developers",
                  "Months of back-and-forth",
                  "Budget overruns and scope creep",
                  "No clear deadline or accountability",
                  "Hoping the product actually ships"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-lg font-medium opacity-60">
                    <span>✕</span> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-12 bg-green-50/50">
              <h3 className="font-display text-2xl font-bold mb-8 flex items-center gap-2">
                <CheckCircle2 className="text-green-500" /> Where You'll Be:
              </h3>
              <ul className="space-y-4">
                {[
                  "One dedicated team, start to finish",
                  "Clear 14-day timeline",
                  "Fixed scope, no surprises",
                  "Ship-It Guarantee built in",
                  "Live product in your hands"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-lg font-bold">
                    <span className="text-green-500">✔</span> {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-12 text-center">
            <p className="text-3xl font-display font-bold">
              🤮 Stuck forever <ArrowRight className="inline-block mx-4" /> 🚀 Launched & growing!
            </p>
          </div>
        </div>
      </section>

      {/* What we'll build - Visual Flow */}
      <section className="px-6 py-24 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="font-display text-4xl md:text-6xl font-bold mb-8">What we'll build in the Sprint</h2>
          <p className="text-xl text-ink/60 mb-16 max-w-2xl mx-auto">
            In just 14 days, you'll have a complete, <span className="font-bold text-ink">production-ready MVP</span> — from architecture to deployment.
          </p>

          <div className="flex flex-col md:flex-row justify-center items-center gap-8 mb-20">
            {["Phase 1 — Blueprint", "Phase 2 — Build", "Phase 3 — Launch"].map((phase, i) => (
              <React.Fragment key={i}>
                <div className="p-8 border-2 border-ink bg-soft-yellow font-display font-bold text-2xl rotate-[1deg] even:rotate-[-1deg]">
                  {phase}
                </div>
                {i < 2 && <ArrowRight className="w-8 h-8 rotate-90 md:rotate-0" />}
              </React.Fragment>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ScrapbookCard className="bg-white p-4 rotate-[-2deg]">
              <img src="https://picsum.photos/seed/wireframe/400/300" alt="Wireframe" className="w-full h-auto border border-ink mb-4" referrerPolicy="no-referrer" />
              <div className="font-bold uppercase text-xs tracking-widest">Wireframe</div>
            </ScrapbookCard>
            <ScrapbookCard className="bg-white p-4 rotate-[1deg]">
              <img src="https://picsum.photos/seed/code/400/300" alt="Code" className="w-full h-auto border border-ink mb-4" referrerPolicy="no-referrer" />
              <div className="font-bold uppercase text-xs tracking-widest">Code Editor</div>
            </ScrapbookCard>
            <ScrapbookCard className="bg-white p-4 rotate-[-1deg]">
              <img src="https://picsum.photos/seed/live/400/300" alt="Live App" className="w-full h-auto border border-ink mb-4" referrerPolicy="no-referrer" />
              <div className="font-bold uppercase text-xs tracking-widest text-electric-blue">Live App 🚀</div>
            </ScrapbookCard>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="px-6 py-24 bg-ink text-white">
        <div className="max-w-7xl mx-auto">
          <h4 className="font-bold uppercase tracking-widest text-sm mb-4 text-soft-yellow text-center">THE PROCESS</h4>
          <h2 className="font-display text-4xl md:text-6xl font-bold mb-20 text-center">Here's how it works:</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            {[
              { step: "01", title: "Step 1: Blueprint", desc: "We define exactly what needs to be built (and what doesn't)", color: "bg-soft-yellow text-ink" },
              { step: "02", title: "Step 2: Build", desc: "We design and develop your MVP", color: "bg-pastel-mint text-ink" },
              { step: "03", title: "Step 3: Launch", desc: "You get a live product ready to demo and grow", color: "bg-electric-blue text-white" }
            ].map((item, i) => (
              <div key={i} className="relative z-10 p-8 border border-white/20 bg-white/5">
                <div className={`w-16 h-16 ${item.color} border-2 border-white flex items-center justify-center text-3xl font-display font-bold mb-8 shadow-[4px_4px_0px_0px_rgba(255,255,255,0.1)]`}>
                  {item.step}
                </div>
                <h3 className="text-3xl font-display font-bold mb-4">{item.title}</h3>
                <p className="text-xl text-white/60">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deliverables */}
      <section className="px-6 py-24 bg-white border-y-2 border-ink">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-16 items-start">
            <div className="lg:w-1/3 sticky top-32">
              <h2 className="font-display text-5xl font-bold mb-6">What you'll get:</h2>
              <p className="text-xl font-medium text-ink/70">Everything you need to launch and scale your vision.</p>
              <Doodle className="mt-8 text-2xl">No fluff. Just outcomes. 🛠️</Doodle>
            </div>
            <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                "Fully functional MVP (up to 5 core features)",
                "Clean, scalable backend",
                "Authentication & core systems",
                "UI/UX designed for real users",
                "Deployment (live product)",
                "Full documentation & handoff"
              ].map((item, i) => (
                <ScrapbookCard key={i} className="bg-white p-8 group hover:bg-electric-blue hover:text-white transition-colors">
                  <div className="flex items-start gap-4">
                    <CheckCircle2 className="w-6 h-6 shrink-0 mt-1" />
                    <span className="text-lg font-bold">{item}</span>
                  </div>
                </ScrapbookCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bonuses */}
      <section className="px-6 py-24 bg-soft-yellow">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex justify-center gap-1 mb-4">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-6 h-6 fill-ink text-ink" />)}
            </div>
            <h2 className="font-display text-4xl md:text-6xl font-bold mb-4">50+ founders have launched with MVP Sprint</h2>
            <p className="text-xl font-medium text-ink/60 italic">Plus, included at no extra cost:</p>
          </div>
          
          <div className="space-y-6 mb-12">
            {[
              { title: "📋 Investor Launch Kit", desc: "Pitch deck template, product one-pager, and demo walkthrough — everything you need to approach investors with confidence.", value: "FREE (Value: $2,500)" },
              { title: "🛡️ 30-Day Post-Launch Support", desc: "Bug fixes, performance monitoring, and priority support for a full month after launch. We don't disappear after delivery.", value: "FREE (Value: $3,000)" },
              { title: "📈 Growth Launch Setup", desc: "Analytics integration, SEO basics, and user tracking so you can measure traction from day one.", value: "FREE (Value: $1,500)" },
              { title: "📦 Full Codebase + Documentation", desc: "Clean, well-documented code you fully own. Continue building with any team — no vendor lock-in.", value: "FREE (Value: $2,000)" }
            ].map((item, i) => (
              <div key={i} className="p-8 border-2 border-ink bg-white shadow-[6px_6px_0px_0px_rgba(26,26,26,1)]">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                  <h3 className="text-2xl font-bold">{item.title}</h3>
                  <span className="font-display text-lg text-electric-blue font-bold">{item.value}</span>
                </div>
                <p className="text-lg text-ink/70">{item.desc}</p>
              </div>
            ))}
          </div>
          
          <div className="p-12 bg-ink text-white border-2 border-ink text-center relative">
            <Tape className="-top-4 left-1/2 -translate-x-1/2" />
            <div className="text-sm uppercase tracking-widest mb-2 opacity-60">Total added value</div>
            <div className="text-6xl font-display font-bold text-soft-yellow mb-8">$9,000+</div>
            <button onClick={onNext} className="btn-primary w-full md:w-auto text-xl px-12 py-4">
              Get My MVP Blueprint →
            </button>
            <p className="mt-4 text-sm opacity-60">Book your free strategy call. No obligation.</p>
          </div>
        </div>
      </section>

      {/* ROI Comparison */}
      <section className="px-6 py-24 bg-white border-y-2 border-ink overflow-x-auto">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-6xl font-bold mb-4">What founders typically spend on development</h2>
            <p className="text-xl font-medium text-ink/60 italic">…and what they actually get</p>
          </div>

          <table className="w-full border-collapse border-2 border-ink min-w-[800px]">
            <thead>
              <tr className="bg-ink text-white">
                <th className="p-6 border-2 border-ink text-left">You Spend On</th>
                <th className="p-6 border-2 border-ink text-left">What You Get</th>
                <th className="p-6 border-2 border-ink text-left">Your ROI</th>
              </tr>
            </thead>
            <tbody>
              {[
                { spend: "☕ A freelancer from a job board", get: "Missed deadlines, partial code", roi: "Wasted months, start over" },
                { spend: "🏗️ A dev agency ($50K–$200K)", get: "6-month timeline, enterprise bloat", roi: "Burned runway, late to market" },
                { spend: "🧑‍💻 Hiring a full-time developer", get: "$8K/mo salary + management overhead", roi: "Maybe an MVP in 3–6 months" },
                { spend: "🔨 No-code tools (DIY)", get: "Limited features, can't scale", roi: "Rebuild from scratch later" },
                { spend: "⚡ MVP Sprint", get: "Live product in 14 days + $9K bonuses", roi: "Launch fast. Validate. Grow.", highlight: true }
              ].map((row, i) => (
                <tr key={i} className={row.highlight ? "bg-soft-yellow font-bold" : "bg-white"}>
                  <td className="p-6 border-2 border-ink">{row.spend}</td>
                  <td className="p-6 border-2 border-ink">{row.get}</td>
                  <td className="p-6 border-2 border-ink">{row.roi}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="mt-16 text-center max-w-3xl mx-auto">
            <p className="text-2xl font-medium mb-12">
              Your development budget can disappear into months of delays… or <span className="font-bold text-electric-blue">get you a live product in 14 days.</span>
            </p>
            <button onClick={onNext} className="btn-primary text-xl px-12 py-4 mb-4">
              Get My MVP Blueprint →
            </button>
            <p className="text-sm opacity-60">Book your free strategy call. Start in the next 2 minutes.</p>
          </div>
        </div>
      </section>

      {/* Guarantee */}
      <section className="px-6 py-24 bg-electric-blue text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-10 left-10 text-9xl font-display font-bold rotate-12">14 DAYS</div>
          <div className="absolute bottom-10 right-10 text-9xl font-display font-bold -rotate-12">GUARANTEED</div>
        </div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-block px-4 py-2 bg-white text-ink font-bold uppercase tracking-widest mb-8 rotate-[-2deg]">
            Our Promise
          </div>
          <h2 className="font-display text-5xl md:text-7xl font-bold mb-12">
            The Ship-It Guarantee
          </h2>
          <p className="text-3xl font-bold mb-12">
            If your MVP isn’t ready in 14 days, <span className="text-soft-yellow italic">we keep building for free.</span>
          </p>
          
          <ScrapbookCard className="bg-white text-ink p-12 text-left max-w-2xl mx-auto rotate-[1deg]">
            <p className="text-2xl font-bold mb-6">And if you're not happy by Day 5?</p>
            <p className="text-xl font-medium text-ink/70 mb-8">
              You walk away with a full refund and keep the designs.
            </p>
            <div className="flex items-center gap-2 text-electric-blue font-bold">
              <ShieldCheck className="w-6 h-6" />
              100% Risk-Free
            </div>
          </ScrapbookCard>
        </div>
      </section>

      {/* Why This Works */}
      <section className="px-6 py-24 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display text-4xl md:text-6xl font-bold mb-12">Why this works (when others don't):</h2>
          <div className="space-y-12 text-left">
            <div className="p-8 border-2 border-ink bg-pastel-mint rotate-[-1deg]">
              <p className="text-2xl md:text-4xl font-display font-bold mb-4">
                Most dev teams sell time. <ArrowRight className="inline-block mx-2" /> <span className="text-electric-blue">We sell a finished product.</span>
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                {["No chasing updates.", "No managing developers.", "No uncertainty."].map((text, i) => (
                  <div key={i} className="flex items-center gap-2 font-bold">
                    <CheckCircle2 className="text-electric-blue" />
                    {text}
                  </div>
                ))}
              </div>
              <p className="mt-8 text-3xl font-display font-bold text-center">Just execution.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Who This Is For */}
      <section className="px-6 py-24 bg-ink text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-6xl font-bold mb-6">Who MVP Sprint is Perfect For</h2>
            <p className="text-xl text-white/60 mb-12">Built for action-takers who are ready to move — not people still "thinking about it."</p>
            <button onClick={onNext} className="btn-primary text-xl px-12 py-4">
              Get My MVP Blueprint →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                title: "💡 First-Time Founders Who:", 
                items: ["Have a validated idea but no technical co-founder", "Need to prove the concept to investors or early users", "Want to move fast without learning to code", "Are ready to invest in getting their vision built right"]
              },
              { 
                title: "🏢 Existing Business Owners Who:", 
                items: ["Want to launch a new digital product or SaaS", "Are tired of unreliable dev teams and broken timelines", "Need a working product — not another 'almost done'", "Value speed and accountability over cheap hourly rates"]
              },
              { 
                title: "🚀 Pre-Seed / Seed Startups Who:", 
                items: ["Need a demo-ready product for investor meetings", "Want to onboard beta users and start collecting data", "Can't afford to wait 6 months for a first version", "Want professional quality without agency-level budgets"]
              }
            ].map((segment, i) => (
              <div key={i} className="p-8 border-2 border-white bg-white/5">
                <h3 className="font-display text-2xl font-bold mb-8 text-soft-yellow">{segment.title}</h3>
                <ul className="space-y-4">
                  {segment.items.map((item, j) => (
                    <li key={j} className="flex items-start gap-3 text-lg font-medium opacity-80">
                      <span className="text-soft-yellow mt-1">→</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fit Section */}
      <section className="px-6 py-24 bg-white border-y-2 border-ink">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="p-12 border-2 border-ink bg-green-50">
              <h3 className="font-display text-4xl font-bold mb-8 flex items-center gap-4">
                <CheckCircle2 className="text-green-500 w-10 h-10" /> This Sprint IS:
              </h3>
              <ul className="space-y-6">
                {[
                  "You have a clear idea or product direction",
                  "You want to launch fast",
                  "You have budget allocated"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-4 text-2xl font-bold">
                    <span className="text-green-500">✔</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-12 border-2 border-ink bg-red-50 opacity-60">
              <h3 className="font-display text-4xl font-bold mb-8 flex items-center gap-4">
                <XCircle className="text-red-500 w-10 h-10" /> This is NOT for:
              </h3>
              <ul className="space-y-6">
                {[
                  "Just exploring",
                  "No timeline",
                  "No budget"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-4 text-2xl font-bold">
                    <span className="text-red-500">✖</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Results Showcase */}
      <section className="px-6 py-24 bg-soft-yellow">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-6xl font-bold mb-6">See what's possible when you <span className="italic underline">actually ship</span></h2>
            <p className="text-xl font-medium text-ink/60 max-w-3xl mx-auto">
              These founders stopped waiting and started building. They all started exactly where you are — with an idea and a decision to move.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: "JR — Founder, SaaS", result: "Launched MVP, secured $150K seed round within 3 weeks of going live" },
              { name: "KL — E-commerce", result: "From idea to 500 paying users in the first month after launch" },
              { name: "AM — Health Tech", result: "Built a patient portal that 3 clinics adopted immediately" },
              { name: "TS — Marketplace", result: "Went live in 12 days — now processing $50K/mo in transactions" }
            ].map((item, i) => (
              <ScrapbookCard key={i} className="bg-white p-8 rotate-[1deg] even:rotate-[-1deg]">
                <h4 className="font-bold text-xl mb-4 text-electric-blue">{item.name}</h4>
                <p className="text-lg font-medium">{item.result}</p>
              </ScrapbookCard>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-6 py-24 bg-white border-y-2 border-ink">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display text-4xl md:text-6xl font-bold mb-20 text-center">What founders are saying</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: "Jason R. — SaaS Founder", quote: "I spent 4 months with another team and had nothing to show. Elden Dev shipped my entire MVP in 11 days. I used it to close my first investor meeting. Unreal." },
              { name: "Karen L. — E-commerce Founder", quote: "The blueprint phase alone was worth it. They helped me cut 60% of the features I thought I needed. Launched lean, validated fast." },
              { name: "Alex M. — Health Tech CEO", quote: "As a non-technical founder, I was nervous. But the process was completely transparent. I knew exactly what was being built and when. Zero surprises." },
              { name: "Tyler S. — Marketplace Founder", quote: "We're now doing $50K/month on a product that was built in 12 days. The ROI is insane. Best investment I've made as a founder." },
              { name: "Natasha P. — EdTech Founder", quote: "I tried no-code first. Hit every limitation within a week. Elden Dev took my vision and built something that actually scales. Plus the post-launch support saved me twice." },
              { name: "David V. — Fintech Founder", quote: "The Ship-It Guarantee made it a no-brainer. But honestly? They delivered on Day 13. The product quality was better than what I got from a $80K agency project years ago." }
            ].map((item, i) => (
              <ScrapbookCard key={i} className="bg-white p-8 relative">
                <Quote className="w-8 h-8 mb-4 text-electric-blue opacity-20" />
                <p className="text-lg font-medium mb-6 italic leading-relaxed">"{item.quote}"</p>
                <div className="font-bold text-ink">{item.name}</div>
              </ScrapbookCard>
            ))}
          </div>
        </div>
      </section>

      {/* Options */}
      <section className="px-6 py-24 bg-pastel-mint">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="font-display text-4xl md:text-6xl font-bold mb-16">You have two options:</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-12 border-2 border-ink bg-white opacity-40 grayscale">
              <h3 className="font-display text-3xl font-bold mb-6">Option 1</h3>
              <p className="text-xl font-medium">Wait months, deal with delays, and hope your product gets finished</p>
            </div>
            <div className="p-12 border-2 border-ink bg-white shadow-[12px_12px_0px_0px_rgba(26,26,26,1)] relative">
              <Sticker className="-top-4 -right-4 bg-electric-blue text-white">Recommended</Sticker>
              <h3 className="font-display text-3xl font-bold mb-6">Option 2</h3>
              <p className="text-xl font-bold">Launch your MVP in 14 days and start moving forward immediately</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-6 py-32 bg-white text-center relative overflow-hidden">
        <Tape className="top-20 left-1/4" />
        <Tape className="bottom-20 right-1/4 rotate-45" />
        
        <div className="max-w-4xl mx-auto relative z-10">
          <h2 className="font-display text-5xl md:text-8xl font-bold mb-12 tracking-tighter">
            Get Your <span className="text-electric-blue">MVP Blueprint</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 text-left">
            {[
              { icon: <MessageCircle />, text: "30-minute strategy call" },
              { icon: <FileText />, text: "Clear build plan" },
              { icon: <Clock />, text: "Timeline + cost breakdown" }
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4 p-6 border-2 border-ink bg-soft-yellow shadow-[4px_4px_0px_0px_rgba(26,26,26,1)]">
                {item.icon}
                <span className="font-bold">{item.text}</span>
              </div>
            ))}
          </div>
          
          <button onClick={onNext} className="btn-primary text-2xl px-12 py-6 mb-8">
            Book My Free Strategy Call →
          </button>
          <p className="text-sm font-bold uppercase tracking-widest opacity-60 mb-12">No obligation. Just clarity.</p>

          <div className="max-w-2xl mx-auto">
            <p className="text-2xl font-medium mb-4">Your idea doesn't need more time. <span className="font-bold text-ink">It needs execution.</span></p>
            <p className="text-3xl font-display font-bold text-electric-blue">And you could be live in 14 days.</p>
          </div>
        </div>
      </section>

      <FAQ />

      <Footer />
    </div>
  );
};

// --- Landing Page B ---
const LandingPageB = ({ onNext }: { onNext: () => void }) => {
  return (
    <div className="pt-24 bg-white">
      {/* Hero Variant B - Split Layout */}
      <section className="min-h-[90vh] flex flex-col lg:flex-row border-b-2 border-ink">
        <div className="lg:w-1/2 p-12 md:p-24 flex flex-col justify-center bg-white border-r-2 border-ink relative">
          <Sticker className="top-12 left-12 bg-pastel-mint">14-Day MVP Sprint</Sticker>
          <h1 className="font-display text-6xl md:text-8xl font-bold tracking-tighter leading-none mb-8">
            Launch your <span className="bg-electric-blue text-white px-4">MVP</span> in 14 days.
          </h1>
          <p className="text-2xl font-bold mb-12 text-ink/80 max-w-lg">
            Or we keep building for free. Get a working product you can demo, validate, and grow — without the risk of traditional development.
          </p>
          <button onClick={onNext} className="btn-primary self-start flex items-center gap-2 text-xl px-10 py-5">
            Get My MVP Blueprint →
          </button>
          <Doodle className="mt-12 text-xl font-bold">100% Risk-Free. Guaranteed. 🤝</Doodle>
        </div>
        <div className="lg:w-1/2 bg-soft-yellow p-12 md:p-24 flex items-center justify-center relative overflow-hidden">
          <div className="relative w-full max-w-md">
            <Tape className="top-0 right-0 z-10" />
            <ScrapbookCard className="bg-white p-10 rotate-[-3deg] shadow-[12px_12px_0px_0px_rgba(26,26,26,1)]">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <div className="space-y-4">
                <div className="h-4 bg-ink/5 rounded w-3/4" />
                <div className="h-4 bg-ink/5 rounded w-full" />
                <div className="h-4 bg-ink/5 rounded w-5/6" />
                <div className="h-32 bg-electric-blue/10 rounded w-full flex items-center justify-center">
                  <Rocket className="w-12 h-12 text-electric-blue" />
                </div>
                <div className="h-4 bg-ink/5 rounded w-1/2" />
              </div>
            </ScrapbookCard>
            <Sticker className="bottom-0 -left-10 bg-ink text-white px-4 py-2 rotate-12">Live in 14 days</Sticker>
          </div>
        </div>
      </section>

      {/* Section Flow Change - Problem First */}
      <section className="px-6 py-24 bg-ink text-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="font-display text-5xl md:text-7xl font-bold mb-8 leading-none">
              The Truth: Most startups fail because they <span className="text-red-500 italic underline">never ship.</span>
            </h2>
            <p className="text-2xl text-white/60 mb-12">
              Development drags for months. Costs spiral. Communication breaks down. By the time it's ready — it’s too late. We fixed that.
            </p>
            <div className="space-y-6">
              {[
                "Fixed 14-day delivery timeline",
                "Fixed scope. No surprises.",
                "Professional quality, startup speed"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 text-xl font-bold">
                  <div className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-sm">{i+1}</div>
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <ScrapbookCard className="bg-soft-yellow text-ink p-8 rotate-[-2deg]">
              <Clock className="w-10 h-10 mb-4" />
              <div className="font-bold">14 Days</div>
              <div className="text-sm opacity-60">Guaranteed Delivery</div>
            </ScrapbookCard>
            <ScrapbookCard className="bg-pastel-mint text-ink p-8 rotate-[3deg]">
              <ShieldCheck className="w-10 h-10 mb-4" />
              <div className="font-bold">Fixed Scope</div>
              <div className="text-sm opacity-60">No Surprises</div>
            </ScrapbookCard>
            <ScrapbookCard className="bg-electric-blue text-white p-8 rotate-[1deg] col-span-2">
              <Quote className="w-8 h-8 mb-4 opacity-50" />
              <p className="font-bold italic">"Finally a team that delivers on time. We were live in 12 days."</p>
            </ScrapbookCard>
          </div>
        </div>
      </section>

      {/* Offer & Process Combined */}
      <section className="px-6 py-24 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="font-display text-5xl md:text-7xl font-bold mb-6">The MVP Sprint System</h2>
            <p className="text-2xl font-medium text-ink/60">We take you from idea to working product in 14 days.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "1. Blueprint", desc: "We define exactly what needs to be built — no guesswork, no bloat.", icon: <Target className="w-12 h-12" /> },
              { title: "2. Build", desc: "We design, develop, and deploy your MVP with clean, scalable code.", icon: <Code2 className="w-12 h-12" /> },
              { title: "3. Launch", desc: "You get a working product ready to demo, test, or grow immediately.", icon: <Rocket className="w-12 h-12" /> }
            ].map((item, i) => (
              <div key={i} className="p-12 border-2 border-ink bg-white hover:bg-soft-yellow transition-colors group">
                <div className="mb-8 text-electric-blue group-hover:scale-110 transition-transform">{item.icon}</div>
                <h3 className="text-3xl font-display font-bold mb-4">{item.title}</h3>
                <p className="text-xl text-ink/70">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deliverables & Value Stack Combined */}
      <section className="px-6 py-24 bg-pastel-mint border-y-2 border-ink">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <div>
              <h2 className="font-display text-5xl font-bold mb-12">What you get:</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  "Fully functional MVP",
                  "Scalable backend",
                  "Auth & User systems",
                  "UI/UX design",
                  "Live deployment",
                  "Full codebase ownership"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 p-4 bg-white border-2 border-ink font-bold">
                    <CheckCircle2 className="text-electric-blue" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-ink text-white p-12 border-2 border-ink relative">
              <Sticker className="-top-4 -right-4 bg-soft-yellow text-ink">Free Bonuses</Sticker>
              <h3 className="font-display text-3xl font-bold mb-8 text-pastel-mint">Value Stack:</h3>
              <div className="space-y-4 mb-8">
                {[
                  "Investor Launch Kit ($2,500)",
                  "30-Day Post-Launch Support ($3,000)",
                  "Growth Launch Setup ($1,500)",
                  "Full Documentation ($2,000)"
                ].map((item, i) => (
                  <div key={i} className="flex justify-between border-b border-white/20 pb-2">
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <div className="text-4xl font-display font-bold text-soft-yellow">Total: $9,000+ Added Value</div>
            </div>
          </div>
        </div>
      </section>

      {/* Guarantee & CTA */}
      <section className="px-6 py-32 bg-soft-yellow text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-5xl md:text-8xl font-bold mb-8 tracking-tighter">The Ship-It Guarantee</h2>
          <p className="text-2xl md:text-3xl font-bold mb-12">
            If your MVP isn’t ready in 14 days, we keep building for free. <span className="italic">Not happy at Day 5? Full refund.</span>
          </p>
          <button onClick={onNext} className="btn-primary text-2xl px-12 py-6 flex items-center gap-4 mx-auto">
            Get Your Free MVP Blueprint
            <ArrowRight />
          </button>
          <div className="mt-12 flex justify-center gap-8 font-bold uppercase tracking-widest text-sm opacity-60">
            <div className="flex items-center gap-2"><MessageCircle className="w-4 h-4" /> 30-min call</div>
            <div className="flex items-center gap-2"><FileText className="w-4 h-4" /> Build plan</div>
            <div className="flex items-center gap-2"><Clock className="w-4 h-4" /> Cost breakdown</div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

// --- Thank You Page ---
const ThankYouPage = ({ onReset }: { onReset: () => void }) => {
  return (
    <div className="pt-24 min-h-screen bg-white flex flex-col">
      <section className="flex-grow px-6 py-20 flex items-center justify-center relative overflow-hidden">
        <Doodle className="absolute top-40 left-20 text-4xl rotate-12">Success! 🎉</Doodle>
        <Doodle className="absolute bottom-40 right-20 text-3xl -rotate-12">Let's build it.</Doodle>
        
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="w-24 h-24 bg-electric-blue border-4 border-ink rounded-full flex items-center justify-center mx-auto mb-8 shadow-[6px_6px_0px_0px_rgba(26,26,26,1)]"
          >
            <CheckCircle2 className="w-12 h-12 text-white" />
          </motion.div>
          
          <h1 className="font-display text-5xl md:text-7xl font-bold mb-6 tracking-tighter">
            You're all set!
          </h1>
          <p className="text-2xl font-medium text-ink/70 mb-12">
            Your request for an MVP Blueprint has been received. Check your email for the next steps and your strategy call invitation.
          </p>
          
          <div className="p-8 border-2 border-ink bg-soft-yellow shadow-[8px_8px_0px_0px_rgba(26,26,26,1)] text-left mb-12">
            <h3 className="font-display text-2xl font-bold mb-4">What happens next?</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="font-bold text-electric-blue">1.</span>
                <span>Check your inbox for a confirmation email.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-bold text-electric-blue">2.</span>
                <span>We'll review your idea and prepare for our call.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-bold text-electric-blue">3.</span>
                <span>During the call, we'll map out your 14-day sprint.</span>
              </li>
            </ul>
          </div>
          
          <button onClick={onReset} className="text-ink font-bold hover:underline">
            ← Back to home
          </button>
        </div>
      </section>
      <Footer />
    </div>
  );
};

// --- Main App ---
export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('landing-a');

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  return (
    <div className="min-h-screen selection:bg-electric-blue selection:text-white">
      <Nav onNavigate={setCurrentPage} />
      
      <AnimatePresence mode="wait">
        <motion.div
          key={currentPage}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          {currentPage === 'landing-a' && (
            <LandingPageA onNext={() => setCurrentPage('thank-you')} />
          )}
          {currentPage === 'landing-b' && (
            <LandingPageB onNext={() => setCurrentPage('thank-you')} />
          )}
          {currentPage === 'thank-you' && (
            <ThankYouPage onReset={() => setCurrentPage('landing-a')} />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
