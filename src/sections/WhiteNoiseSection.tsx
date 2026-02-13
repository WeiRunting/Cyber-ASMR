// import { useState, useRef, useEffect, useCallback } from 'react';
// import { CloudRain, Waves, Leaf, Flame, Cookie, Play, Pause, Volume2, Activity } from 'lucide-react';

// interface SoundOption {
//   id: string;
//   name: string;
//   code: string;
//   icon: React.ElementType;
//   color: string;
//   audioUrl: string; // 新增：音频文件URL
// }

// const soundOptions: SoundOption[] = [
//   { 
//     id: 'rain', 
//     name: '雨声', 
//     code: 'RAIN', 
//     icon: CloudRain, 
//     color: '#00f5ff',
//     audioUrl: 'public/audio/rain.wav' // 假设音频文件放在 public/audio/ 目录下
//   },
//   { 
//     id: 'waves', 
//     name: '海浪', 
//     code: 'WAVES', 
//     icon: Waves, 
//     color: '#00ff88',
//     audioUrl: 'public/audio/wave.wav'
//   },
//   { 
//     id: 'leaves', 
//     name: '树叶', 
//     code: 'LEAVES', 
//     icon: Leaf, 
//     color: '#8b5cf6',
//     audioUrl: 'public/audio/leaves.wav'
//   },
//   { 
//     id: 'fire', 
//     name: '篝火', 
//     code: 'FIRE', 
//     icon: Flame, 
//     color: '#ff0040',
//     audioUrl: 'public/audio/fire.mp3'
//   },
//   { 
//     id: 'chewing', 
//     name: '咀嚼', 
//     code: 'CHEW', 
//     icon: Cookie, 
//     color: '#fbbf24',
//     audioUrl: 'public/audio/chewing.wav'
//   },
// ];

// // Web Audio API Sound Player (使用外部音频文件)
// class SoundPlayer {
//   private audioContext: AudioContext | null = null;
//   private gainNode: GainNode | null = null;
//   private audioBuffer: AudioBuffer | null = null;
//   private audioSource: AudioBufferSourceNode | null = null;
//   private analyser: AnalyserNode | null = null;
//   private isPlaying = false;
//   private audioUrl: string;
//   private isLoading = false;

//   constructor(audioUrl: string) {
//     this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
//     this.analyser = this.audioContext.createAnalyser();
//     this.analyser.fftSize = 64;
//     this.audioUrl = audioUrl;
//   }

//   // 加载音频文件
//   async load(): Promise<void> {
//     if (this.audioBuffer || this.isLoading) return;
    
//     this.isLoading = true;
//     try {
//       const response = await fetch(this.audioUrl);
//       const arrayBuffer = await response.arrayBuffer();
//       this.audioBuffer = await this.audioContext!.decodeAudioData(arrayBuffer);
//     } catch (error) {
//       console.error('Failed to load audio:', error);
//       // 回退到白噪声生成
//       this.audioBuffer = this.createNoiseBuffer();
//     } finally {
//       this.isLoading = false;
//     }
//   }

//   // 备用：如果加载失败，创建白噪声
//   private createNoiseBuffer(): AudioBuffer {
//     const bufferSize = this.audioContext!.sampleRate * 2;
//     const buffer = this.audioContext!.createBuffer(1, bufferSize, this.audioContext!.sampleRate);
//     const output = buffer.getChannelData(0);
    
//     for (let i = 0; i < bufferSize; i++) {
//       output[i] = Math.random() * 2 - 1;
//     }
    
//     return buffer;
//   }

//   async play(): Promise<void> {
//     if (!this.audioContext || !this.analyser) return;
    
//     if (!this.audioBuffer) {
//       await this.load();
//     }

//     if (this.isPlaying) {
//       this.stop();
//     }

//     this.audioSource = this.audioContext.createBufferSource();
//     this.audioSource.buffer = this.audioBuffer;
//     this.audioSource.loop = true;

//     this.gainNode = this.audioContext.createGain();
//     this.gainNode.gain.value = 0.5;

//     this.audioSource.connect(this.gainNode);
//     this.gainNode.connect(this.analyser);
//     this.analyser.connect(this.audioContext.destination);

