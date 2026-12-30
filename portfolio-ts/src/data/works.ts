export type Work = {
  id: number;
  category: "Web" | "Editorial" | "Content" | "Study";
  title: string;
  desc: string;
  color: string;
  textColor: string;
  images?: string[];
  intro?: string;
  role?: string;
  result?: string;
  links?: { label: string; url: string }[];
};

const slides = (...names: string[]) => names.map((n) => `/images/slide/${n}.png`);
const pages = (folder: string, count: number) =>
  Array.from({ length: count }, (_, i) =>
    `/images/works/${folder}/${String(i + 1).padStart(2, "0")}.jpg`);

const base = { color: "#dbeafe", textColor: "#1e40af" };
const card = { ...base, category: "Content" as const, desc: "인포그래픽 카드뉴스",
  intro: "통계와 복잡한 정보를 시각 자료로 재구성" };
const print = { ...base, category: "Editorial" as const };

export const works: Work[] = [
  { ...base, id: 1, category: "Web", title: "보케어", desc: "고객관리 프로그램(CRM)",
    images: slides("4-1", "4-2", "4-3", "4-4"),
    intro: "보험설계사의 업무를 돕는 고객관리 시스템",
    role: "시스템 기획·구성, 웹페이지·콘텐츠 디자인, 퍼블리싱",
    links: [{ label: "홈페이지", url: "https://www.bocare.co.kr" }] },
  { ...base, id: 2, category: "Web", title: "유니테크노", desc: "홈페이지 리뉴얼",
    images: slides("6-0", "6-2", "6-3"), role: "리뉴얼 디자인 및 퍼블리싱",
    links: [{ label: "홈페이지", url: "https://www.unitekno.co.kr" }] },
  { ...base, id: 3, category: "Web", title: "다오", desc: "홈페이지 제작",
    images: slides("5-0", "5-1", "5-2", "5-3", "5-4"), role: "디자인 및 퍼블리싱",
    links: [{ label: "홈페이지", url: "https://da-o.co.kr/index.aspx" }] },
  { ...print, id: 4, title: "리플렛 01", desc: "리플렛 디자인", images: pages("leaflet01", 7) },
  { ...print, id: 5, title: "책자 01", desc: "편집 디자인", images: pages("book01", 5),
    role: "클라이언트와 직접 소통하며 맞춤 디자인" },
  { ...print, id: 6, title: "달력", desc: "달력 디자인", images: pages("calendar", 7) },
  { ...print, id: 7, title: "로고", desc: "브랜드 로고", images: pages("logo", 3) },
  { ...card, id: 8, title: "카드뉴스 01", images: pages("cardnews01", 5) },
  { ...card, id: 9, title: "카드뉴스 02", images: pages("cardnews02", 5) },
  { ...base, id: 10, category: "Study", title: "견강할고양", desc: "KDT 최우수상 · 5인 팀",
    images: slides("3-0", "3-1", "3-2", "3-3", "3-4", "3-5", "3-6"),
    intro: "동물병원 예약 중계 플랫폼",
    role: "진료 일정 비활성화, 회원관리, 대시보드 차트", result: "KDT 팀프로젝트 최우수상",
    links: [{ label: "GitHub", url: "https://github.com/kimjisun5963/Animal_Hospital_Reservation" },
      { label: "상세 PDF", url: "https://drive.google.com/file/d/1KvCtl5SKhY5vYS1g2CWQ5r1DrTJaPc9F/view" }] },
  { ...base, id: 11, category: "Study", title: "원픽", desc: "팀장 · 5인 팀",
    images: slides("2-0", "2-1", "2-2", "2-3", "2-4"),
    intro: "구직자와 기업을 잇는 REST API 플랫폼",
    role: "팀장, JWT 로그인, 회원정보, 공고 검색",
    links: [{ label: "GitHub", url: "https://github.com/kimjisun5963/mini2" },
      { label: "상세 PDF", url: "https://drive.google.com/file/d/1Akx_9ZywNQ69rWRv4Zbit8aM6mLDatQD/view" }] },
];