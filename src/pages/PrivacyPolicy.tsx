import React from "react";
import { ArrowLeft, Shield } from "lucide-react";

interface PrivacyPolicyProps {
  onBack: () => void;
}

export default function PrivacyPolicy({ onBack }: PrivacyPolicyProps) {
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
          <Shield className="w-5 h-5 text-gray-900" />
        </div>
        <p className="text-xs uppercase tracking-widest text-gray-400 font-mono">Legal Agreement</p>
      </div>

      <h1 className="text-4xl md:text-5xl font-display font-bold leading-tight tracking-tight text-gray-900 mb-2">
        Privacy Policy
      </h1>
      <p className="text-sm text-gray-400 font-mono mb-12">Last Updated: May 21, 2026</p>

      <div className="prose prose-gray max-w-none space-y-10 text-gray-600 leading-relaxed text-base">
        <p className="text-lg text-gray-900 font-medium">
          Welcome to Pathely. Pathely is an AI-powered career guidance platform designed to help users explore careers, skills, and educational paths. Your privacy is important to us.
        </p>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-gray-900 font-display flex items-center gap-2">
            1. Information We Collect
          </h2>
          <p>Pathely may collect limited information such as:</p>
          <ul className="list-disc list-inside pl-4 space-y-2 text-gray-600">
            <li>career interests</li>
            <li>quiz answers</li>
            <li>chatbot inputs</li>
            <li>browser/device information</li>
            <li>anonymous usage analytics</li>
          </ul>
          <p>We do not require users to create accounts or sign up to use the platform.</p>
          <p>We do not collect passwords or sensitive personal information unless voluntarily provided.</p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-gray-900 font-display">
            2. How We Use Information
          </h2>
          <p>We use collected information to:</p>
          <ul className="list-disc list-inside pl-4 space-y-2 text-gray-600">
            <li>improve AI recommendations</li>
            <li>enhance platform performance</li>
            <li>understand user interests</li>
            <li>improve user experience</li>
            <li>maintain website security</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-gray-900 font-display">
            3. AI Disclaimer
          </h2>
          <p>Pathely uses artificial intelligence to generate career suggestions and insights.</p>
          <div className="p-5 rounded-2xl bg-amber-50/50 border border-amber-100 text-amber-900/80 space-y-2">
            <p className="font-semibold">AI-generated responses:</p>
            <ul className="list-disc list-inside pl-2 space-y-1">
              <li>may not always be accurate</li>
              <li>are for informational purposes only</li>
              <li>should not be considered professional educational, financial, or career advice</li>
            </ul>
          </div>
          <p>Users should independently verify important decisions.</p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-gray-900 font-display">
            4. Cookies & Analytics
          </h2>
          <p>Pathely may use cookies or analytics tools to:</p>
          <ul className="list-disc list-inside pl-4 space-y-2 text-gray-600">
            <li>improve website functionality</li>
            <li>analyze traffic</li>
            <li>understand platform usage</li>
          </ul>
          <p>You may disable cookies through your browser settings.</p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-gray-900 font-display">
            5. Data Security
          </h2>
          <p>We take reasonable measures to protect website data and maintain platform security.</p>
          <p>However, no internet service can guarantee complete security.</p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-gray-900 font-display">
            6. Third-Party Services
          </h2>
          <p>Pathely may use third-party tools or services such as:</p>
          <ul className="list-disc list-inside pl-4 space-y-2 text-gray-600">
            <li>analytics providers</li>
            <li>AI providers</li>
            <li>hosting services</li>
          </ul>
          <p>These services may process limited technical information.</p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-gray-900 font-display">
            7. Children’s Privacy
          </h2>
          <p>Users under 13 should use the platform with parental guidance.</p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-gray-900 font-display">
            8. Changes to This Policy
          </h2>
          <p>We may update this Privacy Policy from time to time.</p>
          <p>Updated versions will appear on this page.</p>
        </section>

        <section className="space-y-4 pt-6 border-t border-gray-100">
          <h2 className="text-xl font-bold text-gray-900 font-display">
            9. Contact
          </h2>
          <p>For questions regarding this Privacy Policy:</p>
          <p className="font-mono text-gray-900 bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 inline-block">
            Email: bhagatshobha135@gmail.com
          </p>
        </section>
      </div>
    </div>
  );
}
