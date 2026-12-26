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
//   FileText,
//   Sparkles,
//   ImagePlus,
// } from "lucide-react";

// interface Question {
//   id: string;
//   en: string;
//   hi: string;
//   options: { a: string; b: string; c: string; d: string };
//   ans: "a" | "b" | "c" | "d";
// }

// interface SheetMeta {
//   brand: string;
//   chapter: string;
//   topic: string;
//   classNo: string;
//   footerText: string;
//   youtube: string;
//   telegram: string;
//   instagram: string;
//   headerLogo: string;
//   watermarkLogo: string;
//   isCustomLogo: boolean;
//   headerMode: "compact-after-p1" | "full-every" | "p1-only";
//   showWatermark: boolean;
//   watermarkOpacity: number;
//   langOrder: "en-hi" | "hi-en";
//   qpp: string;
//   showAnswerKey: boolean;
//   showSocial: boolean;
// }

// interface PageBucket {
//   questions: { q: Question; idx: number }[];
//   hasEnding: boolean;
// }

// const DEFAULT_HEADER_LOGO = "/images/uep-logo-header.png";
// const DEFAULT_WM_LOGO = "/images/uep-logo-watermark.png";
// const STORAGE_KEY = "uep_nextjs_practice_sheet_v1";

// const DEMO_QUESTIONS: Question[] = [
//   {
//     id: "q1",
//     en: "There are 20 animals in a room, some are cats and some are dogs. Each cat takes 5 biscuits and each dog takes 6 biscuits. If 112 biscuits are eaten by 20 animals, find the number of cats and dogs respectively.",
//     hi: "एक कमरे में 20 जानवर हैं, जिनमें से कुछ बिल्लियाँ और कुछ कुत्ते हैं। प्रत्येक बिल्ली 5 बिस्कुट और प्रत्येक कुत्ता 6 बिस्कुट खाता है। यदि 20 जानवरों द्वारा कुल 112 बिस्कुट खाए जाते हैं, तो क्रमशः बिल्लियों और कुत्तों की संख्या ज्ञात कीजिए।",
//     options: { a: "8, 12", b: "12, 8", c: "10, 10", d: "14, 6" },
//     ans: "a",
//   },
//   {
//     id: "q2",
//     en: "In a zoo, there are rabbits and pigeons. If the heads are counted there are 300 and if legs are counted there are 750. How many pigeons are there?",
//     hi: "एक चिड़ियाघर में खरगोश और कबूतर हैं। यदि सिरों की गिनती की जाए तो 300 हैं और यदि पैरों की गिनती की जाए तो 750 हैं। वहाँ कितने कबूतर हैं?",
//     options: { a: "130", b: "180", c: "150", d: "225" },
//     ans: "d",
//   },
//   {
//     id: "q3",
//     en: "The population of a town at present is 8000. If males are increased by 6% and females are increased by 10%, the population will become 8600 after 1 year. Find the number of males and females at present.",
//     hi: "एक कस्बे की वर्तमान जनसंख्या 8000 है। यदि पुरुषों की संख्या में 6% और महिलाओं की संख्या में 10% की वृद्धि की जाए, तो 1 वर्ष बाद जनसंख्या 8600 हो जाएगी। वर्तमान में पुरुषों और महिलाओं की संख्या ज्ञात कीजिए।",
//     options: { a: "5000, 3000", b: "3000, 5000", c: "4500, 3500", d: "5500, 2500" },
//     ans: "a",
//   },
//   {
//     id: "q4",
//     en: "The population of a village was 5000. If the males and females are increased by 10% and 15%, then population will become 5600 after 1 year. Find the number of males at present.",
//     hi: "एक गाँव की जनसंख्या 5000 थी। यदि पुरुषों और महिलाओं में क्रमशः 10% और 15% की वृद्धि की जाए, तो 1 वर्ष बाद जनसंख्या 5600 हो जाएगी। वर्तमान में पुरुषों की संख्या ज्ञात कीजिए।",
//     options: { a: "3000", b: "3500", c: "3200", d: "2000" },
//     ans: "a",
//   },
//   {
//     id: "q5",
//     en: "A sum of Rs. 4,000 was divided into two parts such that when the first part was invested at 3% p.a. simple interest and the second part at 5% p.a. simple interest, the total annual interest was Rs. 144. How much amount was invested at 3% p.a.?",
//     hi: "4,000 रुपये की राशि को दो भागों में इस प्रकार बाँटा गया कि पहले भाग को 3% वार्षिक साधारण ब्याज पर और दूसरे भाग को 5% वार्षिक साधारण ब्याज पर निवेश करने पर कुल वार्षिक ब्याज 144 रुपये प्राप्त हुआ। 3% वार्षिक दर पर कितनी राशि निवेश की गई थी?",
//     options: { a: "Rs. 1,400", b: "Rs. 1,200", c: "Rs. 2,800", d: "Rs. 2,100" },
//     ans: "c",
//   },
//   {
//     id: "q6",
//     en: "A money lender lent Rs. 30,000 in two parts, one at 8% and the other at 9%. If the total annual simple interest on the amount is Rs. 2,650, what is the amount lent at the rate of 8%?",
//     hi: "एक साहूकार ने 30,000 रुपये को दो भागों में उधार दिया, एक 8% पर और दूसरा 9% पर। यदि कुल वार्षिक साधारण ब्याज 2,650 रुपये है, तो 8% की दर पर उधार दी गई राशि क्या है?",
//     options: { a: "Rs. 6,000", b: "Rs. 5,000", c: "Rs. 25,000", d: "Rs. 5,500" },
//     ans: "b",
//   },
//   {
//     id: "q7",
//     en: "A person invested Rs. 25,000 in two parts: first part at 10% p.a. simple interest and the rest at 12% p.a. simple interest. At the end of 2 years, total interest received was Rs. 5,640. The difference between the two parts is:",
//     hi: "एक व्यक्ति ने 25,000 रुपये को दो भागों में निवेश किया: पहला भाग 10% वार्षिक साधारण ब्याज पर और शेष 12% वार्षिक साधारण ब्याज पर। 2 वर्षों के अंत में कुल 5,640 रुपये ब्याज प्राप्त हुआ। दोनों भागों के बीच का अंतर क्या है?",
//     options: { a: "Rs. 10,000", b: "Rs. 7,000", c: "Rs. 8,000", d: "Rs. 9,000" },
//     ans: "b",
//   },
// ];

// const DEFAULT_META: SheetMeta = {
//   brand: "UnifiedExamPrep",
//   chapter: "Practice Sheet – 01",
//   topic: "Quantitative Aptitude / Mixture & Alligation",
//   classNo: "CLASS 01",
//   footerText: "UnifiedExamPrep (UEP) • Free Banking & Govt Exams Coaching",
//   youtube: "@UnifiedExamPrep",
//   telegram: "t.me/UnifiedExamPrep",
//   instagram: "@UnifiedExamPrep",
//   headerLogo: DEFAULT_HEADER_LOGO,
//   watermarkLogo: DEFAULT_WM_LOGO,
//   isCustomLogo: false,
//   headerMode: "compact-after-p1",
//   showWatermark: true,
//   watermarkOpacity: 9,
//   langOrder: "en-hi",
//   qpp: "auto",
//   showAnswerKey: true,
//   showSocial: true,
// };

// function uid() {
//   return "q_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 6);
// }

// function parseBulkText(raw: string): Question[] {
//   const trimmed = (raw || "").trim();
//   if (!trimmed) return [];

//   if (trimmed.startsWith("[") || trimmed.startsWith("{")) {
//     try {
//       const parsed = JSON.parse(trimmed);
//       const arr = Array.isArray(parsed)
//         ? parsed
//         : Array.isArray(parsed.questions)
//         ? parsed.questions
//         : [];
//       return arr
//         .map((item: Record<string, unknown>) => {
//           const opts = (item.options as Record<string, string>) || {};
//           const ansRaw = String(item.ans || item.answer || "a")
//             .toLowerCase()
//             .replace(/[^a-d]/g, "");
//           return {
//             id: uid(),
//             en: String(item.en || item.english || "").trim(),
//             hi: String(item.hi || item.hindi || "").trim(),
//             options: {
//               a: String(opts.a || item.a || "").trim(),
//               b: String(opts.b || item.b || "").trim(),
//               c: String(opts.c || item.c || "").trim(),
//               d: String(opts.d || item.d || "").trim(),
//             },
//             ans: (["a", "b", "c", "d"].includes(ansRaw) ? ansRaw : "a") as "a" | "b" | "c" | "d",
//           };
//         })
//         .filter((q: Question) => q.en || q.hi);
//     } catch {
//       // fall through
//     }
//   }

//   const blocks = trimmed.split(/\n\s*---+\s*\n|\n{2,}(?=(?:EN|Q\d*|HI)\s*[:.])/i);
//   const result: Question[] = [];

//   for (const block of blocks) {
//     const lines = block.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
//     if (!lines.length) continue;

//     let en = "", hi = "", a = "", b = "", c = "", d = "";
//     let ans: "a" | "b" | "c" | "d" = "a";
//     let currentKey: string | null = null;

//     for (const line of lines) {
//       let m: RegExpMatchArray | null;
//       if ((m = line.match(/^(?:EN|English|Q\d*)\s*[:.]\s*(.*)$/i))) {
//         currentKey = "en";
//         en = (en ? en + " " : "") + m[1].trim();
//       } else if ((m = line.match(/^(?:HI|Hindi|हिंदी)\s*[:.]\s*(.*)$/i))) {
//         currentKey = "hi";
//         hi = (hi ? hi + " " : "") + m[1].trim();
//       } else if ((m = line.match(/^(?:\(a\)|a)\s*[:.)]\s*(.*)$/i))) {
//         currentKey = "a";
//         a = m[1].trim();
//       } else if ((m = line.match(/^(?:\(b\)|b)\s*[:.)]\s*(.*)$/i))) {
//         currentKey = "b";
//         b = m[1].trim();
//       } else if ((m = line.match(/^(?:\(c\)|c)\s*[:.)]\s*(.*)$/i))) {
//         currentKey = "c";
//         c = m[1].trim();
//       } else if ((m = line.match(/^(?:\(d\)|d)\s*[:.)]\s*(.*)$/i))) {
//         currentKey = "d";
//         d = m[1].trim();
//       } else if ((m = line.match(/^(?:ANS|Answer|उत्तर)\s*[:.]\s*\(?([a-d])\)?/i))) {
//         currentKey = null;
//         ans = m[1].toLowerCase() as "a" | "b" | "c" | "d";
//       } else if (currentKey === "en") {
//         en += " " + line;
//       } else if (currentKey === "hi") {
//         hi += " " + line;
//       }
//     }

