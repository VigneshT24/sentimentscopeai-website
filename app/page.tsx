  "use client";

  import { Button } from "@/components/ui/button"
  import Link from "next/link"
  import { useRef, useState } from 'react';
  import { Package, Github, Shield, BarChart3, Cpu, Linkedin } from "lucide-react"

  export default function Home() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const handleVideoEnded = () => {
    setTimeout(() => {
      if (videoRef.current) {
        videoRef.current.currentTime = 0;
        videoRef.current.play();
      }
    }, 3000); 
  };


  const [step, setStep] = useState(1);
  const [hardware, setHardware] = useState<'intel' | 'nvidia' | 'cpu'>('intel');
  const [copiedStep, setCopiedStep] = useState<number | null>(null); 
  const [copiedCode, setCopiedCode] = useState(false);       


  // Updated to include the clean uninstall step for GPU environments
  const installCommands = {
    intel: [
      "pip uninstall torch torchvision torchaudio -y",
      "pip install torch==2.8.0 intel-extension-for-pytorch==2.8.10+xpu --extra-index-url https://pytorch-extension.intel.com/release-whl/stable/xpu/us/",
      "pip install sentimentscopeai"
    ],
    nvidia: [
      "pip uninstall torch torchvision torchaudio -y",
      "# Defaults to cu118 (Safest). Swap to cu121 for newer drivers.\npip install torch torchvision torchaudio --index-url https://download.pytorch.org/whl/cu118",
      "pip install sentimentscopeai"
    ],
    cpu: [
      "pip install sentimentscopeai"
    ]
  };

  const starterCode = `from sentimentscopeai import SentimentScopeAI

  # Pass a JSON file, company name, and service name
  analyzer = SentimentScopeAI("reviews.json", "X", "Y")

  # Load your reviews from Yelp if needed
  analyzer.import_yelp_reviews("yelp.com/biz/company")

  # Generate the summary
  print(analyzer.generate_summary(batch_size=8))`;

  // Handler for Slide 3
  const handleCopyCode = () => {
    navigator.clipboard.writeText(starterCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-primary/30 overflow-x-hidden">
      
      {/* Navigation */}
      <nav className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <img 
                src="/ssai_website_logo.png" 
                alt="SentimentScopeAI Logo" 
                className="h-16 w-auto object-contain" 
              />
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Features</a>
              <a href="#quickstart" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Quickstart</a>
              <a href="#exampleuse" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Example</a>
              <a href="#credits" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Credits</a>
              <a 
                href="https://github.com/VigneshT24/SentimentScopeAI" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id='launchpage' className="relative overflow-hidden">
        {/* Background Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1a1a1a_1px,transparent_1px),linear-gradient(to_bottom,#1a1a1a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 relative">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            
            {/* Left Content */}
            <div className="text-left order-2 lg:order-1">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight tracking-tight text-balance">
                <span className="text-[#5964eb]">Stop </span>Drowning in Reviews. <span className="text-[#5964eb]">Start </span>Fixing Your Business.
              </h1>
              
              <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-xl">
                By leveraging our advanced CLI-based NLP pipeline, instantly process thousands of reviews to extract and frequency-rank the exact operational failures from your customer reviews that is impacting your valuable company.
              </p>

              {/* CTA Buttons */}
              <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90 font-medium px-6">
                  <a href="https://pypi.org/project/sentimentscopeai/" target="_blank" rel="noopener noreferrer">
                    <Package className="w-4 h-4 mr-2" />
                    Install via PyPI
                  </a>
                </Button>

                <Button asChild size="lg" className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90 font-medium px-6">
                  <a href="https://github.com/VigneshT24/SentimentScopeAI" target="_blank" rel="noopener noreferrer">
                    <Github className="w-4 h-4 mr-2" />
                    View on GitHub
                  </a>
                </Button>
              </div>
            </div>

            {/* Right Content - The Ambient AI Core (Custom Indigo #5964eb) */}
            <div className="flex justify-center items-center w-full min-h-[300px] sm:min-h-[400px] lg:min-h-[500px] order-1 lg:order-2">
              <div className="relative w-64 h-64 sm:w-96 sm:h-96 md:w-[500px] md:h-[500px] flex items-center justify-center">
                
                {/* The Breathing/Pulsating Wrapper */}
                <div className="absolute inset-0 flex items-center justify-center animate-pulse" style={{ animationDuration: '6s' }}>
                  
                  {/* Outer Layer - Slow Spin */}
                  <div 
                    className="absolute inset-0 rounded-full blur-[100px] opacity-40 animate-[spin_20s_linear_infinite]"
                    style={{ background: 'conic-gradient(from 0deg, #5964eb, #7a85ef, #404bc2, #7a85ef, #5964eb)' }} 
                  />

                  {/* Inner Layer - Faster Spin & Offset Colors */}
                  <div 
                    className="absolute inset-12 rounded-full blur-[80px] opacity-40 animate-[spin_12s_linear_infinite]"
                    style={{ background: 'conic-gradient(from 180deg, #404bc2, #5964eb, #7a85ef, #5964eb, #404bc2)' }} 
                  />
                </div>

                {/* The Inner Glass Sphere */}
                <div className="relative z-10 w-44 h-44 sm:w-64 sm:h-64 md:w-80 md:h-80 rounded-full bg-background/20 backdrop-blur-3xl border border-white/5 shadow-[inset_0_0_20px_rgba(255,255,255,0.05)]" />

              </div>
            </div>
            
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground">SentimentScopeAI is built for speed & convenience</h2>
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
              Zero cloud latency. Zero infrastructure headaches. 
              Process thousands of reviews natively on your own hardware with a simple, drop-in Python package.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 rounded-xl bg-card border border-[#5964eb]/30 hover:border-[#5964eb]/50 transition-colors">
              <div className="w-12 h-12 rounded-lg bg-[#5964eb]/10 flex items-center justify-center mb-4">
                <Cpu className="w-6 h-6 text-[#5964eb]" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Optimized NLP Engine</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Powered by optimized transformer models that run entirely on your CPU or GPU.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-card border border-[#5964eb]/30 hover:border-[#5964eb]/50 transition-colors">
              <div className="w-12 h-12 rounded-lg bg-[#5964eb]/10 flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-[#5964eb]" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Privacy as Priority</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Run natively. Store locally. SentimentScopeAI never trains on your customer feedback. 
                All analysis happens on your hardware.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-card border border-[#5964eb]/30 hover:border-[#5964eb]/50 transition-colors">
              <div className="w-12 h-12 rounded-lg bg-[#5964eb]/10 flex items-center justify-center mb-4">
                <BarChart3 className="w-6 h-6 text-[#5964eb]" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Ranked Insights</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Automatically clusters and ranks issues by frequency. Focus on what matters most.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quickstart Section */}
      <section id="quickstart" className="py-20 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Side - Text & Bullets */}
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Simple CLI, Powerful Results
              </h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Get started with just a few lines of Python. Our intuitive CLI makes it easy to analyze reviews and extract important insights.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-muted-foreground">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#5964eb]" />
                  <span>Hardware-optimized batch processing (via batch_size)</span>
                </li>
                <li className="flex items-center gap-3 text-muted-foreground">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#5964eb]" />
                  <span>Pull raw reviews directly via Yelp URL</span>
                </li>
                <li className="flex items-center gap-3 text-muted-foreground">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#5964eb]" />
                  <span>Initialize with your local JSON and business context</span>
                </li>
              </ul>
            </div>

            {/* Right Side - Interactive Setup Wizard (Polished Dark Theme) */}
            <div className="relative w-full rounded-xl border border-white/10 bg-[#050505] shadow-2xl overflow-hidden font-mono text-sm">
              
              {/* Fake macOS window header */}
              <div className="flex items-center justify-between px-4 py-3 bg-[#0a0a0a] border-b border-white/5 z-10 relative">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  </div>
                  <span className="ml-2 text-xs text-muted-foreground font-mono">Instructions</span>
                </div>
                {/* Minimalist Step Indicator Dots */}
                <div className="flex gap-1.5">
                  <div className={`w-1.5 h-1.5 rounded-full transition-colors duration-300 ${step === 1 ? 'bg-white/80' : 'bg-white/20'}`} />
                  <div className={`w-1.5 h-1.5 rounded-full transition-colors duration-300 ${step === 2 ? 'bg-white/80' : 'bg-white/20'}`} />
                  <div className={`w-1.5 h-1.5 rounded-full transition-colors duration-300 ${step === 3 ? 'bg-white/80' : 'bg-white/20'}`} />
                </div>
              </div>

              {/* The Sliding Carousel Track */}
              <div className="relative w-full h-[410px] sm:h-[360px] overflow-hidden">
                <div 
                  className="flex h-full w-full transition-transform duration-500 ease-in-out"
                  style={{ transform: `translateX(-${(step - 1) * 100}%)` }}
                >
                  
                  {/* --- SLIDE 1: HARDWARE SELECTION --- */}
                  <div className="w-full shrink-0 h-full p-6 flex flex-col">
                    <div className="text-muted-foreground/60 mb-2 text-xs uppercase tracking-wider"># 01. Target Environment</div>
                    
                    <div className="space-y-3 mt-4">
                      <button 
                        onClick={() => { setHardware('nvidia'); setStep(2); }}
                        className="w-full text-left p-4 rounded-lg border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/20 transition-all flex justify-between items-center group"
                      >
                        <div>
                          <div className="text-gray-200">NVIDIA GPU (CUDA)</div>
                          <div className="text-[11px] text-muted-foreground mt-1">Standard CUDA installation</div>
                        </div>
                        <span className="text-white/40 group-hover:text-white transition-colors transform translate-x-[-5px] group-hover:translate-x-0 duration-300">→</span>
                      </button>

                      <button 
                        onClick={() => { setHardware('intel'); setStep(2); }}
                        className="w-full text-left p-4 rounded-lg border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/20 transition-all flex justify-between items-center group"
                      >
                        <div>
                          <div className="text-gray-200">Intel Arc GPU (XPU)</div>
                          <div className="text-[11px] text-muted-foreground mt-1">Requires Intel Extension for PyTorch</div>
                        </div>
                        <span className="text-white/40 group-hover:text-white transition-colors transform translate-x-[-5px] group-hover:translate-x-0 duration-300">→</span>
                      </button>

                      <button 
                        onClick={() => { setHardware('cpu'); setStep(2); }}
                        className="w-full text-left p-4 rounded-lg border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/20 transition-all flex justify-between items-center group"
                      >
                        <div>
                          <div className="text-gray-400">Other / CPU Only</div>
                          <div className="text-[11px] text-muted-foreground mt-1">Default PyTorch installation</div>
                        </div>
                        <span className="text-white/40 group-hover:text-white transition-colors transform translate-x-[-5px] group-hover:translate-x-0 duration-300">→</span>
                      </button>
                    </div>
                  </div>

                  {/* --- SLIDE 2: INSTALL COMMANDS --- */}
                  <div className="w-full shrink-0 h-full p-6 flex flex-col">
                    <div className="text-muted-foreground/60 mb-4 text-xs uppercase tracking-wider"># 02. Install via pip, paste each line to the terminal sequentially</div>
                    
                    {/* Loops through the array and creates a box for each step */}
                    <div className="mt-2 mb-auto space-y-4 overflow-y-auto pr-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                      {installCommands[hardware].map((cmd, index) => (
                        <div key={index} className="flex flex-col gap-1.5">
                          {/* Step Label */}
                          <div className="text-[10px] text-muted-foreground font-sans lowercase tracking-wider">
                            {/* Inherited the hidden scrollbar classes here too */}
                            <pre className="text-gray-300 bg-white/[0.04] border border-white/5 p-4 rounded-lg leading-relaxed text-[11px] sm:text-xs overflow-x-auto whitespace-pre [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                              <code>{cmd}</code>
                            </pre>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex justify-between items-center mt-6 pt-4 border-t border-white/5">
                      <button onClick={() => setStep(1)} className="text-xs text-muted-foreground hover:text-white transition-colors">
                        ← Back
                      </button>
                      <button onClick={() => setStep(3)} className="text-xs text-gray-200 hover:text-white transition-colors flex items-center gap-1">
                        View Starter Code <span>→</span>
                      </button>
                    </div>
                  </div>

                  {/* --- SLIDE 3: STARTER CODE --- */}
                  <div className="w-full shrink-0 h-full p-6 flex flex-col">
                    <div className="text-muted-foreground/60 mb-4 text-xs uppercase tracking-wider"># 03. Run SentimentScopeAI in any Python file</div>
                    
                    <div className="relative group mt-2 mb-auto">
                      {/* Copy Button */}
                      <div className="absolute right-2 bottom-2 z-10">
                        <button 
                          onClick={handleCopyCode}
                          className="px-2 py-1 text-[10px] rounded bg-white/10 hover:bg-white/20 text-gray-300 transition-colors border border-white/10"
                        >
                          {copiedCode ? "Copied!" : "Copy"}
                        </button>
                      </div>

                      {/* Code Block */}
                      <div className="bg-white/[0.04] border border-white/5 p-4 rounded-lg">
                        <pre className="text-[10px] sm:text-[11px] font-mono overflow-x-hidden leading-relaxed">
                          <code className="text-muted-foreground">
                            <span className="text-emerald-400">from</span> sentimentscopeai <span className="text-emerald-400">import</span> SentimentScopeAI{"\n\n"}
                            <span className="text-muted-foreground/50"># Pass a JSON file, company name, and service name</span>{"\n"}
                            analyzer = SentimentScopeAI(<span className="text-green-400/90">{'"reviews.json"'}</span>, <span className="text-green-400/90">{'"X"'}</span>, <span className="text-green-400/90">{'"Y"'}</span>){"\n\n"}
                            <span className="text-muted-foreground/50"># Load your reviews from Yelp if needed</span>{"\n"}
                            analyzer.import_yelp_reviews(<span className="text-green-400/90">{'"yelp.com/biz/company"'}</span>){"\n\n"}
                            <span className="text-muted-foreground/50"># Generate the summary</span>{"\n"}
                            print(analyzer.generate_summary(batch_size=8))
                          </code>
                        </pre>
                      </div>
                    </div>

                    <div className="flex justify-between items-center mt-6 pt-4 border-t border-white/5">
                      <button onClick={() => setStep(2)} className="text-xs text-muted-foreground hover:text-white transition-colors">
                        ← Back
                      </button>
                      <button onClick={() => setStep(1)} className="text-xs text-muted-foreground hover:text-white transition-colors">
                        Restart ↺
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Example-Use Section */}
      <section id="exampleuse" className="py-20 border-t border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground">
              See SentimentScopeAI in Action
            </h2>
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
              Still on the fence? Watch the terminal process raw reviews in real-time so you can see exactly what you'll get before you install.
            </p>
          </div>

          <div className="relative max-w-[850px] mx-auto rounded-xl border border-border bg-card shadow-2xl overflow-hidden group">
            <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <span className="ml-2 text-xs text-muted-foreground font-mono">terminal</span>
            </div>

            <video 
              ref={videoRef}
              src="/demo.mp4" 
              autoPlay 
              muted 
              playsInline
              onEnded={handleVideoEnded}
              className="w-full aspect-[4/3] object-cover object-left-top opacity-90 transition-opacity duration-300 group-hover:opacity-100"
            />
          </div>
          
          <div className="max-w-[850px] mx-auto mt-3 pl-1">
            <p className="text-xs text-muted-foreground text-left leading-relaxed">
              <span className="font-semibold">Transparency & Full Disclosure:</span> Recorded on an integrated Intel Arc GPU (XPU) device. Real-time processing speeds will vary based on your local hardware capabilities (e.g., NVIDIA CUDA setups will yield faster speeds). This demonstration processed a curated sample of 50 reviews, and the video was sped-up by 10x (the real process time was 1 minute and 16 seconds). As of now, hardware acceleration is only supported on Intel and NVIDIA GPUs; support for AMD GPUs or Apple Silicon will be added in the future.
            </p>
          </div>
        </div>
      </section>

      {/* Credits Section */}
      <section id="credits" className="py-20 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Column - Bio & Links */}
            <div className="order-2 lg:order-1 text-left">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
                Built by Vignesh Thondikulam
              </h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                I am a Robotics major specializing in artificial intelligence and natural language processing. SentimentScopeAI was built to give developers a secure, hardware-accelerated CLI alternative to expensive cloud APIs.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <Button asChild size="lg" className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90 font-medium px-6">
                  <a href="https://github.com/VigneshT24" target="_blank" rel="noopener noreferrer">
                    <Github className="w-4 h-4 mr-2 text-black" />
                    Follow on GitHub
                  </a>
                </Button>
                
                <Button asChild size="lg" className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90 font-medium px-6">
                  <a href="https://www.linkedin.com/in/vignesh-thondikulam/" target="_blank" rel="noopener noreferrer">
                    <Linkedin className="w-4 h-4 mr-2 text-black" />
                    Connect on LinkedIn
                  </a>
                </Button>
              </div>
            </div>

            {/* Right Column - Profile Image */}
            <div className="flex justify-center items-center order-1 lg:order-2">
              <div className="relative">
                {/* Glow Effect */}
                <div className="absolute -inset-6 bg-[#5964eb]/20 rounded-full blur-3xl opacity-60 pointer-events-none" />
                {/* The Wrapper enforces the circle and the border */}
                <div className="relative w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 rounded-full border-2 border-border shadow-2xl overflow-hidden">
                  <img 
                    src="/profile2.jpeg" 
                    alt="Vignesh Thondikulam" 
                    className="w-full h-full object-cover object-[50%_0%] scale-170"
                  />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            
            <div className="flex-1 flex justify-center md:justify-start">
              <div className="flex items-center gap-2">
                <span className="font-medium text-foreground">SentimentScopeAI</span>
              </div>
            </div>

            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <a href="#launchpage" className="hover:text-foreground transition-colors">Launch Page</a>
              <Link href="/legalnotice" className="hover:text-foreground transition-colors">Legal Notice</Link>
              
              <a 
                href="https://github.com/VigneshT24/SentimentScopeAI" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="hover:text-foreground transition-colors"
              >
                GitHub
              </a>
              
              <a 
                href="https://pypi.org/project/sentimentscopeai/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="hover:text-foreground transition-colors"
              >
                PyPI
              </a>
            </div>

            <div className="flex-1 flex justify-center md:justify-end">
              <p className="text-sm text-muted-foreground text-center md:text-right">
                © 2026 SentimentScopeAI. MIT License.
              </p>
            </div>

          </div>
        </div>
      </footer>
    </main>
  )
  }