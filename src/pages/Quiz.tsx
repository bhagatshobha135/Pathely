import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Sparkles, 
  ArrowRight, 
  ChevronLeft, 
  Brain, 
  Zap, 
  User, 
  Book, 
  Briefcase,
  Trophy,
  Coffee,
  Rocket
} from "lucide-react";
import { cn } from "../lib/utils";

const STEPS = [
  {
    id: "interests",
    title: "Core Interests",
    subtitle: "What sets your soul on fire?",
    icon: Sparkles,
    questions: [
      { id: "fav_activity", label: "Favorite Activity", options: ["Creating/Building", "Problem Solving", "Helping People", "Leading Teams", "Analyzing Data", "Artistic Expression"] },
      { id: "hobby", label: "Weekend Vibes", options: ["Coding/Gaming", "Reading/Learning", "Exploring Nature", "Socializing/Events", "DIY Projects", "Strategic Games"] }
    ]
  },
  {
    id: "personality",
    title: "Mental Model",
    subtitle: "How does your brain process the world?",
    icon: Brain,
    questions: [
      { id: "solve_ability", label: "Problem Solving Style", options: ["Intuitive/Creative", "Logical/Systematic", "Collaborative", "Fast/Decisive"] },
      { id: "creativity", label: "Creativity Level", type: "range", rangeLabel: ["Logical", "Imaginative"] }
    ]
  },
  {
    id: "work",
    title: "Environment Sync",
    subtitle: "Where do you thrive?",
    icon: Briefcase,
    questions: [
      { id: "work_style", label: "Preferred Workspace", options: ["High-Energy Office", "Zen Remote Setup", "Dynamic Travel", "Scientific Lab", "Creative Studio"] },
      { id: "teamwork", label: "Group Dynamics", options: ["Lone Wolf", "Collaborative Team", "Fearless Leader", "The Architect"] }
    ]
  },
  {
    id: "goals",
    title: "Aspirations",
    subtitle: "Where are we heading?",
    icon: Rocket,
    questions: [
      { id: "salary", label: "Salary Target (Per Annum)", options: ["Starting (₹50k+)", "Basic (₹80k+)", "Junior (₹2L+)", "Graduate (₹6L+)", "Professional (₹15L+)", "Senior (₹40L+)", "Elite (₹1.5Cr+)", "Founder Mode"] },
      { id: "ai_risk", label: "Risk Tolerance", options: ["Safety First", "Balanced Growth", "High Stakes / High Reward"] }
    ]
  }
];

export default function Quiz({ onComplete }: { onComplete: (data: any) => void }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<any>({});
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSelect = (qId: string, val: string) => {
    setAnswers(prev => ({ ...prev, [qId]: val }));
  };

  const next = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(s => s + 1);
    } else {
      finalize();
    }
  };

  const finalize = async () => {
    setIsProcessing(true);
    // Call server API for real logic
    try {
      const response = await fetch("/api/gemini/quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers })
      });
      const data = await response.json();
      onComplete({ answers, recommendations: data.recommendations });
    } catch (err) {
      // Fallback if API fails (e.g. key issues)
      onComplete({ answers, recommendations: [] });
    }
  };

  const step = STEPS[currentStep];
  const progress = ((currentStep + 1) / STEPS.length) * 100;

  if (isProcessing) {
    return (
      <div className="flex flex-col items-center justify-center h-full space-y-8 text-center">
        <div className="relative">
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="w-24 h-24 rounded-full border-2 border-black border-t-transparent shadow-xl"
          />
          <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 text-black animate-pulse" />
        </div>
        <div className="space-y-4">
          <h2 className="text-3xl font-display font-bold text-gray-900">Syncing Your Neural Network...</h2>
          <p className="text-gray-500 max-w-sm mx-auto">Our AI is cross-referencing 10,000+ career data points with your unique profile.</p>
          <div className="flex justify-center gap-1">
             {[0, 1, 2].map(i => (
               <motion.div 
                 key={i}
                 animate={{ opacity: [0.2, 1, 0.2] }}
                 transition={{ delay: i * 0.2, repeat: Infinity }}
                 className="w-2 h-2 rounded-full bg-black"
               />
             ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto h-full flex flex-col pt-10">
      {/* Progress */}
      <div className="mb-12">
        <div className="flex justify-between items-end mb-3">
          <div>
            <p className="text-gray-400 text-sm font-bold tracking-widest uppercase mb-1">Phase 0{currentStep + 1}</p>
            <h2 className="text-4xl font-display font-bold text-gray-900">{step.title}</h2>
          </div>
          <div className="text-right">
             <span className="text-gray-400 text-sm uppercase font-bold tracking-widest">Progress</span>
             <p className="text-2xl font-display font-bold">{Math.round(progress)}%</p>
          </div>
        </div>
        <div className="h-1 w-full bg-gray-100 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            className="h-full bg-black"
          />
        </div>
      </div>

      {/* Question Content */}
      <div className="flex-1 space-y-12 pb-20">
        <div className="flex items-center gap-4 text-gray-500 bg-gray-50 p-6 rounded-2xl border border-gray-100">
          <step.icon className="w-8 h-8 text-black" />
          <p className="text-lg italic font-medium">{step.subtitle}</p>
        </div>

        <AnimatePresence mode="wait">
          <motion.div 
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-10"
          >
            {step.questions.map((q) => (
              <div key={q.id} className="space-y-6">
                <h3 className="text-2xl font-bold text-gray-900">{q.label}</h3>
                {q.type === "range" ? (
                   <div className="space-y-4 pt-4">
                     <input 
                       type="range" 
                       className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-black"
                       onChange={(e) => handleSelect(q.id, e.target.value)}
                     />
                     <div className="flex justify-between text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                       <span>{q.rangeLabel?.[0]}</span>
                       <span>{q.rangeLabel?.[1]}</span>
                     </div>
                   </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {q.options?.map((opt) => (
                      <button
                        key={opt}
                        onClick={() => handleSelect(q.id, opt)}
                        className={cn(
                          "p-6 rounded-2xl text-left border transition-all duration-300 group cursor-pointer",
                          answers[q.id] === opt 
                            ? "bg-black border-black text-white shadow-xl" 
                            : "bg-white border-gray-100 text-gray-500 hover:border-gray-300"
                        )}
                      >
                        <span className="font-semibold">{opt}</span>
                        <div className={cn(
                          "w-4 h-4 rounded-full border mt-4 flex items-center justify-center transition-all",
                          answers[q.id] === opt ? "bg-white border-white" : "border-gray-200"
                        )}>
                          {answers[q.id] === opt && <div className="w-1.5 h-1.5 bg-black rounded-full" />}
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Buttons */}
      <div className="w-full py-6 flex justify-between items-center mt-6 border-t border-gray-100">
        <button 
          onClick={() => currentStep > 0 && setCurrentStep(s => s - 1)}
          disabled={currentStep === 0}
          className="flex items-center gap-2 text-gray-400 hover:text-black disabled:opacity-0 transition-all cursor-pointer font-bold uppercase tracking-widest text-xs"
        >
          <ChevronLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
          Back
        </button>
        <button 
          onClick={next}
          className="px-8 py-3.5 rounded-xl bg-black text-white font-bold flex items-center gap-2 hover:scale-105 active:scale-95 transition-all shadow-md cursor-pointer"
        >
          {currentStep === STEPS.length - 1 ? "Sync Results" : "Next Phase"}
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