//     if (en || hi) {
//       result.push({ id: uid(), en: en.trim(), hi: hi.trim(), options: { a, b, c, d }, ans });
//     }
//   }
//   return result;
// }

// export default function PracticeSheetPage() {
//   const [meta, setMeta] = useState<SheetMeta>(DEFAULT_META);
//   const [questions, setQuestions] = useState<Question[]>(DEMO_QUESTIONS);
//   const [expandedId, setExpandedId] = useState<string | null>("q1");
//   const [activeTab, setActiveTab] = useState<"questions" | "details" | "bulk">("questions");
//   const [mobileView, setMobileView] = useState<"editor" | "preview">("editor");
//   const [bulkText, setBulkText] = useState("");
//   const [zoom, setZoom] = useState(0.78);
//   const [pages, setPages] = useState<PageBucket[]>([{ questions: [], hasEnding: true }]);
//   const [toast, setToast] = useState<string | null>(null);

//   const measureRef = useRef<HTMLDivElement | null>(null);
//   const previewScrollRef = useRef<HTMLDivElement | null>(null);

//   const showToast = useCallback((msg: string) => {
//     setToast(msg);
//     setTimeout(() => setToast(null), 2800);
//   }, []);

//   // Load saved draft from localStorage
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
//         if (Array.isArray(parsed.questions)) {
//           setQuestions(parsed.questions);
//           setExpandedId(parsed.questions[0]?.id ?? null);
//         }
//       }
//     } catch {
//       // ignore
//     }
//   }, []);

//   // Save draft to localStorage
//   useEffect(() => {
//     try {
//       localStorage.setItem(STORAGE_KEY, JSON.stringify({ meta, questions }));
//     } catch {
//       // ignore
//     }
//   }, [meta, questions]);

//   // Exact DOM height pagination
//   const computePages = useCallback(() => {
//     if (questions.length === 0) {
//       setPages([{ questions: [], hasEnding: true }]);
//       return;
//     }
//     const host = measureRef.current;
//     if (!host) return;

//     const pageEl = host.querySelector<HTMLElement>("[data-m='page']");
//     const hdr1 = host.querySelector<HTMLElement>("[data-m='hdr1']");
//     const hdr2 = host.querySelector<HTMLElement>("[data-m='hdr2']");
//     const ftr = host.querySelector<HTMLElement>("[data-m='footer']");
//     const endEl = host.querySelector<HTMLElement>("[data-m='ending']");
//     const qEls = host.querySelectorAll<HTMLElement>("[data-m='q']");

//     if (!pageEl) return;
//     const style = window.getComputedStyle(pageEl);
//     const usableH =
//       pageEl.clientHeight -
//       (parseFloat(style.paddingTop) || 0) -
//       (parseFloat(style.paddingBottom) || 0);

//     const hdr1H = hdr1?.getBoundingClientRect().height || 0;
//     const hdr2H = hdr2?.getBoundingClientRect().height || 0;
//     const ftrH = ftr?.getBoundingClientRect().height || 0;
//     const endH = endEl?.getBoundingClientRect().height || 0;
//     const qHeights = Array.from(qEls).map((el) => el.getBoundingClientRect().height);

//     const capP1 = Math.max(200, usableH - hdr1H - ftrH - 10);
//     const capP2 = Math.max(200, usableH - hdr2H - ftrH - 10);

//     const buckets: PageBucket[] = [];
//     let lastUsedH = 0;
//     let lastCapH = capP1;

//     if (meta.qpp !== "auto") {
//       const perPage = parseInt(meta.qpp, 10) || 6;
//       for (let i = 0; i < questions.length; i += perPage) {
//         const slice = questions.slice(i, i + perPage).map((q, offset) => ({ q, idx: i + offset }));
//         buckets.push({ questions: slice, hasEnding: false });
//         lastUsedH = slice.reduce((sum, item) => sum + (qHeights[item.idx] || 0), 0);
//         lastCapH = buckets.length === 1 ? capP1 : capP2;
//       }
//     } else {
//       let current: { q: Question; idx: number }[] = [];
//       let usedH = 0;
//       let isFirst = true;

//       questions.forEach((q, idx) => {
//         const qh = qHeights[idx] || 110;
//         const cap = isFirst ? capP1 : capP2;
//         if (current.length > 0 && usedH + qh > cap) {
//           buckets.push({ questions: current, hasEnding: false });
//           current = [];
//           usedH = 0;
//           isFirst = false;
//         }
//         current.push({ q, idx });
//         usedH += qh;
//       });

//       if (current.length > 0) {
//         buckets.push({ questions: current, hasEnding: false });
//         lastUsedH = usedH;
//         lastCapH = isFirst ? capP1 : capP2;
//       }
//     }

//     const lastPage = buckets[buckets.length - 1];
//     if ((meta.showAnswerKey || meta.showSocial) && endH > 0) {
//       if (lastUsedH + endH + 8 <= lastCapH) {
//         lastPage.hasEnding = true;
//       } else {
//         buckets.push({ questions: [], hasEnding: true });
//       }
//     } else {
//       lastPage.hasEnding = true;
//     }

//     setPages(buckets);
//   }, [questions, meta]);

//   useEffect(() => {
//     const raf = requestAnimationFrame(computePages);
//     if (document.fonts && document.fonts.ready) {
//       document.fonts.ready.then(computePages);
//     }
//     return () => cancelAnimationFrame(raf);
//   }, [computePages]);

//   const fitZoom = useCallback(() => {
//     const el = previewScrollRef.current;
//     if (!el) return;
//     const avail = el.clientWidth - 40;
//     if (avail > 200) {
//       setZoom(Math.min(1.05, Math.max(0.4, avail / 794)));
//     }
//   }, []);

//   useEffect(() => {
//     fitZoom();
//     window.addEventListener("resize", fitZoom);
//     return () => window.removeEventListener("resize", fitZoom);
//   }, [fitZoom]);

//   const renderPageHeader = (pageIndex: number) => {
//     const isFirst = pageIndex === 0;
//     if (isFirst || meta.headerMode === "full-every") {
//       return (
//         <div className="uep-header-full">
//           <div className="min-w-0 flex-1">
//             <div className="text-[14.5pt] font-extrabold leading-tight tracking-tight">
//               <span className="text-[#f97316]">{meta.brand}</span>
//               <span className="text-white mx-1.5">•</span>
//               <span className="text-white">{meta.chapter}</span>
//             </div>
//             <div className="text-[9.2pt] text-slate-300 mt-0.5 font-medium">
//               Topic: {meta.topic}
//             </div>
//           </div>
//           <div className="flex items-center gap-2.5 shrink-0">
//             <div className="uep-class-badge">
//               <div className="text-[8.6pt] font-extrabold text-[#f97316] uppercase">
//                 {meta.classNo}
//               </div>
//               <div className="text-[8.4pt] font-bold text-white">
//                 {questions.length} Qs SET
//               </div>
//             </div>
//             <div className="uep-logo-box">
//               <img src={meta.headerLogo} alt="Logo" className="w-full h-full object-contain" />
//             </div>
//           </div>
//         </div>
//       );
//     }

//     if (meta.headerMode === "compact-after-p1") {
//       return (
//         <div className="uep-header-compact">
//           <div className="flex items-center gap-2 min-w-0">
//             <div className="uep-logo-box-sm">
//               <img src={meta.headerLogo} alt="Logo" className="w-full h-full object-contain" />
//             </div>
//             <div className="text-[9.5pt] font-bold truncate">
//               <span className="text-[#f97316]">{meta.brand}</span>
//               <span className="text-slate-400 mx-1">•</span>
//               <span className="text-white">{meta.chapter}</span>
//             </div>
//           </div>
//           <div className="text-[8.2pt] font-bold text-[#f97316] whitespace-nowrap border border-orange-500/70 px-2 py-0.5 rounded-sm">
//             {meta.classNo} • {questions.length} Qs SET
//           </div>
//         </div>
//       );
//     }
//     return null;
//   };

//   const renderQuestionBlock = (q: Question, idx: number) => {
//     const maxLen = Math.max(
//       q.options.a.length,
//       q.options.b.length,
//       q.options.c.length,
//       q.options.d.length
//     );
//     const optClass = maxLen > 24 ? "uep-options-2" : "uep-options-4";

//     const enBlock = q.en ? (
//       <div className="uep-q-en">
//         {meta.langOrder === "en-hi" && <span className="uep-q-num">Q{idx + 1}.</span>}
//         {q.en}
//       </div>
//     ) : null;

//     const hiBlock = q.hi ? (
//       <div className="uep-q-hi">
//         {(meta.langOrder === "hi-en" || !q.en) && (
//           <span className="uep-q-num">Q{idx + 1}.</span>
//         )}
//         {q.hi}
//       </div>
//     ) : null;

//     return (
//       <div className="uep-question">
//         {meta.langOrder === "hi-en" ? (
//           <>
//             {hiBlock}
//             {enBlock}
//           </>
//         ) : (
//           <>
//             {enBlock}
//             {hiBlock}
//           </>
//         )}
//         <div className={optClass}>
//           {(["a", "b", "c", "d"] as const).map((letter) => (
//             <div key={letter} className="font-hindi">
//               <span className="uep-opt-label">({letter})</span>
//               {q.options[letter]}
//             </div>
//           ))}
//         </div>
//       </div>
//     );
//   };

