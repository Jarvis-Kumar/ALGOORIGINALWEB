
import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import HomePage from './components/HomePage';
import PersonalizedWelcome from './components/PersonalizedWelcome';
import AICompliment from './components/AICompliment';

// Lazy load heavy components and sub-routes to optimize initial bundle size, memory, and load speed.
const PricingPage = React.lazy(() => import('./components/PricingPage'));
const SignInPage = React.lazy(() => import('./components/SignInPage'));
const StudioPage = React.lazy(() => import('./components/StudioPage'));
const FeaturesOverviewPage = React.lazy(() => import('./components/FeaturesOverviewPage'));
const WhyChooseUsPage = React.lazy(() => import('./components/WhyChooseUsPage'));
const TokenSystemPage = React.lazy(() => import('./components/TokenSystemPage'));
const GrowthDashboard = React.lazy(() => import('./components/GrowthDashboard'));
const CreatorProfile = React.lazy(() => import('./components/CreatorProfile'));
const CreatorLeaderboard = React.lazy(() => import('./components/CreatorLeaderboard'));
const TeamManagement = React.lazy(() => import('./components/TeamManagement'));
const PublicShowcase = React.lazy(() => import('./components/PublicShowcase'));
const AIModelsPage = React.lazy(() => import('./components/AIModelsPage'));
const PossibilitiesPage = React.lazy(() => import('./components/PossibilitiesPage'));
const UltraFastProcessingPage = React.lazy(() => import('./components/UltraFastProcessingPage'));
const R2StorageManager = React.lazy(() => import('./components/R2StorageManager'));
const RazorpayBillingPortal = React.lazy(() => import('./components/RazorpayBillingPortal'));

// Sleek neural-themed page loader for route-splitting transitions
const PageLoader: React.FC = () => (
  <div className="flex flex-col items-center justify-center min-h-[50vh] w-full py-12">
    <div className="relative w-12 h-12">
      <div className="absolute inset-0 rounded-full border border-cyan-500/10" />
      <div className="absolute inset-0 rounded-full border-t border-cyan-500 animate-spin" />
    </div>
    <span className="mt-4 text-[10px] font-mono text-cyan-400/70 uppercase tracking-[0.25em] animate-pulse">
      INITIALIZING_SYNTHESIS...
    </span>
  </div>
);
import { RetentionService } from './services/RetentionService';
import { HardeningControlCenter } from './components/HardeningControlCenter';

// FIX: Moved PreloadedAssetState to types.ts and imported it here.
import { Page, StudioTab, User, Asset, Currency, FeaturePageId, PreloadedAssetState, Achievement, UserPlan, CreatorTier, Notification } from './types';
import { SIGNUP_BONUS_TOKENS } from './constants';
import SignInPromptModal from './components/SignInPromptModal';
import { featuresData } from './data/features';
import { auth, db } from './services/firebase';
import { 
  onAuthStateChanged, 
  signOut as firebaseSignOut 
} from 'firebase/auth';
import { 
  doc, 
  getDoc, 
  setDoc, 
  onSnapshot, 
  collection, 
  query, 
  orderBy, 
  limit, 
  Timestamp,
  updateDoc
} from 'firebase/firestore';
import { handleFirestoreError, OperationType } from './services/firebase';


interface StoredUser extends Omit<User, 'tokens' | 'bonusesReceived' | 'walletBalanceUSD'> {
    password_hash: string;
    tokens?: number;
    walletBalanceUSD?: number;
    bonusesReceived?: User['bonusesReceived'];
    achievements?: Achievement[];
    referralCode?: string;
    referralCount?: number;
    shareCount?: number;
    streakCount?: number;
    lastActiveDate?: string;
    personalityInsights?: string;
    userTier?: UserPlan;
    creatorTier?: CreatorTier;
    creatorLevel?: number;
    creatorExp?: number;
    followers?: string[];
    following?: string[];
    stats?: User['stats'];
    joinedAt?: number;
    bio?: string;
    socialLinks?: User['socialLinks'];
}

const Footer: React.FC = () => {
    return (
        <footer className="bg-transparent text-gray-400 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-screen-xl mx-auto text-center">
                <h3 className="text-2xl font-bold tracking-tighter ai-header">
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-fuchsia-500">
                      ALGOEDIT AI STUDIO
                    </span>
                </h3>
                <div className="flex justify-center items-center space-x-6 mt-6">
                    <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                    <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                    <a href="mailto:support@ai-media.studio" className="hover:text-white transition-colors">Contact</a>
                </div>
                <p className="mt-8 text-sm text-gray-500">&copy; {new Date().getFullYear()} ALGOEDIT AI STUDIO. All rights reserved.</p>
            </div>
        </footer>
    );
};