//     this.audioSource.start();
//     this.isPlaying = true;
//   }

//   stop(): void {
//     if (this.audioSource) {
//       this.audioSource.stop();
//       this.audioSource.disconnect();
//       this.audioSource = null;
//     }
//     this.isPlaying = false;
//   }

//   setVolume(volume: number): void {
//     if (this.gainNode) {
//       this.gainNode.gain.value = volume;
//     }
//   }

//   getAnalyser(): AnalyserNode | null {
//     return this.analyser;
//   }

//   getIsPlaying(): boolean {
//     return this.isPlaying;
//   }
// }

// // Spectrum Visualizer Component (保持不变)
// function SpectrumVisualizer({ analyser, color, isPlaying }: { analyser: AnalyserNode | null; color: string; isPlaying: boolean }) {
//   const canvasRef = useRef<HTMLCanvasElement>(null);
//   const animationRef = useRef<number>(0);

//   useEffect(() => {
//     if (!analyser || !canvasRef.current) return;

//     const canvas = canvasRef.current;
//     const ctx = canvas.getContext('2d');
//     if (!ctx) return;

//     const bufferLength = analyser.frequencyBinCount;
//     const dataArray = new Uint8Array(bufferLength);

//     const draw = () => {
//       animationRef.current = requestAnimationFrame(draw);
      
//       analyser.getByteFrequencyData(dataArray);
      
//       ctx.fillStyle = '#12121a';
//       ctx.fillRect(0, 0, canvas.width, canvas.height);

//       const barWidth = (canvas.width / bufferLength) * 2.5;
//       let barHeight;
//       let x = 0;

//       for (let i = 0; i < bufferLength; i++) {
//         barHeight = (dataArray[i] / 255) * canvas.height * 0.8;
        
//         const gradient = ctx.createLinearGradient(0, canvas.height - barHeight, 0, canvas.height);
//         gradient.addColorStop(0, color);
//         gradient.addColorStop(1, color + '40');
        
//         ctx.fillStyle = gradient;
//         ctx.fillRect(x, canvas.height - barHeight, barWidth - 1, barHeight);
        
//         x += barWidth;
//       }
//     };

//     if (isPlaying) {
//       draw();
//     } else {
//       // Idle animation
//       const idleDraw = () => {
//         animationRef.current = requestAnimationFrame(idleDraw);
//         ctx.fillStyle = '#12121a';
//         ctx.fillRect(0, 0, canvas.width, canvas.height);
        
//         const barWidth = (canvas.width / 16) * 2.5;
//         let x = 0;
        
//         for (let i = 0; i < 16; i++) {
//           const barHeight = Math.random() * canvas.height * 0.3;
//           ctx.fillStyle = color + '30';
//           ctx.fillRect(x, canvas.height - barHeight, barWidth - 1, barHeight);
//           x += barWidth;
//         }
//       };
//       idleDraw();
//     }

//     return () => {
//       cancelAnimationFrame(animationRef.current);
//     };
//   }, [analyser, isPlaying, color]);

//   return (
//     <canvas
//       ref={canvasRef}
//       width={120}
//       height={40}
//       className="w-full h-10 rounded"
//     />
//   );
// }

// export default function WhiteNoiseSection() {
//   const [activeSounds, setActiveSounds] = useState<Set<string>>(new Set());
//   const [volumes, setVolumes] = useState<Record<string, number>>({
//     rain: 0.5, waves: 0.5, leaves: 0.5, fire: 0.5, chewing: 0.5,
//   });
//   const [loadingStates, setLoadingStates] = useState<Record<string, boolean>>({});
//   const soundPlayersRef = useRef<Record<string, SoundPlayer>>({});

//   // 预加载所有音频
//   useEffect(() => {
//     const preloadAudios = async () => {
//       for (const sound of soundOptions) {
//         try {
//           setLoadingStates(prev => ({ ...prev, [sound.id]: true }));
//           const player = new SoundPlayer(sound.audioUrl);
//           soundPlayersRef.current[sound.id] = player;
//           await player.load();
//         } catch (error) {
//           console.error(`Failed to preload ${sound.name}:`, error);
//         } finally {
//           setLoadingStates(prev => ({ ...prev, [sound.id]: false }));
//         }
//       }
//     };