//   const renderAnswerKeyBlock = () => {
//     const rows = Math.ceil(questions.length / 4);
//     return (
//       <>
//         {meta.showAnswerKey && questions.length > 0 && (
//           <div style={{ breakInside: "avoid" }}>
//             <div className="uep-ak-title">Answer Key</div>
//             <table className="uep-ak-table">
//               <thead>
//                 <tr>
//                   <th>Q.</th><th>Ans</th>
//                   <th>Q.</th><th>Ans</th>
//                   <th>Q.</th><th>Ans</th>
//                   <th>Q.</th><th>Ans</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {Array.from({ length: rows }).map((_, r) => (
//                   <tr key={r}>
//                     {[0, 1, 2, 3].map((c) => {
//                       const idx = c * rows + r;
//                       if (idx < questions.length) {
//                         return (
//                           <React.Fragment key={c}>
//                             <td className="uep-ak-q">{idx + 1}</td>
//                             <td className="uep-ak-a">({questions[idx].ans})</td>
//                           </React.Fragment>
//                         );
//                       }
//                       return (
//                         <React.Fragment key={c}>
//                           <td />
//                           <td />
//                         </React.Fragment>
//                       );
//                     })}
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         )}
//         {meta.showSocial && (
//           <div className="uep-social-box">
//             {meta.youtube && (
//               <span><strong>YouTube:</strong> {meta.youtube}</span>
//             )}
//             {meta.telegram && (
//               <span><strong>Telegram (Free PDFs):</strong> {meta.telegram}</span>
//             )}
//             {meta.instagram && (
//               <span><strong>Instagram:</strong> {meta.instagram}</span>
//             )}
//           </div>
//         )}
//       </>
//     );
//   };

//   const parsedBulkCount = parseBulkText(bulkText).length;

//   return (
//     <div className="print-root h-screen flex flex-col overflow-hidden">
//       <TopNav
//         subtitle={`${questions.length} Questions • ${pages.length} A4 Page${pages.length === 1 ? "" : "s"}`}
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
//                 const blob = new Blob([JSON.stringify({ meta, questions }, null, 2)], {
//                   type: "application/json",
//                 });
//                 const url = URL.createObjectURL(blob);
//                 const a = document.createElement("a");
//                 a.href = url;
//                 a.download = `${(meta.chapter || "practice_sheet").replace(/[^a-z0-9_-]+/gi, "_")}.json`;
//                 a.click();
//                 URL.revokeObjectURL(url);
//                 showToast("Sheet saved as JSON.");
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
//                       if (Array.isArray(data.questions)) setQuestions(data.questions);
//                       showToast("Loaded JSON sheet.");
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
//                 showToast("Select 'Save as PDF' with Background graphics enabled.");
//                 setTimeout(() => window.print(), 180);
//               }}
//               className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-1.5 rounded-lg bg-orange-500 hover:bg-orange-600 text-white text-xs sm:text-sm font-semibold shadow-sm transition"
//             >
//               <Printer className="w-4 h-4" />
//               <span>Download / Print PDF</span>
//             </button>
//           </>
//         }
//       />

//       {/* Hidden A4 Measurement Host */}
//       <div
//         ref={measureRef}
//         className="no-print fixed -left-[99999px] top-0 w-[210mm] invisible pointer-events-none"
//       >
//         <div data-m="page" className="a4-page" style={{ margin: 0, boxShadow: "none" }}>
//           <div data-m="hdr1">{renderPageHeader(0)}</div>
//           <div data-m="hdr2">{renderPageHeader(1)}</div>
//           <div data-m="footer">
//             <footer className="uep-footer">
//               <span>{meta.footerText}</span>
//               <span>Page 1 of 1</span>
//             </footer>
//           </div>
//           <div data-m="ending">{renderAnswerKeyBlock()}</div>
//           {questions.map((q, idx) => (
//             <div key={q.id} data-m="q">
//               {renderQuestionBlock(q, idx)}
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Main Split Workspace */}
//       <div className="print-container flex-1 flex min-h-0 overflow-hidden">
//         {/* Left Editor */}
//         <aside
//           className={`no-print w-full lg:w-[440px] xl:w-[470px] bg-white border-r border-slate-200 flex-col shrink-0 h-full ${
//             mobileView === "editor" ? "flex" : "hidden lg:flex"
//           }`}
//         >
//           <div className="grid grid-cols-3 border-b border-slate-200 bg-slate-50 p-1.5 gap-1 shrink-0">
//             <button
//               type="button"
//               onClick={() => setActiveTab("questions")}
//               className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-md text-xs font-semibold transition ${
//                 activeTab === "questions"
//                   ? "bg-white text-slate-900 shadow-sm border border-slate-200"
//                   : "text-slate-600 hover:text-slate-900"
//               }`}
//             >
//               <ListOrdered className="w-3.5 h-3.5 text-orange-500" />
//               <span>Questions ({questions.length})</span>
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
//               <span>Sheet Details</span>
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

//           {/* Tab 1: Questions */}
//           {activeTab === "questions" && (
//             <div className="flex-1 flex flex-col min-h-0">
//               <div className="px-4 py-2.5 border-b border-slate-100 flex items-center justify-between gap-2 bg-white shrink-0">
//                 <button
//                   type="button"
//                   onClick={() => {
//                     const nq: Question = {
//                       id: uid(),
//                       en: "",
//                       hi: "",
//                       options: { a: "", b: "", c: "", d: "" },
//                       ans: "a",
//                     };
//                     setQuestions((prev) => [...prev, nq]);
//                     setExpandedId(nq.id);
//                   }}
//                   className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition"
//                 >
//                   <Plus className="w-3.5 h-3.5 text-orange-400" />
//                   <span>Add Question</span>
//                 </button>
//                 <div className="flex items-center gap-2 text-xs">
//                   <button
//                     type="button"
//                     onClick={() => {
//                       setQuestions(DEMO_QUESTIONS);
//                       setExpandedId("q1");
//                       showToast("Demo questions restored.");
//                     }}
//                     className="text-slate-500 hover:text-slate-800 font-medium"
//                   >
//                     Reset Demo
//                   </button>
//                   <span className="text-slate-300">|</span>
//                   <button
//                     type="button"
//                     onClick={() => {
//                       setQuestions([]);
//                       setExpandedId(null);
//                       showToast("All questions cleared.");
//                     }}
//                     className="text-red-500 hover:text-red-700 font-medium"
//                   >
//                     Clear All
//                   </button>
//                 </div>
//               </div>

//               <div className="flex-1 overflow-y-auto p-3 space-y-2.5 bg-slate-50/70">
//                 {questions.map((q, idx) => {
//                   const isOpen = expandedId === q.id;
//                   return (
//                     <div
//                       key={q.id}
//                       className={`bg-white rounded-xl border overflow-hidden transition ${
//                         isOpen
//                           ? "border-orange-400 ring-2 ring-orange-500/15"
//                           : "border-slate-200 hover:border-slate-300"
//                       }`}
//                     >
//                       <div
//                         onClick={() => setExpandedId(isOpen ? null : q.id)}
//                         className="px-3 py-2.5 flex items-center justify-between gap-2 cursor-pointer select-none"
//                       >
//                         <div className="flex items-center gap-2 min-w-0">
//                           <span className="px-1.5 py-0.5 rounded bg-orange-50 text-orange-600 font-bold text-xs shrink-0">
//                             Q{idx + 1}
//                           </span>
//                           <p className="text-xs font-medium text-slate-700 truncate">
//                             {q.en || q.hi || "(Empty question)"}
//                           </p>
//                         </div>
//                         <div className="flex items-center gap-1 shrink-0">
//                           <span className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 font-bold text-[11px]">
//                             ({q.ans})
//                           </span>
//                           <button
//                             type="button"
//                             disabled={idx === 0}
//                             onClick={(e) => {
//                               e.stopPropagation();
//                               setQuestions((prev) => {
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
//                             disabled={idx === questions.length - 1}
//                             onClick={(e) => {
//                               e.stopPropagation();
//                               setQuestions((prev) => {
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
//                               setQuestions((prev) => prev.filter((item) => item.id !== q.id));
//                             }}
//                             className="p-1 rounded hover:bg-red-50 text-slate-400 hover:text-red-600"
//                           >
//                             <Trash2 className="w-3.5 h-3.5" />
//                           </button>
//                         </div>
//                       </div>

//                       {isOpen && (
//                         <div className="px-3 pb-3 pt-1 border-t border-slate-100 space-y-2.5 bg-slate-50/50">
//                           <div>
//                             <label className="block text-[11px] font-semibold text-slate-600 mb-1">
//                               English Question
//                             </label>
//                             <textarea
//                               rows={3}
//                               value={q.en}
//                               onChange={(e) =>
//                                 setQuestions((prev) =>
//                                   prev.map((item) =>
//                                     item.id === q.id ? { ...item, en: e.target.value } : item
//                                   )
//                                 )
//                               }
//                               className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500/40"
//                             />
//                           </div>
//                           <div>
//                             <label className="block text-[11px] font-semibold text-slate-600 mb-1">
//                               Hindi Question (हिंदी प्रश्न)
//                             </label>
//                             <textarea
//                               rows={3}
//                               value={q.hi}
//                               onChange={(e) =>
//                                 setQuestions((prev) =>
//                                   prev.map((item) =>
//                                     item.id === q.id ? { ...item, hi: e.target.value } : item
//                                   )
//                                 )
//                               }
//                               className="font-hindi w-full px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500/40"
//                             />
//                           </div>
//                           <div>
//                             <label className="block text-[11px] font-semibold text-slate-600 mb-1">
//                               Options (Click letter to mark Correct Answer)
//                             </label>
//                             <div className="grid grid-cols-2 gap-2">
//                               {(["a", "b", "c", "d"] as const).map((letter) => (
//                                 <div key={letter} className="flex items-center gap-1">
//                                   <button
//                                     type="button"
//                                     onClick={() =>
//                                       setQuestions((prev) =>
//                                         prev.map((item) =>
//                                           item.id === q.id ? { ...item, ans: letter } : item
//                                         )
//                                       )
//                                     }
//                                     className={`w-7 h-7 rounded-md text-xs font-bold shrink-0 border transition ${
//                                       q.ans === letter
//                                         ? "bg-orange-500 text-white border-orange-600"
//                                         : "bg-white text-slate-600 border-slate-300 hover:border-orange-400"
//                                     }`}
//                                   >
//                                     ({letter})
//                                   </button>
//                                   <input
//                                     type="text"
//                                     value={q.options[letter]}
//                                     onChange={(e) =>
//                                       setQuestions((prev) =>
//                                         prev.map((item) =>
//                                           item.id === q.id
//                                             ? {
//                                                 ...item,
//                                                 options: { ...item.options, [letter]: e.target.value },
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

