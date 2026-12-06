import type { Locale } from "@/types";
import type { ZoneId } from "./layout";

/** Text for the 3D world's interface, in every supported language. */
export interface WorldStrings {
  enterWorld: string;
  enterWorldHint: string;
  title: string;
  loading: string;
  boot: string[];
  ready: string;
  enter: string;
  exit: string;
  fullscreen: string;
  exitFullscreen: string;
  help: string;
  graphics: string;
  high: string;
  low: string;
  lowered: string;
  explore: string;
  exploreTouch: string;
  resume: string;
  paused: string;
  clickToLook: string;
  dragToLook: string;
  jump: string;
  fastTravel: string;
  map: string;
  close: string;
  noWebgl: string;
  backToPortfolio: string;
  controlsTitle: string;
  desktopControls: [string, string][];
  touchControls: [string, string][];
  zones: Record<ZoneId | "city", string>;
  viewInPortfolio: string;
  openProject: string;
  contactForm: string;
  downloadCv: string;
  issued: string;
  related: string;
  relatedProjects: string;
  relatedCertificates: string;
  stack: string;
  workflow: string;
  classified: string;
  fullSize: string;
  classifiedText: string;
  intro: string;
  identity: string;
  stats: string;
  email: string;
  social: string;
  skills: Record<string, string>;
}

const en: WorldStrings = {
  enterWorld: "Enter 3D World",
  enterWorldHint: "Explore this portfolio as a playable cyber city",
  title: "CYBER WORLD",
  loading: "Loading world",
  boot: ["Mounting city grid", "Compiling shaders", "Linking data network", "Loading exhibits", "Securing perimeter"],
  ready: "World online",
  enter: "Enter World",
  exit: "Back to portfolio",
  fullscreen: "Enter fullscreen",
  exitFullscreen: "Exit fullscreen",
  help: "Controls",
  graphics: "Graphics",
  high: "High",
  low: "Performance",
  lowered: "Graphics lowered to keep the world smooth",
  explore: "to explore",
  exploreTouch: "Explore",
  resume: "Resume",
  paused: "Paused",
  clickToLook: "Click to look around",
  dragToLook: "Drag to look around",
  jump: "Jump",
  fastTravel: "Fast travel",
  map: "Map",
  close: "Close",
  noWebgl: "This browser can't display the 3D world (WebGL is unavailable). The normal portfolio has everything.",
  backToPortfolio: "Back to portfolio",
  controlsTitle: "How to explore",
  desktopControls: [
    ["W A S D", "Move"],
    ["Mouse", "Look around"],
    ["Shift", "Sprint"],
    ["Space", "Jump"],
    ["E", "Interact"],
    ["1 – 7", "Fast travel"],
    ["Esc", "Release mouse / close panel"],
  ],
  touchControls: [
    ["Left stick", "Move (push fully to sprint)"],
    ["Drag", "Look around"],
    ["Jump", "Jump"],
    ["Explore", "Interact"],
  ],
  zones: {
    home: "Home",
    skills: "Skills",
    projects: "Projects",
    experience: "Experience",
    education: "Education",
    certificates: "Certificates",
    contact: "Contact",
    city: "Cyber City",
  },
  viewInPortfolio: "View in portfolio",
  openProject: "Open project page",
  contactForm: "Open contact form",
  downloadCv: "Download CV",
  issued: "Issued",
  related: "Related skills",
  relatedProjects: "Projects",
  relatedCertificates: "Certificates",
  stack: "Stack",
  workflow: "Workflow",
  classified: "CLASSIFIED",
  fullSize: "Full size",
  classifiedText: "The next project is in development. Check back soon.",
  intro: "Introduction",
  identity: "Identity",
  stats: "Records",
  email: "Email",
  social: "Channels",
  skills: {
    cybersecurity: "My core focus: finding and fixing security weaknesses in web applications and systems.",
    pentest: "Hands-on offensive testing in authorized labs, from reconnaissance to exploitation and reporting.",
    networking: "How data moves: protocols, traffic analysis and network fundamentals from Cisco training.",
    python: "My language for security tooling, automation and the AI-assisted projects on show here.",
    javascript: "Modern web development with JavaScript, TypeScript, React and Next.js.",
    ai: "Local LLMs, retrieval-augmented generation and AI agents applied to security work.",
    devops: "Containers, Linux, version control and edge deployment that keep projects running.",
    software: "Full-stack software engineering with Java, Spring Boot, REST APIs and PostgreSQL.",
  },
};

