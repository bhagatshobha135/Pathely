import React from "react";
import { ArrowLeft, FileText } from "lucide-react";

interface TermsConditionsProps {
  onBack: () => void;
}

export default function TermsConditions({ onBack }: TermsConditionsProps) {
  return (
    <div className="max-w-3xl mx-auto py-10 px-4 md:px-0">
      <button 
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-black transition-colors mb-10 group cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        Back
      </button>

      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center">
          <FileText className="w-5 h-5 text-gray-900" />
        </div>
        <p className="text-xs uppercase tracking-widest text-gray-400 font-mono">Terms of Service</p>
      </div>

      <h1 className="text-4xl md:text-5xl font-display font-bold leading-tight tracking-tight text-gray-900 mb-2">
        Terms & Conditions
      </h1>
      <p className="text-sm text-gray-400 font-mono mb-12">Last Updated: May 21, 2026</p>

      <div className="prose prose-gray max-w-none space-y-10 text-gray-600 leading-relaxed text-base">
        <p className="text-lg text-gray-900 font-medium">
          By using Pathely, you agree to the following Terms & Conditions.
        </p>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-gray-900 font-display">
            1. About Pathely
          </h2>
          <p>Pathely is an AI-powered platform that provides:</p>
          <ul className="list-disc list-inside pl-4 space-y-2 text-gray-600">
            <li>career exploration</li>
            <li>AI-generated career suggestions</li>
            <li>skill guidance</li>
            <li>educational insights</li>
            <li>career planning tools</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-gray-900 font-display">
            2. AI Disclaimer
          </h2>
          <p>Pathely uses artificial intelligence to generate recommendations and responses.</p>
          <div className="p-5 rounded-2xl bg-amber-50/50 border border-amber-100 text-amber-900/80 space-y-2">
            <p className="font-semibold">We do not guarantee:</p>
            <ul className="list-disc list-inside pl-2 space-y-1">
              <li>job placement</li>
              <li>career success</li>
              <li>salary outcomes</li>
              <li>educational admissions</li>
              <li>complete accuracy of AI responses</li>
            </ul>
          </div>
          <p>All content is provided for informational purposes only.</p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-gray-900 font-display">
            3. User Responsibilities
          </h2>
          <p>Users agree not to:</p>
          <ul className="list-disc list-inside pl-4 space-y-2 text-gray-600">
            <li>misuse the platform</li>
            <li>attempt hacking or abuse</li>
            <li>upload harmful content</li>
            <li>use the service for illegal purposes</li>
            <li>interfere with platform functionality</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-gray-900 font-display">
            4. Intellectual Property
          </h2>
          <p>The Pathely name, logo, design, branding, and platform content are protected by intellectual property laws.</p>
          <p>Unauthorized copying or redistribution is prohibited.</p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-gray-900 font-display">
            5. Limitation of Liability
          </h2>
          <p>Pathely is not responsible for:</p>
          <ul className="list-disc list-inside pl-4 space-y-2 text-gray-600">
            <li>decisions made using AI recommendations</li>
            <li>career outcomes</li>
            <li>financial losses</li>
            <li>educational results</li>
            <li>inaccuracies in AI-generated content</li>
          </ul>
          <p>Users use the platform at their own discretion.</p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-gray-900 font-display">
            6. Service Changes
          </h2>
          <p>We may modify, improve, or discontinue parts of the platform at any time without prior notice.</p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-gray-900 font-display">
            7. External Services
          </h2>
          <p>Pathely may use third-party AI, analytics, or hosting providers to operate the platform.</p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-gray-900 font-display">
            8. Changes to Terms
          </h2>
          <p>These Terms may be updated periodically.</p>
          <p>Continued use of Pathely means acceptance of updated terms.</p>
        </section>

        <section className="space-y-4 pt-6 border-t border-gray-100">
          <h2 className="text-xl font-bold text-gray-900 font-display">
            9. Contact
          </h2>
          <p>For questions regarding these Terms & Conditions:</p>
          <p className="font-mono text-gray-900 bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 inline-block">
            Email: bhagatshobha135@gmail.com
          </p>
        </section>
      </div>
    </div>
  );
}