//     preloadAudios();

//     return () => {
//       Object.values(soundPlayersRef.current).forEach(player => {
//         player.stop();
//       });
//       soundPlayersRef.current = {};
//     };
//   }, []);

//   const toggleSound = useCallback(async (soundId: string) => {
//     const newActiveSounds = new Set(activeSounds);
    
//     if (activeSounds.has(soundId)) {
//       newActiveSounds.delete(soundId);
//       if (soundPlayersRef.current[soundId]) {
//         soundPlayersRef.current[soundId].stop();
//       }
//     } else {
//       try {
//         const player = soundPlayersRef.current[soundId];
//         if (!player) {
//           // 如果预加载失败，动态创建
//           const soundOption = soundOptions.find(s => s.id === soundId);
//           if (!soundOption) return;
          
//           const newPlayer = new SoundPlayer(soundOption.audioUrl);
//           soundPlayersRef.current[soundId] = newPlayer;
//           await newPlayer.load();
//           await newPlayer.play();
//           newPlayer.setVolume(volumes[soundId]);
//         } else {
//           await player.play();
//           player.setVolume(volumes[soundId]);
//         }
//         newActiveSounds.add(soundId);
//       } catch (error) {
//         console.error('Failed to play audio:', error);
//         return;
//       }
//     }
    
//     setActiveSounds(newActiveSounds);
//   }, [activeSounds, volumes]);

//   const handleVolumeChange = useCallback((soundId: string, volume: number) => {
//     setVolumes(prev => ({ ...prev, [soundId]: volume }));
//     if (soundPlayersRef.current[soundId]) {
//       soundPlayersRef.current[soundId].setVolume(volume);
//     }
//   }, []);

//   const stopAllSounds = useCallback(() => {
//     Object.values(soundPlayersRef.current).forEach(player => {
//       player.stop();
//     });
//     setActiveSounds(new Set());
//   }, []);

//   // 原有的清理逻辑保持不变...

//   return (
//     <section id="audio-matrix" className="min-h-screen py-20 px-4 sm:px-6 lg:px-8 relative">
//       {/* Section Header - 保持不变 */}
//       <div className="max-w-7xl mx-auto mb-12">
//         {/* ... */}
//       </div>

//       {/* Sound Cards Grid */}
//       <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
//         {soundOptions.map((sound, index) => {
//           const isActive = activeSounds.has(sound.id);
//           const isLoading = loadingStates[sound.id] || false;
//           const Icon = sound.icon;
//           const player = soundPlayersRef.current[sound.id];
//           const analyser = player?.getAnalyser() || null;
          
//           return (
//             <div
//               key={sound.id}
//               className={`
//                 relative group rounded-lg overflow-hidden transition-all duration-300
//                 ${isActive 
//                   ? 'cyber-card scale-105' 
//                   : 'bg-[#12121a]/50 border border-[#00f5ff]/10 hover:border-[#00f5ff]/30'
//                 }
//                 ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}
//               `}
//               style={{
//                 animationDelay: `${index * 0.1}s`,
//               }}
//             >
//               {/* Loading Indicator */}
//               {isLoading && (
//                 <div className="absolute inset-0 bg-[#12121a]/80 flex items-center justify-center z-10">
//                   <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2" style={{ borderColor: sound.color }} />
//                 </div>
//               )}

//               {/* Spectrum Visualizer */}
//               <div className="h-12 bg-[#0a0a0f] border-b border-[#00f5ff]/10">
//                 <SpectrumVisualizer analyser={analyser} color={sound.color} isPlaying={isActive} />
//               </div>

//               {/* Card Content */}
//               <div className="p-5">
//                 {/* Icon & Code */}
//                 <div className="flex items-start justify-between mb-4">
//                   <div 
//                     className={`
//                       w-12 h-12 rounded-lg flex items-center justify-center
//                       transition-all duration-300
//                       ${isActive ? 'scale-110' : 'group-hover:scale-105'}
//                     `}
//                     style={{ 
//                       backgroundColor: isActive ? `${sound.color}20` : 'rgba(255,255,255,0.05)',
//                       boxShadow: isActive ? `0 0 20px ${sound.color}40` : 'none',
//                     }}
//                   >
//                     <Icon 
//                       className="w-6 h-6 transition-colors duration-300"
//                       style={{ color: isActive ? sound.color : '#6b7280' }}
//                     />
//                   </div>
//                   <span 
//                     className="font-mono text-xs"
//                     style={{ color: isActive ? sound.color : '#6b7280' }}
//                   >
//                     {sound.code}
//                   </span>
//                 </div>