//           {/* Tab 2: Sheet Details */}
//           {activeTab === "details" && (
//             <div className="flex-1 overflow-y-auto p-4 space-y-4">
//               <div className="space-y-3">
//                 <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
//                   Header & Metadata
//                 </h2>
//                 <div className="grid grid-cols-2 gap-2.5">
//                   <div>
//                     <label className="block text-xs font-semibold text-slate-700 mb-1">Brand Name</label>
//                     <input
//                       type="text"
//                       value={meta.brand}
//                       onChange={(e) => setMeta({ ...meta, brand: e.target.value })}
//                       className="w-full px-2.5 py-1.5 text-sm border border-slate-300 rounded-lg"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-xs font-semibold text-slate-700 mb-1">Class No.</label>
//                     <input
//                       type="text"
//                       value={meta.classNo}
//                       onChange={(e) => setMeta({ ...meta, classNo: e.target.value })}
//                       className="w-full px-2.5 py-1.5 text-sm border border-slate-300 rounded-lg"
//                     />
//                   </div>
//                 </div>
//                 <div>
//                   <label className="block text-xs font-semibold text-slate-700 mb-1">
//                     Chapter Name / Sheet Title
//                   </label>
//                   <input
//                     type="text"
//                     value={meta.chapter}
//                     onChange={(e) => setMeta({ ...meta, chapter: e.target.value })}
//                     className="w-full px-2.5 py-1.5 text-sm border border-slate-300 rounded-lg"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-xs font-semibold text-slate-700 mb-1">Topic Name</label>
//                   <input
//                     type="text"
//                     value={meta.topic}
//                     onChange={(e) => setMeta({ ...meta, topic: e.target.value })}
//                     className="w-full px-2.5 py-1.5 text-sm border border-slate-300 rounded-lg"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-xs font-semibold text-slate-700 mb-1">Footer Text</label>
//                   <input
//                     type="text"
//                     value={meta.footerText}
//                     onChange={(e) => setMeta({ ...meta, footerText: e.target.value })}
//                     className="w-full px-2.5 py-1.5 text-sm border border-slate-300 rounded-lg"
//                   />
//                 </div>
//               </div>

//               <hr className="border-slate-200" />

//               <div className="space-y-3">
//                 <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
//                   Logo & Watermark
//                 </h2>
//                 <div className="flex items-center gap-3 p-2.5 rounded-lg bg-slate-50 border border-slate-200">
//                   <div className="w-12 h-12 rounded-md bg-black p-1 flex items-center justify-center shrink-0 overflow-hidden">
//                     <img src={meta.headerLogo} alt="Logo" className="w-full h-full object-contain" />
//                   </div>
//                   <div className="flex-1 min-w-0">
//                     <p className="text-xs font-semibold text-slate-800">Active Logo</p>
//                     <div className="flex items-center gap-2 mt-1.5">
//                       <label className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-white border border-slate-300 hover:bg-slate-100 text-[11px] font-semibold text-slate-700 cursor-pointer">
//                         <ImagePlus className="w-3 h-3" />
//                         <span>Change Logo</span>
//                         <input
//                           type="file"
//                           accept="image/*"
//                           className="hidden"
//                           onChange={(e) => {
//                             const file = e.target.files?.[0];
//                             if (!file) return;
//                             const reader = new FileReader();
//                             reader.onload = () => {
//                               const url = String(reader.result);
//                               setMeta({
//                                 ...meta,
//                                 headerLogo: url,
//                                 watermarkLogo: url,
//                                 isCustomLogo: true,
//                               });
//                             };
//                             reader.readAsDataURL(file);
//                           }}
//                         />
//                       </label>
//                       <button
//                         type="button"
//                         onClick={() =>
//                           setMeta({
//                             ...meta,
//                             headerLogo: DEFAULT_HEADER_LOGO,
//                             watermarkLogo: DEFAULT_WM_LOGO,
//                             isCustomLogo: false,
//                           })
//                         }
//                         className="text-[11px] font-medium text-orange-600"
//                       >
//                         Reset Default
//                       </button>
//                     </div>
//                   </div>
//                 </div>

//                 <div>
//                   <label className="block text-xs font-semibold text-slate-700 mb-1">
//                     Page Header & Logo Repeat
//                   </label>
//                   <select
//                     value={meta.headerMode}
//                     onChange={(e) =>
//                       setMeta({ ...meta, headerMode: e.target.value as SheetMeta["headerMode"] })
//                     }
//                     className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-lg bg-white"
//                   >
//                     <option value="compact-after-p1">
//                       Full Header on Page 1 + Compact Logo Bar on Pages 2+
//                     </option>
//                     <option value="full-every">Full Header Banner on Every Page</option>
//                     <option value="p1-only">Full Header on Page 1 Only</option>
//                   </select>
//                 </div>

//                 <div className="flex items-center justify-between gap-2">
//                   <label className="flex items-center gap-2 text-xs font-semibold text-slate-700">
//                     <input
//                       type="checkbox"
//                       checked={meta.showWatermark}
//                       onChange={(e) => setMeta({ ...meta, showWatermark: e.target.checked })}
//                     />
//                     <span>Show Watermark</span>
//                   </label>
//                   <div className="flex items-center gap-2">
//                     <input
//                       type="range"
//                       min={3}
//                       max={22}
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

//                 <div className="grid grid-cols-2 gap-2.5">
//                   <div>
//                     <label className="block text-xs font-semibold text-slate-700 mb-1">
//                       Language Order
//                     </label>
//                     <select
//                       value={meta.langOrder}
//                       onChange={(e) =>
//                         setMeta({ ...meta, langOrder: e.target.value as "en-hi" | "hi-en" })
//                       }
//                       className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-lg bg-white"
//                     >
//                       <option value="en-hi">English → Hindi</option>
//                       <option value="hi-en">Hindi → English</option>
//                     </select>
//                   </div>
//                   <div>
//                     <label className="block text-xs font-semibold text-slate-700 mb-1">
//                       Questions / Page
//                     </label>
//                     <select
//                       value={meta.qpp}
//                       onChange={(e) => setMeta({ ...meta, qpp: e.target.value })}
//                       className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-lg bg-white"
//                     >
//                       <option value="auto">Auto-Fill Full Page</option>
//                       {[4, 5, 6, 7, 8, 9, 10].map((n) => (
//                         <option key={n} value={String(n)}>
//                           {n} per page
//                         </option>
//                       ))}
//                     </select>
//                   </div>
//                 </div>

//                 <div className="flex gap-4 pt-1">
//                   <label className="flex items-center gap-2 text-xs font-semibold text-slate-700">
//                     <input
//                       type="checkbox"
//                       checked={meta.showAnswerKey}
//                       onChange={(e) => setMeta({ ...meta, showAnswerKey: e.target.checked })}
//                     />
//                     <span>Answer Key</span>
//                   </label>
//                   <label className="flex items-center gap-2 text-xs font-semibold text-slate-700">
//                     <input
//                       type="checkbox"
//                       checked={meta.showSocial}
//                       onChange={(e) => setMeta({ ...meta, showSocial: e.target.checked })}
//                     />
//                     <span>Social Strip</span>
//                   </label>
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* Tab 3: Bulk Import */}
//           {activeTab === "bulk" && (
//             <div className="flex-1 overflow-y-auto p-4 space-y-3">
//               <div className="flex flex-wrap gap-2">
//                 <button
//                   type="button"
//                   onClick={() =>
//                     setBulkText(
//                       `EN: Find 15% of 400.\nHI: 400 का 15% ज्ञात कीजिए।\nA: 50\nB: 60\nC: 65\nD: 75\nANS: b\n---\nEN: What is the square root of 625?\nHI: 625 का वर्गमूल क्या है?\nA: 15\nB: 20\nC: 25\nD: 35\nANS: c`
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
//                   <span className="font-semibold text-slate-700">Paste Text or JSON</span>
//                   <span className="text-slate-500 font-semibold">
//                     {parsedBulkCount} detected
//                   </span>
//                 </div>
//                 <textarea
//                   rows={14}
//                   value={bulkText}
//                   onChange={(e) => setBulkText(e.target.value)}
//                   placeholder="EN: Question...&#10;HI: प्रश्न...&#10;A: ...&#10;B: ...&#10;C: ...&#10;D: ...&#10;ANS: a&#10;---"
//                   className="w-full p-2.5 text-xs font-mono border border-slate-300 rounded-lg"
//                 />
//               </div>
//               <div className="grid grid-cols-2 gap-2">
//                 <button
//                   type="button"
//                   onClick={() => {
//                     const parsed = parseBulkText(bulkText);
//                     if (!parsed.length) return showToast("No valid questions detected.");
//                     setQuestions((prev) => [...prev, ...parsed]);
//                     setActiveTab("questions");
//                     showToast(`Appended ${parsed.length} questions.`);
//                   }}
//                   className="py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold"
//                 >
//                   + Append
//                 </button>
//                 <button
//                   type="button"
//                   onClick={() => {
//                     const parsed = parseBulkText(bulkText);
//                     if (!parsed.length) return showToast("No valid questions detected.");
//                     setQuestions(parsed);
//                     setExpandedId(parsed[0].id);
//                     setActiveTab("questions");
//                     showToast(`Replaced with ${parsed.length} questions.`);
//                   }}
//                   className="py-2 rounded-lg bg-orange-500 hover:bg-orange-600 text-white text-xs font-semibold"
//                 >
//                   Replace All
//                 </button>
//               </div>
//             </div>
//           )}
//         </aside>

