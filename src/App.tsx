import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  LayoutDashboard, 
  Compass, 
  MessageSquare, 
  Menu,
  X,
} from "lucide-react";
import LandingPage from "./pages/LandingPage";
import Quiz from "./pages/Quiz";
import Dashboard from "./pages/Dashboard";
import AIChat from "./pages/AIChat";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsConditions from "./pages/TermsConditions";
import { cn } from "./lib/utils";
import { PathelyLogo } from "./components/PathelyLogo";
import { AIDisclaimer } from "./components/AIDisclaimer";

type Page = "landing" | "quiz" | "dashboard" | "chat" | "privacy" | "terms";

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("landing");
  const [prevPage, setPrevPage] = useState<Page>("landing");
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [userData, setUserData] = useState<any>(null);
  const [isLargeScreen, setIsLargeScreen] = useState(false);

  // Monitor screen size for robust sidebar behavior
  useEffect(() => {
    const checkScreen = () => {
      const isLarge = window.innerWidth >= 1024;
      setIsLargeScreen(isLarge);
      if (isLarge) {
        setSidebarOpen(false); // Close mobile sidebar if screen resized to desktop
      }
    };
    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  // Persistence check
  useEffect(() => {
    const saved = localStorage.getItem("pathely_user") || localStorage.getItem("careersync_user");
    if (saved) setUserData(JSON.parse(saved));
  }, []);

  const navigateTo = (page: Page) => {
    if (page !== "privacy" && page !== "terms") {
      setPrevPage(page);
    } else {
      setPrevPage(currentPage);
    }
    setCurrentPage(page);
    setSidebarOpen(false);
  };

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "quiz", label: "Matchmaker", icon: Compass },
    { id: "chat", label: "AI Mentor", icon: MessageSquare },
  ];

  const renderSidebarContent = (isMobileView = false) => (
    <div className="flex flex-col h-full justify-between">
      <div className="flex flex-col flex-1 min-h-0">
        <div className="flex items-center gap-3 mb-10 px-2 lg:mt-4">
          <PathelyLogo iconSize={40} textSize="text-xl" />
          {isMobileView && (
            <button 
              onClick={() => setSidebarOpen(false)}
              className="ml-auto p-2 text-gray-400 hover:text-black hover:bg-gray-100 rounded-xl transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => navigateTo(item.id as Page)}
              className={cn(
                "w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 group relative overflow-hidden text-sm font-medium cursor-pointer",
                currentPage === item.id 
                  ? "bg-gray-100 text-black font-semibold" 
                  : "text-gray-500 hover:bg-gray-50 hover:text-black"
              )}
            >
              <item.icon className={cn("w-5 h-5", currentPage === item.id ? "text-black" : "text-gray-400 group-hover:text-black transition-colors")} />
              <span className="truncate">{item.label}</span>
              {currentPage === item.id && (
                <div className="absolute left-0 w-1 h-5 bg-black rounded-r-full" />
              )}
            </button>
          ))}
        </nav>
      </div>

      {/* Sidebar Footer Link */}
      <div className="pt-4 border-t border-gray-100 flex flex-wrap gap-2 text-[11px] text-gray-400 font-semibold uppercase tracking-wider">
        <button onClick={() => navigateTo("privacy")} className="hover:text-black hover:underline cursor-pointer transition-colors">Privacy Policy</button>
        <span>•</span>
        <button onClick={() => navigateTo("terms")} className="hover:text-black hover:underline cursor-pointer transition-colors">Terms of Use</button>
      </div>
    </div>
  );

  // If user is not synced/logged-in, render LandingPage, PrivacyPolicy, or TermsConditions.
  if (!userData && (currentPage === "landing" || currentPage === "privacy" || currentPage === "terms")) {
    if (currentPage === "privacy") {
      return (
        <div className="min-h-screen bg-bg-light relative overflow-y-auto flex flex-col justify-between">
          <div className="flex-1">
            <PrivacyPolicy onBack={() => setCurrentPage("landing")} />
          </div>
          <div className="max-w-3xl w-full mx-auto px-4 md:px-0 pb-12">
            <AIDisclaimer />
          </div>
          <div className="fixed top-[-10%] right-[-10%] w-[40%] h-[40%] bg-brand-accent/5 blur-[150px] -z-10 rounded-full" />
        </div>
      );
    }
    if (currentPage === "terms") {
      return (
        <div className="min-h-screen bg-bg-light relative overflow-y-auto flex flex-col justify-between">
          <div className="flex-1">
            <TermsConditions onBack={() => setCurrentPage("landing")} />
          </div>
          <div className="max-w-3xl w-full mx-auto px-4 md:px-0 pb-12">
            <AIDisclaimer />
          </div>
          <div className="fixed top-[-10%] right-[-10%] w-[40%] h-[40%] bg-brand-accent/5 blur-[150px] -z-10 rounded-full" />
        </div>
      );
    }
    return (
      <LandingPage 
        onStart={() => setCurrentPage("quiz")} 
        onLogin={() => {
          const mockResult = localStorage.getItem("pathely_user") || localStorage.getItem("careersync_user");
          if (mockResult) {
            setUserData(JSON.parse(mockResult));
            setCurrentPage("dashboard");
          } else {
            setCurrentPage("quiz");
          }
        }} 
        onNavigate={(page) => {
          setPrevPage("landing");
          setCurrentPage(page);
        }}
      />
    );
  }

  return (
    <div className="flex min-h-screen bg-bg-light overflow-hidden text-brand-primary">
      {/* Desktop Sidebar (Persistent) */}
      <aside className="hidden lg:flex flex-col w-64 border-r border-gray-100 p-4 bg-white shrink-0 sticky top-0 h-screen">
        {renderSidebarContent(false)}
      </aside>

      {/* Mobile Sidebar (Animated Drawer) */}
      <AnimatePresence>
        {isSidebarOpen && !isLargeScreen && (
          <>
            {/* Dark Backdrop Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-xs z-40 lg:hidden"
            />
            {/* Sliding Panel */}
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="fixed inset-y-0 left-0 z-50 w-64 flex flex-col p-4 bg-white border-r border-gray-150 justify-between h-full shadow-2xl lg:hidden"
            >
              {renderSidebarContent(true)}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 relative h-screen overflow-y-auto w-full">
        {/* Mobile Header */}
        <header className="lg:hidden flex items-center justify-between p-4 bg-white border-b border-gray-100 sticky top-0 z-30">
          <button 
            onClick={() => setSidebarOpen(true)}
            className="p-2 -ml-2 text-gray-500 hover:text-black hover:bg-gray-50 rounded-xl transition-all cursor-pointer"
          >
            <Menu className="w-6 h-6" />
          </button>
          <div className="flex items-center gap-2">
             <PathelyLogo iconSize={32} textSize="text-lg" />
          </div>
          <div className="w-10 h-10 shrink-0" />
        </header>

        {/* Dynamic Page Rendering Inside Flexible Container */}
        <div className="flex-1 p-4 md:p-6 lg:p-10 max-w-5xl mx-auto w-full flex flex-col justify-between">
           <div className="flex-1 w-full min-w-0">
             <AnimatePresence mode="wait">
               <motion.div
                 key={currentPage}
                 initial={{ opacity: 0, y: 10 }}
                 animate={{ opacity: 1, y: 0 }}
                 exit={{ opacity: 0, y: -10 }}
                 transition={{ duration: 0.3 }}
                 className="h-full"
               >
                 {currentPage === "quiz" && (
                   <Quiz onComplete={(data) => {
                     setUserData(data);
                     setCurrentPage("dashboard");
                     localStorage.setItem("pathely_user", JSON.stringify(data));
                   }} />
                 )}
                 {currentPage === "dashboard" && <Dashboard userData={userData} />}

                 {currentPage === "chat" && <AIChat userData={userData} />}

                 {currentPage === "privacy" && <PrivacyPolicy onBack={() => setCurrentPage(prevPage)} />}
                 {currentPage === "terms" && <TermsConditions onBack={() => setCurrentPage(prevPage)} />}
               </motion.div>
             </AnimatePresence>
           </div>

           {/* Global Disclaimer Banner rendered on EVERY active page & tab */}
           <div className="mt-8 pt-4 border-t border-gray-100 shrink-0">
             <AIDisclaimer />
           </div>
        </div>
      </main>

      {/* Decorative Background Spots */}
      <div className="fixed top-[-10%] right-[-10%] w-[40%] h-[40%] bg-brand-accent/5 blur-[150px] -z-10 rounded-full pointer-events-none" />
    </div>
  );
}
