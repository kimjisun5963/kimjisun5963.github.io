export type Work = {
    id : number;
    category : "Web" | "Editorial" | "Content" | "Study";
    title : string;
    desc : string;
    color : string;
    textColor : string;
}

export const works: Work[] = [
  { id: 1, category: "Web", title: "[현 직장 프로젝트]", desc: "React 기반 웹", color: "#2563eb", textColor: "#ffffff" },
  { id: 2, category: "Web", title: "[외주 사이트]", desc: "디자인 · 퍼블리싱", color: "#dbeafe", textColor: "#1e40af" },
  { id: 3, category: "Editorial", title: "[책자 디자인]", desc: "편집 디자인", color: "#e2e8f0", textColor: "#0f172a" },
  { id: 4, category: "Editorial", title: "[리플렛 디자인]", desc: "정보 정리와 레이아웃", color: "#bfdbfe", textColor: "#1e3a8a" },
  { id: 5, category: "Content", title: "[카드뉴스]", desc: "콘텐츠 디자인", color: "#1e3a8a", textColor: "#ffffff" },
  { id: 6, category: "Study", title: "[학원 프로젝트]", desc: "풀스택 과정", color: "#eff6ff", textColor: "#1e40af" },
];