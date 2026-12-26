// "use client";

// import React, { useState, useEffect, useRef, useCallback } from "react";
// import TopNav from "@/components/TopNav";
// import {
//   Printer,
//   Download,
//   Upload,
//   Plus,
//   Trash2,
//   ChevronUp,
//   ChevronDown,
//   ListOrdered,
//   SlidersHorizontal,
//   FileSpreadsheet,
//   ZoomIn,
//   ZoomOut,
//   Presentation,
//   Sparkles,
//   ImagePlus,
//   Square,
// } from "lucide-react";
// import { exportClassNotesPptx } from '@/lib/exportClassNotestPptx';


// interface SlideItem {
//   id: string;
//   type: "question" | "blank";
//   en: string;
//   hi: string;
//   options: { A: string; B: string; C: string; D: string };
// }

// interface SlideMeta {
//   brand: string;
//   headerTitle: string;
//   ytHandle: string;
//   tgHandle: string;
//   ytUrl: string;
//   tgUrl: string;
//   headerLogo: string;
//   watermarkLogo: string;
//   isCustomLogo: boolean;
//   showWatermark: boolean;
//   watermarkOpacity: number;
//   startNumber: number;
// }

// const DEFAULT_HEADER_LOGO = "/images/uep-logo-header.png";
// const DEFAULT_WM_LOGO = "/images/uep-logo-watermark.png";
// const STORAGE_KEY = "uep_nextjs_class_notes_slides_v1";
// const SLIDE_W = 1280;
// const SLIDE_H = 720;

// const DEMO_SLIDES: SlideItem[] = [
//   {
//     id: "s1",
//     type: "question",
//     en: "In the product of all the prime numbers less than 100, how many zeroes exist at the end?",
//     hi: "100 से छोटी सभी अभाज्य संख्याओं के गुणनफल के अंत में कितने शून्य होते हैं?",
//     options: {
//       A: "1",
//       B: "2",
//       C: "5",
//       D: "Can't be determined / निर्धारित नहीं किया जा सकता",
//     },
//   },
//   {
//     id: "s2",
//     type: "question",
//     en: "Find the number of zeroes at the end of 50! ?",
//     hi: "50! के अंत में शून्यों की संख्या ज्ञात कीजिए।",
//     options: { A: "13", B: "11", C: "5", D: "12" },
//   },
//   {
//     id: "s3",
//     type: "question",
//     en: "Find the number of zeroes at the end of the product of 2^222 × 5^555 ?",
//     hi: "2^222 × 5^555 के गुणनफल के अंत में शून्यों की संख्या ज्ञात कीजिए?",
//     options: { A: "222", B: "555", C: "777", D: "333" },
//   },
//   {
//     id: "s4",
//     type: "question",
//     en: "Find the total number of factors of 540?",
//     hi: "540 के सभी गुणनखंडों की संख्या बताइए।",
//     options: { A: "54", B: "24", C: "30", D: "48" },
//   },
// ];

// const DEFAULT_META: SlideMeta = {
//   brand: "UnifiedExamPrep",
//   headerTitle: "Maths: Number System – Lecture 03 (Factors & Trailing Zeros)",
//   ytHandle: "@UnifiedExamPrep",
//   tgHandle: "t.me/UnifiedExamPrep",
//   ytUrl: "https://www.youtube.com/@UnifiedExamPrep",
//   tgUrl: "https://t.me/UnifiedExamPrep",
//   headerLogo: DEFAULT_HEADER_LOGO,
//   watermarkLogo: DEFAULT_WM_LOGO,
//   isCustomLogo: false,
//   showWatermark: true,
//   watermarkOpacity: 14,
//   startNumber: 1,
// };

// function uid() {
//   return "s_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 6);
// }

// function renderMathText(text: string): React.ReactNode {
//   if (!text || !text.includes("^")) return text;
//   const parts = text.split(/(\^\{[^}]+\}|\^[A-Za-z0-9!+\-]+)/g);
//   return parts.map((part, idx) => {
//     if (part.startsWith("^{") && part.endsWith("}")) {
//       return <sup key={idx}>{part.slice(2, -1)}</sup>;
//     }
//     if (part.startsWith("^") && part.length > 1) {
//       return <sup key={idx}>{part.slice(1)}</sup>;
//     }
//     return <React.Fragment key={idx}>{part}</React.Fragment>;
//   });
// }

// function parseBulkSlides(raw: string): SlideItem[] {
//   const trimmed = (raw || "").trim();
//   if (!trimmed) return [];

//   if (trimmed.startsWith("[") || trimmed.startsWith("{")) {
//     try {
//       const parsed = JSON.parse(trimmed);
//       const arr = Array.isArray(parsed)
//         ? parsed
//         : Array.isArray(parsed.slides)
//         ? parsed.slides
//         : Array.isArray(parsed.questions)
//         ? parsed.questions
//         : [];
//       return arr
//         .map((item: Record<string, unknown>) => {
//           const opts = (item.options as Record<string, string>) || {};
//           return {
//             id: uid(),
//             type: item.type === "blank" ? "blank" : "question",
//             en: String(item.en || item.english || "").trim(),
//             hi: String(item.hi || item.hindi || "").trim(),
//             options: {
//               A: String(opts.A || opts.a || item.A || item.a || "").trim(),
//               B: String(opts.B || opts.b || item.B || item.b || "").trim(),
//               C: String(opts.C || opts.c || item.C || item.c || "").trim(),
//               D: String(opts.D || opts.d || item.D || item.d || "").trim(),
//             },
//           } as SlideItem;
//         })
//         .filter((s: SlideItem) => s.type === "blank" || s.en || s.hi);
//     } catch {
//       // fall through
//     }
//   }

//   const blocks = trimmed.split(/\n\s*---+\s*\n|\n{2,}(?=(?:EN|Q\d*|Que\s*\d*|HI)\s*[:.])/i);
//   const result: SlideItem[] = [];

//   for (const block of blocks) {
//     const lines = block.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
//     if (!lines.length) continue;

//     let en = "", hi = "", A = "", B = "", C = "", D = "";
//     let currentKey: string | null = null;

//     for (const line of lines) {
//       let m: RegExpMatchArray | null;
//       if ((m = line.match(/^(?:EN|English|Que\s*\d*|Q\d*)\s*[:.]\s*(.*)$/i))) {
//         currentKey = "en";
//         en = (en ? en + " " : "") + m[1].trim();
//       } else if ((m = line.match(/^(?:HI|Hindi|प्रश्न)\s*[:.]\s*(.*)$/i))) {
//         currentKey = "hi";
//         hi = (hi ? hi + " " : "") + m[1].trim();
//       } else if ((m = line.match(/^(?:\(a\)|a)\s*[:.)]\s*(.*)$/i))) {
//         currentKey = "A";
//         A = m[1].trim();
//       } else if ((m = line.match(/^(?:\(b\)|b)\s*[:.)]\s*(.*)$/i))) {
//         currentKey = "B";
//         B = m[1].trim();
//       } else if ((m = line.match(/^(?:\(c\)|c)\s*[:.)]\s*(.*)$/i))) {
//         currentKey = "C";
//         C = m[1].trim();
//       } else if ((m = line.match(/^(?:\(d\)|d)\s*[:.)]\s*(.*)$/i))) {
//         currentKey = "D";
//         D = m[1].trim();
//       } else if (/^(?:ANS|Answer|उत्तर)\s*[:.]/i.test(line)) {
//         currentKey = null;
//       } else if (currentKey === "en") {
//         en += " " + line;
//       } else if (currentKey === "hi") {
//         hi += " " + line;
//       }
//     }

//     if (en || hi) {
//       result.push({ id: uid(), type: "question", en: en.trim(), hi: hi.trim(), options: { A, B, C, D } });
//     }
//   }
//   return result;
// }

// function YouTubeBadgeIcon({ size = 14 }: { size?: number }) {
//   return (
//     <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className="shrink-0">
//       <rect x="2" y="5" width="20" height="14" rx="4" fill="#f97316" />
//       <path d="M10 9.2L15.5 12L10 14.8V9.2Z" fill="#0f172a" />
//     </svg>
//   );
// }

// function TelegramBadgeIcon({ size = 14 }: { size?: number }) {
//   return (
//     <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className="shrink-0">
//       <circle cx="12" cy="12" r="10" fill="#f97316" />
//       <path d="M16.8 7.8L6.6 11.7L9.8 12.9L14.7 9.6L11.1 13.4L11 16.4L12.8 14.7L15.3 16.5L16.8 7.8Z" fill="#0f172a" />
//     </svg>
//   );
// }

