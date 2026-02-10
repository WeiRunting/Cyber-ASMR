import { useEffect, useRef, useState } from 'react';
import { Volume2, Eye, Power, Terminal, Activity } from 'lucide-react';
import WhiteNoiseSection from './sections/WhiteNoiseSection';
import VisualSleepSection from './sections/VisualSleepSection';

// Matrix Rain Background Component
function MatrixRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
    const fontSize = 14;
    const columns = canvas.width / fontSize;
    const drops: number[] = Array(Math.floor(columns)).fill(1);

    const draw = () => {
      ctx.fillStyle = 'rgba(10, 10, 15, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#00f5ff';
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const char = chars[Math.floor(Math.random() * chars.length)];
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        // Random color for some characters
        if (Math.random() > 0.98) {
          ctx.fillStyle = '#ff00ff';
        } else if (Math.random() > 0.95) {
          ctx.fillStyle = '#00ff88';
        } else {
          ctx.fillStyle = '#00f5ff20';
        }

        ctx.fillText(char, x, y);

        if (y > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }

      animationRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 opacity-30"
    />
  );
}

// Neon Ring Component
function NeonRing() {
  return (
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] pointer-events-none">
      <svg className="w-full h-full rotate-cyber" viewBox="0 0 400 400">
        <defs>
          <linearGradient id="neonGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00f5ff" stopOpacity="0.8">
              <animate attributeName="stop-color" values="#00f5ff;#ff00ff;#00f5ff" dur="4s" repeatCount="indefinite" />
            </stop>
            <stop offset="50%" stopColor="#ff00ff" stopOpacity="0.4">
              <animate attributeName="stop-color" values="#ff00ff;#00ff88;#ff00ff" dur="4s" repeatCount="indefinite" />
            </stop>
            <stop offset="100%" stopColor="#00ff88" stopOpacity="0.8">
              <animate attributeName="stop-color" values="#00ff88;#00f5ff;#00ff88" dur="4s" repeatCount="indefinite" />
            </stop>
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        
        {/* Outer ring */}
        <circle
          cx="200"
          cy="200"
          r="180"
          fill="none"
          stroke="url(#neonGradient)"
          strokeWidth="1"
          strokeDasharray="20 10"
          filter="url(#glow)"
          opacity="0.6"
        />
        
        {/* Middle ring */}
        <circle
          cx="200"
          cy="200"
          r="150"
          fill="none"
          stroke="url(#neonGradient)"
          strokeWidth="0.5"
          strokeDasharray="10 20"
          filter="url(#glow)"
          opacity="0.4"
          style={{ animationDirection: 'reverse' }}
        />
        
        {/* Inner ring */}
        <circle
          cx="200"
          cy="200"
          r="120"
          fill="none"
          stroke="#00f5ff"
          strokeWidth="0.3"
          strokeDasharray="5 15"
          filter="url(#glow)"
          opacity="0.3"
        />
      </svg>
    </div>
  );
}