import { Zap, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import ErrorBoundary from './components/ErrorBoundary';

import { ToastProvider, useToast } from './components/ui/Toast';

const App: React.FC = () => {
  return (
    <ErrorBoundary>
      <ToastProvider>
        <AppContent />
      </ToastProvider>
    </ErrorBoundary>
  );
};

const SANDBOX_TESTER_USER: User = {
  uid: 'simulate-tester-user',
  name: 'Sandbox Tester',
  email: 'sandbox@example.com',
  username: 'sandboxtester',
  picture: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&h=256&fit=crop&crop=faces',
  tokens: 30,
  walletBalanceUSD: 500,
  userTier: 'Free' as any,
  creatorTier: 'Explorer',
  joinedAt: Date.now(),
  notifications: [],
  stats: {
    totalGenerations: 42,
    totalProjects: 15,
    stylesUsed: ['cyberpunk', 'warm-editorial'],
    totalLikes: 88,
    totalViews: 312
  }
};

const AppContent: React.FC = () => {
  const { showToast } = useToast();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [activeStudioPage, setActiveStudioPage] = useState<FeaturePageId>('home-main');
  const [studioViewMode, setStudioViewMode] = useState<'info' | 'tool'>('tool');
  const [preloadedStudioAssets, setPreloadedStudioAssets] = useState<PreloadedAssetState | null>(null);
  const [isSignInPromptOpen, setIsSignInPromptOpen] = useState(false);
  const [isOutOfTokensModalOpen, setIsOutOfTokensModalOpen] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);
  const [assets, setAssets] = useState<Asset[]>([]);
  const [currency, setCurrency] = useState<Currency>('USD');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [navigationHistory, setNavigationHistory] = useState<{ page: Page; activeStudioPage?: FeaturePageId }[]>([]);

  // Optimized sidebar visibility check with memo
  const showSidebar = React.useMemo(() => 
    currentPage === 'studio' || currentPage === 'features-overview' || currentPage === 'growth-dashboard' || currentPage === 'creator-profile' || currentPage === 'creator-leaderboard' || currentPage === 'team-management' || currentPage === 'public-showcase' || currentPage === 'home' || currentPage === 'ai-models' || currentPage === 'possibilities' || currentPage === 'ultra-fast-processing' || currentPage === 'r2-storage' || currentPage === 'razorpay-billing',
  [currentPage]);

  // Firebase Auth sync
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        // Authenticated
        const userDocRef = doc(db, 'users', firebaseUser.uid);
        
        // Listen for profile changes
        const unsubsProfile = onSnapshot(userDocRef, (snapshot) => {
          if (snapshot.exists()) {
            const data = snapshot.data();
            setUser(prev => {
              const updated: User = {
                ...(prev || {}),
                ...data,
                uid: firebaseUser.uid,
                email: firebaseUser.email || '',
                name: data.name || firebaseUser.displayName || 'Neural Entity',
                picture: data.photoURL || firebaseUser.photoURL || '',
              } as User;
              return updated;
            });
          } else {
            // First time user login via Google/Auth might not have doc yet handled in signin logic
            // but we can initialize here if needed
          }
        });

        // Listen for notifications
        const notifQuery = query(
          collection(db, 'users', firebaseUser.uid, 'notifications'),
          orderBy('createdAt', 'desc'),
          limit(20)
        );
        const unsubsNotifs = onSnapshot(notifQuery, (snapshot) => {
          const notifications = snapshot.docs.map(d => ({
            id: d.id,
            ...d.data(),
            time: d.data().createdAt ? d.data().createdAt.toDate().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Just now'
          })) as Notification[];
          
          setUser(prev => prev ? { ...prev, notifications } : null);
        });

        return () => {
          unsubsProfile();
          unsubsNotifs();
        };
      } else {
        // Logged out - guest mode restored
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const resetAppState = useCallback(() => {
    firebaseSignOut(auth);
    setUser(null);
    setCurrentPage('home');
    setAssets([]);
  }, []);

  const handleSignUp = useCallback(async (name: string, email: string, password_hash: string) => {
    // This is now handled in SignInPage using Firebase Auth createUserWithEmailAndPassword
  }, []);

  const handleSignIn = useCallback(async (email: string, password_hash: string) => {
    // This is now handled in SignInPage using Firebase Auth signInWithEmailAndPassword
  }, []);

  const handleGoogleSignIn = useCallback((credential: string) => {
    // This is now handled via Firebase Auth signInWithPopup
  }, []);

  const handleSignOut = useCallback(() => {
    resetAppState();
  }, [resetAppState]);
  
  useEffect(() => {
    if (user && user.uid) {
        // Sync tokens to backend if needed (optional with direct firestore)
    }
  }, [user?.tokens, user?.email]);


  const requireSignIn = useCallback(() => {
      if (!user) {
          setUser(SANDBOX_TESTER_USER);
          showToast("Demo Sandbox Session Activated", "info");
      }
      return true;
  }, [user, showToast]);
  
  const hasTokens = useCallback((amount: number): boolean => {
      if (!user) {
          return true;
      }
      if (user.tokens < amount) {
          setIsOutOfTokensModalOpen(true);
          return false;
      }
      return true;
  }, [user]);

  const deductTokens = useCallback((amount: number, description: string = "AI Tool Usage"): boolean => {
      if (!user) {
          return true;
      }
      if (user.tokens < amount) {
          setIsOutOfTokensModalOpen(true);
          return false;
      }
      const newBalance = user.tokens - amount;
      setUser(prev => prev ? { ...prev, tokens: newBalance } : null);
      return true;
  }, [user]);

  const handlePurchaseTokens = useCallback((amount: number, newTier?: string) => {
    if (!requireSignIn() || !user) return;
    const newBalance = user.tokens + amount;
    setUser(prev => {
      if (!prev) return null;
      const updated = { ...prev, tokens: newBalance };
      if (newTier) {
        updated.creatorTier = newTier as CreatorTier;
      }
      return updated;
    });
    showToast(`${amount.toLocaleString()} tokens synthesized successfully${newTier ? ' and tier upgraded to ' + newTier : ''}!`, 'success');
    setCurrentPage('studio');
    setStudioViewMode('tool');
  }, [requireSignIn, user, showToast]);
  
  const handleAddAsset = (name: string, type: Asset['type'], size: number, url: string): boolean => {
      if (!user) {
        console.log("Asset generated for guest. Sign in to save to your cloud assets.");
        return true;
      }

      const newAsset: Asset = {
          id: Date.now(),
          name: name.substring(0, 50),
          type,
          size,
          url,
          createdAt: Date.now(),
      };
      setAssets(prev => [newAsset, ...prev]);

      // Log custom user activity
      if (user.uid) {
        try {
          (window as any).logUserActivity?.(user.uid, 'asset_generated', `Generated new ${type}: "${name.substring(0, 45)}"`);
        } catch (e) {
          console.error('Error logging activity:', e);
        }
      }

      return true;
  };

  const handleNavigate = useCallback((page: Page | FeaturePageId, assets?: PreloadedAssetState, view: 'info' | 'tool' = 'tool') => {
    setPreloadedStudioAssets(assets || null);

    const isStudioTool = (p: Page | FeaturePageId): p is FeaturePageId => ![
        'home', 'pricing', 'signin', 'studio', 'features-overview', 'why-choose-us', 'token-system', 'growth-dashboard', 'public-showcase', 'creator-profile', 'creator-leaderboard', 'team-management', 'ai-models', 'possibilities', 'ultra-fast-processing', 'r2-storage', 'razorpay-billing'
    ].includes(p as any);

    const targetPage = isStudioTool(page) ? 'studio' : (page as Page);
    const targetStudioPage = isStudioTool(page) ? page : undefined;

    if (targetPage !== currentPage || (targetPage === 'studio' && targetStudioPage !== activeStudioPage)) {
      setNavigationHistory(prev => {
        const nextList = [...prev, { page: currentPage, activeStudioPage: currentPage === 'studio' ? activeStudioPage : undefined }];
        // Limit history size to 25 items
        return nextList.slice(-25);
      });
    }

    if (isStudioTool(page)) {
        if (user || page === 'image-generator' || page === 'video-generator') { // Allow guests for main generators
            setCurrentPage('studio');
            setActiveStudioPage(page);
            setStudioViewMode(view);
        } else {
            setCurrentPage('studio'); // go to studio
            setActiveStudioPage(page); // set the page
            setStudioViewMode(view); // set the view
            requireSignIn(); // trigger sign-in prompt
        }
    } else {
        if (user && page === 'signin') {
            setCurrentPage('studio');
            setStudioViewMode('tool');
        } else if (!user && ((page as string) === 'creator-profile' || (page as string) === 'growth-dashboard' || (page as string) === 'team-management')) {
            setCurrentPage('signin');
        } else {
            setCurrentPage(page as Page);
        }
    }
    
    window.scrollTo(0, 0);
  }, [user, requireSignIn, currentPage, activeStudioPage]);

  const handleGoBack = useCallback(() => {
    if (navigationHistory.length > 0) {
      const prev = navigationHistory[navigationHistory.length - 1];
      setNavigationHistory(history => history.slice(0, -1));

      setCurrentPage(prev.page);
      if (prev.activeStudioPage) {
        setActiveStudioPage(prev.activeStudioPage);
        setStudioViewMode('tool');
      }
    } else {
      setCurrentPage('home');
    }
    window.scrollTo(0, 0);
  }, [navigationHistory]);

  const handleLaunchTool = useCallback((page: FeaturePageId, assets?: PreloadedAssetState) => {
      handleNavigate(page, assets, 'tool');
  }, [handleNavigate]);

  const handleUpdateUser = useCallback(async (updates: Partial<User>) => {
    if (!user?.uid) return;
    const path = `users/${user.uid}`;
    const userDocRef = doc(db, 'users', user.uid);
    try {
      await updateDoc(userDocRef, updates);
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, path);
    }
  }, [user?.uid]);

  const renderCurrentPage = useCallback(() => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} user={user} />;
      case 'pricing':
        return <PricingPage onPurchase={handlePurchaseTokens} currency={currency} setCurrency={setCurrency} user={user} requireSignIn={requireSignIn} />;
      case 'signin':
        return <SignInPage onNavigate={handleNavigate} />;
      case 'features-overview':
        return <FeaturesOverviewPage onNavigate={handleNavigate} />;
      case 'why-choose-us':
        return <WhyChooseUsPage onNavigate={handleNavigate} />;
      case 'token-system':
        return <TokenSystemPage onNavigate={handleNavigate} />;
      case 'growth-dashboard':
        return user ? <GrowthDashboard user={user} onUpdateUser={handleUpdateUser} onNavigate={handleNavigate} /> : <HomePage onNavigate={handleNavigate} user={user} />;
      case 'public-showcase':
        return <PublicShowcase onNavigate={handleNavigate} />;
      case 'ai-models':
        return <AIModelsPage onNavigate={handleNavigate} />;
      case 'possibilities':
        return <PossibilitiesPage onNavigate={handleNavigate} />;
      case 'ultra-fast-processing':
        return <UltraFastProcessingPage onNavigate={handleNavigate} />;
      case 'r2-storage':
        return <R2StorageManager user={user} onNavigate={handleNavigate} requireSignIn={requireSignIn} />;
      case 'razorpay-billing':
        return <RazorpayBillingPortal user={user} onNavigate={handleNavigate} onUpdateUser={handleUpdateUser} requireSignIn={requireSignIn} />;
      case 'creator-profile':
        return user ? <CreatorProfile user={user} onUpdateUser={handleUpdateUser} onNavigate={handleNavigate} isOwnProfile={true} /> : <HomePage onNavigate={handleNavigate} user={user} />;
      case 'creator-leaderboard':
        return <CreatorLeaderboard onNavigate={handleNavigate} />;
      case 'team-management':
        return user ? <TeamManagement user={user} onNavigate={handleNavigate} /> : <HomePage onNavigate={handleNavigate} user={user} />;
      case 'studio':
        return <StudioPage 
            user={user}
            onUpdateUser={handleUpdateUser}
            onNavigate={handleNavigate}
            requireSignIn={requireSignIn}
            userTokens={user?.tokens ?? 0}
            hasTokens={hasTokens}
            deductTokens={deductTokens}
            onMediaGenerated={handleAddAsset}
            activePage={activeStudioPage}
            viewMode={studioViewMode}
            onLaunchTool={handleLaunchTool}
            preloadedAssetState={preloadedStudioAssets}
        />;
      default:
        return <HomePage onNavigate={handleNavigate} user={user} />;
    }
  }, [currentPage, user, handleNavigate, handlePurchaseTokens, currency, setCurrency, handleSignIn, handleSignUp, handleGoogleSignIn, handleUpdateUser, requireSignIn, hasTokens, deductTokens, handleAddAsset, activeStudioPage, studioViewMode, handleLaunchTool, preloadedStudioAssets]);

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#03050C] text-gray-100 font-sans antialiased selection:bg-blue-500/30">
        {showSidebar && (
            <Sidebar 
                activePage={currentPage === 'studio' ? activeStudioPage : currentPage} 
                onNavigate={handleNavigate} 
                onPageNavigate={handleNavigate} 
                isOpen={isSidebarOpen} 
                onToggle={() => setIsSidebarOpen(prev => !prev)}
            />
        )}

        <AnimatePresence>
            {showSidebar && !isSidebarOpen && (
                <motion.button 
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -30 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    onClick={() => setIsSidebarOpen(true)}
                    className="fixed left-0 top-[28%] -translate-y-1/2 z-[45] bg-[#02050D]/95 hover:bg-blue-600/15 border-r border-t border-b border-white/5 hover:border-blue-500/30 p-1.5 py-5 rounded-r-2xl text-slate-400 hover:text-white transition-all shadow-[0_0_30px_rgba(0,0,0,0.8)] cursor-pointer flex items-center justify-center flex-col gap-1.5"
                    title="Expand Features Sidebar"
                >
                    <div className="flex flex-col items-center gap-2 justify-center">
                        <span className="text-[7.5px] font-black uppercase tracking-[0.22em] [writing-mode:vertical-lr] text-slate-500 group-hover:text-blue-400">FEATURES</span>
                        <ChevronRight size={14} className="text-cyan-400 animate-pulse" />
                    </div>
                </motion.button>
            )}
        </AnimatePresence>
 
        <div className="flex-grow flex flex-col h-full overflow-hidden relative z-[30]">
            <Header 
              currentPage={currentPage} 
              activeStudioPage={activeStudioPage} 
              onNavigate={handleNavigate} 
              user={user} 
              onSignOut={handleSignOut} 
              onUpdateUser={handleUpdateUser}
              isSidebarOpen={isSidebarOpen}
              onToggleSidebar={() => setIsSidebarOpen(prev => !prev)}
              onBack={handleGoBack}
              canGoBack={navigationHistory.length > 0 || currentPage !== 'home'}
            />
            
            <main className="flex-grow overflow-y-auto overflow-x-hidden cyber-grid custom-scrollbar bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] scroll-smooth">
                <div className="w-full max-w-[1700px] mx-auto px-4 sm:px-6 lg:px-8 py-8 min-h-full">
                    <React.Suspense fallback={<PageLoader />}>
                        {renderCurrentPage()}
                    </React.Suspense>
                </div>
                { (currentPage === 'home' || currentPage === 'features-overview' || currentPage === 'why-choose-us' || currentPage === 'token-system' || currentPage === 'growth-dashboard') && <Footer /> }
            </main>
        </div>

        {showWelcome && user && (
            <PersonalizedWelcome 
                userName={user.name} 
                onClose={() => setShowWelcome(false)} 
                isFoundingMember={user.bonusesReceived?.foundingMember}
            />
        )}
        {user && currentPage === 'studio' && <AICompliment />}
        {isSignInPromptOpen && (
            <SignInPromptModal 
                onClose={() => setIsSignInPromptOpen(false)}
                onNavigate={handleNavigate}
            />
        )}
        {isOutOfTokensModalOpen && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl">
                <div className="ai-console p-10 max-w-md w-full text-center relative">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-studio-accent-blue to-transparent animate-shimmer" />
                    <div className="w-24 h-24 bg-studio-accent-purple/20 rounded-3xl flex items-center justify-center mx-auto mb-8 border border-studio-accent-purple/30">
                        <Zap className="w-10 h-10 text-studio-accent-purple" />
                    </div>
                    <h2 className="text-3xl font-black text-white mb-4 tracking-tighter uppercase">Credits_Depleted</h2>
                    <p className="text-slate-400 mb-10 font-medium leading-relaxed">Your neural processing credits have reached zero. Initialize a recharge to continue synthesis.</p>
                    <div className="flex flex-col gap-4">
                        <button 
                            onClick={() => {
                                setIsOutOfTokensModalOpen(false);
                                handleNavigate('pricing');
                            }}
                            className="btn-primary w-full"
                        >
                            Recharge_Credits
                        </button>
                        <button 
                            onClick={() => setIsOutOfTokensModalOpen(false)}
                            className="text-slate-500 hover:text-white text-[10px] font-black uppercase tracking-[0.2em] transition-colors"
                        >
                            Decline_Recharge
                        </button>
                    </div>
                </div>
            </div>
        )}
        <HardeningControlCenter />
    </div>
  );
};

export default App;