// export default function ClassNotesSlidesPage() {
//   const [meta, setMeta] = useState<SlideMeta>(DEFAULT_META);
//   const [slides, setSlides] = useState<SlideItem[]>(DEMO_SLIDES);
//   const [expandedId, setExpandedId] = useState<string | null>("s1");
//   const [activeTab, setActiveTab] = useState<"slides" | "details" | "bulk">("slides");
//   const [mobileView, setMobileView] = useState<"editor" | "preview">("editor");
//   const [bulkText, setBulkText] = useState("");
//   const [zoom, setZoom] = useState(0.55);
//   const [toast, setToast] = useState<string | null>(null);

//   const previewScrollRef = useRef<HTMLDivElement | null>(null);
//   const [exportingPptx, setExportingPptx] = useState(false);

//   const handleDownloadPptx = async () => {
//     if (slides.length === 0) return showToast("Add at least one slide first.");
//     try {
//       setExportingPptx(true);
//       await exportClassNotesPptx(slides, meta);
//       showToast("PPTX file downloaded!");
//     } catch {
//       showToast("Could not generate PPTX. Please try again.");
//     } finally {
//       setExportingPptx(false);
//     }
//   };


//   const showToast = useCallback((msg: string) => {
//     setToast(msg);
//     setTimeout(() => setToast(null), 2800);
//   }, []);

//   useEffect(() => {
//     try {
//       const raw = localStorage.getItem(STORAGE_KEY);
//       if (raw) {
//         const parsed = JSON.parse(raw);
//         if (parsed.meta) {
//           setMeta((prev) => ({
//             ...prev,
//             ...parsed.meta,
//             headerLogo: parsed.meta.isCustomLogo ? parsed.meta.headerLogo : DEFAULT_HEADER_LOGO,
//             watermarkLogo: parsed.meta.isCustomLogo ? parsed.meta.watermarkLogo : DEFAULT_WM_LOGO,
//           }));
//         }
//         if (Array.isArray(parsed.slides)) {
//           setSlides(parsed.slides);
//           setExpandedId(parsed.slides[0]?.id ?? null);
//         }
//       }
//     } catch {
//       // ignore
//     }
//   }, []);

//   useEffect(() => {
//     try {
//       localStorage.setItem(STORAGE_KEY, JSON.stringify({ meta, slides }));
//     } catch {
//       // ignore
//     }
//   }, [meta, slides]);

//   const fitZoom = useCallback(() => {
//     const el = previewScrollRef.current;
//     if (!el) return;
//     const avail = el.clientWidth - 28;
//     if (avail > 160) {
//       setZoom(Math.min(0.95, Math.max(0.24, avail / SLIDE_W)));
//     }
//   }, []);

//   useEffect(() => {
//     fitZoom();
//     window.addEventListener("resize", fitZoom);
//     return () => window.removeEventListener("resize", fitZoom);
//   }, [fitZoom, mobileView]);

//   let qCounter = meta.startNumber - 1;
//   const slideNumbers = slides.map((s) => (s.type === "question" ? ++qCounter : null));
//   const parsedBulkCount = parseBulkSlides(bulkText).length;

//   return (
//     <div className="print-root h-screen flex flex-col overflow-hidden">
//       <style>{`
//         @page {
//           size: 338.67mm 190.5mm;
//           margin: 0;
//         }
//         @media print {
//           html, body {
//             width: 338.67mm !important;
//           }
//         }
//       `}</style>

//       <TopNav
//         subtitle={`${slides.length} Slide${slides.length === 1 ? "" : "s"} (16:9 Widescreen)`}
//         rightSlot={
//           <>
//             <div className="flex lg:hidden bg-slate-800 rounded-lg p-0.5 border border-slate-700">
//               <button
//                 type="button"
//                 onClick={() => setMobileView("editor")}
//                 className={`px-2.5 py-1 text-xs font-semibold rounded-md ${
//                   mobileView === "editor" ? "bg-orange-500 text-white" : "text-slate-300"
//                 }`}
//               >
//                 Editor
//               </button>
//               <button
//                 type="button"
//                 onClick={() => setMobileView("preview")}
//                 className={`px-2.5 py-1 text-xs font-semibold rounded-md ${
//                   mobileView === "preview" ? "bg-orange-500 text-white" : "text-slate-300"
//                 }`}
//               >
//                 Preview
//               </button>
//             </div>

//             <button
//               type="button"
//               onClick={() => {
//                 const blob = new Blob([JSON.stringify({ meta, slides }, null, 2)], {
//                   type: "application/json",
//                 });
//                 const url = URL.createObjectURL(blob);
//                 const a = document.createElement("a");
//                 a.href = url;
//                 a.download = `${(meta.headerTitle || "class_notes_slides").replace(/[^a-z0-9_-]+/gi, "_")}.json`;
//                 a.click();
//                 URL.revokeObjectURL(url);
//                 showToast("Slides saved as JSON.");
//               }}
//               className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-medium text-slate-200 transition"
//             >
//               <Download className="w-3.5 h-3.5" />
//               <span>Save JSON</span>
//             </button>

//             <label className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-medium text-slate-200 cursor-pointer transition">
//               <Upload className="w-3.5 h-3.5" />
//               <span>Load</span>
//               <input
//                 type="file"
//                 accept=".json"
//                 className="hidden"
//                 onChange={(e) => {
//                   const file = e.target.files?.[0];
//                   if (!file) return;
//                   const reader = new FileReader();
//                   reader.onload = () => {
//                     try {
//                       const data = JSON.parse(String(reader.result));
//                       if (data.meta) setMeta((m) => ({ ...m, ...data.meta }));
//                       if (Array.isArray(data.slides)) setSlides(data.slides);
//                       showToast("Loaded JSON slides.");
//                     } catch {
//                       showToast("Invalid JSON file.");
//                     }
//                   };
//                   reader.readAsText(file);
//                   e.target.value = "";
//                 }}
//               />
//             </label>

//             <button
//               type="button"
//               onClick={() => {
//                 showToast("Select 'Save as PDF' with Background graphics ON.");
//                 setTimeout(() => window.print(), 180);
//               }}
//               className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-1.5 rounded-lg bg-orange-500 hover:bg-orange-600 text-white text-xs sm:text-sm font-semibold shadow-sm transition"
//             >
//               <Printer className="w-4 h-4" />
//               <span>Download / Print PDF</span>
//             </button>
//             <button
//   type="button"
//   disabled={exportingPptx}
//   onClick={handleDownloadPptx}
//   className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white text-xs sm:text-sm font-semibold shadow-sm transition"
// >
//   <Presentation className="w-4 h-4" />
//   <span>{exportingPptx ? "Building..." : "Download PPTX"}</span>
// </button>

//           </>
//         }
//       />

//       <div className="print-container flex-1 flex min-h-0 overflow-hidden">
//         {/* Left Editor Panel */}
//         <aside
//           className={`no-print w-full lg:w-[440px] xl:w-[470px] bg-white border-r border-slate-200 flex-col shrink-0 h-full ${
//             mobileView === "editor" ? "flex" : "hidden lg:flex"
//           }`}
//         >
//           <div className="grid grid-cols-3 border-b border-slate-200 bg-slate-50 p-1.5 gap-1 shrink-0">
//             <button
//               type="button"
//               onClick={() => setActiveTab("slides")}
//               className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-md text-xs font-semibold transition ${
//                 activeTab === "slides"
//                   ? "bg-white text-slate-900 shadow-sm border border-slate-200"
//                   : "text-slate-600 hover:text-slate-900"
//               }`}
//             >
//               <ListOrdered className="w-3.5 h-3.5 text-orange-500" />
//               <span>Slides ({slides.length})</span>
//             </button>
//             <button
//               type="button"
//               onClick={() => setActiveTab("details")}
//               className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-md text-xs font-semibold transition ${
//                 activeTab === "details"
//                   ? "bg-white text-slate-900 shadow-sm border border-slate-200"
//                   : "text-slate-600 hover:text-slate-900"
//               }`}
//             >
//               <SlidersHorizontal className="w-3.5 h-3.5" />
//               <span>Header & Branding</span>
//             </button>
//             <button
//               type="button"
//               onClick={() => setActiveTab("bulk")}
//               className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-md text-xs font-semibold transition ${
//                 activeTab === "bulk"
//                   ? "bg-white text-slate-900 shadow-sm border border-slate-200"
//                   : "text-slate-600 hover:text-slate-900"
//               }`}
//             >
//               <FileSpreadsheet className="w-3.5 h-3.5" />
//               <span>Bulk Import</span>
//             </button>
//           </div>

