import React from 'react';
import { motion } from 'motion/react';
import { Target, Users, ShieldCheck, Sparkles, Cpu, Award } from 'lucide-react';

export const AboutUsSection: React.FC = () => {
  return (
    <section id="about-us-section" className="py-24 px-6 bg-[#03050c] relative overflow-hidden border-t border-white/5">
      {/* Background ambient light effects */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[600px] h-[300px] bg-fuchsia-500/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[250px] bg-cyan-500/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-[1250px] mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 shadow-[0_0_15px_rgba(6,182,212,0.1)] mb-4"
          >
            <Sparkles size={12} className="text-cyan-400 animate-pulse" />
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-cyan-400 font-bold">
              Our Mission & Vision
            </span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-extrabold text-white uppercase italic tracking-tight text-glow-blue"
          >
            Crafting the Future of Synthetic Artistry
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl mx-auto text-sm text-gray-400 mt-4 font-sans font-light leading-relaxed"
          >
            AlgoEdit AI Studio is built on the belief that raw human imagination should never be constrained by technical barriers, heavy local hardware rendering overhead, or fragmented creative tools.
          </motion.p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Side: Video Display Box */}
          <div className="lg:col-span-6">
            <motion.div 
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative rounded-3xl overflow-hidden border border-white/10 bg-slate-950 shadow-[0_30px_70px_rgba(0,0,0,0.8)] group aspect-[9/16] max-w-[340px] mx-auto"
            >
              {/* HTML5 video player with Pexels source & local fallback */}
              <video 
                autoPlay 
                loop 
                muted 
                playsInline 
                controls={false}
                className="w-full h-full object-cover opacity-100 transition-opacity duration-700"
              >
                <source src="https://www.pexels.com/download/video/6339904/" type="video/mp4" />
                <source src="/videos/about.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>

              {/* Decorative Glass Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10 pointer-events-none" />

              {/* Top status indicator (Architectural Honesty: human labels) */}
              <div className="absolute top-4 left-4 flex items-center gap-2 bg-black/60 backdrop-blur-md px-3 py-1.5 border border-white/10 rounded-xl pointer-events-none">
                <div className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                <span className="font-mono text-[9px] text-white font-bold tracking-wider uppercase">
                  Cinematic Pipeline Stream
                </span>
              </div>

              {/* Bottom tag indicator */}
              <div className="absolute bottom-4 right-4 flex items-center gap-1.5 bg-black/70 backdrop-blur-md px-3 py-1.5 border border-white/10 rounded-xl pointer-events-none">
                <Cpu size={12} className="text-fuchsia-400" />
                <span className="font-mono text-[8px] text-gray-300 font-semibold tracking-wider">
                  HQ H.264 ENCODING
                </span>
              </div>
            </motion.div>
          </div>

          {/* Right Side: Mission Details */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-4">
              {/* Mission Card */}
              <motion.div 
                whileHover={{ x: 4 }}
                className="p-5 rounded-2xl bg-white/[0.02] hover:bg-white/[0.04] border border-white/5 transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/25 text-cyan-400">
                    <Target size={20} />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white uppercase tracking-wider mb-1 font-mono">
                      Our Core Mission
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-400 font-sans font-light leading-relaxed">
                      To design a frictionless, high-contrast digital cockpit where creators can orchestrate video generation, image upscaling, and skeletal visual effects without running expensive server cards.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Vision Card */}
              <motion.div 
                whileHover={{ x: 4 }}
                className="p-5 rounded-2xl bg-white/[0.02] hover:bg-white/[0.04] border border-white/5 transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-fuchsia-500/10 border border-fuchsia-500/25 text-fuchsia-400">
                    <Award size={20} />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white uppercase tracking-wider mb-1 font-mono">
                      Global Vision
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-400 font-sans font-light leading-relaxed">
                      Democratize cinematic rendering. We supply studios and independent designers alike with high-fidelity outputs, private cloud security, and fully commercialized publishing rights.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Team Card */}
              <motion.div 
                whileHover={{ x: 4 }}
                className="p-5 rounded-2xl bg-white/[0.02] hover:bg-white/[0.04] border border-white/5 transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/25 text-amber-400">
                    <Users size={20} />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white uppercase tracking-wider mb-1 font-mono">
                      The Creative Syndicate
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-400 font-sans font-light leading-relaxed">
                      We are a unified syndicate of machine learning researchers, high-performance graphics pipeline engineers, and avant-garde interface curators dedicated to fine-tuning the ultimate workspace.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUsSection;
