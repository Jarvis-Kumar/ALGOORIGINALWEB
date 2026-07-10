import React from 'react';
import { Page, StudioTab, FeaturePageId, OnNavigateType } from '../types';
import { featuresData, FeatureDefinition } from '../data/features';
import { motion } from 'motion/react';
import { 
  ChevronRight, 
  Sparkles, 
  Zap, 
  Layers, 
  Cpu, 
  Video as VideoIcon, 
  Image as ImageIcon,
  Mic2,
  Activity,
  Shield,
  Palette
} from 'lucide-react';

interface FeaturesOverviewPageProps {
  onNavigate: OnNavigateType;
}

const featureSections: { title: string; ids: FeaturePageId[]; icon: React.ReactNode; color: string }[] = [
    {
        title: 'NEURAL IMAGING',
        icon: <ImageIcon size={20} />,
        color: 'cyan',
        ids: [
            'image-generator', 'background-remover-image', 'object-remover-image', 'image-enhancer', 'upscale-2k', 'upscale-4k', 'style-transfer', 'replace-background', 'replace-object', 'face-restore-image', 'color-correction', 'lighting-fix', 'anime-convert', 'sketch-to-photo', 'pencil-sketch-convert'
        ]
    },
    {
        title: 'CINEMATIC MOTION',
        icon: <VideoIcon size={20} />,
        color: 'blue',
        ids: [
            'video-generator', 'video-editor', 'video-background-removal', 'video-upscale', 'slow-motion', 'speed-ramp', 'lip-sync-fix', 'motion-retarget', 'video-color-grade', 'video-cleanup'
        ]
    },
    {
        title: 'DIGITAL IDENTITY',
        icon: <Cpu size={20} />,
        color: 'purple',
        ids: [
            'talking-avatar', 'lip-sync-avatar', '3d-avatar-maker', 'cartoon-avatar', 'corporate-avatar'
        ]
    },
    {
        title: 'SHORT-FORM GENESIS',
        icon: <Zap size={20} />,
        color: 'orange',
        ids: [
            'auto-shorts-maker', 'auto-caption-generator', 'tiktok-style-edits', 'reels-enhancer', 'shorts-cut-detection'
        ]
    },
    {
        title: 'NEURAL EFFECTS',
        icon: <Sparkles size={20} />,
        color: 'emerald',
        ids: [
            'ai-gta-filter', 'ai-jojo-filter', 'comic-filter', 'neon-filter', 'pixel-filter', 'manga-shadows', 'glitch-fx', 'bollywood-style', 'hollywood-cinematic', 'vaporwave', 'retro-vhs'
        ]
    },
    {
        title: 'REMASTERING CORE',
        icon: <Layers size={20} />,
        color: 'amber',
        ids: [
            'image-restore', 'video-restore', 'noise-removal', 'denoiser-remaster', 'super-resolution'
        ]
    },
    {
        title: 'INDUSTRIAL GRADE',
        icon: <Shield size={20} />,
        color: 'rose',
        ids: [
            'multi-model-render', '4k-video-generator', 'ultra-enhance', 'raw-image-processor'
        ]
    },
    {
        title: 'CREATIVE LABS',
        icon: <Activity size={20} />,
        color: 'indigo',
        ids: [
            'cartoonify', 'old-age-filter', 'baby-filter', 'zombie-filter', 'cartoon-video', 'ai-dance-generator', 'anime-video-enhancer', 'music-beat-sync'
        ]
    },
    {
        title: 'VISUAL GENESIS',
        icon: <Palette size={20} />,
        color: 'teal',
        ids: [
            'prompt-to-image', 'concept-art', 'logo-generator', 'poster-creator', 'prompt-to-video', 'scene-generator', 'character-animation', 'talking-portrait', 'anime-character', 'game-character', 'mascot-character', '3d-character', 'image-to-animation-gen', 'video-to-animation-gen', 'motion-animation', 'digital-dance'
        ]
    }
];

const PlaceholderIcon = <Sparkles size={24} />;

const getFeatureData = (id: FeaturePageId): FeatureDefinition => {
    const existingFeature = featuresData[id];
    if (existingFeature) {
        return existingFeature;
    }

    const name = id.replace(/-/g, ' ').replace(/(^\w|\s\w)/g, m => m.toUpperCase());
    return {
        id,
        name,
        icon: PlaceholderIcon as any,
        description: `Advanced ${name.toLowerCase()} technology powered by neural networks.`,
        tokenCost: 6, 
        toolComponent: 'CreativeStudio',
        longDescription: '', isTopFeature: false, whyCool: [], howItWorks: '', galleryImages: [], useCases: [], faqs: [],
    };
};