//         {/* Right Live A4 Preview */}
//         <main
//           className={`print-container flex-1 flex-col min-w-0 bg-slate-200/80 h-full ${
//             mobileView === "preview" ? "flex" : "hidden lg:flex"
//           }`}
//         >
//           <div className="no-print bg-white/90 border-b border-slate-200 px-4 py-2 flex items-center justify-between gap-2 shrink-0">
//             <div className="flex items-center gap-2 text-xs text-slate-600">
//               <FileText className="w-3.5 h-3.5 text-orange-500" />
//               <span className="font-semibold text-slate-800">Live A4 PDF Preview</span>
//             </div>
//             <div className="flex items-center gap-1.5">
//               <button
//                 type="button"
//                 onClick={() => setZoom((z) => Math.max(0.4, z - 0.1))}
//                 className="p-1 rounded hover:bg-slate-100 text-slate-600"
//               >
//                 <ZoomOut className="w-4 h-4" />
//               </button>
//               <span className="text-xs font-semibold w-10 text-center">
//                 {Math.round(zoom * 100)}%
//               </span>
//               <button
//                 type="button"
//                 onClick={() => setZoom((z) => Math.min(1.25, z + 0.1))}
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

//           <div ref={previewScrollRef} className="print-container flex-1 overflow-auto p-4 sm:p-6">
//             <div className="preview-stage print-container" style={{ transform: `scale(${zoom})` }}>
//               {pages.map((pg, pIdx) => (
//                 <section key={pIdx} className="a4-page">
//                   {meta.showWatermark && (
//                     <div className="a4-watermark">
//                       <img
//                         src={meta.watermarkLogo}
//                         alt=""
//                         style={{ opacity: meta.watermarkOpacity / 100 }}
//                       />
//                     </div>
//                   )}
//                   <div className="a4-content">
//                     {renderPageHeader(pIdx)}
//                     <div className="flex-1">
//                       {pg.questions.map((item) => (
//                         <React.Fragment key={item.q.id}>
//                           {renderQuestionBlock(item.q, item.idx)}
//                         </React.Fragment>
//                       ))}
//                       {pg.hasEnding && renderAnswerKeyBlock()}
//                     </div>
//                     <footer className="uep-footer">
//                       <span>{meta.footerText}</span>
//                       <span className="font-semibold">
//                         Page {pIdx + 1} of {pages.length}
//                       </span>
//                     </footer>
//                   </div>
//                 </section>
//               ))}
//             </div>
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
import {
  Printer, Download, Upload, Plus, Trash2, ChevronUp, ChevronDown,
  ListOrdered, SlidersHorizontal, FileSpreadsheet, ZoomIn, ZoomOut,
  FileText, Sparkles, ImagePlus,
} from "lucide-react";

interface Question {
  id: string;
  en: string;
  hi: string;
  exam?: string;
  options: { a: string; b: string; c: string; d: string };
  ans: "a" | "b" | "c" | "d";
}

interface SheetMeta {
  brand: string;
  chapter: string;
  topic: string;
  classNo: string;
  footerText: string;
  youtube: string;
  telegram: string;
  instagram: string;
  headerLogo: string;
  watermarkLogo: string;
  isCustomLogo: boolean;
  headerMode: "compact-after-p1" | "full-every" | "p1-only";
  showWatermark: boolean;
  watermarkOpacity: number;
  langOrder: "en-hi" | "hi-en";
  qpp: string;
  showAnswerKey: boolean;
  showSocial: boolean;
}

interface PageBucket {
  questions: { q: Question; idx: number }[];
  hasEnding: boolean;
}

const DEFAULT_HEADER_LOGO = "/images/uep-logo-header.png";
const DEFAULT_WM_LOGO = "/images/uep-logo-watermark.png";
const STORAGE_KEY = "uep_nextjs_practice_sheet_v1";

const DEMO_QUESTIONS: Question[] = [
  {
    id: "q1",
    en: "There are 20 animals in a room, some are cats and some are dogs. Each cat takes 5 biscuits and each dog takes 6 biscuits. If 112 biscuits are eaten by 20 animals, find the number of cats and dogs respectively.",
    hi: "एक कमरे में 20 जानवर हैं, जिनमें से कुछ बिल्लियाँ और कुछ कुत्ते हैं। प्रत्येक बिल्ली 5 बिस्कुट और प्रत्येक कुत्ता 6 बिस्कुट खाता है। यदि 20 जानवरों द्वारा कुल 112 बिस्कुट खाए जाते हैं, तो क्रमशः बिल्लियों और कुत्तों की संख्या ज्ञात कीजिए।",
    exam: "SSC CGL 14 Aug 2023 (Shift 1)",
    options: { a: "8, 12", b: "12, 8", c: "10, 10", d: "14, 6" },
    ans: "a",
  },
  {
    id: "q2",
    en: "In a zoo, there are rabbits and pigeons. If the heads are counted there are 300 and if legs are counted there are 750. How many pigeons are there?",
    hi: "एक चिड़ियाघर में खरगोश और कबूतर हैं। यदि सिरों की गिनती की जाए तो 300 हैं और यदि पैरों की गिनती की जाए तो 750 हैं। वहाँ कितने कबूतर हैं?",
    exam: "UPSI 15 Nov 2021 (Shift 2)",
    options: { a: "130", b: "180", c: "150", d: "225" },
    ans: "d",
  },
  {
    id: "q3",
    en: "The population of a town at present is 8000. If males are increased by 6% and females are increased by 10%, the population will become 8600 after 1 year. Find the number of males and females at present.",
    hi: "एक कस्बे की वर्तमान जनसंख्या 8000 है। यदि पुरुषों की संख्या में 6% और महिलाओं की संख्या में 10% की वृद्धि की जाए, तो 1 वर्ष बाद जनसंख्या 8600 हो जाएगी। वर्तमान में पुरुषों और महिलाओं की संख्या ज्ञात कीजिए।",
    exam: "",
    options: { a: "5000, 3000", b: "3000, 5000", c: "4500, 3500", d: "5500, 2500" },
    ans: "a",
  },
  {
    id: "q4",
    en: "The population of a village was 5000. If the males and females are increased by 10% and 15%, then population will become 5600 after 1 year. Find the number of males at present.",
    hi: "एक गाँव की जनसंख्या 5000 थी। यदि पुरुषों और महिलाओं में क्रमशः 10% और 15% की वृद्धि की जाए, तो 1 वर्ष बाद जनसंख्या 5600 हो जाएगी। वर्तमान में पुरुषों की संख्या ज्ञात कीजिए।",
    exam: "SSC CHSL 2022 (Shift 3)",
    options: { a: "3000", b: "3500", c: "3200", d: "2000" },
    ans: "a",
  },
  {
    id: "q5",
    en: "A sum of Rs. 4,000 was divided into two parts such that when the first part was invested at 3% p.a. simple interest and the second part at 5% p.a. simple interest, the total annual interest was Rs. 144. How much amount was invested at 3% p.a.?",
    hi: "4,000 रुपये की राशि को दो भागों में इस प्रकार बाँटा गया कि पहले भाग को 3% वार्षिक साधारण ब्याज पर और दूसरे भाग को 5% वार्षिक साधारण ब्याज पर निवेश करने पर कुल वार्षिक ब्याज 144 रुपये प्राप्त हुआ। 3% वार्षिक दर पर कितनी राशि निवेश की गई थी?",
    exam: "",
    options: { a: "Rs. 1,400", b: "Rs. 1,200", c: "Rs. 2,800", d: "Rs. 2,100" },
    ans: "c",
  },
  {
    id: "q6",
    en: "A money lender lent Rs. 30,000 in two parts, one at 8% and the other at 9%. If the total annual simple interest on the amount is Rs. 2,650, what is the amount lent at the rate of 8%?",
    hi: "एक साहूकार ने 30,000 रुपये को दो भागों में उधार दिया, एक 8% पर और दूसरा 9% पर। यदि कुल वार्षिक साधारण ब्याज 2,650 रुपये है, तो 8% की दर पर उधार दी गई राशि क्या है?",
    exam: "",
    options: { a: "Rs. 6,000", b: "Rs. 5,000", c: "Rs. 25,000", d: "Rs. 5,500" },
    ans: "b",
  },
  {
    id: "q7",
    en: "A person invested Rs. 25,000 in two parts: first part at 10% p.a. simple interest and the rest at 12% p.a. simple interest. At the end of 2 years, total interest received was Rs. 5,640. The difference between the two parts is:",
    hi: "एक व्यक्ति ने 25,000 रुपये को दो भागों में निवेश किया: पहला भाग 10% वार्षिक साधारण ब्याज पर और शेष 12% वार्षिक साधारण ब्याज पर। 2 वर्षों के अंत में कुल 5,640 रुपये ब्याज प्राप्त हुआ। दोनों भागों के बीच का अंतर क्या है?",
    exam: "SSC CPO 2023 (Shift 1)",
    options: { a: "Rs. 10,000", b: "Rs. 7,000", c: "Rs. 8,000", d: "Rs. 9,000" },
    ans: "b",
  },
];

const DEFAULT_META: SheetMeta = {
  brand: "UnifiedExamPrep",
  chapter: "Practice Sheet – 01",
  topic: "Quantitative Aptitude / Mixture & Alligation",
  classNo: "CLASS 01",
  footerText: "UnifiedExamPrep (UEP) • Free Banking & Govt Exams Coaching",
  youtube: "@UnifiedExamPrep",
  telegram: "t.me/UnifiedExamPrep",
  instagram: "@UnifiedExamPrep",
  headerLogo: DEFAULT_HEADER_LOGO,
  watermarkLogo: DEFAULT_WM_LOGO,
  isCustomLogo: false,
  headerMode: "compact-after-p1",
  showWatermark: true,
  watermarkOpacity: 9,
  langOrder: "en-hi",
  qpp: "auto",
  showAnswerKey: true,
  showSocial: true,
};

function uid() {
  return "q_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 6);
}