//           {activeTab === "slides" && (
//             <div className="flex-1 flex flex-col min-h-0">
//               <div className="px-3 py-2.5 border-b border-slate-100 flex items-center justify-between gap-2 bg-white shrink-0">
//                 <div className="flex items-center gap-1.5">
//                   <button
//                     type="button"
//                     onClick={() => {
//                       const ns: SlideItem = {
//                         id: uid(),
//                         type: "question",
//                         en: "",
//                         hi: "",
//                         options: { A: "", B: "", C: "", D: "" },
//                       };
//                       setSlides((prev) => [...prev, ns]);
//                       setExpandedId(ns.id);
//                     }}
//                     className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition"
//                   >
//                     <Plus className="w-3.5 h-3.5 text-orange-400" />
//                     <span>Add Question</span>
//                   </button>
//                   <button
//                     type="button"
//                     onClick={() => {
//                       const nb: SlideItem = {
//                         id: uid(),
//                         type: "blank",
//                         en: "",
//                         hi: "",
//                         options: { A: "", B: "", C: "", D: "" },
//                       };
//                       setSlides((prev) => [...prev, nb]);
//                       showToast("Added blank whiteboard slide.");
//                     }}
//                     className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition"
//                   >
//                     <Square className="w-3 h-3" />
//                     <span>Blank Board</span>
//                   </button>
//                 </div>

//                 <button
//                   type="button"
//                   onClick={() => {
//                     setSlides([]);
//                     setExpandedId(null);
//                     showToast("Cleared all slides.");
//                   }}
//                   className="text-xs font-medium text-red-500 hover:text-red-700"
//                 >
//                   Clear All
//                 </button>
//               </div>

//               <div className="flex-1 overflow-y-auto p-3 space-y-2.5 bg-slate-50/70">
//                 {slides.map((s, idx) => {
//                   const isOpen = expandedId === s.id;
//                   const qNum = slideNumbers[idx];
//                   return (
//                     <div
//                       key={s.id}
//                       className={`bg-white rounded-xl border overflow-hidden transition ${
//                         isOpen
//                           ? "border-orange-400 ring-2 ring-orange-500/15"
//                           : "border-slate-200 hover:border-slate-300"
//                       }`}
//                     >
//                       <div
//                         onClick={() =>
//                           s.type === "question" && setExpandedId(isOpen ? null : s.id)
//                         }
//                         className="px-3 py-2.5 flex items-center justify-between gap-2 cursor-pointer select-none"
//                       >
//                         <div className="flex items-center gap-2 min-w-0">
//                           <span
//                             className={`px-1.5 py-0.5 rounded font-bold text-xs shrink-0 ${
//                               s.type === "blank"
//                                 ? "bg-slate-100 text-slate-600"
//                                 : "bg-orange-50 text-orange-600"
//                             }`}
//                           >
//                             {s.type === "blank" ? "Board" : `Que ${qNum}`}
//                           </span>
//                           <p className="text-xs font-medium text-slate-700 truncate">
//                             {s.type === "blank"
//                               ? "Blank Pen-Tablet Whiteboard Slide"
//                               : s.en || s.hi || "(Empty question)"}
//                           </p>
//                         </div>

//                         <div className="flex items-center gap-1 shrink-0">
//                           <button
//                             type="button"
//                             disabled={idx === 0}
//                             onClick={(e) => {
//                               e.stopPropagation();
//                               setSlides((prev) => {
//                                 const arr = [...prev];
//                                 [arr[idx - 1], arr[idx]] = [arr[idx], arr[idx - 1]];
//                                 return arr;
//                               });
//                             }}
//                             className="p-1 rounded hover:bg-slate-100 text-slate-400 disabled:opacity-30"
//                           >
//                             <ChevronUp className="w-3.5 h-3.5" />
//                           </button>
//                           <button
//                             type="button"
//                             disabled={idx === slides.length - 1}
//                             onClick={(e) => {
//                               e.stopPropagation();
//                               setSlides((prev) => {
//                                 const arr = [...prev];
//                                 [arr[idx + 1], arr[idx]] = [arr[idx], arr[idx + 1]];
//                                 return arr;
//                               });
//                             }}
//                             className="p-1 rounded hover:bg-slate-100 text-slate-400 disabled:opacity-30"
//                           >
//                             <ChevronDown className="w-3.5 h-3.5" />
//                           </button>
//                           <button
//                             type="button"
//                             onClick={(e) => {
//                               e.stopPropagation();
//                               setSlides((prev) => prev.filter((item) => item.id !== s.id));
//                             }}
//                             className="p-1 rounded hover:bg-red-50 text-slate-400 hover:text-red-600"
//                           >
//                             <Trash2 className="w-3.5 h-3.5" />
//                           </button>
//                         </div>
//                       </div>

//                       {isOpen && s.type === "question" && (
//                         <div className="px-3 pb-3 pt-1 border-t border-slate-100 space-y-2.5 bg-slate-50/50">
//                           <div>
//                             <label className="block text-[11px] font-semibold text-slate-600 mb-1">
//                               English Question (supports powers like 2^222)
//                             </label>
//                             <textarea
//                               rows={2}
//                               value={s.en}
//                               onChange={(e) =>
//                                 setSlides((prev) =>
//                                   prev.map((item) =>
//                                     item.id === s.id ? { ...item, en: e.target.value } : item
//                                   )
//                                 )
//                               }
//                               className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500/40"
//                             />
//                           </div>
//                           <div>
//                             <label className="block text-[11px] font-semibold text-slate-600 mb-1">
//                               Hindi Question (प्रश्न)
//                             </label>
//                             <textarea
//                               rows={2}
//                               value={s.hi}
//                               onChange={(e) =>
//                                 setSlides((prev) =>
//                                   prev.map((item) =>
//                                     item.id === s.id ? { ...item, hi: e.target.value } : item
//                                   )
//                                 )
//                               }
//                               className="font-hindi w-full px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500/40"
//                             />
//                           </div>
//                           <div>
//                             <label className="block text-[11px] font-semibold text-slate-600 mb-1">
//                               Options (A, B, C, D)
//                             </label>
//                             <div className="grid grid-cols-2 gap-2">
//                               {(["A", "B", "C", "D"] as const).map((letter) => (
//                                 <div key={letter} className="flex items-center gap-1">
//                                   <span className="w-7 h-7 rounded-md bg-slate-100 border border-slate-300 text-xs font-bold text-slate-700 flex items-center justify-center shrink-0">
//                                     ({letter})
//                                   </span>
//                                   <input
//                                     type="text"
//                                     value={s.options[letter]}
//                                     onChange={(e) =>
//                                       setSlides((prev) =>
//                                         prev.map((item) =>
//                                           item.id === s.id
//                                             ? {
//                                                 ...item,
//                                                 options: {
//                                                   ...item.options,
//                                                   [letter]: e.target.value,
//                                                 },
//                                               }
//                                             : item
//                                         )
//                                       )
//                                     }
//                                     className="font-hindi w-full px-2 py-1 text-xs bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500/40"
//                                   />
//                                 </div>
//                               ))}
//                             </div>
//                           </div>
//                         </div>
//                       )}
//                     </div>
//                   );
//                 })}
//               </div>
//             </div>
//           )}

//           {activeTab === "details" && (
//             <div className="flex-1 overflow-y-auto p-4 space-y-4">
//               <div className="space-y-3">
//                 <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
//                   Slide Header Bar
//                 </h2>
//                 <div className="grid grid-cols-3 gap-2">
//                   <div className="col-span-2">
//                     <label className="block text-xs font-semibold text-slate-700 mb-1">Brand</label>
//                     <input
//                       type="text"
//                       value={meta.brand}
//                       onChange={(e) => setMeta({ ...meta, brand: e.target.value })}
//                       className="w-full px-2.5 py-1.5 text-sm border border-slate-300 rounded-lg"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-xs font-semibold text-slate-700 mb-1">Start Que #</label>
//                     <input
//                       type="number"
//                       min={1}
//                       value={meta.startNumber}
//                       onChange={(e) =>
//                         setMeta({ ...meta, startNumber: Math.max(1, parseInt(e.target.value, 10) || 1) })
//                       }
//                       className="w-full px-2.5 py-1.5 text-sm border border-slate-300 rounded-lg"
//                     />
//                   </div>
//                 </div>
//                 <div>
//                   <label className="block text-xs font-semibold text-slate-700 mb-1">
//                     Lecture / Chapter & Topic Title
//                   </label>
//                   <input
//                     type="text"
//                     value={meta.headerTitle}
//                     onChange={(e) => setMeta({ ...meta, headerTitle: e.target.value })}
//                     className="w-full px-2.5 py-1.5 text-sm border border-slate-300 rounded-lg"
//                   />
//                 </div>
//                 <div className="grid grid-cols-2 gap-2">
//                   <div>
//                     <label className="block text-xs font-semibold text-slate-700 mb-1">
//                       Top YouTube Handle
//                     </label>
//                     <input
//                       type="text"
//                       value={meta.ytHandle}
//                       onChange={(e) => setMeta({ ...meta, ytHandle: e.target.value })}
//                       className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-lg"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-xs font-semibold text-slate-700 mb-1">
//                       Top Telegram Handle
//                     </label>
//                     <input
//                       type="text"
//                       value={meta.tgHandle}
//                       onChange={(e) => setMeta({ ...meta, tgHandle: e.target.value })}
//                       className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-lg"
//                     />
//                   </div>
//                 </div>
//               </div>

