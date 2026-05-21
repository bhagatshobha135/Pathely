import { motion } from "motion/react";
import { Sparkles, ArrowRight, Target, Zap, Globe, Shield } from "lucide-react";
import { PathelyLogo } from "../components/PathelyLogo";
import { AIDisclaimer } from "../components/AIDisclaimer";

export default function LandingPage({ onStart, onLogin, onNavigate }: { onStart: () => void, onLogin: () => void, onNavigate: (page: "privacy" | "terms") => void }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-bg-light flex flex-col items-center">
      {/* Background soft blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <motion.div 
          animate={{ 
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 15, repeat: Infinity }}
          className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] bg-brand-accent/5 blur-[120px] rounded-full" 
        />
      </div>

      {/* Navbar */}
      <nav className="w-full max-w-7xl px-6 py-6 flex justify-between items-center z-50">
        <PathelyLogo iconSize={44} textSize="text-2xl" />
        <div className="flex items-center gap-6">
          <button onClick={onLogin} className="text-gray-500 hover:text-black transition-colors cursor-pointer text-sm font-medium">Login</button>
          <button 
            onClick={onStart}
            className="px-6 py-2.5 rounded-full bg-black text-white font-semibold hover:bg-gray-800 transition-all duration-300 shadow-xl cursor-pointer"
          >
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-1 w-full max-w-7xl px-6 flex flex-col items-center justify-center text-center py-20 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6 max-w-4xl"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/5 text-gray-800 text-sm font-medium mb-4">
            <Zap className="w-4 h-4" />
            <span>AI-Powered Career Intelligence v2.0</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-display font-bold leading-[0.9] tracking-tighter mb-6 text-gray-900">
            Sync Your <span className="gradient-text">Future</span> With Precision
          </h1>
          
          <p className="text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">
            Discover your ideal career path, matching degrees, and learning roadmaps 
            using advanced personality sync and job market predictive analytics.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-10">
            <button 
              onClick={onStart}
              className="w-full sm:w-auto px-10 py-5 rounded-2xl bg-black text-white text-xl font-bold hover:scale-105 active:scale-95 transition-all shadow-2xl flex items-center justify-center gap-2 group cursor-pointer"
            >
              Start Sync Quiz
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="w-full sm:w-auto px-10 py-5 rounded-2xl bg-white border border-gray-100 text-black text-xl font-bold hover:bg-gray-50 transition-all cursor-pointer">
              View Demo
            </button>
          </div>
        </motion.div>
      </main>

      {/* Feature Bento Grid */}
      <section className="w-full max-w-7xl px-6 py-32 space-y-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div 
            whileHover={{ y: -5 }}
            className="glass-card p-8 flex flex-col gap-4 bg-white"
          >
            <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center mb-2">
               <Target className="w-6 h-6 text-black" />
            </div>
            <h3 className="text-2xl font-bold">Smart Matching</h3>
            <p className="text-gray-500">Our neural engine analyzes 50+ data points to find your exact professional frequency.</p>
          </motion.div>
          
          <motion.div 
            whileHover={{ y: -5 }}
            className="glass-card p-8 flex flex-col gap-4 bg-white"
          >
            <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center mb-2">
               <Globe className="w-6 h-6 text-black" />
            </div>
            <h3 className="text-2xl font-bold">Global Trends</h3>
            <p className="text-gray-500">Real-time data from 1,000+ job boards predictive analytics to gauge future demand.</p>
          </motion.div>

          <motion.div 
            whileHover={{ y: -5 }}
            className="glass-card p-8 flex flex-col gap-4 bg-white"
          >
            <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center mb-2">
               <Shield className="w-6 h-6 text-black" />
            </div>
            <h3 className="text-2xl font-bold">Skill Shield</h3>
            <p className="text-gray-500">Identify skills that protect your career from AI automation and marketplace shifts.</p>
          </motion.div>
        </div>
      </section>

      {/* AI Disclaimer */}
      <div className="w-full max-w-7xl px-6 mb-10">
        <AIDisclaimer className="max-w-4xl mx-auto" />
      </div>

      {/* Footer */}
      <footer className="w-full border-t border-gray-100 p-10 text-center text-gray-400 text-sm flex flex-col items-center gap-4">
        <PathelyLogo iconSize={28} textSize="text-md" />
        <p>© 2026 Pathely. Pioneering the future of work.</p>
        <div className="flex gap-4 text-xs font-medium">
          <button onClick={() => onNavigate("privacy")} className="hover:text-black hover:underline cursor-pointer transition-colors">Privacy Policy</button>
          <span>•</span>
          <button onClick={() => onNavigate("terms")} className="hover:text-black hover:underline cursor-pointer transition-colors">Terms & Conditions</button>
        </div>
      </footer>
    </div>
  );
}
