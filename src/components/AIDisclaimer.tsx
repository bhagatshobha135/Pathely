import React from "react";
import { AlertCircle } from "lucide-react";

export function AIDisclaimer({ className = "" }: { className?: string }) {
  return (
    <div className={`w-full p-4 rounded-xl bg-amber-50/70 border border-amber-100/80 shadow-sm ${className}`}>
      <div className="flex items-start gap-2.5">
        <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
        <p className="text-xs md:text-sm text-amber-900/80 font-medium leading-relaxed m-0">
          AI-generated recommendations are for informational purposes only and may not always be accurate.
        </p>
      </div>
    </div>
  );
}