//               <hr className="border-slate-200" />

//               <div className="space-y-3">
//                 <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
//                   Footer Links & Watermark
//                 </h2>
//                 <div>
//                   <label className="block text-xs font-semibold text-slate-700 mb-1">Footer YouTube URL</label>
//                   <input
//                     type="text"
//                     value={meta.ytUrl}
//                     onChange={(e) => setMeta({ ...meta, ytUrl: e.target.value })}
//                     className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-lg"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-xs font-semibold text-slate-700 mb-1">Footer Telegram URL</label>
//                   <input
//                     type="text"
//                     value={meta.tgUrl}
//                     onChange={(e) => setMeta({ ...meta, tgUrl: e.target.value })}
//                     className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-lg"
//                   />
//                 </div>

//                 <div className="flex items-center justify-between gap-2 pt-1">
//                   <label className="flex items-center gap-2 text-xs font-semibold text-slate-700">
//                     <input
//                       type="checkbox"
//                       checked={meta.showWatermark}
//                       onChange={(e) => setMeta({ ...meta, showWatermark: e.target.checked })}
//                     />
//                     <span>Workspace Watermark</span>
//                   </label>
//                   <div className="flex items-center gap-2">
//                     <input
//                       type="range"
//                       min={5}
//                       max={30}
//                       value={meta.watermarkOpacity}
//                       onChange={(e) =>
//                         setMeta({ ...meta, watermarkOpacity: parseInt(e.target.value, 10) })
//                       }
//                       className="w-24 accent-orange-500"
//                     />
//                     <span className="text-xs font-semibold w-7 text-right">
//                       {meta.watermarkOpacity}%
//                     </span>
//                   </div>
//                 </div>

//                 <div className="flex items-center gap-3 p-2.5 rounded-lg bg-slate-50 border border-slate-200">
//                   <div className="w-11 h-11 rounded bg-black p-1 flex items-center justify-center shrink-0 overflow-hidden">
//                     <img src={meta.headerLogo} alt="Logo" className="w-full h-full object-contain" />
//                   </div>
//                   <div className="flex items-center gap-2">
//                     <label className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-white border border-slate-300 hover:bg-slate-100 text-[11px] font-semibold text-slate-700 cursor-pointer">
//                       <ImagePlus className="w-3 h-3" />
//                       <span>Change Logo</span>
//                       <input
//                         type="file"
//                         accept="image/*"
//                         className="hidden"
//                         onChange={(e) => {
//                           const file = e.target.files?.[0];
//                           if (!file) return;
//                           const reader = new FileReader();
//                           reader.onload = () => {
//                             const url = String(reader.result);
//                             setMeta({
//                               ...meta,
//                               headerLogo: url,
//                               watermarkLogo: url,
//                               isCustomLogo: true,
//                             });
//                           };
//                           reader.readAsDataURL(file);
//                         }}
//                       />
//                     </label>
//                     <button
//                       type="button"
//                       onClick={() =>
//                         setMeta({
//                           ...meta,
//                           headerLogo: DEFAULT_HEADER_LOGO,
//                           watermarkLogo: DEFAULT_WM_LOGO,
//                           isCustomLogo: false,
//                         })
//                       }
//                       className="text-[11px] font-medium text-orange-600"
//                     >
//                       Reset
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           )}

//           {activeTab === "bulk" && (
//             <div className="flex-1 overflow-y-auto p-4 space-y-3">
//               <div className="flex flex-wrap gap-2">
//                 <button
//                   type="button"
//                   onClick={() =>
//                     setBulkText(
//                       `EN: Find the total number of factors of 3600?\nHI: 3600 के सभी गुणनखंडों की संख्या बताइए।\nA: 43\nB: 44\nC: 45\nD: 122\n---\nEN: Find the number of prime factors in (30)^5 × (24)^5.\nHI: गुणनफल (30)^5 × (24)^5 में अभाज्य गुणनखंडों की संख्या ज्ञात कीजिए।\nA: 10\nB: 30\nC: 35\nD: 45`
//                     )
//                   }
//                   className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700"
//                 >
//                   <Sparkles className="w-3.5 h-3.5 text-orange-500" />
//                   <span>Insert Sample Format</span>
//                 </button>
//               </div>
//               <div>
//                 <div className="flex justify-between text-xs mb-1">
//                   <span className="font-semibold text-slate-700">Paste Bilingual Questions (Text or JSON)</span>
//                   <span className="text-slate-500 font-semibold">{parsedBulkCount} detected</span>
//                 </div>
//                 <textarea
//                   rows={14}
//                   value={bulkText}
//                   onChange={(e) => setBulkText(e.target.value)}
//                   placeholder="EN: Question...&#10;HI: प्रश्न...&#10;A: ...&#10;B: ...&#10;C: ...&#10;D: ...&#10;---"
//                   className="w-full p-2.5 text-xs font-mono border border-slate-300 rounded-lg"
//                 />
//               </div>
//               <div className="grid grid-cols-2 gap-2">
//                 <button
//                   type="button"
//                   onClick={() => {
//                     const parsed = parseBulkSlides(bulkText);
//                     if (!parsed.length) return showToast("No valid questions detected.");
//                     setSlides((prev) => [...prev, ...parsed]);
//                     setActiveTab("slides");
//                     showToast(`Appended ${parsed.length} slides.`);
//                   }}
//                   className="py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold"
//                 >
//                   + Append Slides
//                 </button>
//                 <button
//                   type="button"
//                   onClick={() => {
//                     const parsed = parseBulkSlides(bulkText);
//                     if (!parsed.length) return showToast("No valid questions detected.");
//                     setSlides(parsed);
//                     setExpandedId(parsed[0].id);
//                     setActiveTab("slides");
//                     showToast(`Replaced with ${parsed.length} slides.`);
//                   }}
//                   className="py-2 rounded-lg bg-orange-500 hover:bg-orange-600 text-white text-xs font-semibold"
//                 >
//                   Replace All
//                 </button>
//               </div>
//             </div>
//           )}
//         </aside>

//         {/* Right Live 16:9 Slide Preview */}
//         <main
//           className={`print-container flex-1 flex-col min-w-0 bg-slate-200/80 h-full ${
//             mobileView === "preview" ? "flex" : "hidden lg:flex"
//           }`}
//         >
//           <div className="no-print bg-white/90 border-b border-slate-200 px-4 py-2 flex items-center justify-between gap-2 shrink-0">
//             <div className="flex items-center gap-2 text-xs text-slate-600">
//               <Presentation className="w-3.5 h-3.5 text-orange-500" />
//               <span className="font-semibold text-slate-800">
//                 Live 16:9 Teaching Slides Preview
//               </span>
//             </div>
//             <div className="flex items-center gap-1.5">
//               <button
//                 type="button"
//                 onClick={() => setZoom((z) => Math.max(0.24, z - 0.08))}
//                 className="p-1 rounded hover:bg-slate-100 text-slate-600"
//               >
//                 <ZoomOut className="w-4 h-4" />
//               </button>
//               <span className="text-xs font-semibold w-10 text-center">
//                 {Math.round(zoom * 100)}%
//               </span>
//               <button
//                 type="button"
//                 onClick={() => setZoom((z) => Math.min(1.0, z + 0.08))}
//                 className="p-1 rounded hover:bg-slate-100 text-slate-600"
//               >
//                 <ZoomIn className="w-4 h-4" />
//               </button>
//               <button
//                 type="button"
//                 onClick={fitZoom}
//                 className="ml-1 px-2 py-0.5 text-[11px] font-semibold rounded bg-slate-100 hover:bg-slate-200 text-slate-700"
//               >
//                 Fit
//               </button>
//             </div>
//           </div>

//           <div
//             ref={previewScrollRef}
//             className="print-container flex-1 overflow-auto p-3 sm:p-6 flex flex-col items-center gap-5"
//           >
//             {slides.map((s, idx) => {
//               const qNum = slideNumbers[idx];
//               return (
//                 <div
//                   key={s.id}
//                   className="slide-scale-wrap shrink-0"
//                   style={{
//                     width: `${Math.round(SLIDE_W * zoom)}px`,
//                     height: `${Math.round(SLIDE_H * zoom)}px`,
//                   }}
//                 >
//                   <section
//                     className="slide-page"
//                     style={{
//                       transform: `scale(${zoom})`,
//                       transformOrigin: "top left",
//                     }}
//                   >
//                     <header className="slide-header">
//                       <div className="flex items-center gap-3 min-w-0">
//                         <div className="w-9 h-9 rounded bg-black border border-orange-500/40 p-0.5 flex items-center justify-center shrink-0 overflow-hidden">
//                           <img
//                             src={meta.headerLogo}
//                             alt="Logo"
//                             className="w-full h-full object-contain"
//                           />
//                         </div>
//                         <div className="text-[16px] font-bold truncate">
//                           <span className="text-[#f97316]">{meta.brand}</span>
//                           <span className="text-slate-400 mx-2.5">|</span>
//                           <span className="text-white">{meta.headerTitle}</span>
//                         </div>
//                       </div>

