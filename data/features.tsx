
import React from 'react';
import { FeaturePageId } from '../types';
import { TokenPricing } from '../services/tokenPricingConfig';
import { 
  Home, 
  Image as ImageIcon, 
  Video, 
  Wand2, 
  Palette, 
  Layout, 
  Folder, 
  Heart,
  Zap, 
  Users, 
  Settings, 
  Star, 
  GraduationCap, 
  Binary, 
  BookOpen, 
  Presentation, 
  ClipboardList,
  Cpu,
  Layers,
  Sparkles,
  MousePointer2,
  Box,
  HardDrive,
  CreditCard
} from 'lucide-react';

export interface FeatureDefinition {
  id: FeaturePageId;
  name: string;
  icon: React.ReactElement;
  description: string;
  longDescription: string;
  tokenCost: number;
  isTopFeature?: boolean;
  toolComponent?: 'CreativeStudio' | 'AvatarStudio' | 'ShortsStudio' | 'Placeholder';
  whyCool: { title: string; description: string }[];
  howItWorks: string;
  galleryImages: string[];
  useCases: { title: string; description: string }[];
  faqs: { question: string; answer: string }[];
}

export interface SidebarItemConfig {
    type: 'button-primary' | 'button-secondary' | 'link' | 'header' | 'divider' | 'socials';
    id?: FeaturePageId;
    name?: string;
    icon?: React.ReactElement;
    beta?: boolean;
}

const placeholderContent = (name: string) => ({
  longDescription: `Explore the full potential of ${name} and unlock new creative possibilities. This tool is designed for excellence.`,
  whyCool: [{ title: "Powerful", description: "Utilizes state-of-the-art AI for top-tier results." }, { title: "Fast", description: "Optimized for speed, delivering results in seconds." }, { title: "Versatile", description: "Perfect for a wide range of creative projects." }],
  howItWorks: `Our advanced AI analyzes your input and leverages vast datasets of linguistic information to generate a unique, high-quality result that matches your creative vision with ${name}.`,
  galleryImages: [],
  useCases: [{ title: "Business", description: `Create professional ${name} content for your brand.` }, { title: "Academic", description: "Perfect for students and researchers." }, { title: "Creative", description: "Bring your writing ideas to life." }],
  faqs: [{ question: `Is ${name} easy to use?`, answer: "Yes, our tools are designed with a user-friendly interface to be intuitive for both beginners and professionals." }, { question: "What can I create?", answer: "Anything you can imagine! From optimized emails to rephrased manuscripts." }],
});