//                 {/* Name */}
//                 <h3 
//                   className="text-lg font-bold mb-4"
//                   style={{ color: isActive ? '#e0e0e0' : '#6b7280' }}
//                 >
//                   {sound.name}
//                 </h3>

//                 {/* Play/Pause Button */}
//                 <button
//                   onClick={() => !isLoading && toggleSound(sound.id)}
//                   disabled={isLoading}
//                   className={`
//                     w-full py-3 rounded-lg flex items-center justify-center gap-2
//                     transition-all duration-300 font-mono text-sm
//                     ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}
//                     ${isActive 
//                       ? 'text-white' 
//                       : 'text-[#6b7280] hover:text-[#e0e0e0]'
//                     }
//                   `}
//                   style={{
//                     backgroundColor: isActive ? `${sound.color}30` : 'rgba(255,255,255,0.05)',
//                     border: `1px solid ${isActive ? sound.color : 'rgba(255,255,255,0.1)'}`,
//                     boxShadow: isActive ? `0 0 15px ${sound.color}40` : 'none',
//                   }}
//                 >
//                   {isLoading ? (
//                     <>
//                       <div className="animate-spin h-4 w-4 border-2 border-current border-t-transparent rounded-full" />
//                       <span>LOADING</span>
//                     </>
//                   ) : isActive ? (
//                     <>
//                       <Pause className="w-4 h-4" />
//                       <span>STOP</span>
//                     </>
//                   ) : (
//                     <>
//                       <Play className="w-4 h-4" />
//                       <span>PLAY</span>
//                     </>
//                   )}
//                 </button>

//                 {/* Volume Control */}
//                 <div className={`
//                   mt-4 transition-all duration-300 overflow-hidden
//                   ${isActive ? 'opacity-100 max-h-20' : 'opacity-0 max-h-0'}
//                 `}>
//                   <div className="flex items-center gap-3">
//                     <Volume2 className="w-4 h-4" style={{ color: sound.color }} />
//                     <input
//                       type="range"
//                       min="0"
//                       max="1"
//                       step="0.01"
//                       value={volumes[sound.id]}
//                       onChange={(e) => handleVolumeChange(sound.id, parseFloat(e.target.value))}
//                       className="flex-1"
//                       style={{ 
//                         background: `linear-gradient(90deg, ${sound.color}, ${sound.color}60)` 
//                       }}
//                     />
//                   </div>
//                 </div>
//               </div>

//               {/* Active Indicator */}
//               {isActive && !isLoading && (
//                 <div 
//                   className="absolute top-2 right-2 w-2 h-2 rounded-full animate-pulse"
//                   style={{ backgroundColor: sound.color, boxShadow: `0 0 10px ${sound.color}` }}
//                 />
//               )}
//             </div>
//           );
//         })}
//       </div>

//       {/* Stop All & Status */}
//       <div className="max-w-7xl mx-auto mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
//         <div className="flex items-center gap-4">
//           <Activity className="w-5 h-5 text-[#00f5ff]" />
//           <span className="font-mono text-sm text-[#6b7280]">
//             ACTIVE_CHANNELS: <span className="text-[#00f5ff]">{activeSounds.size}</span>/5
//           </span>
//         </div>
        
//         {activeSounds.size > 0 && (
//           <button
//             onClick={stopAllSounds}
//             className="px-6 py-2 rounded-lg bg-[#ff0040]/20 text-[#ff0040] border border-[#ff0040]/50 hover:bg-[#ff0040]/30 transition-all duration-300 font-mono text-sm flex items-center gap-2"
//           >
//             <Pause className="w-4 h-4" />
//             <span>TERMINATE_ALL</span>
//           </button>
//         )}
//       </div>
//     </section>
//   );
// }
import { useState, useRef, useEffect, useCallback } from 'react';
import { 
  CloudRain, Waves, Leaf, Flame, Cookie, 
  Play, Pause, Volume2, Activity,
  // 新的5个声音图标
  Moon, Sunrise, Wind, Droplets, Music 
} from 'lucide-react';