const FeaturesOverviewPage: React.FC<FeaturesOverviewPageProps> = ({ onNavigate }) => {

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'cyan': return 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20';
      case 'blue': return 'text-blue-400 bg-blue-500/10 border-blue-500/20';
      case 'purple': return 'text-purple-400 bg-purple-500/10 border-purple-500/20';
      case 'orange': return 'text-orange-400 bg-orange-500/10 border-orange-500/20';
      case 'emerald': return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
      case 'amber': return 'text-amber-400 bg-amber-500/10 border-amber-500/20';
      case 'rose': return 'text-rose-400 bg-rose-500/10 border-rose-500/20';
      case 'indigo': return 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20';
      case 'teal': return 'text-teal-400 bg-teal-500/10 border-teal-500/20';
      default: return 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20';
    }
  };

  const getAccentBg = (color: string) => {
    switch (color) {
      case 'cyan': return 'bg-cyan-500';
      case 'blue': return 'bg-blue-500';
      case 'purple': return 'bg-purple-500';
      case 'orange': return 'bg-orange-500';
      case 'emerald': return 'bg-emerald-500';
      case 'amber': return 'bg-amber-500';
      case 'rose': return 'bg-rose-500';
      case 'indigo': return 'bg-indigo-500';
      case 'teal': return 'bg-teal-500';
      default: return 'bg-cyan-500';
    }
  };

  return (
    <div className="min-h-screen bg-[#06080F] text-white overflow-hidden relative">
      {/* Dynamic Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,#1e293b,transparent)] opacity-40 pointer-events-none" />
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none mix-blend-overlay" />
      <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      <div className="max-w-screen-2xl mx-auto px-6 py-20 relative z-10">
        <header className="mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-4 mb-6"
          >
            <div className="h-[2px] w-20 bg-gradient-to-r from-cyan-500 to-transparent" />
            <span className="text-[10px] font-black tracking-[0.4em] text-cyan-400 uppercase">System Exploration</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-5xl md:text-7xl font-black italic tracking-tighter uppercase leading-[0.85]"
          >
            All <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/20">Protocols</span><br/>
            <span className="text-cyan-400">Deployed</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-slate-400 max-w-lg text-sm leading-relaxed font-light"
          >
            Navigate through our comprehensive neural network suite. Optimized for high-throughput performance and cinematic delivery.
          </motion.p>
        </header>

        <div className="space-y-24">
          {featureSections.map((section, sIdx) => {
            const sectionFeatures = section.ids.map(getFeatureData);
            if (sectionFeatures.length === 0) return null;

            return (
              <motion.section 
                key={section.title}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: '-100px' }}
                className="relative"
              >
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 border-b border-white/5 pb-6">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-xl border ${getColorClasses(section.color)}`}>
                      {React.cloneElement(section.icon as React.ReactElement, { size: 18 } as any)}
                    </div>
                    <div>
                      <h2 className="text-2xl font-black italic uppercase tracking-tight leading-none mb-1.5">{section.title}</h2>
                      <div className="flex items-center gap-2">
                        <div className={`h-1 w-1 rounded-full ${getAccentBg(section.color)} animate-pulse`} />
                        <span className="text-[8px] font-bold tracking-widest text-slate-500 uppercase">{section.ids.length} Active Modules</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
                  {sectionFeatures.map((feature, fIdx) => (
                    <motion.div
                      key={feature.id}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: fIdx * 0.05 }}
                      onClick={() => onNavigate(feature.id)}
                      className="group bg-[#0A0D18]/40 border border-white/5 p-4 rounded-xl hover:bg-white/5 hover:border-white/20 transition-all cursor-pointer relative overflow-hidden backdrop-blur-md"
                    >
                      {/* Hover Highlight */}
                      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                      
                      <div className="relative z-10">
                        <div className="flex items-start justify-between mb-3">
                          <div className={`p-2 rounded-lg bg-white/5 group-hover:scale-110 group-hover:bg-white/10 transition-all duration-300 ${getColorClasses(section.color).split(' ')[0]}`}>
                            {React.isValidElement(feature.icon) 
                              ? React.cloneElement(feature.icon as any, { size: 16 })
                              : <Zap size={16} />
                            }
                          </div>
                          <div className="p-0.5 px-1.5 rounded bg-white/5 border border-white/5 text-[8px] font-black text-slate-500 group-hover:text-white transition-colors">
                            {feature.tokenCost}u
                          </div>
                        </div>
                        
                        <h3 className="text-xs font-bold uppercase tracking-wide mb-1.5 group-hover:text-white transition-colors truncate">{feature.name}</h3>
                        <p className="text-[10px] text-slate-500 leading-relaxed line-clamp-2">{feature.description}</p>
                        
                        <div className="mt-4 flex items-center gap-2 text-[8px] font-black uppercase tracking-[0.2em] text-cyan-400 opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
                          Launch <ChevronRight size={8} />
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.section>
            );
          })}
        </div>

        <footer className="mt-40 pt-20 border-t border-white/5 text-center">
          <p className="text-[10px] font-bold tracking-[0.5em] text-slate-600 uppercase">End of Directory • All Systems Operational</p>
        </footer>
      </div>
    </div>
  );
};

export default FeaturesOverviewPage;