export const featuresData: Partial<Record<FeaturePageId, FeatureDefinition>> = {
    'home-main': { id: 'home-main', name: 'Dashboard', icon: <Home />, description: 'Central Command for your AI automation.', tokenCost: 0, ...placeholderContent('Home') },
    'explore': { id: 'explore', name: 'Templates', icon: <Layout />, description: 'Pre-built automation workflows.', tokenCost: 0, ...placeholderContent('Explore') },
    'projects': { id: 'projects', name: 'Active Canvases', icon: <Folder />, description: 'Your current projects.', tokenCost: 0, ...placeholderContent('Projects') },
    'ai-tools': { id: 'ai-tools', name: 'Toolbox', icon: <Cpu />, description: 'Deep access to all AI engines.', tokenCost: 0, ...placeholderContent('AI Tools') },
    
    'ai-image-generator': { id: 'ai-image-generator', name: 'AI Image Generator', icon: <ImageIcon />, description: 'Generate unique images instantly.', tokenCost: TokenPricing.features.imageGeneration, isTopFeature: true, toolComponent: 'CreativeStudio', ...placeholderContent('Image Engine') },
    'ai-video-generator': { id: 'ai-video-generator', name: 'AI Video Generator', icon: <Video />, description: 'Cinematic clips from text prompts.', tokenCost: TokenPricing.features.videoGeneration, isTopFeature: true, toolComponent: 'CreativeStudio', ...placeholderContent('Video Engine') },
    'ai-editing-suite': { id: 'ai-editing-suite', name: 'AI Editing Suite', icon: <Wand2 />, description: 'Complete AI-powered video and image editing.', tokenCost: TokenPricing.features.imageEdit, isTopFeature: true, toolComponent: 'CreativeStudio', ...placeholderContent('Editing Suite') },
    'ai-design-studio': { id: 'ai-design-studio', name: 'AI Design Studio', icon: <Palette />, description: 'Collaborative AI design environment.', tokenCost: 10, toolComponent: 'CreativeStudio', ...placeholderContent('Design Studio') },
    'ai-thumbnail-maker': { id: 'ai-thumbnail-maker', name: 'AI Thumbnail Maker', icon: <ImageIcon />, description: 'High-CTR YouTube thumbnails with AI.', tokenCost: TokenPricing.features.imageGeneration, toolComponent: 'CreativeStudio', ...placeholderContent('Thumbnail Maker') },
    'ai-template-hub': { id: 'ai-template-hub', name: 'AI Template Hub', icon: <Layout />, description: 'Professional AI-ready templates.', tokenCost: 5, toolComponent: 'Placeholder', ...placeholderContent('Template Hub') },
    'adaptive-design': { id: 'adaptive-design', name: 'Adaptive Design', icon: <Palette />, description: 'Design that responds to user intent.', tokenCost: 8, toolComponent: 'Placeholder', ...placeholderContent('Adaptive Design') },
    'interactive-editing': { id: 'interactive-editing', name: 'Interactive Editing', icon: <Wand2 />, description: 'Real-time interactive AI editing.', tokenCost: 6, toolComponent: 'CreativeStudio', ...placeholderContent('Interactive Editing') },

    'ai-tutor': { id: 'ai-tutor', name: 'AI Tutor', icon: <GraduationCap />, description: 'Personalized learning through AI.', tokenCost: 10, toolComponent: 'CreativeStudio', ...placeholderContent('AI Tutor') },
    'homework-helper': { id: 'homework-helper', name: 'Homework Helper', icon: <Layers />, description: 'AI-assisted academic problem solving.', tokenCost: 5, toolComponent: 'CreativeStudio', ...placeholderContent('Homework Helper') },
    'diagram-creator': { id: 'diagram-creator', name: 'Diagram Creator', icon: <Binary />, description: 'Visual diagrams from natural language.', tokenCost: 15, toolComponent: 'CreativeStudio', ...placeholderContent('Diagram Creator') },
    'quiz-generator': { id: 'quiz-generator', name: 'Quiz & Exam Generator', icon: <ClipboardList />, description: 'Automate assessment creation.', tokenCost: 10, toolComponent: 'CreativeStudio', ...placeholderContent('Quiz Generator') },
    'visual-learning': { id: 'visual-learning', name: 'Visual Learning AI', icon: <Presentation />, description: 'Convert concepts to visual explainers.', tokenCost: 20, toolComponent: 'CreativeStudio', ...placeholderContent('Visual Learning') },

    'all-ai-models': { id: 'all-ai-models', name: 'Neural Hub', icon: <Box />, description: 'Access and compare various AI models.', tokenCost: 5, toolComponent: 'CreativeStudio', ...placeholderContent('Neural Hub') },
    'neural-editing': { 
        id: 'neural-editing', 
        name: 'AI Neural Engine', 
        icon: <Cpu />, 
        description: 'Advanced Media Understanding and automatic cinematic style recreation.', 
        tokenCost: 15, 
        isTopFeature: true, 
        toolComponent: 'CreativeStudio', 
        ...placeholderContent('AI Neural Engine') 
    },
    'poster-automation': { 
        id: 'poster-automation', 
        name: 'AI Poster Forge', 
        icon: <ImageIcon />, 
        description: 'Automated high-quality poster & banner generation.', 
        tokenCost: 20, 
        isTopFeature: true, 
        toolComponent: 'CreativeStudio', 
        ...placeholderContent('Poster Forge') 
    },
    'my-projects': { id: 'my-projects', name: 'My Projects', icon: <Folder />, description: 'Manage your active AI canvases.', tokenCost: 0, toolComponent: 'Placeholder', ...placeholderContent('My Projects') },
    'my-templates': { id: 'my-templates', name: 'My Templates', icon: <Layout />, description: 'Your saved automation workflows.', tokenCost: 0, toolComponent: 'Placeholder', ...placeholderContent('My Templates') },
    'favorites': { id: 'favorites', name: 'Favorites', icon: <Star />, description: 'Quick access to top tools.', tokenCost: 0, toolComponent: 'Placeholder', ...placeholderContent('Favorites') },
    'workspace-settings': { id: 'workspace-settings', name: 'Workspace Admin', icon: <Settings />, description: 'Configuration and team settings.', tokenCost: 0, toolComponent: 'Placeholder', ...placeholderContent('Workspace Admin') },
};

