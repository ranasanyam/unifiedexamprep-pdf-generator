// export interface SlideItem {
//   id: string;
//   type: "question" | "blank";
//   en: string;
//   hi: string;
//   options: { A: string; B: string; C: string; D: string };
// }

// export interface SlideMeta {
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

// interface TextRun {
//   text: string;
//   options?: {
//     bold?: boolean;
//     color?: string;
//     fontSize?: number;
//     fontFace?: string;
//     superscript?: boolean;
//   };
// }

// // Convert "2^222" or "2^{10!}" into native PowerPoint superscript text runs
// function toPptxMathRuns(
//   text: string,
//   baseOpts: NonNullable<TextRun["options"]>
// ): TextRun[] {
//   if (!text) return [{ text: "", options: baseOpts }];
//   if (!text.includes("^")) return [{ text, options: baseOpts }];

//   const parts = text.split(/(\^\{[^}]+\}|\^[A-Za-z0-9!+\-]+)/g);
//   return parts
//     .filter(Boolean)
//     .map((part) => {
//       if (part.startsWith("^{") && part.endsWith("}")) {
//         return { text: part.slice(2, -1), options: { ...baseOpts, superscript: true } };
//       }
//       if (part.startsWith("^") && part.length > 1) {
//         return { text: part.slice(1), options: { ...baseOpts, superscript: true } };
//       }
//       return { text: part, options: baseOpts };
//     });
// }

// // Load any image URL/data-URI and optionally bake opacity into a PNG data URI
// async function imageToDataUrl(src: string, opacity = 1): Promise<string | null> {
//   return new Promise((resolve) => {
//     const img = new Image();
//     img.crossOrigin = "anonymous";
//     img.onload = () => {
//       const canvas = document.createElement("canvas");
//       canvas.width = img.naturalWidth || 300;
//       canvas.height = img.naturalHeight || 300;
//       const ctx = canvas.getContext("2d");
//       if (!ctx) return resolve(null);
//       ctx.clearRect(0, 0, canvas.width, canvas.height);
//       ctx.globalAlpha = opacity;
//       ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
//       resolve(canvas.toDataURL("image/png"));
//     };
//     img.onerror = () => resolve(null);
//     img.src = src;
//   });
// }

// export async function exportClassNotesPptx(
//   slides: SlideItem[],
//   meta: SlideMeta
// ): Promise<void> {
//   const PptxGenJS = (await import("pptxgenjs")).default;
//   const pptx = new PptxGenJS();

//   pptx.layout = "LAYOUT_WIDE"; // Exact 16:9 (13.333" x 7.5")
//   pptx.author = meta.brand || "UnifiedExamPrep";
//   pptx.title = meta.headerTitle || "Class Notes Slides";

//   const [headerLogoData, wmLogoData] = await Promise.all([
//     imageToDataUrl(meta.headerLogo, 1),
//     meta.showWatermark
//       ? imageToDataUrl(meta.watermarkLogo, Math.max(0.05, meta.watermarkOpacity / 100))
//       : Promise.resolve(null),
//   ]);

//   let qCounter = meta.startNumber - 1;

//   for (const s of slides) {
//     const slide = pptx.addSlide();
//     slide.background = { color: "FFFFFF" };

//     // 1. Top Dark Navy Header Bar + Orange Bottom Accent
//     slide.addShape(pptx.ShapeType.rect, {
//       x: 0.25,
//       y: 0.2,
//       w: 12.833,
//       h: 0.62,
//       fill: { color: "0F172A" },
//       line: { type: "none" },
//     });
//     slide.addShape(pptx.ShapeType.rect, {
//       x: 0.25,
//       y: 0.82,
//       w: 12.833,
//       h: 0.045,
//       fill: { color: "F97316" },
//       line: { type: "none" },
//     });

//     if (headerLogoData) {
//       slide.addImage({
//         data: headerLogoData,
//         x: 0.38,
//         y: 0.27,
//         w: 0.48,
//         h: 0.48,
//       });
//     }

//     slide.addText(
//       [
//         { text: meta.brand, options: { bold: true, color: "F97316", fontSize: 14.5, fontFace: "Calibri" } },
//         { text: "  |  ", options: { color: "94A3B8", fontSize: 14.5, fontFace: "Calibri" } },
//         { text: meta.headerTitle, options: { bold: true, color: "FFFFFF", fontSize: 14, fontFace: "Calibri" } },
//       ],
//       { x: 0.96, y: 0.24, w: 8.6, h: 0.54, valign: "middle", margin: 0 }
//     );