function parseBulkText(raw: string): Question[] {
  const trimmed = (raw || "").trim();
  if (!trimmed) return [];

  if (trimmed.startsWith("[") || trimmed.startsWith("{")) {
    try {
      const parsed = JSON.parse(trimmed);
      const arr = Array.isArray(parsed) ? parsed : Array.isArray(parsed.questions) ? parsed.questions : [];
      return arr
        .map((item: Record<string, unknown>) => {
          const opts = (item.options as Record<string, string>) || {};
          const ansRaw = String(item.ans || item.answer || "a").toLowerCase().replace(/[^a-d]/g, "");
          return {
            id: uid(),
            en: String(item.en || item.english || "").trim(),
            hi: String(item.hi || item.hindi || "").trim(),
            exam: String(item.exam || item.pyq || item.shift || "").trim(),
            options: {
              a: String(opts.a || item.a || "").trim(),
              b: String(opts.b || item.b || "").trim(),
              c: String(opts.c || item.c || "").trim(),
              d: String(opts.d || item.d || "").trim(),
            },
            ans: (["a", "b", "c", "d"].includes(ansRaw) ? ansRaw : "a") as "a" | "b" | "c" | "d",
          };
        })
        .filter((q: Question) => q.en || q.hi);
    } catch {
      // fall through
    }
  }

  const blocks = trimmed.split(/\n\s*---+\s*\n|\n{2,}(?=(?:EN|Q\d*|HI)\s*[:.])/i);
  const result: Question[] = [];

  for (const block of blocks) {
    const lines = block.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    if (!lines.length) continue;

    let en = "", hi = "", exam = "", a = "", b = "", c = "", d = "";
    let ans: "a" | "b" | "c" | "d" = "a";
    let currentKey: string | null = null;

    for (const line of lines) {
      let m: RegExpMatchArray | null;
      if ((m = line.match(/^(?:EN|English|Q\d*)\s*[:.]\s*(.*)$/i))) {
        currentKey = "en"; en = (en ? en + " " : "") + m[1].trim();
      } else if ((m = line.match(/^(?:HI|Hindi|हिंदी|प्रश्न)\s*[:.]\s*(.*)$/i))) {
        currentKey = "hi"; hi = (hi ? hi + " " : "") + m[1].trim();
      } else if ((m = line.match(/^(?:EXAM|PYQ|SHIFT)\s*[:.]\s*(.*)$/i))) {
        currentKey = null; exam = m[1].trim();
      } else if ((m = line.match(/^(?:\(a\)|a)\s*[:.)]\s*(.*)$/i))) {
        currentKey = "a"; a = m[1].trim();
      } else if ((m = line.match(/^(?:\(b\)|b)\s*[:.)]\s*(.*)$/i))) {
        currentKey = "b"; b = m[1].trim();
      } else if ((m = line.match(/^(?:\(c\)|c)\s*[:.)]\s*(.*)$/i))) {
        currentKey = "c"; c = m[1].trim();
      } else if ((m = line.match(/^(?:\(d\)|d)\s*[:.)]\s*(.*)$/i))) {
        currentKey = "d"; d = m[1].trim();
      } else if ((m = line.match(/^(?:ANS|Answer|उत्तर)\s*[:.]\s*\(?([a-d])\)?/i))) {
        currentKey = null; ans = m[1].toLowerCase() as "a" | "b" | "c" | "d";
      } else if (currentKey === "en") {
        en += " " + line;
      } else if (currentKey === "hi") {
        hi += " " + line;
      }
    }

    if (en || hi) {
      result.push({ id: uid(), en: en.trim(), hi: hi.trim(), exam: exam.trim(), options: { a, b, c, d }, ans });
    }
  }
  return result;
}