interface SoundOption {
  id: string;
  name: string;
  code: string;
  icon: React.ElementType;
  color: string;
  audioUrl: string;
}

const soundOptions: SoundOption[] = [
  // 原有5个
  { 
    id: 'rain', 
    name: '雨声', 
    code: 'RAIN', 
    icon: CloudRain, 
    color: '#00f5ff',
    audioUrl: '/audio/rain.wav'
  },
  { 
    id: 'waves', 
    name: '海浪', 
    code: 'WAVES', 
    icon: Waves, 
    color: '#00ff88',
    audioUrl: '/audio/wave.wav'
  },
  { 
    id: 'leaves', 
    name: '树叶', 
    code: 'LEAVES', 
    icon: Leaf, 
    color: '#8b5cf6',
    audioUrl: '/audio/leaves.wav'
  },
  { 
    id: 'fire', 
    name: '篝火', 
    code: 'FIRE', 
    icon: Flame, 
    color: '#ff0040',
    audioUrl: '/audio/fire.mp3'
  },
  { 
    id: 'chewing', 
    name: '咀嚼', 
    code: 'CHEW', 
    icon: Cookie, 
    color: '#fbbf24',
    audioUrl: '/audio/chewing.wav'
  },
  
  // 新增5个声音
  { 
    id: 'night', 
    name: '夏夜', 
    code: 'NIGHT', 
    icon: Moon, 
    color: '#c084fc', // 紫色
    audioUrl: '/audio/summer.wav'
  },
  { 
    id: 'morning', 
    name: '清晨', 
    code: 'MORNING', 
    icon: Sunrise, 
    color: '#fcd34d', // 金色
    audioUrl: '/audio/morning.wav'
  },
  { 
    id: 'wind', 
    name: '微风', 
    code: 'BREEZE', 
    icon: Wind, 
    color: '#6ee7b7', // 薄荷绿
    audioUrl: '/audio/wind.wav'
  },
  { 
    id: 'stream', 
    name: '溪流', 
    code: 'STREAM', 
    icon: Droplets, 
    color: '#38bdf8', // 天蓝
    audioUrl: '/audio/creek.mp3'
  },
  { 
    id: 'ambient', 
    name: '氛围', 
    code: 'AMBIENT', 
    icon: Music, 
    color: '#f472b6', // 粉红
    audioUrl: '/audio/typing.mp3'
  },
];

// Web Audio API Sound Player (使用外部音频文件)
class SoundPlayer {
  private audioContext: AudioContext | null = null;
  private gainNode: GainNode | null = null;
  private audioBuffer: AudioBuffer | null = null;
  private audioSource: AudioBufferSourceNode | null = null;
  private analyser: AnalyserNode | null = null;
  private isPlaying = false;
  private audioUrl: string;
  private isLoading = false;
  private loadPromise: Promise<void> | null = null;

  constructor(audioUrl: string) {
    this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    this.analyser = this.audioContext.createAnalyser();
    this.analyser.fftSize = 64;
    this.audioUrl = audioUrl;
  }

  // 加载音频文件 - 改为可共享的Promise，避免重复加载
  async load(): Promise<void> {
    if (this.audioBuffer) return;
    if (this.loadPromise) return this.loadPromise;
    
    this.isLoading = true;
    this.loadPromise = (async () => {
      try {
        const response = await fetch(this.audioUrl);
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        const arrayBuffer = await response.arrayBuffer();
        this.audioBuffer = await this.audioContext!.decodeAudioData(arrayBuffer);
        console.log(`Loaded audio: ${this.audioUrl}`);
      } catch (error) {
        console.error('Failed to load audio, fallback to noise:', error);
        // 回退到白噪声生成
        this.audioBuffer = this.createNoiseBuffer();
      } finally {
        this.isLoading = false;
      }
    })();
    
    return this.loadPromise;
  }