//     const handles: TextRun[] = [];
//     if (meta.ytHandle) {
//       handles.push({ text: "▶ ", options: { color: "F97316", bold: true, fontSize: 11 } });
//       handles.push({ text: `${meta.ytHandle}   `, options: { color: "E2E8F0", fontSize: 10.5 } });
//     }
//     if (meta.tgHandle) {
//       handles.push({ text: "✈ ", options: { color: "F97316", bold: true, fontSize: 11 } });
//       handles.push({ text: meta.tgHandle, options: { color: "E2E8F0", fontSize: 10.5 } });
//     }
//     if (handles.length) {
//       slide.addText(handles, {
//         x: 9.55,
//         y: 0.24,
//         w: 3.4,
//         h: 0.54,
//         align: "right",
//         valign: "middle",
//         margin: 0,
//       });
//     }

//     // 2. Main White Card + Thick Left Orange Border
//     slide.addShape(pptx.ShapeType.rect, {
//       x: 0.25,
//       y: 0.98,
//       w: 12.833,
//       h: 5.92,
//       fill: { color: "FFFFFF" },
//       line: { color: "CBD5E1", width: 1 },
//     });
//     slide.addShape(pptx.ShapeType.rect, {
//       x: 0.25,
//       y: 0.98,
//       w: 0.075,
//       h: 5.92,
//       fill: { color: "F97316" },
//       line: { type: "none" },
//     });

//     if (s.type === "question") {
//       const qNum = ++qCounter;

//       // English Question
//       slide.addText(
//         [
//           { text: `Que ${qNum}: `, options: { bold: true, color: "0F172A", fontSize: 15, fontFace: "Calibri" } },
//           ...toPptxMathRuns(s.en, { bold: true, color: "0F172A", fontSize: 15, fontFace: "Calibri" }),
//         ],
//         { x: 0.5, y: 1.1, w: 12.35, h: 0.56, valign: "top", margin: 0 }
//       );

//       // Hindi Question (Nirmala UI renders Devanagari cleanly in PowerPoint on Windows)
//       if (s.hi) {
//         slide.addText(
//           [
//             { text: "प्रश्न: ", options: { bold: true, color: "0F172A", fontSize: 14.5, fontFace: "Nirmala UI" } },
//             ...toPptxMathRuns(s.hi, { bold: true, color: "0F172A", fontSize: 14.5, fontFace: "Nirmala UI" }),
//           ],
//           { x: 0.5, y: 1.66, w: 12.35, h: 0.56, valign: "top", margin: 0 }
//         );
//       }

//       // 4 Rounded Option Boxes (A, B, C, D)
//       const optKeys: ("A" | "B" | "C" | "D")[] = ["A", "B", "C", "D"];
//       const optW = 2.97;
//       const optGap = 0.155;
//       optKeys.forEach((letter, i) => {
//         const x = 0.5 + i * (optW + optGap);
//         slide.addShape(pptx.ShapeType.roundRect, {
//           x,
//           y: 2.3,
//           w: optW,
//           h: 0.52,
//           rectRadius: 0.08,
//           fill: { color: "F8FAFC" },
//           line: { color: "CBD5E1", width: 1 },
//         });
//         slide.addText(
//           [
//             { text: `(${letter}) `, options: { bold: true, color: "0F172A", fontSize: 12.5, fontFace: "Nirmala UI" } },
//             ...toPptxMathRuns(s.options[letter] || "", {
//               bold: true,
//               color: "0F172A",
//               fontSize: 12.5,
//               fontFace: "Nirmala UI",
//             }),
//           ],
//           { x: x + 0.1, y: 2.32, w: optW - 0.2, h: 0.48, valign: "middle", margin: 0 }
//         );
//       });

//       // Pen-Tablet Solving Workspace Border Box
//       slide.addShape(pptx.ShapeType.rect, {
//         x: 0.5,
//         y: 2.96,
//         w: 12.35,
//         h: 3.78,
//         fill: { color: "FFFFFF" },
//         line: { color: "E2E8F0", width: 0.75 },
//       });