function App() {
  const [activeSection, setActiveSection] = useState<'home' | 'sound' | 'visual'>('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [systemStatus, setSystemStatus] = useState('ONLINE');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Blink system status
  useEffect(() => {
    const interval = setInterval(() => {
      setSystemStatus(prev => prev === 'ONLINE' ? 'ONLINE' : 'ONLINE');
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (section: 'home' | 'sound' | 'visual') => {
    setActiveSection(section);
    if (section === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (section === 'sound') {
      const element = document.getElementById('audio-matrix');
      element?.scrollIntoView({ behavior: 'smooth' });
    } else if (section === 'visual') {
      const element = document.getElementById('neuro-vis');
      element?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-[#e0e0e0] scanlines relative overflow-x-hidden">
      {/* Matrix Rain Background */}
      <MatrixRain />
      
      {/* Grid Overlay */}
      <div className="fixed inset-0 pointer-events-none z-0 cyber-grid opacity-50" />

      {/* Navigation */}
      <nav 
        className={`
          fixed top-0 left-0 right-0 z-50 transition-all duration-300
          ${isScrolled 
            ? 'bg-[#0a0a0f]/90 backdrop-blur-md border-b border-[#00f5ff]/20' 
            : 'bg-transparent'
          }
        `}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#00f5ff] to-[#ff00ff] flex items-center justify-center shadow-lg shadow-[#00f5ff]/30">
                <Power className="w-5 h-5 text-[#0a0a0f]" />
              </div>
              <div>
                <span className="text-xl font-bold font-['Orbitron'] tracking-wider">
                  <span className="text-[#00f5ff]">CYBER</span>
                  <span className="text-[#ff00ff]">SLEEP</span>
                </span>
              </div>
            </div>

            {/* Nav Links */}
            <div className="hidden sm:flex items-center gap-1">
              <button
                onClick={() => scrollToSection('home')}
                className={`
                  px-4 py-2 rounded-lg text-sm font-mono transition-all duration-300
                  ${activeSection === 'home' 
                    ? 'text-[#00f5ff] bg-[#00f5ff]/10 border border-[#00f5ff]/50' 
                    : 'text-[#6b7280] hover:text-[#e0e0e0] hover:bg-white/5'
                  }
                `}
              >
                HOME
              </button>
              <button
                onClick={() => scrollToSection('sound')}
                className={`
                  px-4 py-2 rounded-lg text-sm font-mono transition-all duration-300
                  ${activeSection === 'sound' 
                    ? 'text-[#00f5ff] bg-[#00f5ff]/10 border border-[#00f5ff]/50' 
                    : 'text-[#6b7280] hover:text-[#e0e0e0] hover:bg-white/5'
                  }
                `}
              >
                AUDIO
              </button>
              <button
                onClick={() => scrollToSection('visual')}
                className={`
                  px-4 py-2 rounded-lg text-sm font-mono transition-all duration-300
                  ${activeSection === 'visual' 
                    ? 'text-[#00f5ff] bg-[#00f5ff]/10 border border-[#00f5ff]/50' 
                    : 'text-[#6b7280] hover:text-[#e0e0e0] hover:bg-white/5'
                  }
                `}
              >
                VISUAL
              </button>
            </div>

            {/* System Status */}
            <div className="hidden md:flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#00ff88] animate-pulse" />
              <span className="text-xs font-mono text-[#6b7280]">
                SYS:<span className="text-[#00ff88]">{systemStatus}</span>
              </span>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
        {/* Neon Ring */}
        <NeonRing />
        
        {/* Background Orbs */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#00f5ff]/10 rounded-full blur-[150px]" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#ff00ff]/10 rounded-full blur-[120px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#00ff88]/5 rounded-full blur-[100px]" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-4">
          {/* Badge */}
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#12121a]/80 border border-[#00f5ff]/30">
              <Terminal className="w-4 h-4 text-[#00f5ff]" />
              <span className="text-sm font-mono text-[#6b7280]">
                SYSTEM_READY // V.2.0.77
              </span>
            </div>
          </div>

          {/* Title */}
          <h1 className="text-5xl sm:text-6xl lg:text-8xl font-bold mb-6 tracking-tight font-['Orbitron'] glitch" data-text="CYBERSLEEP">
            <span className="text-[#00f5ff] neon-cyan">CYBER</span>
            <span className="text-[#ff00ff] neon-pink">SLEEP</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-[#6b7280] max-w-2xl mx-auto mb-4 font-mono typewriter">
            数字梦境 // 系统就绪
          </p>
          
          <p className="text-sm text-[#6b7280]/70 max-w-xl mx-auto mb-12">
            接入神经链接，开始深度休眠协议
          </p>

          {/* Feature Cards */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => scrollToSection('sound')}
              className="group w-full sm:w-auto px-8 py-4 rounded-xl cyber-card transition-all duration-500 flex items-center gap-4 hover:scale-105"
            >
              <div className="w-12 h-12 rounded-lg bg-[#00f5ff]/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 border border-[#00f5ff]/50">
                <Volume2 className="w-6 h-6 text-[#00f5ff]" />
              </div>
              <div className="text-left">
                <div className="text-white font-mono font-bold">AUDIO_MATRIX</div>
                <div className="text-[#6b7280] text-sm font-mono">// 音频矩阵</div>
              </div>
            </button>

            <button
              onClick={() => scrollToSection('visual')}
              className="group w-full sm:w-auto px-8 py-4 rounded-xl cyber-card transition-all duration-500 flex items-center gap-4 hover:scale-105"
            >
              <div className="w-12 h-12 rounded-lg bg-[#ff00ff]/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 border border-[#ff00ff]/50">
                <Eye className="w-6 h-6 text-[#ff00ff]" />
              </div>
              <div className="text-left">
                <div className="text-white font-mono font-bold">NEURO_VIS</div>
                <div className="text-[#6b7280] text-sm font-mono">// 神经视觉</div>
              </div>
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="text-[#6b7280] text-xs font-mono">SCROLL_TO_INITIATE</span>
          <div className="w-6 h-10 rounded-full border-2 border-[#00f5ff]/30 flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-[#00f5ff] rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* White Noise Section */}
      <WhiteNoiseSection />

      {/* Visual Sleep Section */}
      <VisualSleepSection />

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-[#00f5ff]/10 bg-[#0a0a0f]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00f5ff] to-[#ff00ff] flex items-center justify-center">
                <Power className="w-4 h-4 text-[#0a0a0f]" />
              </div>
              <span className="text-lg font-bold font-['Orbitron']">
                <span className="text-[#00f5ff]">CYBER</span>
                <span className="text-[#ff00ff]">SLEEP</span>
              </span>
            </div>

            <div className="flex items-center gap-2 text-[#6b7280] text-sm font-mono">
              <Activity className="w-4 h-4 text-[#00ff88] animate-pulse" />
              <span>SYSTEM ONLINE // CONNECTION STABLE</span>
            </div>

            <div className="text-[#6b7280] text-xs font-mono">
              © 2077 CYBERSLEEP. ALL RIGHTS RESERVED.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
