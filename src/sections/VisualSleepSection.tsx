import { useState, useRef, useEffect, useCallback } from 'react';
import { 
  Palette, Maximize, Shapes, 
  RotateCw, Zap, Sparkles, ArrowLeftRight
} from 'lucide-react';

interface PatternConfig {
  primaryColor: string;
  secondaryColor: string;
  diameter: number;
  complexity: number;
  layers: number;
  size: number;
  rotationSpeed: number;
  rotationDirection: 'cw' | 'ccw';
  shape: 'mandala' | 'spiral' | 'flower' | 'star' | 'hexagon';
  glowIntensity: number;
}

const presets = {
  neon: {
    primaryColor: '#00f5ff',
    secondaryColor: '#ff00ff',
    diameter: 0.7,
    complexity: 8,
    layers: 4,
    size: 1,
    rotationSpeed: 0.5,
    rotationDirection: 'cw' as const,
    shape: 'mandala' as const,
    glowIntensity: 0.8,
  },
  matrix: {
    primaryColor: '#00ff88',
    secondaryColor: '#00f5ff',
    diameter: 0.6,
    complexity: 6,
    layers: 3,
    size: 0.8,
    rotationSpeed: 0.3,
    rotationDirection: 'ccw' as const,
    shape: 'hexagon' as const,
    glowIntensity: 0.6,
  },
  void: {
    primaryColor: '#8b5cf6',
    secondaryColor: '#ff0040',
    diameter: 0.9,
    complexity: 12,
    layers: 6,
    size: 1.2,
    rotationSpeed: 0.2,
    rotationDirection: 'cw' as const,
    shape: 'spiral' as const,
    glowIntensity: 1,
  },
};

const colorOptions = [
  '#00f5ff', '#ff00ff', '#00ff88', '#8b5cf6', '#ff0040',
  '#fbbf24', '#ff7b00', '#00d4ff', '#e879f9', '#22d3ee',
];

const shapeOptions = [
  { id: 'mandala', name: '曼陀罗', icon: Sparkles },
  { id: 'spiral', name: '螺旋', icon: RotateCw },
  { id: 'flower', name: '花朵', icon: Zap },
  { id: 'star', name: '星形', icon: Maximize },
  { id: 'hexagon', name: '六边形', icon: Shapes },
] as const;