//       // Centered Watermark inside Workspace
//       if (meta.showWatermark && wmLogoData) {
//         slide.addShape(pptx.ShapeType.roundRect, {
//           x: 5.65,
//           y: 3.82,
//           w: 2.05,
//           h: 2.05,
//           rectRadius: 0.15,
//           fill: { color: "F1F5F9", transparency: 28 },
//           line: { type: "none" },
//         });
//         slide.addImage({
//           data: wmLogoData,
//           x: 5.85,
//           y: 4.02,
//           w: 1.65,
//           h: 1.65,
//         });
//       }
//     } else if (meta.showWatermark && wmLogoData) {
//       // Blank Whiteboard Concept Slide Watermark
//       slide.addShape(pptx.ShapeType.roundRect, {
//         x: 5.65,
//         y: 2.92,
//         w: 2.05,
//         h: 2.05,
//         rectRadius: 0.15,
//         fill: { color: "F1F5F9", transparency: 28 },
//         line: { type: "none" },
//       });
//       slide.addImage({
//         data: wmLogoData,
//         x: 5.85,
//         y: 3.12,
//         w: 1.65,
//         h: 1.65,
//       });
//     }

//     // 3. Bottom Orange Divider + Footer Links
//     slide.addShape(pptx.ShapeType.rect, {
//       x: 0.25,
//       y: 7.02,
//       w: 12.833,
//       h: 0.025,
//       fill: { color: "F97316" },
//       line: { type: "none" },
//     });

//     const footerRuns: TextRun[] = [];
//     if (meta.ytUrl) {
//       footerRuns.push({ text: "▶ YouTube: ", options: { bold: true, color: "0F172A", fontSize: 10.5 } });
//       footerRuns.push({ text: meta.ytUrl, options: { bold: true, color: "EA580C", fontSize: 10.5 } });
//     }
//     if (meta.ytUrl && meta.tgUrl) {
//       footerRuns.push({ text: "    |    ", options: { color: "94A3B8", fontSize: 10.5 } });
//     }
//     if (meta.tgUrl) {
//       footerRuns.push({ text: "✈ Telegram: ", options: { bold: true, color: "0F172A", fontSize: 10.5 } });
//       footerRuns.push({ text: meta.tgUrl, options: { bold: true, color: "EA580C", fontSize: 10.5 } });
//     }
//     if (footerRuns.length) {
//       slide.addText(footerRuns, {
//         x: 0.25,
//         y: 7.08,
//         w: 12.833,
//         h: 0.3,
//         valign: "middle",
//         margin: 0,
//       });
//     }
//   }

//   const safeName = (meta.headerTitle || "UnifiedExamPrep_Class_Notes")
//     .replace(/[^a-z0-9_-]+/gi, "_")
//     .replace(/^_+|_+$/g, "");
//   await pptx.writeFile({ fileName: `${safeName}.pptx` });
// }


export interface SlideItem {
  id: string;
  type: "question" | "blank";
  en: string;
  hi: string;
  exam?: string;
  options: { A: string; B: string; C: string; D: string };
}

export interface SlideMeta {
  brand: string;
  headerTitle: string;
  ytHandle: string;
  tgHandle: string;
  ytUrl: string;
  tgUrl: string;
  headerLogo: string;
  watermarkLogo: string;
  isCustomLogo: boolean;
  showWatermark: boolean;
  watermarkOpacity: number;
  startNumber: number;
}

interface TextRun {
  text: string;
  options?: {
    bold?: boolean;
    color?: string;
    fontSize?: number;
    fontFace?: string;
    superscript?: boolean;
  };
}

function toPptxMathRuns(text: string, baseOpts: NonNullable<TextRun["options"]>): TextRun[] {
  if (!text) return [{ text: "", options: baseOpts }];
  if (!text.includes("^")) return [{ text, options: baseOpts }];
  const parts = text.split(/(\^\{[^}]+\}|\^[A-Za-z0-9!+\-]+)/g);
  return parts.filter(Boolean).map((part) => {
    if (part.startsWith("^{") && part.endsWith("}")) {
      return { text: part.slice(2, -1), options: { ...baseOpts, superscript: true } };
    }
    if (part.startsWith("^") && part.length > 1) {
      return { text: part.slice(1), options: { ...baseOpts, superscript: true } };
    }
    return { text: part, options: baseOpts };
  });
}

async function imageToDataUrl(src: string, opacity = 1): Promise<string | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth || 300;
      canvas.height = img.naturalHeight || 300;
      const ctx = canvas.getContext("2d");
      if (!ctx) return resolve(null);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.globalAlpha = opacity;
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      resolve(canvas.toDataURL("image/png"));
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