  // 备用：如果加载失败，创建白噪声
  private createNoiseBuffer(): AudioBuffer {
    const bufferSize = this.audioContext!.sampleRate * 2;
    const buffer = this.audioContext!.createBuffer(1, bufferSize, this.audioContext!.sampleRate);
    const output = buffer.getChannelData(0);
    
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }
    
    return buffer;
  }

  async play(): Promise<void> {
    if (!this.audioContext || !this.analyser) return;
    
    // 恢复AudioContext（如果被挂起）
    if (this.audioContext.state === 'suspended') {
      await this.audioContext.resume();
    }
    
    if (!this.audioBuffer) {
      await this.load();
    }

    if (this.isPlaying) {
      this.stop();
    }

    this.audioSource = this.audioContext.createBufferSource();
    this.audioSource.buffer = this.audioBuffer;
    this.audioSource.loop = true;

    this.gainNode = this.audioContext.createGain();
    this.gainNode.gain.value = 0.5;

    this.audioSource.connect(this.gainNode);
    this.gainNode.connect(this.analyser);
    this.analyser.connect(this.audioContext.destination);

    this.audioSource.start();
    this.isPlaying = true;
  }

  stop(): void {
    if (this.audioSource) {
      try {
        this.audioSource.stop();
      } catch (e) {
        // 忽略已停止的错误
      }
      this.audioSource.disconnect();
      this.audioSource = null;
    }
    this.isPlaying = false;
  }

  setVolume(volume: number): void {
    if (this.gainNode) {
      this.gainNode.gain.value = volume;
    }
  }

  getAnalyser(): AnalyserNode | null {
    return this.analyser;
  }

  getIsPlaying(): boolean {
    return this.isPlaying;
  }

  // 获取加载状态
  getIsLoading(): boolean {
    return this.isLoading;
  }
}