export default function VisualSleepSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>(0);
  const rotationRef = useRef(0);
  const breathingRef = useRef(0);

  const [config, setConfig] = useState<PatternConfig>(presets.neon);
  const [isPlaying, setIsPlaying] = useState(true);

  const drawPattern = useCallback((ctx: CanvasRenderingContext2D, centerX: number, centerY: number, radius: number, rotation: number) => {
    const { primaryColor, secondaryColor, complexity, layers, shape, glowIntensity } = config;

    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.rotate(rotation);

    // Set glow effect
    ctx.shadowBlur = 20 * glowIntensity;
    ctx.shadowColor = primaryColor;

    // Draw layers
    for (let layer = 0; layer < layers; layer++) {
      const layerRadius = radius * (1 - layer * 0.15);
      const layerComplexity = complexity + layer * 2;
      const layerRotation = rotation * (layer % 2 === 0 ? 1 : -1) * (layer + 1) * 0.3;
      
      ctx.save();
      ctx.rotate(layerRotation);
      ctx.shadowColor = layer % 2 === 0 ? primaryColor : secondaryColor;

      // Draw pattern based on shape
      for (let i = 0; i < layerComplexity; i++) {
        const angle = (i / layerComplexity) * Math.PI * 2;
        const petalX = Math.cos(angle) * layerRadius * 0.7;
        const petalY = Math.sin(angle) * layerRadius * 0.7;

        ctx.save();
        ctx.translate(petalX, petalY);
        ctx.rotate(angle + Math.PI / 2);

        const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, layerRadius * 0.3);
        gradient.addColorStop(0, primaryColor + Math.floor(128 * glowIntensity).toString(16).padStart(2, '0'));
        gradient.addColorStop(0.5, secondaryColor + Math.floor(64 * glowIntensity).toString(16).padStart(2, '0'));
        gradient.addColorStop(1, 'transparent');

        ctx.fillStyle = gradient;
        ctx.strokeStyle = primaryColor + '60';
        ctx.lineWidth = 1;

        ctx.beginPath();

        switch (shape) {
          case 'flower':
            for (let p = 0; p < 5; p++) {
              const petalAngle = (p / 5) * Math.PI * 2 - Math.PI / 2;
              const px = Math.cos(petalAngle) * layerRadius * 0.2;
              const py = Math.sin(petalAngle) * layerRadius * 0.2;
              if (p === 0) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.fill();
            break;

          case 'star':
            for (let s = 0; s < 8; s++) {
              const starAngle = (s / 8) * Math.PI * 2 - Math.PI / 2;
              const starRadius = s % 2 === 0 ? layerRadius * 0.25 : layerRadius * 0.1;
              const sx = Math.cos(starAngle) * starRadius;
              const sy = Math.sin(starAngle) * starRadius;
              if (s === 0) ctx.moveTo(sx, sy);
              else ctx.lineTo(sx, sy);
            }
            ctx.closePath();
            ctx.stroke();
            ctx.fill();
            break;

          case 'spiral':
            ctx.beginPath();
            for (let t = 0; t < Math.PI * 6; t += 0.1) {
              const r = (t / (Math.PI * 6)) * layerRadius * 0.3;
              const sx = Math.cos(t) * r;
              const sy = Math.sin(t) * r;
              if (t === 0) ctx.moveTo(sx, sy);
              else ctx.lineTo(sx, sy);
            }
            ctx.stroke();
            break;

          case 'hexagon':
            for (let h = 0; h < 6; h++) {
              const hexAngle = (h / 6) * Math.PI * 2 - Math.PI / 2;
              const hx = Math.cos(hexAngle) * layerRadius * 0.15;
              const hy = Math.sin(hexAngle) * layerRadius * 0.15;
              if (h === 0) ctx.moveTo(hx, hy);
              else ctx.lineTo(hx, hy);
            }
            ctx.closePath();
            ctx.stroke();
            ctx.fill();
            break;

          default: // mandala
            ctx.moveTo(0, -layerRadius * 0.2);
            ctx.quadraticCurveTo(layerRadius * 0.15, -layerRadius * 0.15, layerRadius * 0.2, 0);
            ctx.quadraticCurveTo(layerRadius * 0.15, layerRadius * 0.15, 0, layerRadius * 0.2);
            ctx.quadraticCurveTo(-layerRadius * 0.15, layerRadius * 0.15, -layerRadius * 0.2, 0);
            ctx.quadraticCurveTo(-layerRadius * 0.15, -layerRadius * 0.15, 0, -layerRadius * 0.2);
            ctx.fill();
            ctx.stroke();
        }

        ctx.restore();
      }

      // Draw connecting rings
      ctx.strokeStyle = (layer % 2 === 0 ? primaryColor : secondaryColor) + '30';
      ctx.lineWidth = 0.5;
      ctx.beginPath();
      ctx.arc(0, 0, layerRadius * 0.4, 0, Math.PI * 2);
      ctx.stroke();

      ctx.restore();
    }

    // Center glow
    const centerGradient = ctx.createRadialGradient(0, 0, 0, 0, 0, radius * 0.2);
    centerGradient.addColorStop(0, primaryColor + '80');
    centerGradient.addColorStop(0.5, secondaryColor + '40');
    centerGradient.addColorStop(1, 'transparent');
    
    ctx.fillStyle = centerGradient;
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }, [config]);

  const animate = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const baseRadius = Math.min(centerX, centerY) * config.diameter * config.size;

    // Clear with fade effect
    ctx.fillStyle = '#0a0a0f';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Update rotation
    if (isPlaying) {
      const direction = config.rotationDirection === 'cw' ? 1 : -1;
      rotationRef.current += config.rotationSpeed * 0.02 * direction;
    }

    // Breathing effect
    breathingRef.current += 0.02;
    const breathingScale = 1 + Math.sin(breathingRef.current) * 0.02;
    const radius = baseRadius * breathingScale;

    // Background glow
    const bgGradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, radius * 1.5);
    bgGradient.addColorStop(0, config.primaryColor + '08');
    bgGradient.addColorStop(0.5, config.secondaryColor + '04');
    bgGradient.addColorStop(1, 'transparent');
    ctx.fillStyle = bgGradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw pattern
    drawPattern(ctx, centerX, centerY, radius, rotationRef.current);

    animationRef.current = requestAnimationFrame(animate);
  }, [config, isPlaying, drawPattern]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const handleResize = () => {
      const container = canvas.parentElement;
      if (container) {
        canvas.width = container.clientWidth;
        canvas.height = container.clientHeight;
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationRef.current);
    };
  }, [animate]);

  const applyPreset = (presetName: keyof typeof presets) => {
    setConfig(presets[presetName]);
  };

  const updateConfig = (key: keyof PatternConfig, value: any) => {
    setConfig(prev => ({ ...prev, [key]: value }));
  };

  return (
    <section id="neuro-vis" className="min-h-screen py-20 px-4 sm:px-6 lg:px-8 relative">
      {/* Section Header */}
      <div className="max-w-7xl mx-auto mb-12">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-1 h-12 bg-gradient-to-b from-[#ff00ff] to-[#00f5ff]" />
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white glitch" data-text="NEURO_VIS">
              <span className="text-[#ff00ff]">NEURO</span>_VIS
            </h2>
            <p className="text-[#6b7280] font-mono text-sm mt-1">// 神经视觉 // 自定义你的梦境图案</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Canvas Area */}
        <div className="lg:col-span-3 relative">
          <div className="aspect-square rounded-xl overflow-hidden bg-[#0a0a0f] border border-[#00f5ff]/30 shadow-2xl relative">
            {/* Scanning Line */}
            <div className="absolute inset-0 pointer-events-none z-10">
              <div 
                className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00f5ff] to-transparent animate-pulse"
                style={{
                  animation: 'scanLine 3s linear infinite',
                }}
              />
            </div>
            
            <canvas
              ref={canvasRef}
              className="w-full h-full"
            />

            {/* Play/Pause Overlay */}
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="absolute bottom-4 right-4 w-12 h-12 rounded-lg bg-[#12121a]/80 backdrop-blur-sm border border-[#00f5ff]/50 flex items-center justify-center text-[#00f5ff] hover:bg-[#00f5ff]/20 transition-all duration-300"
            >
              {isPlaying ? (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <rect x="6" y="4" width="4" height="16" />
                  <rect x="14" y="4" width="4" height="16" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              )}
            </button>
          </div>

          <style>{`
            @keyframes scanLine {
              0% { top: 0; opacity: 0; }
              10% { opacity: 1; }
              90% { opacity: 1; }
              100% { top: 100%; opacity: 0; }
            }
          `}</style>
        </div>

        {/* Controls Panel */}
        <div className="lg:col-span-2 space-y-4">
          {/* Presets */}
          <div className="cyber-card rounded-lg p-4">
            <div className="flex items-center gap-2 mb-3">
              <Zap className="w-4 h-4 text-[#00f5ff]" />
              <h3 className="text-white font-mono text-sm">PRESETS // 预设</h3>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => applyPreset('neon')}
                className="py-2 px-3 rounded bg-[#00f5ff]/20 text-[#00f5ff] hover:bg-[#00f5ff]/30 transition-all duration-300 text-xs font-mono border border-[#00f5ff]/50"
              >
                NEON
              </button>
              <button
                onClick={() => applyPreset('matrix')}
                className="py-2 px-3 rounded bg-[#00ff88]/20 text-[#00ff88] hover:bg-[#00ff88]/30 transition-all duration-300 text-xs font-mono border border-[#00ff88]/50"
              >
                MATRIX
              </button>
              <button
                onClick={() => applyPreset('void')}
                className="py-2 px-3 rounded bg-[#8b5cf6]/20 text-[#8b5cf6] hover:bg-[#8b5cf6]/30 transition-all duration-300 text-xs font-mono border border-[#8b5cf6]/50"
              >
                VOID
              </button>
            </div>
          </div>

          {/* Color Control */}
          <div className="cyber-card rounded-lg p-4">
            <div className="flex items-center gap-2 mb-3">
              <Palette className="w-4 h-4 text-[#00f5ff]" />
              <h3 className="text-white font-mono text-sm">COLORS // 色彩</h3>
            </div>
            <div className="space-y-3">
              <div>
                <span className="text-[#6b7280] text-xs font-mono">PRIMARY</span>
                <div className="grid grid-cols-5 gap-1 mt-1">
                  {colorOptions.map((color) => (
                    <button
                      key={color}
                      onClick={() => updateConfig('primaryColor', color)}
                      className={`
                        w-8 h-8 rounded transition-all duration-300
                        ${config.primaryColor === color ? 'ring-2 ring-white scale-110' : 'hover:scale-105'}
                      `}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>
              <div>
                <span className="text-[#6b7280] text-xs font-mono">SECONDARY</span>
                <div className="grid grid-cols-5 gap-1 mt-1">
                  {colorOptions.map((color) => (
                    <button
                      key={color}
                      onClick={() => updateConfig('secondaryColor', color)}
                      className={`
                        w-8 h-8 rounded transition-all duration-300
                        ${config.secondaryColor === color ? 'ring-2 ring-white scale-110' : 'hover:scale-105'}
                      `}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Shape Control */}
          <div className="cyber-card rounded-lg p-4">
            <div className="flex items-center gap-2 mb-3">
              <Shapes className="w-4 h-4 text-[#00f5ff]" />
              <h3 className="text-white font-mono text-sm">SHAPE // 形状</h3>
            </div>
            <div className="grid grid-cols-5 gap-1">
              {shapeOptions.map((shape) => {
                const Icon = shape.icon;
                return (
                  <button
                    key={shape.id}
                    onClick={() => updateConfig('shape', shape.id)}
                    className={`
                      py-2 px-1 rounded text-xs transition-all duration-300 flex flex-col items-center gap-1
                      ${config.shape === shape.id 
                        ? 'bg-[#00f5ff]/30 text-[#00f5ff] border border-[#00f5ff]' 
                        : 'bg-white/5 text-[#6b7280] hover:bg-white/10 border border-transparent'
                      }
                    `}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="scale-75">{shape.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sliders */}
          <div className="cyber-card rounded-lg p-4 space-y-4">
            {/* Diameter */}
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-[#6b7280] font-mono">DIAMETER // 直径</span>
                <span className="text-[#00f5ff] font-mono">{Math.round(config.diameter * 100)}%</span>
              </div>
              <input
                type="range"
                min="0.3"
                max="1"
                step="0.05"
                value={config.diameter}
                onChange={(e) => updateConfig('diameter', parseFloat(e.target.value))}
                className="w-full"
              />
            </div>

            {/* Size */}
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-[#6b7280] font-mono">SIZE // 大小</span>
                <span className="text-[#00f5ff] font-mono">{config.size.toFixed(1)}x</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="1.5"
                step="0.1"
                value={config.size}
                onChange={(e) => updateConfig('size', parseFloat(e.target.value))}
                className="w-full"
              />
            </div>

            {/* Layers */}
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-[#6b7280] font-mono">LAYERS // 层次</span>
                <span className="text-[#00f5ff] font-mono">{config.layers}</span>
              </div>
              <input
                type="range"
                min="1"
                max="7"
                step="1"
                value={config.layers}
                onChange={(e) => updateConfig('layers', parseInt(e.target.value))}
                className="w-full"
              />
            </div>

            {/* Complexity */}
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-[#6b7280] font-mono">COMPLEXITY // 复杂度</span>
                <span className="text-[#00f5ff] font-mono">{config.complexity}</span>
              </div>
              <input
                type="range"
                min="3"
                max="16"
                step="1"
                value={config.complexity}
                onChange={(e) => updateConfig('complexity', parseInt(e.target.value))}
                className="w-full"
              />
            </div>

            {/* Rotation Speed */}
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-[#6b7280] font-mono">SPEED // 速度</span>
                <span className="text-[#00f5ff] font-mono">{Math.round(config.rotationSpeed * 100)}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="2"
                step="0.1"
                value={config.rotationSpeed}
                onChange={(e) => updateConfig('rotationSpeed', parseFloat(e.target.value))}
                className="w-full"
              />
            </div>

            {/* Glow Intensity */}
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-[#6b7280] font-mono">GLOW // 发光强度</span>
                <span className="text-[#00f5ff] font-mono">{Math.round(config.glowIntensity * 100)}%</span>
              </div>
              <input
                type="range"
                min="0.2"
                max="1.5"
                step="0.1"
                value={config.glowIntensity}
                onChange={(e) => updateConfig('glowIntensity', parseFloat(e.target.value))}
                className="w-full"
              />
            </div>
          </div>

          {/* Rotation Direction */}
          <div className="cyber-card rounded-lg p-4">
            <div className="flex items-center gap-2 mb-3">
              <ArrowLeftRight className="w-4 h-4 text-[#00f5ff]" />
              <h3 className="text-white font-mono text-sm">DIRECTION // 方向</h3>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => updateConfig('rotationDirection', 'cw')}
                className={`
                  flex-1 py-2 px-3 rounded text-xs font-mono flex items-center justify-center gap-2
                  ${config.rotationDirection === 'cw'
                    ? 'bg-[#00f5ff]/30 text-[#00f5ff] border border-[#00f5ff]'
                    : 'bg-white/5 text-[#6b7280] hover:bg-white/10 border border-transparent'
                  }
                `}
              >
                <RotateCw className="w-4 h-4" />
                CW
              </button>
              <button
                onClick={() => updateConfig('rotationDirection', 'ccw')}
                className={`
                  flex-1 py-2 px-3 rounded text-xs font-mono flex items-center justify-center gap-2
                  ${config.rotationDirection === 'ccw'
                    ? 'bg-[#00f5ff]/30 text-[#00f5ff] border border-[#00f5ff]'
                    : 'bg-white/5 text-[#6b7280] hover:bg-white/10 border border-transparent'
                  }
                `}
              >
                <RotateCw className="w-4 h-4 rotate-180" />
                CCW
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