export async function exportClassNotesPptx(slides: SlideItem[], meta: SlideMeta): Promise<void> {
  const PptxGenJS = (await import("pptxgenjs")).default;
  const pptx = new PptxGenJS();

  pptx.layout = "LAYOUT_WIDE"; // Exact 16:9 (13.333" x 7.5")
  pptx.author = meta.brand || "UnifiedExamPrep";
  pptx.title = meta.headerTitle || "Class Notes Slides";

  const [headerLogoData, wmLogoData] = await Promise.all([
    imageToDataUrl(meta.headerLogo, 1),
    meta.showWatermark
      ? imageToDataUrl(meta.watermarkLogo, Math.max(0.05, meta.watermarkOpacity / 100))
      : Promise.resolve(null),
  ]);

  let qCounter = meta.startNumber - 1;

  for (const s of slides) {
    const slide = pptx.addSlide();
    slide.background = { color: "FFFFFF" };

    // 1. Top Dark Navy Header Bar + Orange Bottom Accent
    slide.addShape(pptx.ShapeType.rect, {
      x: 0.25, y: 0.2, w: 12.833, h: 0.62,
      fill: { color: "0F172A" }, line: { type: "none" },
    });
    slide.addShape(pptx.ShapeType.rect, {
      x: 0.25, y: 0.82, w: 12.833, h: 0.045,
      fill: { color: "F97316" }, line: { type: "none" },
    });

    if (headerLogoData) {
      slide.addImage({ data: headerLogoData, x: 0.38, y: 0.27, w: 0.48, h: 0.48 });
    }

    slide.addText(
      [
        { text: meta.brand, options: { bold: true, color: "F97316", fontSize: 14.5, fontFace: "Calibri" } },
        { text: "  |  ", options: { color: "94A3B8", fontSize: 14.5, fontFace: "Calibri" } },
        { text: meta.headerTitle, options: { bold: true, color: "FFFFFF", fontSize: 14, fontFace: "Calibri" } },
      ],
      { x: 0.96, y: 0.24, w: 8.6, h: 0.54, valign: "middle", margin: 0 }
    );

    const handles: TextRun[] = [];
    if (meta.ytHandle) {
      handles.push({ text: "▶ ", options: { color: "F97316", bold: true, fontSize: 11 } });
      handles.push({ text: `${meta.ytHandle}   `, options: { color: "E2E8F0", fontSize: 10.5 } });
    }
    if (meta.tgHandle) {
      handles.push({ text: "✈ ", options: { color: "F97316", bold: true, fontSize: 11 } });
      handles.push({ text: meta.tgHandle, options: { color: "E2E8F0", fontSize: 10.5 } });
    }
    if (handles.length) {
      slide.addText(handles, {
        x: 9.55, y: 0.24, w: 3.4, h: 0.54, align: "right", valign: "middle", margin: 0,
      });
    }

    // 2. Main White Card + Thick Left Orange Border
    slide.addShape(pptx.ShapeType.rect, {
      x: 0.25, y: 0.98, w: 12.833, h: 5.92,
      fill: { color: "FFFFFF" }, line: { color: "CBD5E1", width: 1 },
    });
    slide.addShape(pptx.ShapeType.rect, {
      x: 0.25, y: 0.98, w: 0.075, h: 5.92,
      fill: { color: "F97316" }, line: { type: "none" },
    });

    if (s.type === "question") {
      const qNum = ++qCounter;
      const examTag = (s.exam || "").trim();

      if (examTag) {
        const badgeW = Math.min(3.55, Math.max(1.85, examTag.length * 0.105 + 0.35));
        const badgeX = 12.85 - badgeW;

        slide.addText(
          [
            { text: `Que ${qNum}: `, options: { bold: true, color: "0F172A", fontSize: 15, fontFace: "Calibri" } },
            ...toPptxMathRuns(s.en, { bold: true, color: "0F172A", fontSize: 15, fontFace: "Calibri" }),
          ],
          { x: 0.5, y: 1.1, w: badgeX - 0.65, h: 0.56, valign: "top", margin: 0 }
        );

        slide.addShape(pptx.ShapeType.roundRect, {
          x: badgeX, y: 1.09, w: badgeW, h: 0.34, rectRadius: 0.12,
          fill: { color: "FFF7ED" }, line: { color: "FDBA74", width: 0.75 },
        });
        slide.addText(examTag, {
          x: badgeX + 0.06, y: 1.1, w: badgeW - 0.12, h: 0.32,
          align: "center", valign: "middle", bold: true,
          color: "C2410C", fontSize: 9.5, fontFace: "Calibri", margin: 0,
        });
      } else {
        slide.addText(
          [
            { text: `Que ${qNum}: `, options: { bold: true, color: "0F172A", fontSize: 15, fontFace: "Calibri" } },
            ...toPptxMathRuns(s.en, { bold: true, color: "0F172A", fontSize: 15, fontFace: "Calibri" }),
          ],
          { x: 0.5, y: 1.1, w: 12.35, h: 0.56, valign: "top", margin: 0 }
        );
      }

      if (s.hi) {
        slide.addText(
          [
            { text: "प्रश्न: ", options: { bold: true, color: "0F172A", fontSize: 14.5, fontFace: "Nirmala UI" } },
            ...toPptxMathRuns(s.hi, { bold: true, color: "0F172A", fontSize: 14.5, fontFace: "Nirmala UI" }),
          ],
          { x: 0.5, y: 1.66, w: 12.35, h: 0.56, valign: "top", margin: 0 }
        );
      }

      const optKeys: ("A" | "B" | "C" | "D")[] = ["A", "B", "C", "D"];
      const optW = 2.97;
      const optGap = 0.155;
      optKeys.forEach((letter, i) => {
        const x = 0.5 + i * (optW + optGap);
        slide.addShape(pptx.ShapeType.roundRect, {
          x, y: 2.3, w: optW, h: 0.52, rectRadius: 0.08,
          fill: { color: "F8FAFC" }, line: { color: "CBD5E1", width: 1 },
        });
        slide.addText(
          [
            { text: `(${letter}) `, options: { bold: true, color: "0F172A", fontSize: 12.5, fontFace: "Nirmala UI" } },
            ...toPptxMathRuns(s.options[letter] || "", {
              bold: true, color: "0F172A", fontSize: 12.5, fontFace: "Nirmala UI",
            }),
          ],
          { x: x + 0.1, y: 2.32, w: optW - 0.2, h: 0.48, valign: "middle", margin: 0 }
        );
      });

      slide.addShape(pptx.ShapeType.rect, {
        x: 0.5, y: 2.96, w: 12.35, h: 3.78,
        fill: { color: "FFFFFF" }, line: { color: "E2E8F0", width: 0.75 },
      });

      if (meta.showWatermark && wmLogoData) {
        slide.addShape(pptx.ShapeType.roundRect, {
          x: 5.65, y: 3.82, w: 2.05, h: 2.05, rectRadius: 0.15,
          fill: { color: "F1F5F9", transparency: 28 }, line: { type: "none" },
        });
        slide.addImage({ data: wmLogoData, x: 5.85, y: 4.02, w: 1.65, h: 1.65 });
      }
    } else if (meta.showWatermark && wmLogoData) {
      slide.addShape(pptx.ShapeType.roundRect, {
        x: 5.65, y: 2.92, w: 2.05, h: 2.05, rectRadius: 0.15,
        fill: { color: "F1F5F9", transparency: 28 }, line: { type: "none" },
      });
      slide.addImage({ data: wmLogoData, x: 5.85, y: 3.12, w: 1.65, h: 1.65 });
    }

    // 3. Bottom Orange Divider + Footer Links
    slide.addShape(pptx.ShapeType.rect, {
      x: 0.25, y: 7.02, w: 12.833, h: 0.025,
      fill: { color: "F97316" }, line: { type: "none" },
    });

    const footerRuns: TextRun[] = [];
    if (meta.ytUrl) {
      footerRuns.push({ text: "▶ YouTube: ", options: { bold: true, color: "0F172A", fontSize: 10.5 } });
      footerRuns.push({ text: meta.ytUrl, options: { bold: true, color: "EA580C", fontSize: 10.5 } });
    }
    if (meta.ytUrl && meta.tgUrl) {
      footerRuns.push({ text: "    |    ", options: { color: "94A3B8", fontSize: 10.5 } });
    }
    if (meta.tgUrl) {
      footerRuns.push({ text: "✈ Telegram: ", options: { bold: true, color: "0F172A", fontSize: 10.5 } });
      footerRuns.push({ text: meta.tgUrl, options: { bold: true, color: "EA580C", fontSize: 10.5 } });
    }
    if (footerRuns.length) {
      slide.addText(footerRuns, { x: 0.25, y: 7.08, w: 12.833, h: 0.3, valign: "middle", margin: 0 });
    }
  }

  const safeName = (meta.headerTitle || "UnifiedExamPrep_Class_Notes")
    .replace(/[^a-z0-9_-]+/gi, "_")
    .replace(/^_+|_+$/g, "");
  await pptx.writeFile({ fileName: `${safeName}.pptx` });
}