// Spectrum Visualizer Component (保持不变)
function SpectrumVisualizer({ analyser, color, isPlaying }: { analyser: AnalyserNode | null; color: string; isPlaying: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>(0);

  useEffect(() => {
    if (!analyser || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    const draw = () => {
      animationRef.current = requestAnimationFrame(draw);
      
      analyser.getByteFrequencyData(dataArray);
      
      ctx.fillStyle = '#12121a';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const barWidth = (canvas.width / bufferLength) * 2.5;
      let barHeight;
      let x = 0;

      for (let i = 0; i < bufferLength; i++) {
        barHeight = (dataArray[i] / 255) * canvas.height * 0.8;
        
        const gradient = ctx.createLinearGradient(0, canvas.height - barHeight, 0, canvas.height);
        gradient.addColorStop(0, color);
        gradient.addColorStop(1, color + '40');
        
        ctx.fillStyle = gradient;
        ctx.fillRect(x, canvas.height - barHeight, barWidth - 1, barHeight);
        
        x += barWidth;
      }
    };

    if (isPlaying) {
      draw();
    } else {
      // Idle animation
      const idleDraw = () => {
        animationRef.current = requestAnimationFrame(idleDraw);
        ctx.fillStyle = '#12121a';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        const barWidth = (canvas.width / 16) * 2.5;
        let x = 0;
        
        for (let i = 0; i < 16; i++) {
          const barHeight = Math.random() * canvas.height * 0.3;
          ctx.fillStyle = color + '30';
          ctx.fillRect(x, canvas.height - barHeight, barWidth - 1, barHeight);
          x += barWidth;
        }
      };
      idleDraw();
    }

    return () => {
      cancelAnimationFrame(animationRef.current);
    };
  }, [analyser, isPlaying, color]);

  return (
    <canvas
      ref={canvasRef}
      width={120}
      height={40}
      className="w-full h-10 rounded"
    />
  );
}

export default function WhiteNoiseSection() {
  const [activeSounds, setActiveSounds] = useState<Set<string>>(new Set());
  const [volumes, setVolumes] = useState<Record<string, number>>(
    soundOptions.reduce((acc, sound) => ({ ...acc, [sound.id]: 0.5 }), {})
  );
  const [loadingStates, setLoadingStates] = useState<Record<string, boolean>>({});
  const soundPlayersRef = useRef<Record<string, SoundPlayer>>({});

  // 按需加载 - 移除预加载useEffect，改为在toggle时动态加载

  const toggleSound = useCallback(async (soundId: string) => {
    const newActiveSounds = new Set(activeSounds);
    
    if (activeSounds.has(soundId)) {
      // 停止播放
      newActiveSounds.delete(soundId);
      if (soundPlayersRef.current[soundId]) {
        soundPlayersRef.current[soundId].stop();
      }
    } else {
      // 开始播放 - 动态加载
      try {
        // 设置加载状态
        setLoadingStates(prev => ({ ...prev, [soundId]: true }));
        
        // 获取或创建播放器
        let player = soundPlayersRef.current[soundId];
        if (!player) {
          const soundOption = soundOptions.find(s => s.id === soundId);
          if (!soundOption) return;
          
          player = new SoundPlayer(soundOption.audioUrl);
          soundPlayersRef.current[soundId] = player;
        }
        
        // 加载并播放
        await player.load();
        await player.play();
        player.setVolume(volumes[soundId]);
        
        newActiveSounds.add(soundId);
      } catch (error) {
        console.error('Failed to play audio:', error);
      } finally {
        setLoadingStates(prev => ({ ...prev, [soundId]: false }));
      }
    }
    
    setActiveSounds(newActiveSounds);
  }, [activeSounds, volumes]);

  const handleVolumeChange = useCallback((soundId: string, volume: number) => {
    setVolumes(prev => ({ ...prev, [soundId]: volume }));
    if (soundPlayersRef.current[soundId]) {
      soundPlayersRef.current[soundId].setVolume(volume);
    }
  }, []);

  const stopAllSounds = useCallback(() => {
    Object.values(soundPlayersRef.current).forEach(player => {
      player.stop();
    });
    setActiveSounds(new Set());
  }, []);

  // 清理
  useEffect(() => {
    return () => {
      stopAllSounds();
    };
  }, [stopAllSounds]);

  // 初始化AudioContext（用户交互时自动恢复）
  useEffect(() => {
    const handleUserInteraction = () => {
      Object.values(soundPlayersRef.current).forEach(player => {
        if (player.getIsPlaying()) {
          // 重新播放时会自动恢复context
        }
      });
    };
    
    window.addEventListener('click', handleUserInteraction);
    window.addEventListener('touchstart', handleUserInteraction);
    
    return () => {
      window.removeEventListener('click', handleUserInteraction);
      window.removeEventListener('touchstart', handleUserInteraction);
    };
  }, []);

  return (
    <section id="audio-matrix" className="min-h-screen py-20 px-4 sm:px-6 lg:px-8 relative">
      {/* Section Header */}
      <div className="max-w-7xl mx-auto mb-12">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-1 h-12 bg-gradient-to-b from-[#00f5ff] to-[#ff00ff]" />
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white glitch" data-text="AUDIO_MATRIX">
              <span className="text-[#00f5ff]">AUDIO</span>_MATRIX
            </h2>
            <p className="text-[#6b7280] font-mono text-sm mt-1">// 音频矩阵 // 选择你的环境音</p>
          </div>
        </div>
      </div>

      {/* Sound Cards Grid - 响应式网格 */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {soundOptions.map((sound, index) => {
          const isActive = activeSounds.has(sound.id);
          const isLoading = loadingStates[sound.id] || false;
          const Icon = sound.icon;
          const player = soundPlayersRef.current[sound.id];
          const analyser = player?.getAnalyser() || null;
          
          return (
            <div
              key={sound.id}
              className={`
                relative group rounded-lg overflow-hidden transition-all duration-300
                ${isActive 
                  ? 'cyber-card scale-105' 
                  : 'bg-[#12121a]/50 border border-[#00f5ff]/10 hover:border-[#00f5ff]/30'
                }
                ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}
              `}
              style={{
                animationDelay: `${index * 0.1}s`,
              }}
            >
              {/* Loading Indicator */}
              {isLoading && (
                <div className="absolute inset-0 bg-[#12121a]/80 flex items-center justify-center z-10">
                  <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2" style={{ borderColor: sound.color }} />
                </div>
              )}

              {/* Spectrum Visualizer */}
              <div className="h-12 bg-[#0a0a0f] border-b border-[#00f5ff]/10">
                <SpectrumVisualizer analyser={analyser} color={sound.color} isPlaying={isActive} />
              </div>

              {/* Card Content */}
              <div className="p-5">
                {/* Icon & Code */}
                <div className="flex items-start justify-between mb-4">
                  <div 
                    className={`
                      w-12 h-12 rounded-lg flex items-center justify-center
                      transition-all duration-300
                      ${isActive ? 'scale-110' : 'group-hover:scale-105'}
                    `}
                    style={{ 
                      backgroundColor: isActive ? `${sound.color}20` : 'rgba(255,255,255,0.05)',
                      boxShadow: isActive ? `0 0 20px ${sound.color}40` : 'none',
                    }}
                  >
                    <Icon 
                      className="w-6 h-6 transition-colors duration-300"
                      style={{ color: isActive ? sound.color : '#6b7280' }}
                    />
                  </div>
                  <span 
                    className="font-mono text-xs"
                    style={{ color: isActive ? sound.color : '#6b7280' }}
                  >
                    {sound.code}
                  </span>
                </div>

                {/* Name */}
                <h3 
                  className="text-lg font-bold mb-4"
                  style={{ color: isActive ? '#e0e0e0' : '#6b7280' }}
                >
                  {sound.name}
                </h3>

                {/* Play/Pause Button */}
                <button
                  onClick={() => !isLoading && toggleSound(sound.id)}
                  disabled={isLoading}
                  className={`
                    w-full py-3 rounded-lg flex items-center justify-center gap-2
                    transition-all duration-300 font-mono text-sm
                    ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}
                    ${isActive 
                      ? 'text-white' 
                      : 'text-[#6b7280] hover:text-[#e0e0e0]'
                    }
                  `}
                  style={{
                    backgroundColor: isActive ? `${sound.color}30` : 'rgba(255,255,255,0.05)',
                    border: `1px solid ${isActive ? sound.color : 'rgba(255,255,255,0.1)'}`,
                    boxShadow: isActive ? `0 0 15px ${sound.color}40` : 'none',
                  }}
                >
                  {isLoading ? (
                    <>
                      <div className="animate-spin h-4 w-4 border-2 border-current border-t-transparent rounded-full" />
                      <span>LOADING</span>
                    </>
                  ) : isActive ? (
                    <>
                      <Pause className="w-4 h-4" />
                      <span>STOP</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4" />
                      <span>PLAY</span>
                    </>
                  )}
                </button>

                {/* Volume Control */}
                <div className={`
                  mt-4 transition-all duration-300 overflow-hidden
                  ${isActive ? 'opacity-100 max-h-20' : 'opacity-0 max-h-0'}
                `}>
                  <div className="flex items-center gap-3">
                    <Volume2 className="w-4 h-4" style={{ color: sound.color }} />
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.01"
                      value={volumes[sound.id]}
                      onChange={(e) => handleVolumeChange(sound.id, parseFloat(e.target.value))}
                      className="flex-1 h-2 rounded-lg appearance-none cursor-pointer"
                      style={{ 
                        background: `linear-gradient(90deg, ${sound.color}, ${sound.color}60)`,
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Active Indicator */}
              {isActive && !isLoading && (
                <div 
                  className="absolute top-2 right-2 w-2 h-2 rounded-full animate-pulse"
                  style={{ backgroundColor: sound.color, boxShadow: `0 0 10px ${sound.color}` }}
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Stop All & Status */}
      <div className="max-w-7xl mx-auto mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Activity className="w-5 h-5 text-[#00f5ff]" />
          <span className="font-mono text-sm text-[#6b7280]">
            ACTIVE_CHANNELS: <span className="text-[#00f5ff]">{activeSounds.size}</span>/{soundOptions.length}
          </span>
        </div>
        
        {activeSounds.size > 0 && (
          <button
            onClick={stopAllSounds}
            className="px-6 py-2 rounded-lg bg-[#ff0040]/20 text-[#ff0040] border border-[#ff0040]/50 hover:bg-[#ff0040]/30 transition-all duration-300 font-mono text-sm flex items-center gap-2"
          >
            <Pause className="w-4 h-4" />
            <span>TERMINATE_ALL</span>
          </button>
        )}
      </div>
    </section>
  );
}