const km: WorldStrings = {
  ...en,
  enterWorld: "ចូលពិភព 3D",
  enterWorldHint: "ស្វែងយល់ពីផលប័ត្រនេះជាទីក្រុងសាយប័រដែលអាចលេងបាន",
  title: "ពិភពសាយប័រ",
  loading: "កំពុងផ្ទុកពិភព",
  ready: "ពិភពរួចរាល់",
  enter: "ចូលពិភព",
  exit: "ត្រឡប់ទៅផលប័ត្រ",
  fullscreen: "ពេញអេក្រង់",
  exitFullscreen: "ចាកចេញពីពេញអេក្រង់",
  help: "ការបញ្ជា",
  graphics: "ក្រាហ្វិក",
  high: "ខ្ពស់",
  low: "ល្បឿន",
  lowered: "បានបន្ថយក្រាហ្វិក ដើម្បីឱ្យរលូន",
  explore: "ដើម្បីមើល",
  exploreTouch: "មើល",
  resume: "បន្ត",
  paused: "បានផ្អាក",
  clickToLook: "ចុចដើម្បីមើលជុំវិញ",
  dragToLook: "អូសដើម្បីមើលជុំវិញ",
  jump: "លោត",
  fastTravel: "ធ្វើដំណើររហ័ស",
  map: "ផែនទី",
  close: "បិទ",
  noWebgl: "កម្មវិធីរុករកនេះមិនអាចបង្ហាញពិភព 3D បានទេ។ ផលប័ត្រធម្មតាមានព័ត៌មានទាំងអស់។",
  backToPortfolio: "ត្រឡប់ទៅផលប័ត្រ",
  controlsTitle: "របៀបរុករក",
  desktopControls: [
    ["W A S D", "ផ្លាស់ទី"],
    ["កណ្ដុរ", "មើលជុំវិញ"],
    ["Shift", "រត់"],
    ["Space", "លោត"],
    ["E", "ធ្វើអន្តរកម្ម"],
    ["1 – 7", "ធ្វើដំណើររហ័ស"],
    ["Esc", "លែងកណ្ដុរ / បិទផ្ទាំង"],
  ],
  touchControls: [
    ["ដំបងឆ្វេង", "ផ្លាស់ទី"],
    ["អូស", "មើលជុំវិញ"],
    ["លោត", "លោត"],
    ["មើល", "ធ្វើអន្តរកម្ម"],
  ],
  zones: {
    home: "ទំព័រដើម",
    skills: "ជំនាញ",
    projects: "គម្រោង",
    experience: "បទពិសោធន៍",
    education: "ការអប់រំ",
    certificates: "វិញ្ញាបនបត្រ",
    contact: "ទំនាក់ទំនង",
    city: "ទីក្រុងសាយប័រ",
  },
  viewInPortfolio: "មើលក្នុងផលប័ត្រ",
  openProject: "បើកទំព័រគម្រោង",
  contactForm: "បើកទម្រង់ទំនាក់ទំនង",
  downloadCv: "ទាញយក CV",
  issued: "ចេញនៅ",
  related: "ជំនាញពាក់ព័ន្ធ",
  relatedProjects: "គម្រោង",
  relatedCertificates: "វិញ្ញាបនបត្រ",
  stack: "បច្ចេកវិទ្យា",
  workflow: "លំហូរការងារ",
  classifiedText: "គម្រោងបន្ទាប់កំពុងអភិវឌ្ឍ។",
  fullSize: "ទំហំពេញ",
  intro: "សេចក្ដីផ្ដើម",
  identity: "អត្តសញ្ញាណ",
  stats: "កំណត់ត្រា",
  email: "អ៊ីមែល",
  social: "បណ្ដាញ",
};

const ko: WorldStrings = {
  ...en,
  enterWorld: "3D 월드 입장",
  enterWorldHint: "플레이 가능한 사이버 도시로 포트폴리오를 탐험하세요",
  title: "사이버 월드",
  loading: "월드 불러오는 중",
  ready: "월드 온라인",
  enter: "월드 입장",
  exit: "포트폴리오로 돌아가기",
  fullscreen: "전체 화면",
  exitFullscreen: "전체 화면 종료",
  help: "조작법",
  graphics: "그래픽",
  high: "고품질",
  low: "성능 우선",
  lowered: "부드러운 진행을 위해 그래픽을 낮췄습니다",
  explore: "탐색",
  exploreTouch: "탐색",
  resume: "계속",
  paused: "일시 정지",
  clickToLook: "클릭하여 둘러보기",
  dragToLook: "드래그하여 둘러보기",
  jump: "점프",
  fastTravel: "빠른 이동",
  map: "지도",
  close: "닫기",
  noWebgl: "이 브라우저는 3D 월드를 표시할 수 없습니다(WebGL 미지원). 일반 포트폴리오에 모든 내용이 있습니다.",
  backToPortfolio: "포트폴리오로 돌아가기",
  controlsTitle: "탐험 방법",
  desktopControls: [
    ["W A S D", "이동"],
    ["마우스", "둘러보기"],
    ["Shift", "달리기"],
    ["Space", "점프"],
    ["E", "상호작용"],
    ["1 – 7", "빠른 이동"],
    ["Esc", "마우스 해제 / 패널 닫기"],
  ],
  touchControls: [
    ["왼쪽 스틱", "이동 (끝까지 밀면 달리기)"],
    ["드래그", "둘러보기"],
    ["점프", "점프"],
    ["탐색", "상호작용"],
  ],
  zones: {
    home: "홈",
    skills: "기술",
    projects: "프로젝트",
    experience: "경력",
    education: "학력",
    certificates: "수료증",
    contact: "연락처",
    city: "사이버 시티",
  },
  viewInPortfolio: "포트폴리오에서 보기",
  openProject: "프로젝트 페이지 열기",
  contactForm: "연락 양식 열기",
  downloadCv: "CV 다운로드",
  issued: "발급일",
  related: "관련 기술",
  relatedProjects: "프로젝트",
  relatedCertificates: "수료증",
  stack: "기술 스택",
  workflow: "워크플로",
  classifiedText: "다음 프로젝트를 개발 중입니다.",
  fullSize: "원본 크기",
  intro: "소개",
  identity: "신원",
  stats: "기록",
  email: "이메일",
  social: "채널",
};

export const worldStrings: Record<Locale, WorldStrings> = { en, km, ko };