//                       <div className="flex items-center gap-4 shrink-0 text-[13px] font-medium text-slate-200">
//                         {meta.ytHandle && (
//                           <span className="inline-flex items-center gap-1.5">
//                             <YouTubeBadgeIcon size={15} />
//                             <span>{meta.ytHandle}</span>
//                           </span>
//                         )}
//                         {meta.tgHandle && (
//                           <span className="inline-flex items-center gap-1.5">
//                             <TelegramBadgeIcon size={15} />
//                             <span>{meta.tgHandle}</span>
//                           </span>
//                         )}
//                       </div>
//                     </header>

//                     <div className="slide-card">
//                       {s.type === "question" && (
//                         <>
//                           <div className="slide-q-en">
//                             Que {qNum}: {renderMathText(s.en)}
//                           </div>
//                           {s.hi && (
//                             <div className="slide-q-hi">
//                               प्रश्न: {renderMathText(s.hi)}
//                             </div>
//                           )}
//                           <div className="slide-options-grid">
//                             {(["A", "B", "C", "D"] as const).map((letter) => (
//                               <div key={letter} className="slide-option-pill font-hindi">
//                                 ({letter}) {renderMathText(s.options[letter])}
//                               </div>
//                             ))}
//                           </div>
//                         </>
//                       )}

//                       <div
//                         className="slide-workspace"
//                         style={
//                           s.type === "blank" ? { marginTop: 0, border: "none" } : undefined
//                         }
//                       >
//                         {meta.showWatermark && (
//                           <div className="slide-wm-box">
//                             <img
//                               src={meta.watermarkLogo}
//                               alt=""
//                               style={{
//                                 width: "80%",
//                                 height: "80%",
//                                 objectFit: "contain",
//                                 opacity: meta.watermarkOpacity / 100,
//                               }}
//                             />
//                           </div>
//                         )}
//                       </div>
//                     </div>

//                     <footer className="slide-footer">
//                       {meta.ytUrl && (
//                         <span className="inline-flex items-center gap-1.5">
//                           <YouTubeBadgeIcon size={14} />
//                           <strong>YouTube:</strong>
//                           <span className="text-[#ea580c] font-semibold">{meta.ytUrl}</span>
//                         </span>
//                       )}
//                       {meta.ytUrl && meta.tgUrl && <span className="text-slate-400">|</span>}
//                       {meta.tgUrl && (
//                         <span className="inline-flex items-center gap-1.5">
//                           <TelegramBadgeIcon size={14} />
//                           <strong>Telegram:</strong>
//                           <span className="text-[#ea580c] font-semibold">{meta.tgUrl}</span>
//                         </span>
//                       )}
//                     </footer>
//                   </section>
//                 </div>
//               );
//             })}
//           </div>
//         </main>
//       </div>

//       {toast && (
//         <div className="no-print fixed bottom-5 right-5 z-50 bg-slate-900 text-white text-xs font-medium px-4 py-2.5 rounded-lg shadow-lg border border-slate-700 flex items-center gap-2">
//           <span className="w-2 h-2 rounded-full bg-orange-500" />
//           <span>{toast}</span>
//         </div>
//       )}
//     </div>
//   );
// }

"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import TopNav from "@/components/TopNav";
import { exportClassNotesPptx, SlideItem, SlideMeta } from "@/lib/exportClassNotesPptx";
import {
  Printer, Download, Upload, Plus, Trash2, ChevronUp, ChevronDown,
  ListOrdered, SlidersHorizontal, FileSpreadsheet, ZoomIn, ZoomOut,
  Presentation, Sparkles, ImagePlus, Square,
} from "lucide-react";

const DEFAULT_HEADER_LOGO = "/images/uep-logo-header.png";
const DEFAULT_WM_LOGO = "/images/uep-logo-watermark.png";
const STORAGE_KEY = "uep_nextjs_class_notes_slides_v1";
const SLIDE_W = 1280;
const SLIDE_H = 720;

const DEMO_SLIDES: SlideItem[] = [
  {
    id: "s1",
    type: "question",
    en: "In the product of all the prime numbers less than 100, how many zeroes exist at the end?",
    hi: "100 से छोटी सभी अभाज्य संख्याओं के गुणनफल के अंत में कितने शून्य होते हैं?",
    exam: "SSC CGL 14 Aug 2023 (Shift 1)",
    options: { A: "1", B: "2", C: "5", D: "Can't be determined / निर्धारित नहीं किया जा सकता" },
  },
  {
    id: "s2",
    type: "question",
    en: "Find the number of zeroes at the end of 50! ?",
    hi: "50! के अंत में शून्यों की संख्या ज्ञात कीजिए।",
    exam: "UPSI 12 Nov 2021 (Shift 2)",
    options: { A: "13", B: "11", C: "5", D: "12" },
  },
  {
    id: "s3",
    type: "question",
    en: "Find the number of zeroes at the end of the product of 2^222 × 5^555 ?",
    hi: "2^222 × 5^555 के गुणनफल के अंत में शून्यों की संख्या ज्ञात कीजिए?",
    exam: "",
    options: { A: "222", B: "555", C: "777", D: "333" },
  },
  {
    id: "s4",
    type: "question",
    en: "Find the total number of factors of 540?",
    hi: "540 के सभी गुणनखंडों की संख्या बताइए।",
    exam: "SSC CHSL 2022 (Tier 1)",
    options: { A: "54", B: "24", C: "30", D: "48" },
  },
];

const DEFAULT_META: SlideMeta = {
  brand: "UnifiedExamPrep",
  headerTitle: "Maths: Number System – Lecture 03 (Factors & Trailing Zeros)",
  ytHandle: "@UnifiedExamPrep",
  tgHandle: "t.me/UnifiedExamPrep",
  ytUrl: "https://www.youtube.com/@UnifiedExamPrep",
  tgUrl: "https://t.me/UnifiedExamPrep",
  headerLogo: DEFAULT_HEADER_LOGO,
  watermarkLogo: DEFAULT_WM_LOGO,
  isCustomLogo: false,
  showWatermark: true,
  watermarkOpacity: 14,
  startNumber: 1,
};

function uid() {
  return "s_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 6);
}

function renderMathText(text: string): React.ReactNode {
  if (!text || !text.includes("^")) return text;
  const parts = text.split(/(\^\{[^}]+\}|\^[A-Za-z0-9!+\-]+)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("^{") && part.endsWith("}")) return <sup key={idx}>{part.slice(2, -1)}</sup>;
    if (part.startsWith("^") && part.length > 1) return <sup key={idx}>{part.slice(1)}</sup>;
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function parseBulkSlides(raw: string): SlideItem[] {
  const trimmed = (raw || "").trim();
  if (!trimmed) return [];

  if (trimmed.startsWith("[") || trimmed.startsWith("{")) {
    try {
      const parsed = JSON.parse(trimmed);
      const arr = Array.isArray(parsed)
        ? parsed
        : Array.isArray(parsed.slides)
        ? parsed.slides
        : Array.isArray(parsed.questions)
        ? parsed.questions
        : [];
      return arr
        .map((item: Record<string, unknown>) => {
          const opts = (item.options as Record<string, string>) || {};
          return {
            id: uid(),
            type: item.type === "blank" ? "blank" : "question",
            en: String(item.en || item.english || "").trim(),
            hi: String(item.hi || item.hindi || "").trim(),
            exam: String(item.exam || item.pyq || item.shift || "").trim(),
            options: {
              A: String(opts.A || opts.a || item.A || item.a || "").trim(),
              B: String(opts.B || opts.b || item.B || item.b || "").trim(),
              C: String(opts.C || opts.c || item.C || item.c || "").trim(),
              D: String(opts.D || opts.d || item.D || item.d || "").trim(),
            },
          } as SlideItem;
        })
        .filter((s: SlideItem) => s.type === "blank" || s.en || s.hi);
    } catch {
      // fall through
    }
  }

  const blocks = trimmed.split(/\n\s*---+\s*\n|\n{2,}(?=(?:EN|Q\d*|Que\s*\d*|HI)\s*[:.])/i);
  const result: SlideItem[] = [];

  for (const block of blocks) {
    const lines = block.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    if (!lines.length) continue;

    let en = "", hi = "", exam = "", A = "", B = "", C = "", D = "";
    let currentKey: string | null = null;

    for (const line of lines) {
      let m: RegExpMatchArray | null;
      if ((m = line.match(/^(?:EN|English|Que\s*\d*|Q\d*)\s*[:.]\s*(.*)$/i))) {
        currentKey = "en";
        en = (en ? en + " " : "") + m[1].trim();
      } else if ((m = line.match(/^(?:HI|Hindi|प्रश्न)\s*[:.]\s*(.*)$/i))) {
        currentKey = "hi";
        hi = (hi ? hi + " " : "") + m[1].trim();
      } else if ((m = line.match(/^(?:EXAM|PYQ|SHIFT)\s*[:.]\s*(.*)$/i))) {
        currentKey = null;
        exam = m[1].trim();
      } else if ((m = line.match(/^(?:\(a\)|a)\s*[:.)]\s*(.*)$/i))) {
        currentKey = "A"; A = m[1].trim();
      } else if ((m = line.match(/^(?:\(b\)|b)\s*[:.)]\s*(.*)$/i))) {
        currentKey = "B"; B = m[1].trim();
      } else if ((m = line.match(/^(?:\(c\)|c)\s*[:.)]\s*(.*)$/i))) {
        currentKey = "C"; C = m[1].trim();
      } else if ((m = line.match(/^(?:\(d\)|d)\s*[:.)]\s*(.*)$/i))) {
        currentKey = "D"; D = m[1].trim();
      } else if (/^(?:ANS|Answer|उत्तर)\s*[:.]/i.test(line)) {
        currentKey = null;
      } else if (currentKey === "en") {
        en += " " + line;
      } else if (currentKey === "hi") {
        hi += " " + line;
      }
    }

    if (en || hi) {
      result.push({
        id: uid(),
        type: "question",
        en: en.trim(),
        hi: hi.trim(),
        exam: exam.trim(),
        options: { A, B, C, D },
      });
    }
  }
  return result;
}

function YouTubeBadgeIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className="shrink-0">
      <rect x="2" y="5" width="20" height="14" rx="4" fill="#f97316" />
      <path d="M10 9.2L15.5 12L10 14.8V9.2Z" fill="#0f172a" />
    </svg>
  );
}

function TelegramBadgeIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className="shrink-0">
      <circle cx="12" cy="12" r="10" fill="#f97316" />
      <path d="M16.8 7.8L6.6 11.7L9.8 12.9L14.7 9.6L11.1 13.4L11 16.4L12.8 14.7L15.3 16.5L16.8 7.8Z" fill="#0f172a" />
    </svg>
  );
}

export default function ClassNotesSlidesPage() {
  const [meta, setMeta] = useState<SlideMeta>(DEFAULT_META);
  const [slides, setSlides] = useState<SlideItem[]>(DEMO_SLIDES);
  const [expandedId, setExpandedId] = useState<string | null>("s1");
  const [activeTab, setActiveTab] = useState<"slides" | "details" | "bulk">("slides");
  const [mobileView, setMobileView] = useState<"editor" | "preview">("editor");
  const [bulkText, setBulkText] = useState("");
  const [zoom, setZoom] = useState(0.55);
  const [exportingPptx, setExportingPptx] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const previewScrollRef = useRef<HTMLDivElement | null>(null);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  }, []);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.meta) {
          setMeta((prev) => ({
            ...prev,
            ...parsed.meta,
            headerLogo: parsed.meta.isCustomLogo ? parsed.meta.headerLogo : DEFAULT_HEADER_LOGO,
            watermarkLogo: parsed.meta.isCustomLogo ? parsed.meta.watermarkLogo : DEFAULT_WM_LOGO,
          }));
        }
        if (Array.isArray(parsed.slides)) {
          setSlides(parsed.slides);
          setExpandedId(parsed.slides[0]?.id ?? null);
        }
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ meta, slides }));
    } catch {
      // ignore
    }
  }, [meta, slides]);

  const fitZoom = useCallback(() => {
    const el = previewScrollRef.current;
    if (!el) return;
    const avail = el.clientWidth - 28;
    if (avail > 160) setZoom(Math.min(0.95, Math.max(0.24, avail / SLIDE_W)));
  }, []);

  useEffect(() => {
    fitZoom();
    window.addEventListener("resize", fitZoom);
    return () => window.removeEventListener("resize", fitZoom);
  }, [fitZoom, mobileView]);

  const handleDownloadPptx = async () => {
    if (slides.length === 0) return showToast("Add at least one slide first.");
    try {
      setExportingPptx(true);
      await exportClassNotesPptx(slides, meta);
      showToast("PPTX file downloaded!");
    } catch {
      showToast("Could not generate PPTX. Please try again.");
    } finally {
      setExportingPptx(false);
    }
  };

  let qCounter = meta.startNumber - 1;
  const slideNumbers = slides.map((s) => (s.type === "question" ? ++qCounter : null));
  const parsedBulkCount = parseBulkSlides(bulkText).length;

  return (
    <div className="print-root h-screen flex flex-col overflow-hidden">
      <style>{`
        @page { size: 338.67mm 190.5mm; margin: 0; }
        @media print { html, body { width: 338.67mm !important; } }
      `}</style>

      <TopNav
        subtitle={`${slides.length} Slide${slides.length === 1 ? "" : "s"} (16:9 Widescreen)`}
        rightSlot={
          <>
            <div className="flex lg:hidden bg-slate-800 rounded-lg p-0.5 border border-slate-700">
              <button type="button" onClick={() => setMobileView("editor")}
                className={`px-2.5 py-1 text-xs font-semibold rounded-md ${mobileView === "editor" ? "bg-orange-500 text-white" : "text-slate-300"}`}>
                Editor
              </button>
              <button type="button" onClick={() => setMobileView("preview")}
                className={`px-2.5 py-1 text-xs font-semibold rounded-md ${mobileView === "preview" ? "bg-orange-500 text-white" : "text-slate-300"}`}>
                Preview
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                const blob = new Blob([JSON.stringify({ meta, slides }, null, 2)], { type: "application/json" });
                const url = URL.createObjectURL(blob);
                const a = document.createElement("a");
                a.href = url;
                a.download = `${(meta.headerTitle || "class_notes_slides").replace(/[^a-z0-9_-]+/gi, "_")}.json`;
                a.click();
                URL.revokeObjectURL(url);
                showToast("Slides saved as JSON.");
              }}
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-medium text-slate-200 transition"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Save JSON</span>
            </button>

            <label className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-medium text-slate-200 cursor-pointer transition">
              <Upload className="w-3.5 h-3.5" />
              <span>Load</span>
              <input
                type="file"
                accept=".json"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  const reader = new FileReader();
                  reader.onload = () => {
                    try {
                      const data = JSON.parse(String(reader.result));
                      if (data.meta) setMeta((m) => ({ ...m, ...data.meta }));
                      if (Array.isArray(data.slides)) setSlides(data.slides);
                      showToast("Loaded JSON slides.");
                    } catch {
                      showToast("Invalid JSON file.");
                    }
                  };
                  reader.readAsText(file);
                  e.target.value = "";
                }}
              />
            </label>

            <button
              type="button"
              disabled={exportingPptx}
              onClick={handleDownloadPptx}
              className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white text-xs sm:text-sm font-semibold shadow-sm transition"
            >
              <Presentation className="w-4 h-4" />
              <span>{exportingPptx ? "Building..." : "Download PPTX"}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                showToast("Select 'Save as PDF' with Background graphics ON.");
                setTimeout(() => window.print(), 180);
              }}
              className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-1.5 rounded-lg bg-orange-500 hover:bg-orange-600 text-white text-xs sm:text-sm font-semibold shadow-sm transition"
            >
              <Printer className="w-4 h-4" />
              <span>Download PDF</span>
            </button>
          </>
        }
      />

      <div className="print-container flex-1 flex min-h-0 overflow-hidden">
        <aside className={`no-print w-full lg:w-[440px] xl:w-[470px] bg-white border-r border-slate-200 flex-col shrink-0 h-full ${mobileView === "editor" ? "flex" : "hidden lg:flex"}`}>
          <div className="grid grid-cols-3 border-b border-slate-200 bg-slate-50 p-1.5 gap-1 shrink-0">
            <button type="button" onClick={() => setActiveTab("slides")}
              className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-md text-xs font-semibold transition ${activeTab === "slides" ? "bg-white text-slate-900 shadow-sm border border-slate-200" : "text-slate-600 hover:text-slate-900"}`}>
              <ListOrdered className="w-3.5 h-3.5 text-orange-500" />
              <span>Slides ({slides.length})</span>
            </button>
            <button type="button" onClick={() => setActiveTab("details")}
              className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-md text-xs font-semibold transition ${activeTab === "details" ? "bg-white text-slate-900 shadow-sm border border-slate-200" : "text-slate-600 hover:text-slate-900"}`}>
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Header & Branding</span>
            </button>
            <button type="button" onClick={() => setActiveTab("bulk")}
              className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-md text-xs font-semibold transition ${activeTab === "bulk" ? "bg-white text-slate-900 shadow-sm border border-slate-200" : "text-slate-600 hover:text-slate-900"}`}>
              <FileSpreadsheet className="w-3.5 h-3.5" />
              <span>Bulk Import</span>
            </button>
          </div>

          {activeTab === "slides" && (
            <div className="flex-1 flex flex-col min-h-0">
              <div className="px-3 py-2.5 border-b border-slate-100 flex items-center justify-between gap-2 bg-white shrink-0">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      const ns: SlideItem = { id: uid(), type: "question", en: "", hi: "", exam: "", options: { A: "", B: "", C: "", D: "" } };
                      setSlides((prev) => [...prev, ns]);
                      setExpandedId(ns.id);
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition"
                  >
                    <Plus className="w-3.5 h-3.5 text-orange-400" />
                    <span>Add Question</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const nb: SlideItem = { id: uid(), type: "blank", en: "", hi: "", exam: "", options: { A: "", B: "", C: "", D: "" } };
                      setSlides((prev) => [...prev, nb]);
                      showToast("Added blank whiteboard slide.");
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition"
                  >
                    <Square className="w-3 h-3" />
                    <span>Blank Board</span>
                  </button>
                </div>
                <button type="button" onClick={() => { setSlides([]); setExpandedId(null); showToast("Cleared all slides."); }}
                  className="text-xs font-medium text-red-500 hover:text-red-700">
                  Clear All
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-3 space-y-2.5 bg-slate-50/70">
                {slides.map((s, idx) => {
                  const isOpen = expandedId === s.id;
                  const qNum = slideNumbers[idx];
                  return (
                    <div key={s.id} className={`bg-white rounded-xl border overflow-hidden transition ${isOpen ? "border-orange-400 ring-2 ring-orange-500/15" : "border-slate-200 hover:border-slate-300"}`}>
                      <div onClick={() => s.type === "question" && setExpandedId(isOpen ? null : s.id)}
                        className="px-3 py-2.5 flex items-center justify-between gap-2 cursor-pointer select-none">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className={`px-1.5 py-0.5 rounded font-bold text-xs shrink-0 ${s.type === "blank" ? "bg-slate-100 text-slate-600" : "bg-orange-50 text-orange-600"}`}>
                            {s.type === "blank" ? "Board" : `Que ${qNum}`}
                          </span>
                          <p className="text-xs font-medium text-slate-700 truncate">
                            {s.type === "blank" ? "Blank Pen-Tablet Whiteboard Slide" : s.en || s.hi || "(Empty question)"}
                          </p>
                        </div>

                        <div className="flex items-center gap-1 shrink-0">
                          {s.exam?.trim() && (
                            <span className="hidden sm:inline-block px-1.5 py-0.5 rounded bg-orange-50 border border-orange-200 text-orange-700 font-semibold text-[10px] max-w-[110px] truncate">
                              {s.exam}
                            </span>
                          )}
                          <button type="button" disabled={idx === 0}
                            onClick={(e) => {
                              e.stopPropagation();
                              setSlides((prev) => { const arr = [...prev]; [arr[idx - 1], arr[idx]] = [arr[idx], arr[idx - 1]]; return arr; });
                            }}
                            className="p-1 rounded hover:bg-slate-100 text-slate-400 disabled:opacity-30">
                            <ChevronUp className="w-3.5 h-3.5" />
                          </button>
                          <button type="button" disabled={idx === slides.length - 1}
                            onClick={(e) => {
                              e.stopPropagation();
                              setSlides((prev) => { const arr = [...prev]; [arr[idx + 1], arr[idx]] = [arr[idx], arr[idx + 1]]; return arr; });
                            }}
                            className="p-1 rounded hover:bg-slate-100 text-slate-400 disabled:opacity-30">
                            <ChevronDown className="w-3.5 h-3.5" />
                          </button>
                          <button type="button"
                            onClick={(e) => { e.stopPropagation(); setSlides((prev) => prev.filter((item) => item.id !== s.id)); }}
                            className="p-1 rounded hover:bg-red-50 text-slate-400 hover:text-red-600">
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {isOpen && s.type === "question" && (
                        <div className="px-3 pb-3 pt-1 border-t border-slate-100 space-y-2.5 bg-slate-50/50">
                          <div>
                            <label className="block text-[11px] font-semibold text-slate-600 mb-1">Exam / Shift Tag (Optional PYQ)</label>
                            <input
                              type="text"
                              value={s.exam || ""}
                              placeholder="e.g. SSC CGL 14 Aug 2023 (Shift 1)"
                              onChange={(e) => setSlides((prev) => prev.map((item) => item.id === s.id ? { ...item, exam: e.target.value } : item))}
                              className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500/40"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-semibold text-slate-600 mb-1">English Question (supports powers like 2^222)</label>
                            <textarea rows={2} value={s.en}
                              onChange={(e) => setSlides((prev) => prev.map((item) => item.id === s.id ? { ...item, en: e.target.value } : item))}
                              className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500/40" />
                          </div>
                          <div>
                            <label className="block text-[11px] font-semibold text-slate-600 mb-1">Hindi Question (प्रश्न)</label>
                            <textarea rows={2} value={s.hi}
                              onChange={(e) => setSlides((prev) => prev.map((item) => item.id === s.id ? { ...item, hi: e.target.value } : item))}
                              className="font-hindi w-full px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500/40" />
                          </div>
                          <div>
                            <label className="block text-[11px] font-semibold text-slate-600 mb-1">Options (A, B, C, D)</label>
                            <div className="grid grid-cols-2 gap-2">
                              {(["A", "B", "C", "D"] as const).map((letter) => (
                                <div key={letter} className="flex items-center gap-1">
                                  <span className="w-7 h-7 rounded-md bg-slate-100 border border-slate-300 text-xs font-bold text-slate-700 flex items-center justify-center shrink-0">({letter})</span>
                                  <input type="text" value={s.options[letter]}
                                    onChange={(e) => setSlides((prev) => prev.map((item) => item.id === s.id ? { ...item, options: { ...item.options, [letter]: e.target.value } } : item))}
                                    className="font-hindi w-full px-2 py-1 text-xs bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500/40" />
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === "details" && (
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              <div className="space-y-3">
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">Slide Header Bar</h2>
                <div className="grid grid-cols-3 gap-2">
                  <div className="col-span-2">
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Brand</label>
                    <input type="text" value={meta.brand} onChange={(e) => setMeta({ ...meta, brand: e.target.value })}
                      className="w-full px-2.5 py-1.5 text-sm border border-slate-300 rounded-lg" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Start Que #</label>
                    <input type="number" min={1} value={meta.startNumber}
                      onChange={(e) => setMeta({ ...meta, startNumber: Math.max(1, parseInt(e.target.value, 10) || 1) })}
                      className="w-full px-2.5 py-1.5 text-sm border border-slate-300 rounded-lg" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Lecture / Chapter & Topic Title</label>
                  <input type="text" value={meta.headerTitle} onChange={(e) => setMeta({ ...meta, headerTitle: e.target.value })}
                    className="w-full px-2.5 py-1.5 text-sm border border-slate-300 rounded-lg" />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Top YouTube Handle</label>
                    <input type="text" value={meta.ytHandle} onChange={(e) => setMeta({ ...meta, ytHandle: e.target.value })}
                      className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-lg" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Top Telegram Handle</label>
                    <input type="text" value={meta.tgHandle} onChange={(e) => setMeta({ ...meta, tgHandle: e.target.value })}
                      className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-lg" />
                  </div>
                </div>
              </div>

              <hr className="border-slate-200" />

              <div className="space-y-3">
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">Footer Links & Watermark</h2>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Footer YouTube URL</label>
                  <input type="text" value={meta.ytUrl} onChange={(e) => setMeta({ ...meta, ytUrl: e.target.value })}
                    className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-lg" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Footer Telegram URL</label>
                  <input type="text" value={meta.tgUrl} onChange={(e) => setMeta({ ...meta, tgUrl: e.target.value })}
                    className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-lg" />
                </div>
                <div className="flex items-center justify-between gap-2 pt-1">
                  <label className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                    <input type="checkbox" checked={meta.showWatermark} onChange={(e) => setMeta({ ...meta, showWatermark: e.target.checked })} />
                    <span>Workspace Watermark</span>
                  </label>
                  <div className="flex items-center gap-2">
                    <input type="range" min={5} max={30} value={meta.watermarkOpacity}
                      onChange={(e) => setMeta({ ...meta, watermarkOpacity: parseInt(e.target.value, 10) })}
                      className="w-24 accent-orange-500" />
                    <span className="text-xs font-semibold w-7 text-right">{meta.watermarkOpacity}%</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                  <div className="w-11 h-11 rounded bg-black p-1 flex items-center justify-center shrink-0 overflow-hidden">
                    <img src={meta.headerLogo} alt="Logo" className="w-full h-full object-contain" />
                  </div>
                  <div className="flex items-center gap-2">
                    <label className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-white border border-slate-300 hover:bg-slate-100 text-[11px] font-semibold text-slate-700 cursor-pointer">
                      <ImagePlus className="w-3 h-3" />
                      <span>Change Logo</span>
                      <input type="file" accept="image/*" className="hidden" onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        const reader = new FileReader();
                        reader.onload = () => {
                          const url = String(reader.result);
                          setMeta({ ...meta, headerLogo: url, watermarkLogo: url, isCustomLogo: true });
                        };
                        reader.readAsDataURL(file);
                      }} />
                    </label>
                    <button type="button"
                      onClick={() => setMeta({ ...meta, headerLogo: DEFAULT_HEADER_LOGO, watermarkLogo: DEFAULT_WM_LOGO, isCustomLogo: false })}
                      className="text-[11px] font-medium text-orange-600">
                      Reset
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "bulk" && (
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              <div className="flex flex-wrap gap-2">
                <button type="button"
                  onClick={() => setBulkText(`EN: Find the total number of factors of 3600?\nHI: 3600 के सभी गुणनखंडों की संख्या बताइए।\nEXAM: SSC CGL 14 Aug 2023 (Shift 1)\nA: 43\nB: 44\nC: 45\nD: 122\n---\nEN: Find the number of prime factors in (30)^5 × (24)^5.\nHI: गुणनफल (30)^5 × (24)^5 में अभाज्य गुणनखंडों की संख्या ज्ञात कीजिए।\nA: 10\nB: 30\nC: 35\nD: 45`)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700">
                  <Sparkles className="w-3.5 h-3.5 text-orange-500" />
                  <span>Insert Sample Format</span>
                </button>
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-semibold text-slate-700">Paste Bilingual Questions (Text or JSON)</span>
                  <span className="text-slate-500 font-semibold">{parsedBulkCount} detected</span>
                </div>
                <textarea rows={14} value={bulkText} onChange={(e) => setBulkText(e.target.value)}
                  placeholder={"EN: Question...\nHI: प्रश्न...\nEXAM: SSC CGL 14 Aug 2023 (Shift 1)  (optional)\nA: ...\nB: ...\nC: ...\nD: ...\n---"}
                  className="w-full p-2.5 text-xs font-mono border border-slate-300 rounded-lg" />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button type="button" onClick={() => {
                  const parsed = parseBulkSlides(bulkText);
                  if (!parsed.length) return showToast("No valid questions detected.");
                  setSlides((prev) => [...prev, ...parsed]);
                  setActiveTab("slides");
                  showToast(`Appended ${parsed.length} slides.`);
                }} className="py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold">
                  + Append Slides
                </button>
                <button type="button" onClick={() => {
                  const parsed = parseBulkSlides(bulkText);
                  if (!parsed.length) return showToast("No valid questions detected.");
                  setSlides(parsed);
                  setExpandedId(parsed[0].id);
                  setActiveTab("slides");
                  showToast(`Replaced with ${parsed.length} slides.`);
                }} className="py-2 rounded-lg bg-orange-500 hover:bg-orange-600 text-white text-xs font-semibold">
                  Replace All
                </button>
              </div>
            </div>
          )}
        </aside>

        <main className={`print-container flex-1 flex-col min-w-0 bg-slate-200/80 h-full ${mobileView === "preview" ? "flex" : "hidden lg:flex"}`}>
          <div className="no-print bg-white/90 border-b border-slate-200 px-4 py-2 flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2 text-xs text-slate-600">
              <Presentation className="w-3.5 h-3.5 text-orange-500" />
              <span className="font-semibold text-slate-800">Live 16:9 Teaching Slides Preview</span>
            </div>
            <div className="flex items-center gap-1.5">
              <button type="button" onClick={() => setZoom((z) => Math.max(0.24, z - 0.08))} className="p-1 rounded hover:bg-slate-100 text-slate-600">
                <ZoomOut className="w-4 h-4" />
              </button>
              <span className="text-xs font-semibold w-10 text-center">{Math.round(zoom * 100)}%</span>
              <button type="button" onClick={() => setZoom((z) => Math.min(1.0, z + 0.08))} className="p-1 rounded hover:bg-slate-100 text-slate-600">
                <ZoomIn className="w-4 h-4" />
              </button>
              <button type="button" onClick={fitZoom} className="ml-1 px-2 py-0.5 text-[11px] font-semibold rounded bg-slate-100 hover:bg-slate-200 text-slate-700">
                Fit
              </button>
            </div>
          </div>

          <div ref={previewScrollRef} className="print-container flex-1 overflow-auto p-3 sm:p-6 flex flex-col items-center gap-5">
            {slides.map((s, idx) => {
              const qNum = slideNumbers[idx];
              return (
                <div key={s.id} className="slide-scale-wrap shrink-0"
                  style={{ width: `${Math.round(SLIDE_W * zoom)}px`, height: `${Math.round(SLIDE_H * zoom)}px` }}>
                  <section className="slide-page" style={{ transform: `scale(${zoom})`, transformOrigin: "top left" }}>
                    <header className="slide-header">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-9 h-9 rounded bg-black border border-orange-500/40 p-0.5 flex items-center justify-center shrink-0 overflow-hidden">
                          <img src={meta.headerLogo} alt="Logo" className="w-full h-full object-contain" />
                        </div>
                        <div className="text-[16px] font-bold truncate">
                          <span className="text-[#f97316]">{meta.brand}</span>
                          <span className="text-slate-400 mx-2.5">|</span>
                          <span className="text-white">{meta.headerTitle}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 shrink-0 text-[13px] font-medium text-slate-200">
                        {meta.ytHandle && (
                          <span className="inline-flex items-center gap-1.5">
                            <YouTubeBadgeIcon size={15} /><span>{meta.ytHandle}</span>
                          </span>
                        )}
                        {meta.tgHandle && (
                          <span className="inline-flex items-center gap-1.5">
                            <TelegramBadgeIcon size={15} /><span>{meta.tgHandle}</span>
                          </span>
                        )}
                      </div>
                    </header>

                    <div className="slide-card">
                      {s.type === "question" && (
                        <>
                          <div className="flex items-start justify-between gap-4 shrink-0">
                            <div className="slide-q-en flex-1 min-w-0">
                              Que {qNum}: {renderMathText(s.en)}
                            </div>
                            {s.exam?.trim() && (
                              <span className="shrink-0 px-2.5 py-0.5 rounded bg-orange-50 border border-orange-300 text-[#c2410c] text-[12px] font-bold whitespace-nowrap mt-0.5">
                                {s.exam.trim()}
                              </span>
                            )}
                          </div>
                          {s.hi && <div className="slide-q-hi">प्रश्न: {renderMathText(s.hi)}</div>}
                          <div className="slide-options-grid">
                            {(["A", "B", "C", "D"] as const).map((letter) => (
                              <div key={letter} className="slide-option-pill font-hindi">
                                ({letter}) {renderMathText(s.options[letter])}
                              </div>
                            ))}
                          </div>
                        </>
                      )}

                      <div className="slide-workspace" style={s.type === "blank" ? { marginTop: 0, border: "none" } : undefined}>
                        {meta.showWatermark && (
                          <div className="slide-wm-box">
                            <img src={meta.watermarkLogo} alt="" style={{ width: "80%", height: "80%", objectFit: "contain", opacity: meta.watermarkOpacity / 100 }} />
                          </div>
                        )}
                      </div>
                    </div>

                    <footer className="slide-footer">
                      {meta.ytUrl && (
                        <span className="inline-flex items-center gap-1.5">
                          <YouTubeBadgeIcon size={14} /><strong>YouTube:</strong>
                          <span className="text-[#ea580c] font-semibold">{meta.ytUrl}</span>
                        </span>
                      )}
                      {meta.ytUrl && meta.tgUrl && <span className="text-slate-400">|</span>}
                      {meta.tgUrl && (
                        <span className="inline-flex items-center gap-1.5">
                          <TelegramBadgeIcon size={14} /><strong>Telegram:</strong>
                          <span className="text-[#ea580c] font-semibold">{meta.tgUrl}</span>
                        </span>
                      )}
                    </footer>
                  </section>
                </div>
              );
            })}
          </div>
        </main>
      </div>

      {toast && (
        <div className="no-print fixed bottom-5 right-5 z-50 bg-slate-900 text-white text-xs font-medium px-4 py-2.5 rounded-lg shadow-lg border border-slate-700 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-orange-500" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
