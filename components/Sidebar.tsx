import React, { memo, useState } from 'react';
import { FeaturePageId, Page } from '../types';
import { sidebarData, SidebarItemConfig } from '../data/features';
import { motion, AnimatePresence } from 'motion/react';
import { Cpu, Sparkles, Home, Layout, Folder, Heart, Settings, Shield, Zap, ChevronRight, Box } from 'lucide-react';

interface SidebarProps {
    activePage: FeaturePageId | Page;
    onNavigate: (page: FeaturePageId | Page) => void;
    onPageNavigate: (page: Page) => void;
    isOpen: boolean;
    onToggle?: () => void;
}

const Sidebar = memo(({ activePage, onNavigate, onPageNavigate, isOpen, onToggle }: SidebarProps) => {
    // Keep track of which categories are collapsed. Initial states are expanded.
    const [collapsedCategories, setCollapsedCategories] = useState<Record<string, boolean>>({
        'AI CREATOR SUITE': false,
        'AI EDUCATION SUITE': false,
        'AI MODEL HUB': false,
        'MY WORKSPACE': false
    });

    const toggleCategory = (categoryName: string) => {
        setCollapsedCategories(prev => ({
            ...prev,
            [categoryName]: !prev[categoryName]
        }));
    };

    // Helper to render links
    const renderLink = (item: SidebarItemConfig, indexKey: string | number) => {
        const isActive = activePage === item.id;
        const isDashboard = item.id === 'home-main';

        if (isDashboard) {
            return (
                <button
                    key={item.id}
                    onClick={(e) => {
                        e.preventDefault();
                        if (item.id) onNavigate(item.id);
                    }}
                    className={`relative w-full group flex items-center gap-3.5 px-4.5 py-3 rounded-xl transition-all duration-300 mb-2.5 outline-none border cursor-pointer ${
                        isActive 
                            ? 'bg-gradient-to-r from-blue-600/10 via-indigo-600/10 to-purple-600/10 text-white border-blue-500/40 shadow-[0_0_20px_rgba(59,130,246,0.12)]' 
                            : 'text-slate-400 border-transparent hover:bg-white/5 hover:text-white hover:scale-[1.015]'
                    }`}
                >
                    {isActive && (
                        <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 rounded-r bg-gradient-to-b from-cyan-400 to-blue-500 shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
                    )}
                    <div className={`p-1.5 rounded-lg border flex items-center justify-center transition-all duration-300 ${
                        isActive 
                            ? 'bg-cyan-500/20 border-cyan-400/40 text-cyan-300 shadow-[0_0_8px_rgba(34,211,238,0.25)]'
                            : 'bg-slate-950/40 border-white/[0.04] text-slate-500 group-hover:bg-blue-500/10 group-hover:border-blue-500/30 group-hover:text-blue-400'
                    }`}>
                        <Home size={15} />
                    </div>
                    <span className="text-[13px] sm:text-sm font-semibold tracking-wide">Dashboard</span>
                </button>
            );
        }

        return (
            <button
                key={item.id}
                onClick={(e) => {
                    e.preventDefault();
                    if (item.id) onNavigate(item.id);
                }}
                className={`relative w-full group flex items-center gap-3.5 px-4 py-2 rounded-xl transition-all duration-300 mb-1.5 outline-none border cursor-pointer ${
                    isActive 
                        ? 'bg-gradient-to-r from-blue-600/10 via-indigo-600/10 to-purple-600/10 text-white border-blue-500/40 shadow-[0_0_20px_rgba(59,130,246,0.12)] md:pl-5' 
                        : 'text-slate-400 border-transparent hover:bg-white/5 hover:text-white hover:scale-[1.015]'
                }`}
            >
                {isActive && (
                    <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 rounded-r bg-slate-100 bg-gradient-to-b from-cyan-400 to-blue-500 shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
                )}
                
                <div className={`p-1.5 rounded-lg border flex items-center justify-center transition-all duration-300 ${
                    isActive 
                        ? 'bg-cyan-500/20 border-cyan-400/40 text-cyan-300 shadow-[0_0_8px_rgba(34,211,238,0.25)]'
                        : 'bg-slate-950/40 border-white/[0.04] text-slate-400 group-hover:bg-blue-500/10 group-hover:border-blue-400/30 group-hover:text-blue-400'
                }`}>
                    {item.icon ? React.cloneElement(item.icon as React.ReactElement, { size: 15 } as any) : <Cpu size={15} />}
                </div>
                
                <span className="text-[13px] font-semibold tracking-wide text-left flex-grow truncate">{item.name}</span>
            </button>
        );
    };

    // Parse the sidebarData dynamically into sections to render with proper bellows/accordion structures
    const sections: { title: string; isCategory: boolean; items: SidebarItemConfig[] }[] = [];
    let currentCategoryName = 'Dashboard';
    let currentItems: SidebarItemConfig[] = [];

    sidebarData.forEach((item) => {
        if (item.type === 'header') {
            // Push old section if it has elements
            if (currentItems.length > 0) {
                sections.push({
                    title: currentCategoryName,
                    isCategory: currentCategoryName !== 'Dashboard' && currentCategoryName !== 'My Settings',
                    items: currentItems
                });
            }
            currentCategoryName = item.name || '';
            currentItems = [];
        } else if (item.type === 'divider') {
            // Treat dividers as partition markers for account settings area
            if (currentItems.length > 0) {
                sections.push({
                    title: currentCategoryName,
                    isCategory: currentCategoryName !== 'Dashboard' && currentCategoryName !== 'My Settings',
                    items: currentItems
                });
            }
            currentCategoryName = 'MY WORKSPACE';
            currentItems = [];
        } else if (item.type !== 'button-secondary') {
            currentItems.push(item);
        }
    });

    if (currentItems.length > 0) {
        sections.push({
            title: currentCategoryName,
            isCategory: currentCategoryName !== 'Dashboard' && currentCategoryName !== 'My Settings',
            items: currentItems
        });
    }

    return (
        <aside className={`h-full bg-gradient-to-b from-[#060B18]/90 to-[#02050D]/95 backdrop-blur-[24px] border-r border-blue-500/10 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] z-20 flex-shrink-0 relative overflow-hidden ${isOpen ? 'w-64 opacity-100' : 'w-0 opacity-0 border-r-0'}`}>
           {/* Color Accent Glow Blobs behind the glass pane */}
           <div className="absolute -top-12 -left-12 w-32 h-32 bg-purple-600/10 blur-[40px] rounded-full pointer-events-none" />
           <div className="absolute top-[40%] -right-12 w-28 h-28 bg-blue-600/5 blur-[35px] rounded-full pointer-events-none" />

           <div className="h-full flex flex-col p-4.5 w-64 relative z-10">
             
             {/* Logo & Toggle Header */}
             <div className="flex items-center justify-between mb-4 px-1">
                 <div 
                    className="flex items-center gap-3 cursor-pointer group"
                    onClick={() => onNavigate('home')}
                 >
                    <div className="relative">
                       <Sparkles className="text-purple-400 w-8 h-8 drop-shadow-[0_0_15px_rgba(168,85,247,0.55)] transition-transform duration-500 group-hover:rotate-12" />
                       <div className="absolute -bottom-1 -right-0.5 w-2.5 h-2.5 bg-white/10 rounded-full flex items-center justify-center border border-white/20">
                          <div className="w-1 h-1 bg-cyan-400 animate-ping" />
                       </div>
                    </div>
                    <div className="flex flex-col">
                       <span className="text-[13px] font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-slate-300 leading-none">ALGOEDIT AI</span>
                       <span className="text-[8px] font-black tracking-[0.55em] text-cyan-400 uppercase mt-0.5">STUDIO</span>
                    </div>
                 </div>

                 {onToggle && (
                     <button
                        onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            onToggle();
                        }}
                        className="p-1.5 rounded-lg border border-cyan-500/30 bg-cyan-950/40 hover:border-cyan-300 hover:bg-cyan-500/20 text-cyan-400 hover:text-cyan-200 transition-all cursor-pointer flex items-center justify-center group shadow-[0_0_12px_rgba(6,182,212,0.15)]"
                        title="Collapse Workspace Sidebar"
                     >
                        <ChevronRight size={14} className="rotate-180 group-hover:-translate-x-0.5 transition-transform text-cyan-400 group-hover:text-cyan-300" />
                     </button>
                 )}
             </div>

             {/* Dynamic Status Indicator Badge and Workspace Selector */}
             <div className="flex flex-col gap-2 mb-5 px-1">
                 <div className="flex items-center justify-between px-3 py-1.5 rounded-xl bg-[#070b19]/60 border border-white/5 shadow-inner">
                     <div className="flex items-center gap-2">
                         <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
                         <span className="text-[11px] font-semibold text-slate-300">Default Sandbox</span>
                     </div>
                     <span className="text-[9px] px-1.5 py-0.5 rounded bg-blue-500/15 text-blue-400 border border-blue-500/10 font-bold tracking-wider">v2.1</span>
                 </div>
                 <div className="flex items-center gap-1.5 px-0.5">
                     <span className="relative flex h-2 w-2">
                         <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                         <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                     </span>
                     <span className="text-[9.5px] font-black uppercase tracking-[0.2em] text-emerald-400/80">AI PLATFORM ONLINE</span>
                 </div>
             </div>

             {/* Scrolling Menu Content */}
             <div className="flex-grow overflow-y-auto no-scrollbar pr-1 -mr-1">
                <nav className="flex flex-col gap-2">
                   {sections.map((section, secIdx) => {
                       const isAccordion = section.isCategory;
                       const isCollapsed = collapsedCategories[section.title];

                       if (!isAccordion) {
                           // Standard top-level or workspace group
                           return (
                               <div key={`sec-${secIdx}`} className="flex flex-col mt-2 first:mt-0">
                                   {section.title !== 'Dashboard' && (
                                       <div className="px-3.5 py-1.5 mb-1.5">
                                           <span className="text-[10px] font-extrabold text-slate-500 uppercase tracking-[0.18em]">{section.title}</span>
                                       </div>
                                   )}
                                   {section.items.map((item, itemIdx) => renderLink(item, `link-${secIdx}-${itemIdx}`))}
                               </div>
                           );
                       }

                       return (
                           <div key={`section-acc-${secIdx}`} className="flex flex-col mb-1.5">
                               {/* Category Accordion Header Button */}
                               <button 
                                   onClick={() => toggleCategory(section.title)}
                                   className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-gradient-to-r from-blue-505/5 to-purple-505/5 hover:bg-white/[0.03] border border-white/[0.04] text-slate-300 hover:text-white transition-all cursor-pointer group mb-1.5"
                               >
                                   <span className="text-[10.5px] font-bold tracking-[0.16em] uppercase flex items-center gap-2 text-slate-400 group-hover:text-cyan-300 transition-colors">
                                       <Sparkles size={11} className="text-cyan-400/80 group-hover:text-cyan-400 animate-pulse" />
                                       {section.title}
                                   </span>
                                   <ChevronRight size={12} className={`text-slate-500 group-hover:text-cyan-400 transition-transform duration-300 ${isCollapsed ? '' : 'rotate-90 text-cyan-400'}`} />
                               </button>

                               {/* Collapsible Content */}
                               <motion.div
                                   initial={false}
                                   animate={{ 
                                       height: isCollapsed ? 0 : 'auto',
                                       opacity: isCollapsed ? 0 : 1
                                   }}
                                   transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                                   className="overflow-hidden flex flex-col pl-0.5"
                               >
                                   {section.items.map((item, itemIdx) => renderLink(item, `link-acc-${secIdx}-${itemIdx}`))}
                               </motion.div>
                           </div>
                       );
                   })}
                </nav>
             </div>

             {/* Footer - Premium Upgrade Card */}
             <div className="mt-auto pt-4 border-t border-white/5">
                {sidebarData
                    .filter(item => item.type === 'button-secondary')
                    .map((item, index) => (
                        <div 
                            key="premium-upgrade-wrap" 
                            className="relative overflow-hidden rounded-2xl border border-purple-500/25 bg-gradient-to-b from-[#0A0D1A] to-[#030612] p-4 hover:border-purple-500/45 transition-all duration-300 shadow-[0_4px_25px_rgba(168,85,247,0.08)] group"
                        >
                            {/* Ambient Glows */}
                            <div className="absolute -right-6 -bottom-6 w-16 h-16 bg-purple-600/20 blur-xl rounded-full group-hover:bg-purple-600/35 transition-colors" />
                            <div className="absolute -left-6 -top-6 w-12 h-12 bg-blue-600/10 blur-xl rounded-full animate-pulse" />
                            
                            <div className="flex items-center gap-3 relative z-10">
                                <div className="p-2 rounded-lg bg-gradient-to-br from-purple-500/20 to-blue-500/20 border border-purple-500/30 text-purple-300 group-hover:scale-110 transition-transform">
                                    <Zap size={15} className="fill-purple-400/10 text-purple-400 animate-pulse" />
                                </div>
                                <div className="flex-grow min-w-0">
                                    <h4 className="text-[13px] font-extrabold text-white tracking-wide truncate">Unlimited Creator</h4>
                                    <p className="text-[10px] text-slate-400 font-medium truncate">Unleash all premium neural tools</p>
                                </div>
                            </div>
                            
                            <button 
                                onClick={() => onPageNavigate('pricing')}
                                className="w-full mt-3.5 py-2 px-4 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-extrabold text-[12px] tracking-wider transition-all duration-300 cursor-pointer text-center relative overflow-hidden group shadow-[0_0_15px_rgba(168,85,247,0.35)] hover:shadow-[0_0_20px_rgba(168,85,247,0.5)] hover:scale-[1.02] active:scale-[0.98]"
                            >
                                <span className="relative z-10">UPGRADE NOW</span>
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
                            </button>
                        </div>
                    ))}
             </div>
           </div>
        </aside>
    );
});

Sidebar.displayName = 'Sidebar';

export default Sidebar;
