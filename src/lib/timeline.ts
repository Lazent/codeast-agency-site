export const TIMELINE = [
  { id: "hero", duration: 3.0, vh: 30 },
  { id: "trusted", duration: 3.0, vh: 40 },
  { id: "services", duration: 5.0, vh: 70 },
  { id: "comparison", duration: 5.0, vh: 60 }, // Nowa scena
  { id: "process", duration: 4.0, vh: 60 },
  { id: "faq", duration: 5.0, vh: 60 },        // Nowa scena
  { id: "contact", duration: 6.0, vh: 90 },
];

export const TOTAL_VH = TIMELINE.reduce((acc, curr) => acc + curr.vh, 0);