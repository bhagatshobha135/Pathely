import { motion } from "motion/react";
import { 
  Map, 
  ArrowUpRight, 
  Target,
  CircleCheck,
  Star
} from "lucide-react";
import { CareerRecommendation } from "../types";
import { cn } from "../lib/utils";

export default function Dashboard({ userData }: { userData: any }) {
  const recommendations: CareerRecommendation[] = userData?.recommendations || [];
  const topMatch = recommendations[0];

  return (
    <div className="space-y-10 pb-20 max-w-4xl mx-auto">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <p className="text-gray-400 font-display font-medium tracking-widest uppercase text-xs">System Operational</p>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-gray-900">Welcome back, <span className="gradient-text">Sync Pilot</span></h1>
        </div>
      </div>

      {/* Main Container */}
      <div className="space-y-12">
        {/* Top Matches */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold flex items-center gap-3 text-gray-900">
              <Star className="w-6 h-6 text-black fill-current" />
              Top Recommendations
            </h2>
            <button className="text-xs text-gray-400 hover:text-black font-bold uppercase tracking-widest transition-colors mb-0.5">Recalculate</button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {recommendations.length > 0 ? recommendations.map((career, i) => (
              <motion.div 
                key={career.title}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-6 bg-white hover:border-gray-300 transition-all group overflow-hidden relative"
              >
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                   <Target className="w-20 h-20" />
                </div>
                
                <div className="flex justify-between items-start mb-6">
                  <div className="flex gap-2">
                    <div className="bg-gray-100 text-black px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border border-gray-100">
                      {career.match}% Match
                    </div>
                    <div className="bg-black text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
                      {career.sector}
                    </div>
                  </div>
                  <button className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center hover:bg-gray-100 transition-colors">
                     <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>

                <h3 className="text-xl font-bold mb-2 text-gray-900">{career.title}</h3>
                <p className="text-sm text-gray-500 line-clamp-2 mb-6">{career.description}</p>
                
                <div className="grid grid-cols-2 gap-4">
                   <div className="space-y-1">
                     <p className="text-[10px] uppercase text-gray-400 tracking-wider font-bold">Est. Salary</p>
                     <p className="text-sm font-bold text-gray-950">{career.salary}</p>
                   </div>
                   <div className="space-y-1">
                     <p className="text-[10px] uppercase text-gray-400 tracking-wider font-bold">Future Growth</p>
                     <p className="text-sm font-bold text-black">{career.growth}</p>
                   </div>
                </div>

                <div className="mt-6 pt-6 border-t border-gray-100 flex flex-wrap gap-2">
                  {career.learningPath?.slice(0, 3).map(skill => (
                    <span key={skill} className="px-2 py-1 rounded-md bg-gray-50 border border-gray-100 text-[10px] font-bold text-gray-500 uppercase">{skill}</span>
                  ))}
                </div>
              </motion.div>
            )) : (
              <div className="col-span-2 glass-card p-12 text-center border-dashed border-gray-200">
                <p className="text-gray-400 font-medium">No recommendations available. Start the quiz to sync.</p>
              </div>
            )}
          </div>
        </div>

        {/* Your Personal AI Roadmap */}
        <div className="glass-card p-6 md:p-8 bg-white">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-3 text-gray-900">
            <Map className="w-6 h-6 text-black" />
            Your Personal AI Roadmap
          </h2>

          {/* Academic Foundation Section */}
          {topMatch?.roadmap && (
            <div className="mb-8 p-6 rounded-2xl bg-gray-50 border border-gray-100 flex flex-col md:flex-row gap-6">
              <div className="flex-1 space-y-2">
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Target Stream</p>
                <p className="text-xl font-bold text-gray-950">{topMatch.roadmap.stream}</p>
              </div>
              <div className="hidden md:block w-px bg-gray-200" />
              <div className="flex-1 space-y-2">
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Primary Degree</p>
                <p className="text-xl font-bold text-gray-900">{topMatch.roadmap.degree}</p>
              </div>
            </div>
          )}

          <div className="space-y-6">
            {topMatch?.roadmap?.milestones ? (
              topMatch.roadmap.milestones.map((item, i) => (
                <div key={i} className="flex gap-6 items-start">
                  <div className="pt-1 select-none">
                    {i === 0 ? <CircleCheck className="w-6 h-6 text-black" /> : <div className="w-5 h-5 rounded-full border-2 border-gray-200 mt-0.5 ml-0.5 bg-white" />}
                  </div>
                  <div className="flex-1 pb-6 border-b border-gray-150 last:border-0 last:pb-0">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">{item.time}</p>
                    <p className={cn("text-lg", i === 0 ? "text-gray-400 line-through" : "font-bold text-gray-900")}>{item.task}</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-10 text-gray-400">
                Sync data to generate your custom roadmap.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
