import Link from "next/link";
import TopNav from "@/components/TopNav";
import { FileText, Presentation, ArrowRight, Sparkles } from "lucide-react";

export default function HomePage() {
  const tools = [
    {
      href: "/practice-sheet",
      title: "Bilingual Practice Sheet PDF (A4)",
      badge: "Ready to Use",
      badgeColor: "bg-orange-100 text-orange-700",
      description:
        "Create A4 Hindi + English MCQ practice sheets with your UEP header, logo on every page, center watermark, auto-fill pagination, bulk import, and 4-column Answer Key.",
      icon: FileText,
    },
    {
      href: "/class-notes",
      title: "Class Notes Teaching Slides PDF (16:9)",
      badge: "Ready to Use",
      badgeColor: "bg-orange-100 text-orange-700",
      description:
        "Create 16:9 widescreen teaching slides with one bilingual question per slide, 4 rounded option boxes (A–D), a clean pen-tablet workspace with UEP watermark, and optional blank concept boards.",
      icon: Presentation,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-100">
      <TopNav subtitle="All your PDF generators in one place" />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-10 sm:py-14">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>UnifiedExamPrep Content Studio</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Generate Print-Ready Bilingual PDFs in Seconds
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-3">
            Choose a generator below. Both tools share your UnifiedExamPrep branding,
            Devanagari Hindi typography, and vector PDF export.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {tools.map((tool) => {
            const Icon = tool.icon;
            return (
              <Link
                key={tool.href}
                href={tool.href}
                className="group bg-white rounded-2xl border border-slate-200 hover:border-orange-400 p-6 shadow-sm hover:shadow-md transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="w-11 h-11 rounded-xl bg-slate-900 text-orange-400 flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${tool.badgeColor}`}>
                      {tool.badge}
                    </span>
                  </div>
                  <h2 className="text-lg font-bold text-slate-900 group-hover:text-orange-600 transition">
                    {tool.title}
                  </h2>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                    {tool.description}
                  </p>
                </div>

                <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-orange-600 group-hover:gap-2.5 transition-all">
                  <span>Open Builder</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </Link>
            );
          })}
        </div>
      </main>
    </div>
  );
}
