
import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Construction, ArrowRight, Zap, Layers, Cpu } from 'lucide-react';

interface PlaceholderStudioProps {
    title: string;
}

const PlaceholderStudio: React.FC<PlaceholderStudioProps> = ({ title }) => {
    return (
        <div className="flex flex-col items-center justify-center h-full min-h-[70vh] p-8 text-center relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-orange-500/10 blur-[120px] rounded-full pointer-events-none" />
            
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-8 relative z-10"
            >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-500 text-[10px] font-black uppercase tracking-widest">
                    <Construction className="w-3 h-3" />
                    <span>Laboratory Interface</span>
                </div>

                <div className="space-y-2">
                    <h1 className="text-6xl font-black text-white uppercase tracking-tighter italic">
                        {title}
                    </h1>
                    <div className="h-1 w-24 bg-gradient-to-r from-orange-500 to-red-500 mx-auto rounded-full" />
                </div>

                <p className="text-slate-500 text-sm font-medium max-w-md mx-auto leading-relaxed">
                    The {title} is currently undergoing a neural upgrade. 
                    We are synthesizing advanced AI capabilities to provide you with the next generation of creative tools.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto mt-12">
                    {[
                        { icon: <Zap />, label: 'Quantum Speed', desc: 'Sub-second inference times' },
                        { icon: <Layers />, label: 'Multi-Model', desc: 'Ensemble synthesis' },
                        { icon: <Cpu />, label: 'Neural Link', desc: 'Direct context integration' }
                    ].map((item, i) => (
                        <div key={i} className="p-6 rounded-[24px] bg-white/[0.03] border border-white/5 space-y-3">
                            <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-500 mx-auto">
                                {React.cloneElement(item.icon as React.ReactElement<any>, { size: 20 } as any)}
                            </div>
                            <h3 className="text-[10px] font-black uppercase tracking-widest text-white">{item.label}</h3>
                            <p className="text-[10px] text-slate-500">{item.desc}</p>
                        </div>
                    ))}
                </div>

                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="mt-12 px-8 py-4 bg-white text-black rounded-2xl font-black text-xs uppercase tracking-widest flex items-center gap-3 mx-auto hover:bg-orange-500 hover:text-white transition-all shadow-2xl"
                >
                    Get Early Access
                    <ArrowRight size={16} />
                </motion.button>
            </motion.div>
        </div>
    );
};

export default PlaceholderStudio;