export default function PracticeSheetPage() {
  const [meta, setMeta] = useState<SheetMeta>(DEFAULT_META);
  const [questions, setQuestions] = useState<Question[]>(DEMO_QUESTIONS);
  const [expandedId, setExpandedId] = useState<string | null>("q1");
  const [activeTab, setActiveTab] = useState<"questions" | "details" | "bulk">("questions");
  const [mobileView, setMobileView] = useState<"editor" | "preview">("editor");
  const [bulkText, setBulkText] = useState("");
  const [zoom, setZoom] = useState(0.78);
  const [pages, setPages] = useState<PageBucket[]>([{ questions: [], hasEnding: true }]);
  const [toast, setToast] = useState<string | null>(null);

  const measureRef = useRef<HTMLDivElement | null>(null);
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
        if (Array.isArray(parsed.questions)) {
          setQuestions(parsed.questions);
          setExpandedId(parsed.questions[0]?.id ?? null);
        }
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ meta, questions }));
    } catch {
      // ignore
    }
  }, [meta, questions]);

  const computePages = useCallback(() => {
    if (questions.length === 0) {
      setPages([{ questions: [], hasEnding: true }]);
      return;
    }
    const host = measureRef.current;
    if (!host) return;

    const pageEl = host.querySelector<HTMLElement>("[data-m='page']");
    const hdr1 = host.querySelector<HTMLElement>("[data-m='hdr1']");
    const hdr2 = host.querySelector<HTMLElement>("[data-m='hdr2']");
    const ftr = host.querySelector<HTMLElement>("[data-m='footer']");
    const endEl = host.querySelector<HTMLElement>("[data-m='ending']");
    const qEls = host.querySelectorAll<HTMLElement>("[data-m='q']");

    if (!pageEl) return;
    const style = window.getComputedStyle(pageEl);
    const usableH = pageEl.clientHeight - (parseFloat(style.paddingTop) || 0) - (parseFloat(style.paddingBottom) || 0);
    const hdr1H = hdr1?.getBoundingClientRect().height || 0;
    const hdr2H = hdr2?.getBoundingClientRect().height || 0;
    const ftrH = ftr?.getBoundingClientRect().height || 0;
    const endH = endEl?.getBoundingClientRect().height || 0;
    const qHeights = Array.from(qEls).map((el) => el.getBoundingClientRect().height);

    const capP1 = Math.max(200, usableH - hdr1H - ftrH - 10);
    const capP2 = Math.max(200, usableH - hdr2H - ftrH - 10);

    const buckets: PageBucket[] = [];
    let lastUsedH = 0;
    let lastCapH = capP1;

    if (meta.qpp !== "auto") {
      const perPage = parseInt(meta.qpp, 10) || 6;
      for (let i = 0; i < questions.length; i += perPage) {
        const slice = questions.slice(i, i + perPage).map((q, offset) => ({ q, idx: i + offset }));
        buckets.push({ questions: slice, hasEnding: false });
        lastUsedH = slice.reduce((sum, item) => sum + (qHeights[item.idx] || 0), 0);
        lastCapH = buckets.length === 1 ? capP1 : capP2;
      }
    } else {
      let current: { q: Question; idx: number }[] = [];
      let usedH = 0;
      let isFirst = true;

      questions.forEach((q, idx) => {
        const qh = qHeights[idx] || 110;
        const cap = isFirst ? capP1 : capP2;
        if (current.length > 0 && usedH + qh > cap) {
          buckets.push({ questions: current, hasEnding: false });
          current = [];
          usedH = 0;
          isFirst = false;
        }
        current.push({ q, idx });
        usedH += qh;
      });

      if (current.length > 0) {
        buckets.push({ questions: current, hasEnding: false });
        lastUsedH = usedH;
        lastCapH = isFirst ? capP1 : capP2;
      }
    }

    const lastPage = buckets[buckets.length - 1];
    if ((meta.showAnswerKey || meta.showSocial) && endH > 0) {
      if (lastUsedH + endH + 8 <= lastCapH) {
        lastPage.hasEnding = true;
      } else {
        buckets.push({ questions: [], hasEnding: true });
      }
    } else {
      lastPage.hasEnding = true;
    }

    setPages(buckets);
  }, [questions, meta]);

  useEffect(() => {
    const raf = requestAnimationFrame(computePages);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(computePages);
    return () => cancelAnimationFrame(raf);
  }, [computePages]);

  const fitZoom = useCallback(() => {
    const el = previewScrollRef.current;
    if (!el) return;
    const avail = el.clientWidth - 40;
    if (avail > 200) setZoom(Math.min(1.05, Math.max(0.4, avail / 794)));
  }, []);

  useEffect(() => {
    fitZoom();
    window.addEventListener("resize", fitZoom);
    return () => window.removeEventListener("resize", fitZoom);
  }, [fitZoom]);

  const renderPageHeader = (pageIndex: number) => {
    const isFirst = pageIndex === 0;
    if (isFirst || meta.headerMode === "full-every") {
      return (
        <div className="uep-header-full">
          <div className="min-w-0 flex-1">
            <div className="text-[14.5pt] font-extrabold leading-tight tracking-tight">
              <span className="text-[#f97316]">{meta.brand}</span>
              <span className="text-white mx-1.5">•</span>
              <span className="text-white">{meta.chapter}</span>
            </div>
            <div className="text-[9.2pt] text-slate-300 mt-0.5 font-medium">Topic: {meta.topic}</div>
          </div>
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="uep-class-badge">
              <div className="text-[8.6pt] font-extrabold text-[#f97316] uppercase">{meta.classNo}</div>
              <div className="text-[8.4pt] font-bold text-white">{questions.length} Qs SET</div>
            </div>
            <div className="uep-logo-box">
              <img src={meta.headerLogo} alt="Logo" className="w-full h-full object-contain" />
            </div>
          </div>
        </div>
      );
    }

    if (meta.headerMode === "compact-after-p1") {
      return (
        <div className="uep-header-compact">
          <div className="flex items-center gap-2 min-w-0">
            <div className="uep-logo-box-sm">
              <img src={meta.headerLogo} alt="Logo" className="w-full h-full object-contain" />
            </div>
            <div className="text-[9.5pt] font-bold truncate">
              <span className="text-[#f97316]">{meta.brand}</span>
              <span className="text-slate-400 mx-1">•</span>
              <span className="text-white">{meta.chapter}</span>
            </div>
          </div>
          <div className="text-[8.2pt] font-bold text-[#f97316] whitespace-nowrap border border-orange-500/70 px-2 py-0.5 rounded-sm">
            {meta.classNo} • {questions.length} Qs SET
          </div>
        </div>
      );
    }
    return null;
  };

  const renderQuestionBlock = (q: Question, idx: number) => {
    const maxLen = Math.max(q.options.a.length, q.options.b.length, q.options.c.length, q.options.d.length);
    const optClass = maxLen > 24 ? "uep-options-2" : "uep-options-4";
    const examTag = (q.exam || "").trim();

    const examBadge = examTag ? (
      <span
        style={{
          float: "right",
          marginLeft: "10px",
          marginBottom: "2px",
          padding: "1px 6px",
          borderRadius: "4px",
          backgroundColor: "#fff7ed",
          border: "1px solid #fdba74",
          color: "#c2410c",
          fontSize: "7.8pt",
          fontWeight: 700,
          lineHeight: 1.35,
          whiteSpace: "nowrap",
        }}
      >
        {examTag}
      </span>
    ) : null;

    const enBlock = q.en ? (
      <div className="uep-q-en">
        {meta.langOrder === "en-hi" && <span className="uep-q-num">Q{idx + 1}.</span>}
        {q.en}
      </div>
    ) : null;

    const hiBlock = q.hi ? (
      <div className="uep-q-hi">
        {(meta.langOrder === "hi-en" || !q.en) && <span className="uep-q-num">Q{idx + 1}.</span>}
        {q.hi}
      </div>
    ) : null;

    return (
      <div className="uep-question">
        {examBadge}
        {meta.langOrder === "hi-en" ? (<>{hiBlock}{enBlock}</>) : (<>{enBlock}{hiBlock}</>)}
        <div style={{ clear: "both" }} />
        <div className={optClass}>
          {(["a", "b", "c", "d"] as const).map((letter) => (
            <div key={letter} className="font-hindi">
              <span className="uep-opt-label">({letter})</span>
              {q.options[letter]}
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderAnswerKeyBlock = () => {
    const rows = Math.ceil(questions.length / 4);
    return (
      <>
        {meta.showAnswerKey && questions.length > 0 && (
          <div style={{ breakInside: "avoid" }}>
            <div className="uep-ak-title">Answer Key</div>
            <table className="uep-ak-table">
              <thead>
                <tr>
                  <th>Q.</th><th>Ans</th><th>Q.</th><th>Ans</th>
                  <th>Q.</th><th>Ans</th><th>Q.</th><th>Ans</th>
                </tr>
              </thead>
              <tbody>
                {Array.from({ length: rows }).map((_, r) => (
                  <tr key={r}>
                    {[0, 1, 2, 3].map((c) => {
                      const idx = c * rows + r;
                      if (idx < questions.length) {
                        return (
                          <React.Fragment key={c}>
                            <td className="uep-ak-q">{idx + 1}</td>
                            <td className="uep-ak-a">({questions[idx].ans})</td>
                          </React.Fragment>
                        );
                      }
                      return <React.Fragment key={c}><td /><td /></React.Fragment>;
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {meta.showSocial && (
          <div className="uep-social-box">
            {meta.youtube && <span><strong>YouTube:</strong> {meta.youtube}</span>}
            {meta.telegram && <span><strong>Telegram (Free PDFs):</strong> {meta.telegram}</span>}
            {meta.instagram && <span><strong>Instagram:</strong> {meta.instagram}</span>}
          </div>
        )}
      </>
    );
  };

  const parsedBulkCount = parseBulkText(bulkText).length;

  return (
    <div className="print-root h-screen flex flex-col overflow-hidden">
      <TopNav
        subtitle={`${questions.length} Questions • ${pages.length} A4 Page${pages.length === 1 ? "" : "s"}`}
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
                const blob = new Blob([JSON.stringify({ meta, questions }, null, 2)], { type: "application/json" });
                const url = URL.createObjectURL(blob);
                const a = document.createElement("a");
                a.href = url;
                a.download = `${(meta.chapter || "practice_sheet").replace(/[^a-z0-9_-]+/gi, "_")}.json`;
                a.click();
                URL.revokeObjectURL(url);
                showToast("Sheet saved as JSON.");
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
                      if (Array.isArray(data.questions)) setQuestions(data.questions);
                      showToast("Loaded JSON sheet.");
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
              onClick={() => {
                showToast("Select 'Save as PDF' with Background graphics enabled.");
                setTimeout(() => window.print(), 180);
              }}
              className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-1.5 rounded-lg bg-orange-500 hover:bg-orange-600 text-white text-xs sm:text-sm font-semibold shadow-sm transition"
            >
              <Printer className="w-4 h-4" />
              <span>Download / Print PDF</span>
            </button>
          </>
        }
      />

      {/* Hidden A4 Measurement Host */}
      <div ref={measureRef} className="no-print fixed -left-[99999px] top-0 w-[210mm] invisible pointer-events-none">
        <div data-m="page" className="a4-page" style={{ margin: 0, boxShadow: "none" }}>
          <div data-m="hdr1">{renderPageHeader(0)}</div>
          <div data-m="hdr2">{renderPageHeader(1)}</div>
          <div data-m="footer">
            <footer className="uep-footer">
              <span>{meta.footerText}</span>
              <span>Page 1 of 1</span>
            </footer>
          </div>
          <div data-m="ending">{renderAnswerKeyBlock()}</div>
          {questions.map((q, idx) => (
            <div key={q.id} data-m="q">{renderQuestionBlock(q, idx)}</div>
          ))}
        </div>
      </div>

      <div className="print-container flex-1 flex min-h-0 overflow-hidden">
        <aside className={`no-print w-full lg:w-[440px] xl:w-[470px] bg-white border-r border-slate-200 flex-col shrink-0 h-full ${mobileView === "editor" ? "flex" : "hidden lg:flex"}`}>
          <div className="grid grid-cols-3 border-b border-slate-200 bg-slate-50 p-1.5 gap-1 shrink-0">
            <button type="button" onClick={() => setActiveTab("questions")}
              className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-md text-xs font-semibold transition ${activeTab === "questions" ? "bg-white text-slate-900 shadow-sm border border-slate-200" : "text-slate-600 hover:text-slate-900"}`}>
              <ListOrdered className="w-3.5 h-3.5 text-orange-500" />
              <span>Questions ({questions.length})</span>
            </button>
            <button type="button" onClick={() => setActiveTab("details")}
              className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-md text-xs font-semibold transition ${activeTab === "details" ? "bg-white text-slate-900 shadow-sm border border-slate-200" : "text-slate-600 hover:text-slate-900"}`}>
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Sheet Details</span>
            </button>
            <button type="button" onClick={() => setActiveTab("bulk")}
              className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-md text-xs font-semibold transition ${activeTab === "bulk" ? "bg-white text-slate-900 shadow-sm border border-slate-200" : "text-slate-600 hover:text-slate-900"}`}>
              <FileSpreadsheet className="w-3.5 h-3.5" />
              <span>Bulk Import</span>
            </button>
          </div>

          {activeTab === "questions" && (
            <div className="flex-1 flex flex-col min-h-0">
              <div className="px-4 py-2.5 border-b border-slate-100 flex items-center justify-between gap-2 bg-white shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    const nq: Question = { id: uid(), en: "", hi: "", exam: "", options: { a: "", b: "", c: "", d: "" }, ans: "a" };
                    setQuestions((prev) => [...prev, nq]);
                    setExpandedId(nq.id);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition"
                >
                  <Plus className="w-3.5 h-3.5 text-orange-400" />
                  <span>Add Question</span>
                </button>
                <div className="flex items-center gap-2 text-xs">
                  <button type="button" onClick={() => { setQuestions(DEMO_QUESTIONS); setExpandedId("q1"); showToast("Demo questions restored."); }}
                    className="text-slate-500 hover:text-slate-800 font-medium">
                    Reset Demo
                  </button>
                  <span className="text-slate-300">|</span>
                  <button type="button" onClick={() => { setQuestions([]); setExpandedId(null); showToast("All questions cleared."); }}
                    className="text-red-500 hover:text-red-700 font-medium">
                    Clear All
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-3 space-y-2.5 bg-slate-50/70">
                {questions.map((q, idx) => {
                  const isOpen = expandedId === q.id;
                  return (
                    <div key={q.id} className={`bg-white rounded-xl border overflow-hidden transition ${isOpen ? "border-orange-400 ring-2 ring-orange-500/15" : "border-slate-200 hover:border-slate-300"}`}>
                      <div onClick={() => setExpandedId(isOpen ? null : q.id)}
                        className="px-3 py-2.5 flex items-center justify-between gap-2 cursor-pointer select-none">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="px-1.5 py-0.5 rounded bg-orange-50 text-orange-600 font-bold text-xs shrink-0">Q{idx + 1}</span>
                          <p className="text-xs font-medium text-slate-700 truncate">{q.en || q.hi || "(Empty question)"}</p>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          {q.exam?.trim() && (
                            <span className="hidden sm:inline-block px-1.5 py-0.5 rounded bg-orange-50 border border-orange-200 text-orange-700 font-semibold text-[10px] max-w-[100px] truncate">
                              {q.exam}
                            </span>
                          )}
                          <span className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 font-bold text-[11px]">({q.ans})</span>
                          <button type="button" disabled={idx === 0}
                            onClick={(e) => {
                              e.stopPropagation();
                              setQuestions((prev) => { const arr = [...prev]; [arr[idx - 1], arr[idx]] = [arr[idx], arr[idx - 1]]; return arr; });
                            }}
                            className="p-1 rounded hover:bg-slate-100 text-slate-400 disabled:opacity-30">
                            <ChevronUp className="w-3.5 h-3.5" />
                          </button>
                          <button type="button" disabled={idx === questions.length - 1}
                            onClick={(e) => {
                              e.stopPropagation();
                              setQuestions((prev) => { const arr = [...prev]; [arr[idx + 1], arr[idx]] = [arr[idx], arr[idx + 1]]; return arr; });
                            }}
                            className="p-1 rounded hover:bg-slate-100 text-slate-400 disabled:opacity-30">
                            <ChevronDown className="w-3.5 h-3.5" />
                          </button>
                          <button type="button"
                            onClick={(e) => { e.stopPropagation(); setQuestions((prev) => prev.filter((item) => item.id !== q.id)); }}
                            className="p-1 rounded hover:bg-red-50 text-slate-400 hover:text-red-600">
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {isOpen && (
                        <div className="px-3 pb-3 pt-1 border-t border-slate-100 space-y-2.5 bg-slate-50/50">
                          <div>
                            <label className="block text-[11px] font-semibold text-slate-600 mb-1">Exam / Shift Tag (Optional PYQ)</label>
                            <input
                              type="text"
                              value={q.exam || ""}
                              placeholder="e.g. SSC CGL 14 Aug 2023 (Shift 1)"
                              onChange={(e) => setQuestions((prev) => prev.map((item) => item.id === q.id ? { ...item, exam: e.target.value } : item))}
                              className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500/40"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-semibold text-slate-600 mb-1">English Question</label>
                            <textarea rows={3} value={q.en}
                              onChange={(e) => setQuestions((prev) => prev.map((item) => item.id === q.id ? { ...item, en: e.target.value } : item))}
                              className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500/40" />
                          </div>
                          <div>
                            <label className="block text-[11px] font-semibold text-slate-600 mb-1">Hindi Question (हिंदी प्रश्न)</label>
                            <textarea rows={3} value={q.hi}
                              onChange={(e) => setQuestions((prev) => prev.map((item) => item.id === q.id ? { ...item, hi: e.target.value } : item))}
                              className="font-hindi w-full px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500/40" />
                          </div>
                          <div>
                            <label className="block text-[11px] font-semibold text-slate-600 mb-1">Options (Click letter to mark Correct Answer)</label>
                            <div className="grid grid-cols-2 gap-2">
                              {(["a", "b", "c", "d"] as const).map((letter) => (
                                <div key={letter} className="flex items-center gap-1">
                                  <button type="button"
                                    onClick={() => setQuestions((prev) => prev.map((item) => item.id === q.id ? { ...item, ans: letter } : item))}
                                    className={`w-7 h-7 rounded-md text-xs font-bold shrink-0 border transition ${q.ans === letter ? "bg-orange-500 text-white border-orange-600" : "bg-white text-slate-600 border-slate-300 hover:border-orange-400"}`}>
                                    ({letter})
                                  </button>
                                  <input type="text" value={q.options[letter]}
                                    onChange={(e) => setQuestions((prev) => prev.map((item) => item.id === q.id ? { ...item, options: { ...item.options, [letter]: e.target.value } } : item))}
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
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">Header & Metadata</h2>
                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Brand Name</label>
                    <input type="text" value={meta.brand} onChange={(e) => setMeta({ ...meta, brand: e.target.value })}
                      className="w-full px-2.5 py-1.5 text-sm border border-slate-300 rounded-lg" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Class No.</label>
                    <input type="text" value={meta.classNo} onChange={(e) => setMeta({ ...meta, classNo: e.target.value })}
                      className="w-full px-2.5 py-1.5 text-sm border border-slate-300 rounded-lg" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Chapter Name / Sheet Title</label>
                  <input type="text" value={meta.chapter} onChange={(e) => setMeta({ ...meta, chapter: e.target.value })}
                    className="w-full px-2.5 py-1.5 text-sm border border-slate-300 rounded-lg" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Topic Name</label>
                  <input type="text" value={meta.topic} onChange={(e) => setMeta({ ...meta, topic: e.target.value })}
                    className="w-full px-2.5 py-1.5 text-sm border border-slate-300 rounded-lg" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Footer Text</label>
                  <input type="text" value={meta.footerText} onChange={(e) => setMeta({ ...meta, footerText: e.target.value })}
                    className="w-full px-2.5 py-1.5 text-sm border border-slate-300 rounded-lg" />
                </div>
              </div>

              <hr className="border-slate-200" />

              <div className="space-y-3">
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">Logo & Watermark</h2>
                <div className="flex items-center gap-3 p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                  <div className="w-12 h-12 rounded-md bg-black p-1 flex items-center justify-center shrink-0 overflow-hidden">
                    <img src={meta.headerLogo} alt="Logo" className="w-full h-full object-contain" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-slate-800">Active Logo</p>
                    <div className="flex items-center gap-2 mt-1.5">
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
                        Reset Default
                      </button>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Page Header & Logo Repeat</label>
                  <select value={meta.headerMode} onChange={(e) => setMeta({ ...meta, headerMode: e.target.value as SheetMeta["headerMode"] })}
                    className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-lg bg-white">
                    <option value="compact-after-p1">Full Header on Page 1 + Compact Logo Bar on Pages 2+</option>
                    <option value="full-every">Full Header Banner on Every Page</option>
                    <option value="p1-only">Full Header on Page 1 Only</option>
                  </select>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <label className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                    <input type="checkbox" checked={meta.showWatermark} onChange={(e) => setMeta({ ...meta, showWatermark: e.target.checked })} />
                    <span>Show Watermark</span>
                  </label>
                  <div className="flex items-center gap-2">
                    <input type="range" min={3} max={22} value={meta.watermarkOpacity}
                      onChange={(e) => setMeta({ ...meta, watermarkOpacity: parseInt(e.target.value, 10) })}
                      className="w-24 accent-orange-500" />
                    <span className="text-xs font-semibold w-7 text-right">{meta.watermarkOpacity}%</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Language Order</label>
                    <select value={meta.langOrder} onChange={(e) => setMeta({ ...meta, langOrder: e.target.value as "en-hi" | "hi-en" })}
                      className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-lg bg-white">
                      <option value="en-hi">English → Hindi</option>
                      <option value="hi-en">Hindi → English</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Questions / Page</label>
                    <select value={meta.qpp} onChange={(e) => setMeta({ ...meta, qpp: e.target.value })}
                      className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-lg bg-white">
                      <option value="auto">Auto-Fill Full Page</option>
                      {[4, 5, 6, 7, 8, 9, 10].map((n) => (
                        <option key={n} value={String(n)}>{n} per page</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex gap-4 pt-1">
                  <label className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                    <input type="checkbox" checked={meta.showAnswerKey} onChange={(e) => setMeta({ ...meta, showAnswerKey: e.target.checked })} />
                    <span>Answer Key</span>
                  </label>
                  <label className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                    <input type="checkbox" checked={meta.showSocial} onChange={(e) => setMeta({ ...meta, showSocial: e.target.checked })} />
                    <span>Social Strip</span>
                  </label>
                </div>
              </div>
            </div>
          )}

          {activeTab === "bulk" && (
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              <div className="flex flex-wrap gap-2">
                <button type="button"
                  onClick={() => setBulkText(`EN: Find 15% of 400.\nHI: 400 का 15% ज्ञात कीजिए।\nEXAM: SSC CGL 14 Aug 2023 (Shift 1)\nA: 50\nB: 60\nC: 65\nD: 75\nANS: b\n---\nEN: What is the square root of 625?\nHI: 625 का वर्गमूल क्या है?\nA: 15\nB: 20\nC: 25\nD: 35\nANS: c`)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700">
                  <Sparkles className="w-3.5 h-3.5 text-orange-500" />
                  <span>Insert Sample Format</span>
                </button>
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-semibold text-slate-700">Paste Text or JSON</span>
                  <span className="text-slate-500 font-semibold">{parsedBulkCount} detected</span>
                </div>
                <textarea rows={14} value={bulkText} onChange={(e) => setBulkText(e.target.value)}
                  placeholder={"EN: Question...\nHI: प्रश्न...\nEXAM: SSC CGL 14 Aug 2023 (Shift 1)  (optional)\nA: ...\nB: ...\nC: ...\nD: ...\nANS: a\n---"}
                  className="w-full p-2.5 text-xs font-mono border border-slate-300 rounded-lg" />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button type="button" onClick={() => {
                  const parsed = parseBulkText(bulkText);
                  if (!parsed.length) return showToast("No valid questions detected.");
                  setQuestions((prev) => [...prev, ...parsed]);
                  setActiveTab("questions");
                  showToast(`Appended ${parsed.length} questions.`);
                }} className="py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold">
                  + Append
                </button>
                <button type="button" onClick={() => {
                  const parsed = parseBulkText(bulkText);
                  if (!parsed.length) return showToast("No valid questions detected.");
                  setQuestions(parsed);
                  setExpandedId(parsed[0].id);
                  setActiveTab("questions");
                  showToast(`Replaced with ${parsed.length} questions.`);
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
              <FileText className="w-3.5 h-3.5 text-orange-500" />
              <span className="font-semibold text-slate-800">Live A4 PDF Preview</span>
            </div>
            <div className="flex items-center gap-1.5">
              <button type="button" onClick={() => setZoom((z) => Math.max(0.4, z - 0.1))} className="p-1 rounded hover:bg-slate-100 text-slate-600">
                <ZoomOut className="w-4 h-4" />
              </button>
              <span className="text-xs font-semibold w-10 text-center">{Math.round(zoom * 100)}%</span>
              <button type="button" onClick={() => setZoom((z) => Math.min(1.25, z + 0.1))} className="p-1 rounded hover:bg-slate-100 text-slate-600">
                <ZoomIn className="w-4 h-4" />
              </button>
              <button type="button" onClick={fitZoom} className="ml-1 px-2 py-0.5 text-[11px] font-semibold rounded bg-slate-100 hover:bg-slate-200 text-slate-700">
                Fit
              </button>
            </div>
          </div>

          <div ref={previewScrollRef} className="print-container flex-1 overflow-auto p-4 sm:p-6">
            <div className="preview-stage print-container" style={{ transform: `scale(${zoom})` }}>
              {pages.map((pg, pIdx) => (
                <section key={pIdx} className="a4-page">
                  {meta.showWatermark && (
                    <div className="a4-watermark">
                      <img src={meta.watermarkLogo} alt="" style={{ opacity: meta.watermarkOpacity / 100 }} />
                    </div>
                  )}
                  <div className="a4-content">
                    {renderPageHeader(pIdx)}
                    <div className="flex-1">
                      {pg.questions.map((item) => (
                        <React.Fragment key={item.q.id}>{renderQuestionBlock(item.q, item.idx)}</React.Fragment>
                      ))}
                      {pg.hasEnding && renderAnswerKeyBlock()}
                    </div>
                    <footer className="uep-footer">
                      <span>{meta.footerText}</span>
                      <span className="font-semibold">Page {pIdx + 1} of {pages.length}</span>
                    </footer>
                  </div>
                </section>
              ))}
            </div>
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
