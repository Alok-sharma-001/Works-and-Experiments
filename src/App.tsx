import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Database, 
  Cpu, 
  Rocket, 
  ArrowRight, 
  Globe, 
  Monitor, 
  MemoryStick as Memory,
  Linkedin,
  Github,
  FlaskConical
} from 'lucide-react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-editorial-bg/80 backdrop-blur-2xl border-b border-editorial-black/10 py-4' : 'bg-transparent py-6'}`}>
      <div className="flex items-center justify-between px-6 md:px-16 max-w-7xl mx-auto">
        <div className="flex items-center gap-6">
          <div className="w-10 h-10 bg-editorial-black flex items-center justify-center text-white text-[10px] font-sans font-bold tracking-widest shrink-0">
            DSA
          </div>
          <span className="font-sans text-[10px] uppercase tracking-[0.4em] font-black hidden sm:block">Archive No. 042</span>
        </div>
        <div className="hidden md:flex gap-12 font-sans text-[10px] uppercase tracking-[0.2em] font-bold">
          <a href="#case-studies" className="hover:text-editorial-gold border-b border-editorial-black pb-1">Case Studies</a>
          <a href="#topology" className="hover:text-editorial-gold transition-colors">Topology</a>
          <a href="#architecture" className="hover:text-editorial-gold transition-colors">Architecture</a>
          <a href="#contact" className="hover:text-editorial-gold transition-colors">Contact</a>
        </div>
        <button className="px-6 py-2.5 bg-editorial-black text-white font-sans text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-editorial-gold transition-all active:scale-95 cursor-pointer">
          Init Session
        </button>
      </div>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative px-6 md:px-16 pt-32 pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto w-full z-10 grid grid-cols-12 relative items-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="col-span-12 md:col-span-8 relative z-10"
        >
          <div className="mb-8 flex items-center gap-4">
            <span className="text-[10px] uppercase tracking-[0.5em] font-sans font-bold text-editorial-gold">Intelligence Engineered</span>
            <div className="h-px w-16 bg-editorial-gold/50"></div>
          </div>
          
          <h1 className="text-[80px] md:text-[130px] leading-[0.8] font-black tracking-tighter uppercase mb-10">
            Systems<br/>
            <span className="italic font-light font-serif capitalize text-editorial-accent tracking-normal">Architected</span>
          </h1>
          
          <div className="grid grid-cols-12 gap-8 mt-2">
            <div className="col-span-12 md:col-span-10">
              <p className="text-sm md:text-base leading-relaxed text-editorial-muted border-l-2 border-editorial-black/10 pl-6 mb-12 max-w-xl">
                A deep dive into the engineering of contemporary intelligent systems. Investigating how complex data visions manifest across scalable architectures in the modern era.
              </p>
              
              <div className="flex flex-wrap items-center gap-8">
                <button className="px-10 py-5 bg-editorial-black text-white font-sans text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-editorial-gold transition-all shadow-xl shadow-editorial-black/10 active:scale-95 cursor-pointer text-center">
                  Explore Research
                </button>
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase tracking-widest font-sans opacity-40 italic">01 / 05 Series</span>
                  <span className="text-[9px] uppercase tracking-[0.5em] font-bold">2026 Edition</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, delay: 0.3, ease: 'easeOut' }}
          className="col-span-12 md:col-span-4 hidden lg:block relative"
        >
          <div className="glass-panel w-full aspect-[3/4] p-2 plate-shadow relative z-10">
            <div className="flex-grow bg-[#E8E4DB] h-full relative flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center opacity-10">
                <div className="w-[400px] h-[400px] border border-editorial-black rounded-full scale-125"></div>
                <div className="w-[300px] h-[300px] border border-editorial-black rounded-full absolute translate-x-12 translate-y-12"></div>
              </div>
              <div className="w-[80%] h-[80%] bg-white border border-editorial-black/5 shadow-inner flex items-center justify-center relative p-8">
                <Memory className="w-16 h-16 text-editorial-black opacity-20" />
                <div className="absolute bottom-4 left-4 text-[8px] font-sans text-editorial-black/40 uppercase tracking-widest">
                  Module No. 042 / A
                </div>
              </div>
            </div>
          </div>
          <div className="absolute -left-6 bottom-32 rotate-90 origin-left">
            <span className="text-[9px] uppercase tracking-[1em] font-sans text-editorial-black/20">Data Structures Dept.</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Topology = () => {
  return (
    <section className="py-24 px-6 md:px-16 bg-editorial-bg relative z-10 overflow-hidden border-t border-editorial-black/10" id="topology">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-24">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-12 bg-editorial-gold"></div>
            <span className="text-[10px] uppercase tracking-[0.5em] font-sans font-bold text-editorial-gold">Infrastructure Study</span>
            <div className="h-px w-12 bg-editorial-gold"></div>
          </div>
          <h2 className="text-[48px] md:text-[64px] tracking-[-0.04em] font-black font-serif text-editorial-black mb-6 uppercase">System <span className="italic font-light">Topology.</span></h2>
          <p className="text-sm uppercase tracking-[0.2em] text-editorial-muted max-w-xl mx-auto font-bold opacity-60">Visualizing high-performance neural architecture.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-16 items-start relative mt-8">
          {/* Node 1: Ingestion */}
          <motion.div 
            whileHover={{ y: -8 }}
            className="p-8 border border-editorial-black/10 bg-white/50 relative group"
          >
            <div className="w-12 h-12 bg-editorial-black flex items-center justify-center text-white mb-8">
              <Database className="w-6 h-6" />
            </div>
            <h4 className="text-[14px] font-bold uppercase tracking-[0.2em] text-editorial-black mb-4">Data Ingestion</h4>
            <p className="text-[13px] text-editorial-muted font-medium leading-relaxed mb-6">Real-time streaming & batch processing at petabyte scale.</p>
            <div className="flex gap-1.5">
              <div className="w-8 h-px bg-editorial-black/20"></div>
              <div className="w-12 h-px bg-editorial-black"></div>
              <div className="w-6 h-px bg-editorial-black/20"></div>
            </div>
          </motion.div>

          {/* Node 2: Processing (Center) */}
          <motion.div 
            whileHover={{ y: -8 }}
            className="p-8 bg-editorial-black text-white relative z-10 shadow-2xl group"
          >
            <div className="w-12 h-12 bg-editorial-gold flex items-center justify-center text-editorial-black mb-8">
              <Cpu className="w-6 h-6" />
            </div>
            <h4 className="text-[14px] font-bold uppercase tracking-[0.2em] mb-4">Neural Core</h4>
            <p className="text-[13px] opacity-70 font-medium leading-relaxed mb-6">Distributed training and inference using accelerator clusters.</p>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 text-[9px] font-bold uppercase tracking-widest">
              <span className="w-1 h-1 rounded-full bg-white animate-pulse"></span> Active Index
            </div>
          </motion.div>

          {/* Node 3: Deployment */}
          <motion.div 
            whileHover={{ y: -8 }}
            className="p-8 border border-editorial-black/10 bg-white/50 relative group"
          >
            <div className="w-12 h-12 bg-editorial-black flex items-center justify-center text-white mb-8">
              <Rocket className="w-6 h-6" />
            </div>
            <h4 className="text-[14px] font-bold uppercase tracking-[0.2em] text-editorial-black mb-4">Edge Deployment</h4>
            <p className="text-[13px] text-editorial-muted font-medium leading-relaxed mb-6">Global model serving via optimized runtimes.</p>
            <div className="flex gap-4 text-editorial-black/40">
              <Globe className="w-4 h-4" />
              <Monitor className="w-4 h-4" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const CaseStudyCard = ({ title, tag, description, metrics, pipeline }: any) => {
  return (
    <motion.article 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="bg-white border border-editorial-black/5 p-8 md:p-14 mb-16 shadow-sm hover:shadow-xl transition-all duration-700 group relative"
    >
      <div className="absolute top-0 right-0 p-8">
        <span className="text-[24px] font-serif italic text-editorial-gold opacity-40">0{title.length % 9}</span>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 relative z-10">
        <div className="col-span-1 md:col-span-5 flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-2 mb-8">
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-editorial-gold">{tag}</span>
              <div className="w-8 h-px bg-editorial-gold/40"></div>
            </div>
            <h3 className="text-[40px] font-serif font-black tracking-tight text-editorial-black mb-6 leading-[1.1]">{title}</h3>
            <p className="text-[15px] text-editorial-muted mb-10 leading-relaxed font-medium">{description}</p>
            
            <div className="mb-10 p-4 border border-editorial-black/5 bg-editorial-bg hidden sm:block">
              <div className="text-[9px] font-bold uppercase tracking-[0.3em] text-editorial-black/40 mb-4">Folio Pipeline</div>
              <div className="flex items-center gap-3">
                <div className="text-[10px] font-bold uppercase tracking-widest">{pipeline.start}</div>
                <div className="flex-1 h-px bg-editorial-black/10"></div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-editorial-gold italic">{pipeline.center}</div>
                <div className="flex-1 h-px bg-editorial-black/10"></div>
                <div className="text-[10px] font-bold uppercase tracking-widest">{pipeline.end}</div>
              </div>
            </div>
          </div>
          
          <button className="inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] font-bold text-editorial-black hover:text-editorial-gold transition-colors duration-300 w-max group/link cursor-pointer border-b border-editorial-black/20 pb-1">
            Review Folder <ArrowRight className="w-3 h-3 transform group-hover/link:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="col-span-1 md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-px bg-editorial-black/5">
          {Object.entries(metrics).map(([key, value]: [string, any]) => (
            <div key={key} className="bg-white p-8">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-editorial-black/40 mb-3">{key}</h4>
              <div className="text-[13px] text-editorial-black font-medium leading-relaxed">
                {key === "Impact" ? (
                  <span className="text-[32px] font-serif italic text-editorial-black block font-bold leading-none mt-2">{value}</span>
                ) : value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.article>
  );
};

const CaseStudies = () => {
  return (
    <section className="py-24 px-6 md:px-16 bg-editorial-bg relative z-10 border-t border-editorial-black/10" id="case-studies">
      <div className="max-w-7xl mx-auto">
        <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-4 mb-6">
              <span className="text-[10px] uppercase tracking-[0.5em] font-sans font-bold text-editorial-gold">Field Analysis</span>
              <div className="h-px w-16 bg-editorial-gold"></div>
            </div>
            <h2 className="text-[48px] md:text-[64px] leading-none font-serif font-black text-editorial-black mb-6 uppercase">Selected <span className="italic font-light">Studies.</span></h2>
            <p className="text-sm md:text-base text-editorial-muted font-medium leading-relaxed">Deep dives into the technical manifesting of complex challenges and the intelligent architectures engineered to solve them.</p>
          </div>
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold opacity-30 italic">
            Vol. 03 / A — Series 01
          </div>
        </div>
        
        <CaseStudyCard 
          title="NeuralProphet Forecasting"
          tag="Predictive Design"
          description="Engineered a robust time-series forecasting pipeline to predict high-frequency market anomalies with sub-millisecond latency."
          pipeline={{ start: "Input", center: "Ensemble", end: "Signal" }}
          metrics={{
            "Problem": "Legacy systems failed to detect micro-trend anomalies before execution impact.",
            "Architecture": "Hybrid Transformer-LSTM ensemble with attention mechanisms.",
            "Dataset": "50TB+ high-frequency tick data, engineered into 120+ temporal features.",
            "Impact": "94% Precision"
          }}
        />

        <CaseStudyCard 
          title="BioScan Pathology AI"
          tag="Visual Index"
          description="Architected a scalable computer vision system for automated cellular anomaly detection in gigapixel pathology slides."
          pipeline={{ start: "Image", center: "ResNet-V", end: "Index" }}
          metrics={{
            "Problem": "Manual slide analysis was bottlenecking diagnostic throughput by 60%.",
            "Architecture": "Custom ResNet-50 variant with multi-scale feature pyramids.",
            "Dataset": "1M+ annotated whole-slide images (WSI) processed via distributed pipeline.",
            "Impact": "0.92 AUC-ROC"
          }}
        />
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-editorial-bg w-full py-24 border-t border-editorial-black/10 relative z-10">
      <div className="max-w-7xl mx-auto px-6 md:px-16">
        <div className="grid grid-cols-12 gap-12 mb-20">
          <div className="col-span-12 md:col-span-6">
            <div className="text-[24px] font-bold font-sans tracking-tight text-editorial-black mb-6">DS/ARCHITECT</div>
            <p className="text-sm text-editorial-muted max-w-xs leading-relaxed font-medium">
              A studio dedicated to the engineering of high-performance intelligence and the architecture of the modern data era.
            </p>
          </div>
          <div className="col-span-6 md:col-span-3">
             <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-editorial-black/40 mb-6 block">Navigation</span>
             <ul className="space-y-4 text-[11px] font-bold uppercase tracking-widest">
               <li><a href="#" className="hover:text-editorial-gold transition-colors">Case Studies</a></li>
               <li><a href="#" className="hover:text-editorial-gold transition-colors">Topology</a></li>
               <li><a href="#" className="hover:text-editorial-gold transition-colors">Intelligence</a></li>
             </ul>
          </div>
          <div className="col-span-6 md:col-span-3">
             <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-editorial-black/40 mb-6 block">Index</span>
             <ul className="space-y-4 text-[11px] font-bold uppercase tracking-widest">
               <li><a href="#" className="hover:text-editorial-gold transition-colors">LinkedIn</a></li>
               <li><a href="#" className="hover:text-editorial-gold transition-colors">GitHub</a></li>
               <li><a href="#" className="hover:text-editorial-gold transition-colors">Archive</a></li>
             </ul>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-editorial-black/10 gap-8">
          <div className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.2em] text-editorial-muted">© 2026 DS/ARCHITECT. All Rights Reserved.</div>
          <div className="flex items-center gap-1">
            <div className="w-10 h-10 border border-editorial-black/10 flex items-center justify-center hover:bg-editorial-black hover:text-white cursor-pointer transition-all">
              <span className="text-xs">←</span>
            </div>
            <div className="w-10 h-10 bg-editorial-black text-white flex items-center justify-center cursor-pointer">
              <span className="text-[9px] tracking-tighter font-bold uppercase">Back</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="relative min-h-screen bg-editorial-bg text-editorial-black overflow-hidden selection:bg-editorial-gold/20">
      <div className="bg-noise" />
      
      {/* Grid Guidelines */}
      <div className="editorial-grid-line left-6 md:left-16" />
      <div className="editorial-grid-line right-6 md:right-16" />

      <Navbar />
      <main>
        <Hero />
        <Topology />
        <CaseStudies />
      </main>
      <Footer />
      
      {/* Folio Info */}
      <div className="fixed bottom-8 right-6 md:right-16 text-[8px] font-sans font-bold text-editorial-black/10 tracking-[0.5em] uppercase z-50 pointer-events-none hidden sm:block">
        Vol. 42-A // Series DSA
      </div>
    </div>
  );
}