export const sidebarData: SidebarItemConfig[] = [
    { type: 'link', id: 'home-main', name: 'Dashboard', icon: <Home /> },
    { type: 'header', name: 'AI CREATOR SUITE' },
    { type: 'link', id: 'ai-image-generator', name: 'AI Image Generator', icon: <ImageIcon className="text-blue-400" /> },
    { type: 'link', id: 'ai-video-generator', name: 'AI Video Generator', icon: <Video className="text-pink-500" /> },
    { type: 'link', id: 'ai-editing-suite', name: 'AI Editing Suite', icon: <Wand2 className="text-cyan-400" /> },
    { type: 'link', id: 'neural-editing', name: 'AI Neural Engine', icon: <Cpu className="text-violet-400" /> },
    { type: 'link', id: 'poster-automation', name: 'AI Poster Forge', icon: <ImageIcon className="text-orange-500" /> },
    { type: 'link', id: 'ai-design-studio', name: 'AI Design Studio', icon: <Palette className="text-amber-500" /> },
    { type: 'link', id: 'ai-thumbnail-maker', name: 'AI Thumbnail Maker', icon: <ImageIcon className="text-pink-600" /> },
    { type: 'link', id: 'ai-template-hub', name: 'AI Template Hub', icon: <Layout className="text-emerald-500" /> },
    { type: 'link', id: 'adaptive-design', name: 'Adaptive Design', icon: <Palette className="text-orange-400" /> },
    { type: 'link', id: 'interactive-editing', name: 'Interactive Editing', icon: <Wand2 className="text-blue-500" /> },
    { type: 'header', name: 'AI EDUCATION SUITE' },
    { type: 'link', id: 'ai-tutor', name: 'AI Tutor', icon: <GraduationCap className="text-slate-400" /> },
    { type: 'link', id: 'homework-helper', name: 'Homework Helper', icon: <Layers className="text-slate-400" /> },
    { type: 'link', id: 'diagram-creator', name: 'Diagram Creator', icon: <ImageIcon className="text-slate-400" /> },
    { type: 'link', id: 'quiz-generator', name: 'Quiz & Exam Generator', icon: <Box className="text-slate-400" /> },
    { type: 'link', id: 'visual-learning', name: 'Visual Learning AI', icon: <Presentation className="text-slate-400" /> },
    { type: 'header', name: 'AI MODEL HUB' },
    { type: 'link', id: 'all-ai-models', name: 'All AI Models', icon: <Box className="text-slate-400" /> },
    { type: 'divider' },
    { type: 'link', id: 'my-projects', name: 'My Projects', icon: <Folder className="text-slate-400" /> },
    { type: 'link', id: 'my-templates', name: 'My Templates', icon: <Layout className="text-slate-400" /> },
    { type: 'link', id: 'r2-storage' as any, name: 'Cloud Storage (R2)', icon: <HardDrive className="text-cyan-400" /> },
    { type: 'link', id: 'razorpay-billing' as any, name: 'Razorpay Billing & Dev', icon: <CreditCard className="text-purple-400" /> },
    { type: 'link', id: 'favorites', name: 'Favorites', icon: <Heart className="text-slate-400" /> },
    { type: 'link', id: 'workspace-settings', name: 'Account Settings', icon: <Settings className="text-slate-400" /> },
    { type: 'divider' },
    { type: 'button-secondary', name: 'Pro Plan', icon: <Zap /> },
];

export const getStudioForFeature = (featureId: FeaturePageId): 'Creative' | 'Avatar' | 'Shorts' | 'Workspace' | 'Account' | 'Placeholder' => {
    const feature = featuresData[featureId];
    if (feature?.toolComponent) {
        switch (feature.toolComponent) {
            case 'CreativeStudio': return 'Creative';
            case 'AvatarStudio': return 'Avatar';
            case 'ShortsStudio': return 'Shorts';
            case 'Placeholder':
                if (featureId.startsWith('workspace-')) return 'Workspace';
                if (featureId.startsWith('account-')) return 'Account';
                return 'Placeholder';
            default: return 'Placeholder';
        }
    }
    return 'Placeholder';
};
