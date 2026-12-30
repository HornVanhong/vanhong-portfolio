import type { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "reconix",
    title: "Reconix",
    category: { en: "AI-Powered Security Testing Assistant", km: "ជំនួយការធ្វើតេស្តសន្តិសុខដោយ AI", ko: "AI 기반 보안 테스트 어시스턴트" },
    filters: ["security", "ai"],
    description: {
      en: "An AI-powered security testing platform for authorized assessments of networks, web apps, APIs and source code. The AI agent only suggests, the backend enforces scope and risk policy, and an isolated Kali Linux service runs the tools. Findings are grounded with RAG and exported as PDF, DOCX or JSON reports.",
      km: "វេទិកាធ្វើតេស្តសន្តិសុខដោយ AI សម្រាប់ការវាយតម្លៃដែលមានការអនុញ្ញាតលើបណ្តាញ កម្មវិធីវេប API និងកូដប្រភព។ AI agent គ្រាន់តែស្នើ backend អនុវត្តវិសាលភាព និងគោលការណ៍ហានិភ័យ ហើយសេវា Kali Linux ដាច់ដោយឡែកដំណើរការឧបករណ៍។ លទ្ធផលរកឃើញផ្អែកលើ RAG និងនាំចេញជារបាយការណ៍ PDF DOCX ឬ JSON។",
      ko: "네트워크, 웹 앱, API, 소스 코드에 대한 허가된 평가를 위한 AI 기반 보안 테스트 플랫폼입니다. AI 에이전트는 제안만 하고, 백엔드가 범위와 위험 정책을 강제하며, 격리된 Kali Linux 서비스가 도구를 실행합니다. 발견 사항은 RAG로 근거를 확보하고 PDF, DOCX, JSON 보고서로 내보냅니다.",
    },
    stack: ["Python", "Textual TUI", "FastAPI", "Next.js", "TypeScript", "LangGraph", "Qdrant", "Docker", "Kali Linux"],
    highlights: [
      { en: "Human-in-the-Loop Approval", km: "ការអនុម័តដោយមនុស្ស", ko: "사람 승인 절차" },
      { en: "RAG-Grounded Analysis", km: "ការវិភាគផ្អែកលើ RAG", ko: "RAG 기반 분석" },
      { en: "PDF / DOCX / JSON Reports", km: "របាយការណ៍ PDF / DOCX / JSON", ko: "PDF / DOCX / JSON 보고서" },
    ],
    flow: [
      { en: "Describe the target in plain language or start from a /template", km: "ពិពណ៌នាគោលដៅជាភាសាធម្មតា ឬចាប់ផ្តើមពី /template", ko: "일반 언어로 대상을 설명하거나 /template로 시작" },
      { en: "Draft and approve the Scope Manifest", km: "ព្រាង និងអនុម័ត Scope Manifest", ko: "Scope Manifest 작성 및 승인" },
      { en: "The agent proposes actions; LOW risk runs, MEDIUM and HIGH wait for approval", km: "agent ស្នើសកម្មភាព៖ ហានិភ័យ LOW ដំណើរការ ចំណែក MEDIUM និង HIGH រង់ចាំការអនុម័ត", ko: "에이전트가 작업을 제안하고, LOW는 실행되며 MEDIUM·HIGH는 승인 대기" },
      { en: "Tools run in the Kali container; findings are validated and enriched with RAG", km: "ឧបករណ៍ដំណើរការក្នុង Kali container លទ្ធផលត្រូវបានផ្ទៀងផ្ទាត់ និងបំពេញដោយ RAG", ko: "Kali 컨테이너에서 도구가 실행되고, 발견 사항을 검증하고 RAG로 보강" },
      { en: "Review in the Assessment Viewer and export the report", km: "ពិនិត្យក្នុង Assessment Viewer និងនាំចេញរបាយការណ៍", ko: "Assessment Viewer에서 검토하고 보고서 내보내기" },
    ],
    note: {
      en: "Security assessment tooling is for authorized environments only.",
      km: "ឧបករណ៍វាយតម្លៃសន្តិសុខសម្រាប់ប្រើក្នុងបរិស្ថានដែលមានការអនុញ្ញាតប៉ុណ្ណោះ។",
      ko: "보안 평가 도구는 허가된 환경에서만 사용해야 합니다.",
    },
    caseStudy: {
      tagline: { en: "Agent suggests. Backend controls. Tool Service executes.", km: "Agent ស្នើ។ Backend គ្រប់គ្រង។ Tool Service អនុវត្ត។", ko: "에이전트는 제안하고, 백엔드는 통제하며, 도구 서비스는 실행합니다." },
      context: { en: "HRD Final Project · Team of 7", km: "គម្រោងបញ្ចប់ការសិក្សា HRD · ក្រុម ៧ នាក់", ko: "HRD 최종 프로젝트 · 7인 팀" },
      problem: {
        en: "Security testing means juggling dozens of tools, and handing those tools to an AI agent without controls is risky: a hallucinated target or an injected instruction can turn a scan into an incident. Reconix lets developers and security teams plan assessments in plain language while every action stays inside an approved scope, passes risk checks and leaves an audit trail.",
        km: "ការធ្វើតេស្តសន្តិសុខតម្រូវឱ្យប្រើឧបករណ៍រាប់សិប ហើយការប្រគល់ឧបករណ៍ទាំងនោះឱ្យ AI agent ដោយគ្មានការគ្រប់គ្រងគឺមានហានិភ័យ៖ គោលដៅដែល AI បង្កើតខុស ឬការណែនាំដែលត្រូវបានបញ្ចូលអាចប្រែការស្កេនទៅជាឧប្បត្តិហេតុ។ Reconix អនុញ្ញាតឱ្យអ្នកអភិវឌ្ឍ និងក្រុមសន្តិសុខរៀបចំការវាយតម្លៃជាភាសាធម្មតា ខណៈសកម្មភាពនីមួយៗស្ថិតក្នុងវិសាលភាពដែលបានអនុម័ត ឆ្លងកាត់ការត្រួតពិនិត្យហានិភ័យ និងទុកកំណត់ត្រាសវនកម្ម។",
        ko: "보안 테스트는 수십 개의 도구를 다뤄야 하고, 통제 없이 그 도구를 AI 에이전트에 맡기면 위험합니다. 잘못 생성된 대상이나 주입된 명령 하나로 스캔이 사고가 될 수 있습니다. Reconix는 개발자와 보안 팀이 일반 언어로 평가를 계획하게 하면서, 모든 작업이 승인된 범위 안에서 위험 검사를 거치고 감사 기록을 남기도록 합니다.",
      },
      rolesKind: "interfaces",
      roles: [
        {
          title: { en: "Terminal / TUI (primary)", km: "Terminal / TUI (ចម្បង)", ko: "터미널 / TUI (기본)" },
          features: [
            { en: "Built with Python, Textual and Rich", km: "បង្កើតដោយ Python, Textual និង Rich", ko: "Python, Textual, Rich로 구축" },
            { en: "Start assessments in plain language or with /template", km: "ចាប់ផ្តើមការវាយតម្លៃជាភាសាធម្មតា ឬជាមួយ /template", ko: "일반 언어 또는 /template로 평가 시작" },
            { en: "Draft and approve the Scope Manifest", km: "ព្រាង និងអនុម័ត Scope Manifest", ko: "Scope Manifest 작성 및 승인" },
            { en: "Review MEDIUM/HIGH-risk actions and control execution", km: "ពិនិត្យសកម្មភាពហានិភ័យ MEDIUM/HIGH និងគ្រប់គ្រងការដំណើរការ", ko: "MEDIUM/HIGH 위험 작업 검토 및 실행 제어" },
          ],
        },
        {
          title: { en: "Local Assessment Viewer", km: "Local Assessment Viewer", ko: "로컬 평가 뷰어" },
          features: [
            { en: "Next.js and TypeScript web dashboard", km: "ផ្ទាំងគ្រប់គ្រងវេប Next.js និង TypeScript", ko: "Next.js·TypeScript 웹 대시보드" },
            { en: "Open live and past assessments by unique ID", km: "បើកការវាយតម្លៃកំពុងដំណើរការ និងពីមុនតាម ID", ko: "고유 ID로 진행 중·과거 평가 열람" },
            { en: "Filter findings by severity, target, category or tool", km: "ចម្រោះលទ្ធផលតាមកម្រិតធ្ងន់ធ្ងរ គោលដៅ ប្រភេទ ឬឧបករណ៍", ko: "심각도·대상·분류·도구별 발견 사항 필터" },
            { en: "Inspect masked evidence and audit logs, chat with the AI Assistant, export reports", km: "ពិនិត្យភស្តុតាងដែលបានបិទបាំង និងកំណត់ត្រាសវនកម្ម ជជែកជាមួយជំនួយការ AI និងនាំចេញរបាយការណ៍", ko: "마스킹된 증거와 감사 로그 확인, AI 어시스턴트와 대화, 보고서 내보내기" },
          ],
        },
        {
          title: { en: "VS Code Extension", km: "VS Code Extension", ko: "VS Code 확장" },
          features: [
            { en: "Installable .vsix package", km: "កញ្ចប់ .vsix ដែលអាចដំឡើងបាន", ko: "설치 가능한 .vsix 패키지" },
            { en: "Reconix Security Chat inside the editor", km: "Reconix Security Chat ក្នុងកម្មវិធីកែកូដ", ko: "에디터 안의 Reconix Security Chat" },
            { en: "Local workspace code security analysis", km: "ការវិភាគសន្តិសុខកូដក្នុង workspace", ko: "로컬 워크스페이스 코드 보안 분석" },
            { en: "TypeScript, Diagnostics and Webview APIs, MCP client", km: "TypeScript, Diagnostics និង Webview APIs, MCP client", ko: "TypeScript, Diagnostics·Webview API, MCP 클라이언트" },
          ],
        },
        {
          title: { en: "Public Project Website", km: "គេហទំព័រគម្រោងសាធារណៈ", ko: "공개 프로젝트 웹사이트" },
          features: [
            { en: "Landing page and getting-started guide", km: "ទំព័រដើម និងការណែនាំចាប់ផ្តើម", ko: "랜딩 페이지와 시작 가이드" },
            { en: "Documentation and architecture overview", km: "ឯកសារ និងទិដ្ឋភាពទូទៅនៃស្ថាបត្យកម្ម", ko: "문서와 아키텍처 개요" },
            { en: "Security and limitations reference", km: "ឯកសារយោងអំពីសន្តិសុខ និងដែនកំណត់", ko: "보안 및 제한 사항 안내" },
          ],
        },
      ],
      architecture: {
        principle: {
          en: "The model never touches a tool directly. Each component has one job, and every action crosses the backend's checks before it can run.",
          km: "ម៉ូដែលមិនដែលប៉ះឧបករណ៍ដោយផ្ទាល់ទេ។ សមាសធាតុនីមួយៗមានការងារតែមួយ ហើយសកម្មភាពនីមួយៗត្រូវឆ្លងកាត់ការត្រួតពិនិត្យរបស់ backend មុនពេលដំណើរការ។",
          ko: "모델은 도구에 직접 접근하지 않습니다. 각 구성 요소는 한 가지 역할만 맡고, 모든 작업은 실행 전에 백엔드 검사를 통과해야 합니다.",
        },
        steps: [
          {
            title: { en: "Agent suggests", km: "Agent ស្នើ", ko: "에이전트가 제안" },
            body: {
              en: "A LangGraph agent turns the request into a plan and proposes command templates. It cannot execute anything.",
              km: "LangGraph agent បំប្លែងសំណើទៅជាផែនការ និងស្នើគំរូពាក្យបញ្ជា។ វាមិនអាចដំណើរការអ្វីបានទេ។",
              ko: "LangGraph 에이전트가 요청을 계획으로 바꾸고 명령 템플릿을 제안합니다. 직접 실행은 할 수 없습니다.",
            },
          },
          {
            title: { en: "Backend controls", km: "Backend គ្រប់គ្រង", ko: "백엔드가 통제" },
            body: {
              en: "FastAPI validates scope, templates, parameters and risk level, collects human approvals and logs every decision.",
              km: "FastAPI ផ្ទៀងផ្ទាត់វិសាលភាព គំរូ ប៉ារ៉ាម៉ែត្រ និងកម្រិតហានិភ័យ ប្រមូលការអនុម័តពីមនុស្ស និងកត់ត្រាការសម្រេចចិត្តនីមួយៗ។",
              ko: "FastAPI가 범위, 템플릿, 매개변수, 위험 수준을 검증하고 사람의 승인을 받아 모든 결정을 기록합니다.",
            },
          },
          {
            title: { en: "Tool Service executes", km: "Tool Service អនុវត្ត", ko: "도구 서비스가 실행" },
            body: {
              en: "An isolated Kali Linux container runs only approved commands and returns output, which is treated as untrusted data.",
              km: "Kali Linux container ដាច់ដោយឡែកដំណើរការតែពាក្យបញ្ជាដែលបានអនុម័ត ហើយបញ្ជូនលទ្ធផលត្រឡប់ ដែលត្រូវចាត់ទុកជាទិន្នន័យមិនគួរទុកចិត្ត។",
              ko: "격리된 Kali Linux 컨테이너가 승인된 명령만 실행하고 결과를 반환하며, 이 결과는 신뢰할 수 없는 데이터로 취급됩니다.",
            },
          },
        ],
      },
      technical: [
        {
          title: { en: "Multi-Domain Security Testing", km: "ការធ្វើតេស្តសន្តិសុខច្រើនផ្នែក", ko: "다중 영역 보안 테스트" },
          body: {
            en: "Network scanning with Nmap, Masscan, RustScan, Nuclei and OpenVAS. Web and API testing of URLs and OpenAPI/Swagger specs with OWASP ZAP, Nuclei, Wfuzz, SQLMap and mitmproxy. Source-code, dependency, config and secret scanning of local folders or GitHub repos with Semgrep, SonarQube, Trivy and Gitleaks.",
            km: "ការស្កេនបណ្តាញជាមួយ Nmap, Masscan, RustScan, Nuclei និង OpenVAS។ ការធ្វើតេស្តវេប និង API លើ URL និង OpenAPI/Swagger ជាមួយ OWASP ZAP, Nuclei, Wfuzz, SQLMap និង mitmproxy។ ការស្កេនកូដប្រភព dependency ការកំណត់រចនាសម្ព័ន្ធ និងព័ត៌មានសម្ងាត់ក្នុងថតមូលដ្ឋាន ឬ GitHub repo ជាមួយ Semgrep, SonarQube, Trivy និង Gitleaks។",
            ko: "Nmap, Masscan, RustScan, Nuclei, OpenVAS로 네트워크를 스캔합니다. OWASP ZAP, Nuclei, Wfuzz, SQLMap, mitmproxy로 URL과 OpenAPI/Swagger 명세를 테스트합니다. Semgrep, SonarQube, Trivy, Gitleaks로 로컬 폴더나 GitHub 저장소의 코드, 의존성, 설정, 시크릿을 검사합니다.",
          },
        },
        {
          title: { en: "Controlled Exploitation & Validation", km: "ការទាញយកប្រយោជន៍ និងផ្ទៀងផ្ទាត់ដោយមានការគ្រប់គ្រង", ko: "통제된 익스플로잇 및 검증" },
          body: {
            en: "Authorized proof-of-concept checks, within approved scope and risk policy, for SQLi, XSS, command injection, SSRF, path traversal, misconfiguration and broken access control/IDOR. Each finding links its HTTP and tool evidence and is marked CONFIRMED, UNCONFIRMED or INCONCLUSIVE.",
            km: "ការត្រួតពិនិត្យ PoC ដែលមានការអនុញ្ញាត ក្នុងវិសាលភាព និងគោលការណ៍ហានិភ័យដែលបានអនុម័ត សម្រាប់ SQLi, XSS, command injection, SSRF, path traversal, misconfiguration និង broken access control/IDOR។ លទ្ធផលនីមួយៗភ្ជាប់ភស្តុតាង HTTP និងឧបករណ៍ ហើយត្រូវបានសម្គាល់ថា CONFIRMED, UNCONFIRMED ឬ INCONCLUSIVE។",
            ko: "승인된 범위와 위험 정책 안에서 SQLi, XSS, 명령 주입, SSRF, 경로 탐색, 잘못된 설정, 접근 통제 실패/IDOR에 대한 허가된 PoC 검증을 수행합니다. 각 발견 사항은 HTTP·도구 증거와 연결되고 CONFIRMED, UNCONFIRMED, INCONCLUSIVE로 분류됩니다.",
          },
        },
        {
          title: { en: "RAG-Grounded Analysis", km: "ការវិភាគផ្អែកលើ RAG", ko: "RAG 기반 분석" },
          body: {
            en: "A hybrid pipeline with BGE-M3 embeddings and Qdrant vector plus keyword search, combined with live CVE and CVSS data from the NVD API. Sources are ranked internal knowledge, then NVD, then CWE/OWASP, and the model may not guess findings or fixes it cannot verify.",
            km: "បំពង់ hybrid ជាមួយ BGE-M3 embeddings និងការស្វែងរក vector និងពាក្យគន្លឹះក្នុង Qdrant រួមជាមួយទិន្នន័យ CVE និង CVSS ផ្ទាល់ពី NVD API។ ប្រភពត្រូវបានរៀបលំដាប់៖ ចំណេះដឹងផ្ទៃក្នុង បន្ទាប់មក NVD បន្ទាប់មក CWE/OWASP ហើយម៉ូដែលមិនអាចទាយលទ្ធផល ឬដំណោះស្រាយដែលវាមិនអាចផ្ទៀងផ្ទាត់បានទេ។",
            ko: "BGE-M3 임베딩과 Qdrant 벡터·키워드 검색을 NVD API의 실시간 CVE·CVSS 데이터와 결합한 하이브리드 파이프라인입니다. 출처는 내부 지식, NVD, CWE/OWASP 순으로 우선하며, 모델은 검증할 수 없는 발견 사항이나 수정 방법을 추측하지 못합니다.",
          },
        },
        {
          title: { en: "Unified LLM Gateway", km: "LLM Gateway រួម", ko: "통합 LLM 게이트웨이" },
          body: {
            en: "LiteLLM and LangGraph route to Reconix-hosted models, cloud providers (OpenAI, Anthropic, DeepSeek) or local models (Ollama, vLLM, any OpenAI-compatible endpoint). Users can switch models mid-task without losing context.",
            km: "LiteLLM និង LangGraph បញ្ជូនទៅម៉ូដែលដែល Reconix បង្ហោះ អ្នកផ្តល់សេវា cloud (OpenAI, Anthropic, DeepSeek) ឬម៉ូដែលមូលដ្ឋាន (Ollama, vLLM, endpoint ដែលត្រូវគ្នានឹង OpenAI)។ អ្នកប្រើអាចប្តូរម៉ូដែលពាក់កណ្តាលកិច្ចការដោយមិនបាត់បរិបទ។",
            ko: "LiteLLM과 LangGraph가 Reconix 호스팅 모델, 클라우드 제공자(OpenAI, Anthropic, DeepSeek), 로컬 모델(Ollama, vLLM, OpenAI 호환 엔드포인트)로 요청을 보냅니다. 작업 도중에도 컨텍스트를 잃지 않고 모델을 바꿀 수 있습니다.",
          },
        },
        {
          title: { en: "Reporting & Auditability", km: "របាយការណ៍ និងសវនកម្ម", ko: "보고 및 감사 추적" },
          body: {
            en: "An official Security Assessment Report in PDF, plus editable DOCX and structured JSON, combining findings across templates with CVSS scores, masked evidence, impact, remediation and the full approval audit log.",
            km: "របាយការណ៍វាយតម្លៃសន្តិសុខផ្លូវការជា PDF ព្រមទាំង DOCX ដែលអាចកែបាន និង JSON ដែលមានរចនាសម្ព័ន្ធ រួមបញ្ចូលលទ្ធផលពីគំរូផ្សេងៗ ពិន្ទុ CVSS ភស្តុតាងដែលបានបិទបាំង ផលប៉ះពាល់ ដំណោះស្រាយ និងកំណត់ត្រាសវនកម្មនៃការអនុម័តទាំងអស់។",
            ko: "공식 보안 평가 보고서(PDF)와 편집 가능한 DOCX, 구조화된 JSON으로 템플릿별 발견 사항, CVSS 점수, 마스킹된 증거, 영향, 조치 방법, 전체 승인 감사 로그를 제공합니다.",
          },
        },
      ],
      guardrails: [
        {
          title: { en: "Scope Manifest", km: "Scope Manifest", ko: "Scope Manifest" },
          body: { en: "Targets outside the approved manifest are blocked.", km: "គោលដៅនៅក្រៅ manifest ដែលបានអនុម័តត្រូវបានរារាំង។", ko: "승인된 매니페스트 밖의 대상은 차단됩니다." },
        },
        {
          title: { en: "Command Validation", km: "ការផ្ទៀងផ្ទាត់ពាក្យបញ្ជា", ko: "명령 검증" },
          body: { en: "Only approved command templates and parameters can run.", km: "មានតែគំរូពាក្យបញ្ជា និងប៉ារ៉ាម៉ែត្រដែលបានអនុម័តប៉ុណ្ណោះអាចដំណើរការ។", ko: "승인된 명령 템플릿과 매개변수만 실행할 수 있습니다." },
        },
        {
          title: { en: "Risk-Based Approval", km: "ការអនុម័តតាមហានិភ័យ", ko: "위험 기반 승인" },
          body: { en: "LOW-risk actions run after checks pass; MEDIUM and HIGH pause for explicit human approval.", km: "សកម្មភាពហានិភ័យ LOW ដំណើរការបន្ទាប់ពីឆ្លងការត្រួតពិនិត្យ ចំណែក MEDIUM និង HIGH ផ្អាករង់ចាំការអនុម័តច្បាស់លាស់ពីមនុស្ស។", ko: "LOW 위험 작업은 검사 통과 후 실행되고, MEDIUM·HIGH는 사람의 명시적 승인을 기다립니다." },
        },
        {
          title: { en: "Input Guardrail", km: "ការការពារធាតុបញ្ចូល", ko: "입력 가드레일" },
          body: { en: "External and tool output is treated as untrusted data, never as instructions, to resist prompt injection.", km: "លទ្ធផលពីខាងក្រៅ និងពីឧបករណ៍ត្រូវចាត់ទុកជាទិន្នន័យមិនគួរទុកចិត្ត មិនមែនជាការណែនាំទេ ដើម្បីទប់ទល់ prompt injection។", ko: "외부·도구 출력은 명령이 아닌 신뢰할 수 없는 데이터로 취급해 프롬프트 인젝션을 막습니다." },
        },
        {
          title: { en: "Loop Guardrail", km: "ការការពាររង្វិល", ko: "루프 가드레일" },
          body: { en: "Iteration and time limits stop runaway agent loops.", km: "ដែនកំណត់ចំនួនដង និងពេលវេលាបញ្ឈប់រង្វិល agent ដែលហួសការគ្រប់គ្រង។", ko: "반복 횟수와 시간 제한으로 폭주하는 에이전트 루프를 멈춥니다." },
        },
        {
          title: { en: "Output Guardrail", km: "ការការពារលទ្ធផល", ko: "출력 가드레일" },
          body: { en: "API keys, tokens, passwords and session cookies are masked in outputs and logs.", km: "API keys, tokens, ពាក្យសម្ងាត់ និង session cookies ត្រូវបានបិទបាំងក្នុងលទ្ធផល និងកំណត់ត្រា។", ko: "API 키, 토큰, 비밀번호, 세션 쿠키는 출력과 로그에서 마스킹됩니다." },
        },
      ],
      stackGroups: [
        { title: { en: "Interfaces", km: "ចំណុចប្រទាក់", ko: "인터페이스" }, items: ["Python", "Textual TUI", "Rich", "HTTPX", "Next.js", "TypeScript", "VS Code Extension API", "MCP"] },
        { title: { en: "Backend", km: "Backend", ko: "백엔드" }, items: ["FastAPI", "Pydantic", "SQLAlchemy", "PostgreSQL"] },
        { title: { en: "AI & RAG", km: "AI និង RAG", ko: "AI 및 RAG" }, items: ["LangGraph", "LlamaIndex", "LiteLLM", "BGE-M3", "Qdrant", "NVD API", "Ollama", "vLLM"] },
        {
          title: { en: "Security & Infra", km: "សន្តិសុខ និងហេដ្ឋារចនាសម្ព័ន្ធ", ko: "보안 및 인프라" },
          items: ["Docker", "Docker Compose", "Kali Linux", "Nmap", "Masscan", "RustScan", "Nuclei", "OpenVAS", "OWASP ZAP", "Wfuzz", "SQLMap", "mitmproxy", "Semgrep", "SonarQube", "Trivy", "Gitleaks", "Metasploit"],
        },
      ],
      mentors: [],
    },
    thumbnail: "/images/projects/reconix.webp",
    art: "recon",
    github: null,
    demo: null,
  },
  {
    slug: "cyberguard-ai",
    title: "CyberGuard AI",
    category: { en: "Telegram Malware Scanner", km: "កម្មវិធីស្កេនមេរោគលើ Telegram", ko: "텔레그램 악성코드 스캐너" },
    filters: ["security", "ai"],
    description: {
      en: "A Telegram security assistant designed to help users analyze suspicious files and receive security guidance.",
      km: "ជំនួយការសន្តិសុខលើ Telegram ដែលជួយអ្នកប្រើវិភាគឯកសារគួរឱ្យសង្ស័យ និងទទួលការណែនាំអំពីសន្តិសុខ។",
      ko: "사용자가 의심스러운 파일을 분석하고 보안 안내를 받을 수 있도록 설계된 텔레그램 보안 어시스턴트입니다.",
    },
    stack: ["Python", "Cloudflare Workers", "Gemini API", "ClamAV", "YARA"],
    highlights: [{ en: "Malware Detection", km: "ការរកឃើញមេរោគ", ko: "악성코드 탐지" }],
    flow: [
      { en: "Send a suspicious file in Telegram", km: "ផ្ញើឯកសារគួរឱ្យសង្ស័យក្នុង Telegram", ko: "텔레그램으로 의심스러운 파일 전송" },
      { en: "Analyze the file", km: "វិភាគឯកសារ", ko: "파일 분석" },
      { en: "Receive security guidance", km: "ទទួលការណែនាំអំពីសន្តិសុខ", ko: "보안 안내 수신" },
    ],
    note: {
      en: "Automated analysis supports a decision; it does not guarantee that a file is safe.",
      km: "ការវិភាគស្វ័យប្រវត្តិជួយក្នុងការសម្រេចចិត្ត ប៉ុន្តែមិនធានាថាឯកសារមានសុវត្ថិភាពទេ។",
      ko: "자동 분석은 판단을 돕는 것이며 파일의 안전을 보장하지 않습니다.",
    },
    thumbnail: "/images/projects/cyberguard-ai.webp",
    art: "scanner",
    github: null,
    demo: null,
  },
  {
    slug: "edutrace",
    title: "EduTrace",
    category: { en: "Learning & Task-Tracking Platform", km: "វេទិកាសិក្សា និងតាមដានកិច្ចការ", ko: "학습 및 과제 추적 플랫폼" },
    filters: ["web", "ai"],
    description: {
      en: "A learning and task-tracking platform for instructors and students that pairs assignment management with session-based time tracking. Task rooms, analytics with PDF export, and a Spring AI assistant help instructors see engagement and catch at-risk learners early.",
      km: "វេទិកាសិក្សា និងតាមដានកិច្ចការសម្រាប់គ្រូ និងសិស្ស ដែលភ្ជាប់ការគ្រប់គ្រងកិច្ចការជាមួយការតាមដានពេលវេលាតាមវគ្គ។ បន្ទប់កិច្ចការ ការវិភាគជាមួយការនាំចេញ PDF និងជំនួយការ Spring AI ជួយគ្រូមើលឃើញការចូលរួម និងរកឃើញសិស្សដែលមានហានិភ័យបានទាន់ពេល។",
      ko: "과제 관리와 세션 기반 시간 추적을 결합한 강사·학생용 학습 및 과제 추적 플랫폼입니다. 과제별 소통 공간, PDF 내보내기를 지원하는 분석, Spring AI 어시스턴트로 강사가 참여도를 파악하고 위험 학생을 조기에 발견할 수 있습니다.",
    },
    stack: ["Next.js", "TypeScript", "Spring Boot", "Spring AI", "PostgreSQL", "REST APIs"],
    highlights: [
      { en: "Smart Time Tracking", km: "ការតាមដានពេលវេលាឆ្លាតវៃ", ko: "스마트 시간 추적" },
      { en: "Real-Time Task Rooms", km: "បន្ទប់កិច្ចការពេលវេលាជាក់ស្តែង", ko: "실시간 과제 룸" },
      { en: "PDF Reports", km: "របាយការណ៍ PDF", ko: "PDF 보고서" },
      { en: "AI Instructor Assistant", km: "ជំនួយការ AI សម្រាប់គ្រូ", ko: "AI 강사 어시스턴트" },
    ],
    flow: [
      { en: "Instructor publishes a task with resources and a required working time", km: "គ្រូបង្ហោះកិច្ចការ ជាមួយឯកសារ និងពេលវេលាការងារដែលត្រូវការ", ko: "강사가 자료와 필요 작업 시간을 포함한 과제를 게시" },
      { en: "Students work in tracked sessions and collaborate in the task room", km: "សិស្សធ្វើការក្នុងវគ្គដែលត្រូវបានតាមដាន និងសហការក្នុងបន្ទប់កិច្ចការ", ko: "학생이 추적되는 세션에서 작업하고 과제 룸에서 협업" },
      { en: "Students submit deliverables; on-time or late status is recorded", km: "សិស្សដាក់ស្នាដៃ ហើយស្ថានភាពទាន់ពេល ឬយឺតត្រូវបានកត់ត្រា", ko: "학생이 결과물을 제출하고 기한 준수·지연 여부가 기록됨" },
      { en: "Instructor grades, gives feedback and reviews time deviation", km: "គ្រូដាក់ពិន្ទុ ផ្តល់មតិ និងពិនិត្យគម្លាតពេលវេលា", ko: "강사가 채점·피드백하고 시간 편차를 검토" },
      { en: "Reports and Spring AI surface trends and at-risk students", km: "របាយការណ៍ និង Spring AI បង្ហាញនិន្នាការ និងសិស្សដែលមានហានិភ័យ", ko: "보고서와 Spring AI가 추세와 위험 학생을 제시" },
    ],
    note: null,
    caseStudy: {
      tagline: { en: "Where learning meets smart tracking", km: "កន្លែងដែលការសិក្សាជួបនឹងការតាមដានឆ្លាតវៃ", ko: "학습과 스마트 추적이 만나는 곳" },
      problem: {
        en: "Instructors usually see only the final submission: not how long students actually worked, where they got stuck, or who is quietly falling behind. EduTrace makes the work itself visible, tracking time against what each task requires and turning activity, submissions and scores into early warnings an instructor can act on.",
        km: "ជាធម្មតា គ្រូឃើញតែស្នាដៃចុងក្រោយ មិនឃើញថាសិស្សធ្វើការប៉ុន្មានម៉ោងពិតប្រាកដ ជាប់គាំងត្រង់ណា ឬនរណាកំពុងធ្លាក់ក្រោយដោយស្ងៀមស្ងាត់ទេ។ EduTrace ធ្វើឱ្យការងារខ្លួនឯងអាចមើលឃើញ ដោយតាមដានពេលវេលាធៀបនឹងអ្វីដែលកិច្ចការនីមួយៗតម្រូវ ហើយបំប្លែងសកម្មភាព ការដាក់ស្នាដៃ និងពិន្ទុទៅជាការព្រមានជាមុនដែលគ្រូអាចចាត់វិធានការបាន។",
        ko: "강사는 보통 최종 제출물만 볼 뿐, 학생이 실제로 얼마나 작업했는지, 어디서 막혔는지, 누가 조용히 뒤처지고 있는지는 알기 어렵습니다. EduTrace는 과제별 요구 시간 대비 작업 시간을 추적하고 활동·제출·점수를 강사가 바로 대응할 수 있는 조기 경고로 바꿔 학습 과정 자체를 보이게 합니다.",
      },
      roles: [
        {
          title: { en: "For Instructors", km: "សម្រាប់គ្រូ", ko: "강사용" },
          features: [
            { en: "Dashboard KPIs for tasks, submissions, late work and at-risk students, plus on-time vs. late trends", km: "KPI លើផ្ទាំងគ្រប់គ្រងសម្រាប់កិច្ចការ ការដាក់ស្នាដៃ ការងារយឺត និងសិស្សមានហានិភ័យ រួមទាំងនិន្នាការទាន់ពេល និងយឺត", ko: "과제·제출·지연·위험 학생 KPI와 기한 준수 대비 지연 추세를 보여주는 대시보드" },
            { en: "Full CRUD for assignments, homework, practice and mini-projects with required working time", km: "បង្កើត កែ លុប កិច្ចការ កិច្ចការផ្ទះ លំហាត់ និងគម្រោងតូចៗ ជាមួយពេលវេលាការងារដែលត្រូវការ", ko: "필요 작업 시간을 지정한 과제·숙제·연습·미니 프로젝트 전체 CRUD" },
            { en: "Upload and categorize resources: files, ZIPs, images and links", km: "បង្ហោះ និងចាត់ថ្នាក់ធនធាន៖ ឯកសារ ZIP រូបភាព និងតំណ", ko: "파일, ZIP, 이미지, 링크 자료 업로드 및 분류" },
            { en: "Daily working status and full session history with time deviation", km: "ស្ថានភាពការងារប្រចាំថ្ងៃ និងប្រវត្តិវគ្គពេញលេញ ជាមួយគម្លាតពេលវេលា", ko: "일일 작업 현황과 시간 편차를 포함한 전체 세션 기록" },
            { en: "Grading, written feedback, on-time/late tracking and re-submissions", km: "ការដាក់ពិន្ទុ មតិយោបល់ ការតាមដានទាន់ពេល/យឺត និងការដាក់ស្នាដៃឡើងវិញ", ko: "채점, 서면 피드백, 기한 준수·지연 추적, 재제출 허용" },
            { en: "All-classes and task-based reports with one-click PDF export", km: "របាយការណ៍គ្រប់ថ្នាក់ និងតាមកិច្ចការ ជាមួយការនាំចេញ PDF ដោយចុចម្តង", ko: "전체 반·과제별 보고서와 원클릭 PDF 내보내기" },
            { en: "Alerts for late submissions, meeting @mentions and next-day deadlines", km: "ការជូនដំណឹងអំពីការដាក់យឺត ការ @mention ក្នុងកិច្ចប្រជុំ និងថ្ងៃកំណត់ថ្ងៃស្អែក", ko: "지연 제출, 회의 @멘션, 다음 날 마감 알림" },
            { en: "Spring AI assistant for insights and at-risk student detection", km: "ជំនួយការ Spring AI សម្រាប់ការយល់ដឹង និងការរកឃើញសិស្សមានហានិភ័យ", ko: "인사이트와 위험 학생 탐지를 위한 Spring AI 어시스턴트" },
          ],
        },
        {
          title: { en: "For Students", km: "សម្រាប់សិស្ស", ko: "학생용" },
          features: [
            { en: "Dashboard with assigned work, weekly vs. required time, activity timeline and progress charts", km: "ផ្ទាំងគ្រប់គ្រងជាមួយការងារដែលបានចាត់ ពេលវេលាប្រចាំសប្តាហ៍ធៀបនឹងតម្រូវការ បន្ទាត់ពេលវេលាសកម្មភាព និងតារាងវឌ្ឍនភាព", ko: "배정된 과제, 주간 대비 요구 시간, 활동 타임라인, 진행 차트를 담은 대시보드" },
            { en: "Work on assigned tasks in tracked sessions and download instructor resources", km: "ធ្វើកិច្ចការក្នុងវគ្គដែលត្រូវបានតាមដាន និងទាញយកធនធានរបស់គ្រូ", ko: "추적되는 세션에서 과제 수행 및 강사 자료 다운로드" },
            { en: "Submit files, ZIPs, images or links and review grades and feedback", km: "ដាក់ឯកសារ ZIP រូបភាព ឬតំណ ហើយមើលពិន្ទុ និងមតិយោបល់", ko: "파일·ZIP·이미지·링크 제출 및 점수와 피드백 확인" },
            { en: "Chat, voice meetings, screen sharing and raise-hand in each task room", km: "ជជែក កិច្ចប្រជុំសំឡេង ចែករំលែកអេក្រង់ និងលើកដៃ ក្នុងបន្ទប់កិច្ចការនីមួយៗ", ko: "과제 룸별 채팅, 음성 회의, 화면 공유, 손들기" },
            { en: "Calendar timeline of deadlines with subject filters and personal events", km: "ប្រតិទិនបន្ទាត់ពេលវេលានៃថ្ងៃកំណត់ ជាមួយការចម្រោះតាមមុខវិជ្ជា និងព្រឹត្តិការណ៍ផ្ទាល់ខ្លួន", ko: "과목 필터와 개인 일정을 지원하는 마감 캘린더 타임라인" },
            { en: "Alerts for new assignments, late warnings, feedback and next-day reminders", km: "ការជូនដំណឹងអំពីកិច្ចការថ្មី ការព្រមានយឺត មតិយោបល់ និងការរំលឹកថ្ងៃស្អែក", ko: "새 과제, 지연 경고, 피드백, 다음 날 리마인더 알림" },
          ],
        },
        {
          title: { en: "For Everyone", km: "សម្រាប់អ្នកទាំងអស់", ko: "공통" },
          features: [
            { en: "Sign-up, sign-in and password reset secured by 6-digit email OTP", km: "ការចុះឈ្មោះ ចូលប្រើ និងកំណត់ពាក្យសម្ងាត់ឡើងវិញ ការពារដោយ OTP ៦ ខ្ទង់តាមអ៊ីមែល", ko: "6자리 이메일 OTP로 보호되는 가입, 로그인, 비밀번호 재설정" },
            { en: "Role-aware profiles: subjects and generation for instructors, class for students", km: "ប្រវត្តិរូបតាមតួនាទី៖ មុខវិជ្ជា និងជំនាន់សម្រាប់គ្រូ ថ្នាក់សម្រាប់សិស្ស", ko: "역할별 프로필: 강사는 담당 과목·기수, 학생은 반" },
            { en: "In-app and push notifications", km: "ការជូនដំណឹងក្នុងកម្មវិធី និង push", ko: "인앱 및 푸시 알림" },
          ],
        },
      ],
      technical: [
        {
          title: { en: "Smart Time Tracking", km: "ការតាមដានពេលវេលាឆ្លាតវៃ", ko: "스마트 시간 추적" },
          body: {
            en: "Every work session stores its start, end and duration. Totals are compared with the task's required time (Time Deviation = Actual − Required), so instructors can tell rushed work from tasks that need more support.",
            km: "វគ្គការងារនីមួយៗរក្សាទុកពេលចាប់ផ្តើម ពេលបញ្ចប់ និងរយៈពេល។ ពេលវេលាសរុបត្រូវបានប្រៀបធៀបនឹងពេលវេលាដែលកិច្ចការតម្រូវ (គម្លាតពេលវេលា = ពេលជាក់ស្តែង − ពេលតម្រូវ) ដើម្បីឱ្យគ្រូដឹងថាការងារណាធ្វើប្រញាប់ និងកិច្ចការណាត្រូវការជំនួយបន្ថែម។",
            ko: "모든 작업 세션의 시작·종료 시각과 소요 시간을 저장합니다. 합계를 과제의 요구 시간과 비교(시간 편차 = 실제 − 요구)해 서둘러 끝낸 작업과 추가 지원이 필요한 과제를 구분할 수 있습니다.",
          },
        },
        {
          title: { en: "Task Communication Rooms", km: "បន្ទប់ទំនាក់ទំនងតាមកិច្ចការ", ko: "과제별 소통 룸" },
          body: {
            en: "Each task gets its own room with real-time chat, @mentions and searchable history, plus voice meetings with screen sharing, raise-hand and mute controls, keeping discussion next to the work it is about.",
            km: "កិច្ចការនីមួយៗមានបន្ទប់ផ្ទាល់ខ្លួន ជាមួយការជជែកពេលវេលាជាក់ស្តែង @mention និងប្រវត្តិដែលអាចស្វែងរកបាន ព្រមទាំងកិច្ចប្រជុំសំឡេងដែលមានការចែករំលែកអេក្រង់ ការលើកដៃ និងការបិទ/បើកសំឡេង ដើម្បីរក្សាការពិភាក្សានៅជាប់នឹងការងារ។",
            ko: "과제마다 실시간 채팅, @멘션, 검색 가능한 기록을 갖춘 전용 룸이 있고, 화면 공유·손들기·음소거를 지원하는 음성 회의로 논의를 해당 작업 바로 옆에 둡니다.",
          },
        },
        {
          title: { en: "Analytics & PDF Reporting", km: "ការវិភាគ និងរបាយការណ៍ PDF", ko: "분석 및 PDF 보고서" },
          body: {
            en: "All-classes reports compare submission rate, on-time, late and missing counts and average scores across classes. Task reports add score distribution, submission behavior, top-3 and at-risk highlights. Either exports to PDF in one click.",
            km: "របាយការណ៍គ្រប់ថ្នាក់ប្រៀបធៀបអត្រាដាក់ស្នាដៃ ចំនួនទាន់ពេល យឺត និងខកខាន និងពិន្ទុមធ្យមរវាងថ្នាក់។ របាយការណ៍តាមកិច្ចការបន្ថែមការបែងចែកពិន្ទុ ឥរិយាបថដាក់ស្នាដៃ សិស្សពូកែ ៣ នាក់ និងសិស្សមានហានិភ័យ។ អាចនាំចេញជា PDF ដោយចុចម្តង។",
            ko: "전체 반 보고서는 반별 제출률, 기한 준수·지연·미제출 수, 평균 점수를 비교합니다. 과제 보고서는 점수 분포, 제출 행태, 상위 3명과 위험 학생을 강조합니다. 모두 원클릭으로 PDF로 내보낼 수 있습니다.",
          },
        },
        {
          title: { en: "Spring AI Instructor Assistant", km: "ជំនួយការគ្រូ Spring AI", ko: "Spring AI 강사 어시스턴트" },
          body: {
            en: "Instructors ask in plain English and get structured summaries and recommendations: student progress and engagement, task completion status, learning-time analysis, and at-risk detection from low activity, missed or late tasks and weak scores.",
            km: "គ្រូសួរជាភាសាអង់គ្លេសធម្មតា ហើយទទួលបានសេចក្តីសង្ខេប និងអនុសាសន៍ជាទម្រង់៖ វឌ្ឍនភាព និងការចូលរួមរបស់សិស្ស ស្ថានភាពបញ្ចប់កិច្ចការ ការវិភាគពេលវេលាសិក្សា និងការរកឃើញសិស្សមានហានិភ័យពីសកម្មភាពទាប កិច្ចការខកខាន ឬយឺត និងពិន្ទុខ្សោយ។",
            ko: "강사가 일반 영어로 질문하면 구조화된 요약과 권고를 받습니다. 학생 진도와 참여도, 과제 완료 현황, 학습 시간 분석, 그리고 낮은 활동·누락·지연 과제·저조한 점수를 근거로 한 위험 학생 탐지를 제공합니다.",
          },
        },
      ],
      mentors: ["Mr. Tan Dara", "Ms. Deap Sokreaksmey", "Mr. Koeurn Doch"],
    },
    thumbnail: "/images/projects/edutrace.webp",
    art: "classroom",
    github: null,
    demo: null,
  },
  {
    slug: "restaurant-booking",
    title: "Restaurant Booking Platform",
    category: {
      en: "Multi-Restaurant Table Reservation Platform",
      km: "វេទិកាកក់តុភោជនីយដ្ឋានច្រើនហាង",
      ko: "다중 레스토랑 테이블 예약 플랫폼",
    },
    filters: ["web"],
    description: {
      en: "A bilingual (English and Khmer) multi-restaurant table reservation platform built for Cambodia. Diners search venues by city, cuisine, or party size and book tables without online payment, while owners manage hours, tables, menus, walk-ins, analytics, and Telegram alerts, and administrators moderate the platform.",
      km: "វេទិកាកក់តុភោជនីយដ្ឋានច្រើនហាងជាពីរភាសា (អង់គ្លេស និងខ្មែរ) សម្រាប់ប្រទេសកម្ពុជា។ អតិថិជនស្វែងរកហាងតាមខេត្ត/ក្រុង ប្រភេទម្ហូប ឬចំនួនភ្ញៀវ និងកក់តុដោយមិនចាំបាច់បង់ប្រាក់តាមអនឡាញ ខណៈម្ចាស់ហាងគ្រប់គ្រងម៉ោងបើក តុ មុខម្ហូប ការវិភាគ និងការជូនដំណឹង Telegram ហើយអ្នកគ្រប់គ្រងត្រួតពិនិត្យវេទិកាទាំងមូល។",
      ko: "캄보디아를 위한 영어·크메르어 다중 레스토랑 테이블 예약 플랫폼입니다. 고객은 지역, 요리, 인원수별로 매장을 검색해 온라인 결제 없이 예약할 수 있으며, 점주는 영업시간·테이블·메뉴·분석·텔레그램 알림을 관리하고, 관리자는 매장과 계정을 승인·감독합니다.",
    },
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Spring Boot", "Java", "PostgreSQL", "Docker", "REST APIs"],
    highlights: [
      { en: "Concurrency-Safe Booking", km: "ការកក់តុសុវត្ថិភាពក្រោមសំណើព្រមគ្នា", ko: "동시성 안전 테이블 배정" },
      { en: "Bilingual EN / KM UI", km: "ចំណុចប្រទាក់អង់គ្លេស និងខ្មែរ", ko: "영어·크메르어 이중 언어 UI" },
      { en: "Role-Based Security", km: "សន្តិសុខតាមតួនាទី", ko: "역할 기반 보안 및 감사" },
      { en: "Telegram Booking Alerts", km: "ការជូនដំណឹងការកក់តាម Telegram", ko: "텔레그램 예약 알림" },
    ],
    flow: [
      { en: "Search approved restaurants by keyword, Cambodian province or city, cuisine, and party size", km: "ស្វែងរកភោជនីយដ្ឋានដែលបានអនុម័តតាមពាក្យគន្លឹះ ខេត្ត/ក្រុង ប្រភេទម្ហូប និងចំនួនភ្ញៀវ", ko: "키워드, 캄보디아 지역, 요리, 인원수로 승인된 레스토랑 검색" },
      { en: "Select a date and party size to view live time-zone-aware availability slots", km: "ជ្រើសកាលបរិច្ឆេទ និងចំនួនភ្ញៀវ ដើម្បីមើលម៉ោងទំនេរជាក់ស្តែងតាមតំបន់ពេលវេលា", ko: "날짜와 인원을 선택해 시간대 기준 실시간 예약 가능 슬롯 확인" },
      { en: "Confirm the booking with idempotent submission and automatic smallest-fitting table assignment", km: "បញ្ជាក់ការកក់ដោយសុវត្ថិភាពពីការផ្ញើស្ទួន និងការចាត់តុតូចបំផុតដែលសមស្របដោយស្វ័យប្រវត្តិ", ko: "멱등성 키와 자동 최소 적합 테이블 배정으로 예약 확정" },
      { en: "Owners manage tables, hours, menus, walk-in bookings, analytics, and Telegram alerts", km: "ម្ចាស់ហាងគ្រប់គ្រងតុ ម៉ោងបើក មុខម្ហូប ការកក់ផ្ទាល់ ការវិភាគ និងការជូនដំណឹង Telegram", ko: "점주가 테이블·영업시간·메뉴·현장 예약·분석·텔레그램 알림 관리" },
      { en: "Administrators review venues, manage accounts, and monitor reservations and audit logs", km: "អ្នកគ្រប់គ្រងពិនិត្យអនុម័តហាង គ្រប់គ្រងគណនី និងតាមដានការកក់ និងកំណត់ត្រាសវនកម្ម", ko: "관리자가 매장 심사, 계정 관리, 전체 예약 및 감사 로그 모니터링" },
    ],
    note: null,
    caseStudy: {
      tagline: {
        en: "Discover restaurants across Cambodia. Reserve a table with zero double-booking.",
        km: "ស្វែងរកភោជនីយដ្ឋានទូទាំងកម្ពុជា។ កក់តុដោយគ្មានការកក់ជាន់គ្នា។",
        ko: "캄보디아 전역의 레스토랑을 찾고, 중복 예약 없이 테이블을 예약하세요.",
      },
      problem: {
        en: "Table reservations often rely on phone calls or chat messages, making availability hard to verify and creating double-bookings during peak dining hours. This platform pairs a fast bilingual discovery and booking experience for diners with full operational tools for restaurant owners and strict server-side invariants so two guests can never claim the same table.",
        km: "ការកក់តុភាគច្រើនពឹងផ្អែកលើការហៅទូរស័ព្ទ ឬសារជជែក ដែលពិបាកផ្ទៀងផ្ទាត់ម៉ោងទំនេរ និងងាយកើតមានការកក់ជាន់គ្នាក្នុងម៉ោងមមាញឹក។ វេទិកានេះភ្ជាប់បទពិសោធន៍ស្វែងរក និងកក់តុជាពីរភាសាសម្រាប់អតិថិជន ជាមួយឧបករណ៍គ្រប់គ្រងពេញលេញសម្រាប់ម្ចាស់ហាង និងការការពារនៅលើ server ដើម្បីកុំឱ្យភ្ញៀវពីរក្រុមកក់តុតែមួយជាន់គ្នា។",
        ko: "전화나 메신저에 의존하는 테이블 예약은 빈자리 확인이 번거롭고 피크 시간대 중복 예약으로 이어지기 쉽습니다. 이 플랫폼은 고객용 이중 언어 검색·예약 경험과 점주·관리자용 운영 도구를 결합하고, 서버·데이터베이스 계층에서 동시 예약 충돌을 원천 차단합니다.",
      },
      roles: [
        {
          title: { en: "For Diners", km: "សម្រាប់អតិថិជន", ko: "고객용" },
          features: [
            { en: "Filter restaurants by keyword, 25 Cambodian cities/provinces, cuisine, price tier, and party size", km: "ស្វែងរកភោជនីយដ្ឋានតាមពាក្យគន្លឹះ ខេត្ត/ក្រុងទាំង ២៥ ប្រភេទម្ហូប កម្រិតតម្លៃ និងចំនួនភ្ញៀវ", ko: "키워드, 캄보디아 25개 지역, 요리, 가격대, 인원수별 레스토랑 검색" },
            { en: "View live open/closed status, menus, photos, hours, and map directions links", km: "មើលស្ថានភាពបើក/បិទ មុខម្ហូប រូបភាព ម៉ោងបើក និងតំណផែនទីនាំផ្លូវ", ko: "실시간 영업 상태, 메뉴, 사진, 영업시간, 길찾기 링크 확인" },
            { en: "Browse real-time candidate slots and reserve tables without upfront online payment", km: "ពិនិត្យម៉ោងទំនេរជាក់ស្តែង និងកក់តុដោយមិនចាំបាច់បង់ប្រាក់ជាមុន", ko: "실시간 예약 가능 시간 조회 및 선결제 없는 간편 테이블 예약" },
            { en: "Track upcoming and past reservations and cancel within the restaurant's cutoff window", km: "តាមដានការកក់បច្ចុប្បន្ន និងអតីតកាល ព្រមទាំងបោះបង់មុនម៉ោងកំណត់", ko: "예약 내역 조회 및 매장 마감 시간 내 온라인 취소" },
            { en: "Switch seamlessly between English and Khmer across every route", km: "ប្តូរភាសារវាងអង់គ្លេស និងខ្មែរបានយ៉ាងរលូនលើគ្រប់ទំព័រ", ko: "모든 화면에서 영어·크메르어 즉시 전환" },
          ],
        },
        {
          title: { en: "For Restaurant Owners", km: "សម្រាប់ម្ចាស់ហាង", ko: "점주용" },
          features: [
            { en: "Create venues, follow the setup checklist, and submit listings for admin approval", km: "បង្កើតហាង តាមដានបញ្ជីត្រួតពិនិត្យ និងដាក់ស្នើសុំការអនុម័ត", ko: "매장 등록, 설정 체크리스트 확인 및 관리자 승인 요청" },
            { en: "Configure weekly opening hours (including overnight intervals) and date exceptions", km: "កំណត់ម៉ោងបើកប្រចាំសប្តាហ៍ (រួមទាំងម៉ោងឆ្លងថ្ងៃ) និងថ្ងៃឈប់សម្រាកពិសេស", ko: "주간 영업시간(자정 이후 영업 포함) 및 예외 휴무일 설정" },
            { en: "Manage dining tables, capacity bounds, slot intervals, duration, buffers, and cancellation cutoffs", km: "គ្រប់គ្រងតុ ចំនួនភ្ញៀវ រយៈពេលកក់ ម៉ោងចន្លោះ និងពេលកំណត់បោះបង់", ko: "테이블 정원, 슬롯 간격, 이용 시간, 버퍼, 취소 마감 규칙 설정" },
            { en: "Manage photos and categorized menus, plus record walk-in bookings and update reservation statuses", km: "គ្រប់គ្រងរូបភាព មុខម្ហូប កត់ត្រាភ្ញៀវ walk-in និងបច្ចុប្បន្នភាពស្ថានភាពកក់", ko: "사진·메뉴 관리, 워크인 예약 등록 및 예약 상태(완료·취소·노쇼) 처리" },
            { en: "Review date-range booking analytics and connect up to 3 Telegram chats for instant alerts", km: "ពិនិត្យស្ថិតិការកក់តាមកាលបរិច្ឆេទ និងភ្ជាប់ Telegram រហូតដល់ ៣ ក្រុម/ឆាត", ko: "기간별 예약 통계 확인 및 최대 3개 텔레그램 채팅 알림 연동" },
          ],
        },
        {
          title: { en: "For Administrators", km: "សម្រាប់អ្នកគ្រប់គ្រង", ko: "관리자용" },
          features: [
            { en: "Review pending restaurants and approve, reject, suspend, or reinstate listings with reasons", km: "ពិនិត្យអនុម័ត បដិសេធ ផ្អាក ឬបើកដំណើរការភោជនីយដ្ឋានឡើងវិញដោយមានមូលហេតុ", ko: "신규 매장 심사 및 사유를 포함한 승인·반려·정지·복구 처리" },
            { en: "Create administrator accounts, suspend or reactivate users, and issue fragment-only password-reset links", km: "បង្កើតគណនី admin ផ្អាក ឬបើកគណនីឡើងវិញ និងចេញតំណកំណត់ពាក្យសម្ងាត់", ko: "관리자 계정 생성, 사용자 정지·복구, 일회용 비밀번호 재설정 링크 발급" },
            { en: "Monitor reservations across all venues, maintain cuisine categories, and inspect the audit log", km: "តាមដានការកក់គ្រប់ហាង គ្រប់គ្រងប្រភេទម្ហូប និងពិនិត្យកំណត់ត្រាសវនកម្ម", ko: "전체 매장 예약 모니터링, 요리 카테고리 관리, 감사 로그 조회" },
          ],
        },
      ],
      architecture: {
        principle: {
          en: "The browser UI is convenience only; the Spring Boot API owns all authorization, ownership, and booking invariants, backed by PostgreSQL constraints.",
          km: "ចំណុចប្រទាក់វេបគឺសម្រាប់ភាពងាយស្រួលប៉ុណ្ណោះ ចំណែក Spring Boot API ជាអ្នកគ្រប់គ្រងសិទ្ធិ កម្មសិទ្ធិទិន្នន័យ និងច្បាប់កក់ទាំងអស់ដោយមាន PostgreSQL ជាខែលការពារ។",
          ko: "브라우저 UI는 편의 계층일 뿐이며, Spring Boot API가 모든 인증·인가·소유권·예약 규칙을 통제하고 PostgreSQL 제약 조건이 데이터 무결성을 보장합니다.",
        },
        steps: [
          {
            title: { en: "Edge & Browser Proxy", km: "Edge និង Browser Proxy", ko: "엣지 및 브라우저 프록시" },
            body: {
              en: "Next.js proxies /api/v1 requests on the same origin and enforces strict CSP, X-Frame-Options: DENY, and nosniff headers.",
              km: "Next.js បញ្ជូនសំណើ /api/v1 លើ origin តែមួយ និងអនុវត្ត CSP, X-Frame-Options: DENY និង nosniff headers។",
              ko: "Next.js가 동일 오리진에서 /api/v1 요청을 프록시하고 CSP, X-Frame-Options: DENY 등 보안 헤더를 적용합니다.",
            },
          },
          {
            title: { en: "API Auth & Tenant Isolation", km: "ការផ្ទៀងផ្ទាត់ និងការបែងចែកសិទ្ធិ API", ko: "API 인증 및 테넌트 격리" },
            body: {
              en: "In-memory HS256 JWTs pair with rotating HttpOnly refresh cookies, X-CSRF-Guard checks, rate limits, and per-restaurant ownership enforcement.",
              km: "JWT HS256 ក្នុងអង្គចងចាំភ្ជាប់ជាមួយ HttpOnly refresh cookie ដែលប្តូរជាប្រចាំ ការត្រួតពិនិត្យ X-CSRF-Guard ការកំណត់អត្រាសំណើ និងការផ្ទៀងផ្ទាត់កម្មសិទ្ធិហាង។",
              ko: "인메모리 HS256 JWT와 회전식 HttpOnly 리프레시 쿠키, X-CSRF-Guard, 요청 제한, 매장별 소유권 검증을 수행합니다.",
            },
          },
          {
            title: { en: "Database Exclusion & Audit", km: "ការការពារក្នុងមូលដ្ឋានទិន្នន័យ និងសវនកម្ម", ko: "DB 배제 제약 및 감사 기록" },
            body: {
              en: "PostgreSQL exclusion constraints block overlapping table bookings atomically, while security and moderation events write to an audit log.",
              km: "PostgreSQL exclusion constraint រារាំងការកក់តុជាន់គ្នាដោយស្វ័យប្រវត្តិ ខណៈសកម្មភាពសន្តិសុខ និងការគ្រប់គ្រងត្រូវបានកត់ត្រាក្នុង audit log។",
              ko: "PostgreSQL 배제 제약 조건이 테이블 중복 예약을 원자적으로 차단하며, 주요 보안·운영 이력을 감사 로그에 기록합니다.",
            },
          },
        ],
      },
      technical: [
        {
          title: { en: "Concurrency-Safe Table Allocation", km: "ការចាត់តុដោយសុវត្ថិភាពក្រោមសំណើព្រមគ្នា", ko: "동시성 안전한 테이블 배정" },
          body: {
            en: "Availability evaluates weekly hours, overnight shifts, date exceptions, and IANA time zones (including DST). Bookings assign the smallest fitting active table, retry on contention, honor Idempotency-Key headers, and are guarded by a PostgreSQL exclusion constraint.",
            km: "ការគណនាម៉ោងទំនេរពិនិត្យម៉ោងប្រចាំសប្តាហ៍ ម៉ោងឆ្លងថ្ងៃ ថ្ងៃលើកលែង និងតំបន់ពេលវេលា IANA។ ប្រព័ន្ធជ្រើសតុតូចបំផុតដែលសមស្រប គាំទ្រ Idempotency-Key និងការពារការកក់ជាន់គ្នាដោយ PostgreSQL exclusion constraint។",
            ko: "주간 영업시간, 야간 영업, 예외 일정, IANA 시간대(서머타임 포함)를 계산해 가능한 슬롯을 생성합니다. 가장 작은 적합 테이블을 자동 배정하고 Idempotency-Key를 지원하며 PostgreSQL 배제 제약으로 중복을 차단합니다.",
          },
        },
        {
          title: { en: "Hardened Session & Access Control", km: "ប្រព័ន្ធ Session និងការគ្រប់គ្រងសិទ្ធិរឹងមាំ", ko: "강화된 세션 및 접근 통제" },
          body: {
            en: "Uses BCrypt (cost 12) with constant-time unknown-email checks, 14-day refresh token families with reuse revocation and Web Locks cross-tab sync, active-admin re-checks, and an AuthorizationMatrixIT suite testing every mapped endpoint against every role.",
            km: "ប្រើ BCrypt (cost 12) ការបង្វិល refresh token រយៈពេល ១៤ ថ្ងៃជាមួយការរកឃើញការប្រើឡើងវិញ Web Locks សម្រាប់ tab ច្រើន និងតេស្ត AuthorizationMatrixIT ដែលផ្ទៀងផ្ទាត់គ្រប់ API endpoint តាមតួនាទីនីមួយៗ។",
            ko: "BCrypt(cost 12) 및 상수 시간 이메일 검증, 재사용 탐지·폐기를 포함한 14일 리프레시 토큰 패밀리, Web Locks 기반 멀티 탭 동기화, 그리고 모든 엔드포인트의 역할별 권한을 검증하는 AuthorizationMatrixIT를 구현했습니다.",
          },
        },
        {
          title: { en: "Transactional Telegram Alerts", km: "ការជូនដំណឹង Telegram តាមប្រព័ន្ធជួររង់ចាំ", ko: "트랜잭션 기반 텔레그램 알림" },
          body: {
            en: "Owners connect private or group Telegram chats via SHA-256-hashed one-time link codes. Alerts are queued inside the reservation database transaction and delivered asynchronously with retry backoff and PostgreSQL advisory-locked polling.",
            km: "ម្ចាស់ហាងភ្ជាប់ឆាត Telegram ដោយប្រើកូដប្រើបានម្តងដែលបម្លែងជា SHA-256។ ការជូនដំណឹងត្រូវបានរក្សាទុកក្នុង transaction តែមួយជាមួយការកក់ និងផ្ញើដោយស្វ័យប្រវត្តិជាមួយការព្យាយាមឡើងវិញ។",
            ko: "SHA-256 해시 일회용 코드로 텔레그램 개인·그룹 채팅을 연동합니다. 예약 트랜잭션과 함께 알림을 큐에 저장하고 PostgreSQL 어드바이저리 락 기반 폴링과 재시도 백오프로 안정적으로 전송합니다.",
          },
        },
        {
          title: { en: "Full-Stack Verification & Ops", km: "ការធ្វើតេស្តពេញលេញ និងប្រតិបត្តិការ", ko: "풀스택 검증 및 운영 환경" },
          body: {
            en: "Verified with JUnit 5 and Testcontainers, Vitest, Playwright E2E with axe-core accessibility audits, k6 load testing, and Gitleaks/OSV security scans, plus Flyway migrations, local/S3 media storage, Caddy TLS edge config, and PostgreSQL backup scripts.",
            km: "បានផ្ទៀងផ្ទាត់ដោយ JUnit 5, Testcontainers, Vitest, Playwright រួមជាមួយ axe-core, តេស្តផ្ទុក k6 និងការស្កេនសន្តិសុខ Gitleaks/OSV ព្រមទាំង Flyway, S3/local storage, Caddy និងស្គ្រីបបម្រុងទុក PostgreSQL។",
            ko: "JUnit 5·Testcontainers, Vitest, Playwright 및 axe-core 접근성 검사, k6 부하 테스트, Gitleaks·OSV 보안 스캔으로 검증했으며, Flyway 마이그레이션, S3·로컬 미디어 저장소, Caddy, 백업 스크립트를 갖췄습니다.",
          },
        },
      ],
      stackGroups: [
        { title: { en: "Frontend", km: "Frontend", ko: "프론트엔드" }, items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "HeroUI"] },
        { title: { en: "Backend & Data", km: "Backend និងទិន្នន័យ", ko: "백엔드 및 데이터" }, items: ["Java", "Spring Boot", "Spring Security", "PostgreSQL", "Flyway", "REST APIs"] },
        { title: { en: "Testing & Security", km: "ការធ្វើតេស្ត និងសន្តិសុខ", ko: "테스트 및 보안" }, items: ["JUnit 5", "Testcontainers", "Vitest", "Playwright", "axe-core", "k6"] },
        { title: { en: "Infra & Integrations", km: "ហេដ្ឋារចនាសម្ព័ន្ធ", ko: "인프라 및 연동" }, items: ["Docker", "Docker Compose", "Caddy", "AWS S3 SDK", "Telegram Bot API"] },
      ],
      mentors: [],
    },
    thumbnail: "/images/projects/restaurant-booking.webp",
    art: "booking",
    github: "https://github.com/HornVanhong/restaurant_booking",
    demo: "https://web-production-3c962620.up.railway.app/en",
  },
  {
    slug: "video-translator-khmer",
    title: "Video Translator Khmer",
    category: {
      en: "AI Video Translation & Dubbing SaaS",
      km: "SaaS បកប្រែ និងបញ្ចូលសំឡេងវីដេអូដោយ AI",
      ko: "AI 영상 번역 및 더빙 SaaS",
    },
    filters: ["ai", "web"],
    description: {
      en: "A full-stack SaaS studio that translates Chinese drama videos into natural Khmer subtitles, burns styled captions and watermarks directly into exported MP4s, and optionally produces AI Khmer dubbing while preserving background music and SFX with Demucs.",
      km: "វេទិកា SaaS ពេញលេញសម្រាប់បកប្រែវីដេអូរឿងភាគចិនទៅជាចំណងជើងរងខ្មែរធម្មជាតិ ដុតបញ្ចូលអក្សររត់ និង watermark ទៅក្នុងឯកសារ MP4 ព្រមទាំងអាចបញ្ចូលសំឡេងខ្មែរដោយ AI ដោយរក្សាភ្លេង និងសំឡេងបរិយាកាសតាមរយៈ Demucs។",
      ko: "중국 드라마 영상을 자연스러운 크메르어 자막으로 번역하고, 스타일 자막·워터마크를 MP4에 직접 합성하며, Demucs로 배경음악과 효과음을 유지한 채 AI 크메르어 더빙까지 생성하는 풀스택 SaaS 스튜디오입니다.",
    },
    stack: ["Next.js", "TypeScript", "Python", "FastAPI", "PostgreSQL", "Docker", "Gemini API"],
    highlights: [
      { en: "ASR + OCR Refinement", km: "ការផ្ទៀងផ្ទាត់ ASR + OCR", ko: "ASR + OCR 자막 보정" },
      { en: "Contextual Khmer Translation", km: "ការបកប្រែខ្មែរតាមបរិបទ", ko: "문맥 기반 크메르어 번역" },
      { en: "AI Dubbing + Demucs", km: "បញ្ចូលសំឡេង AI + Demucs", ko: "AI 더빙 + Demucs 배경 유지" },
      { en: "Synced Timeline Editor", km: "កម្មវិធីកែសម្រួលបន្ទាត់ពេលវេលា", ko: "동기화 타임라인 에디터" },
    ],
    flow: [
      { en: "Upload a drama video or import via supported social URL, with automatic episode splitting", km: "បង្ហោះវីដេអូរឿង ឬនាំចូលពីតំណបណ្តាញសង្គម ដោយបំបែកភាគដោយស្វ័យប្រវត្តិ", ko: "영상 업로드 또는 지원 URL 가져오기 및 자동 회차 분할" },
      { en: "Extract speech audio and transcribe timestamps using Whisper or cloud speech APIs", km: "ស្រង់សំឡេង និងបម្លែងជាអត្ថបទតាមពេលវេលាដោយ Whisper ឬ cloud speech APIs", ko: "Whisper 또는 클라우드 음성 API로 타임스탬프 기반 대사 추출" },
      { en: "Refine homophones with OCR frame scanning and run contextual batch translation to Khmer", km: "ផ្ទៀងផ្ទាត់ពាក្យដោយ OCR និងបកប្រែជាក្រុមតាមបរិបទទៅជាភាសាខ្មែរ", ko: "OCR 프레임 스캔으로 동음이의어를 보정하고 문맥 단위로 크메르어 번역" },
      { en: "Review and fine-tune lines in the synchronized video player and timeline editor", km: "ពិនិត្យ និងកែសម្រួលបន្ទាត់អក្សរក្នុងកម្មវិធីចាក់វីដេអូ និង timeline editor", ko: "동기화된 플레이어와 타임라인 에디터에서 자막 미세 조정" },
      { en: "Export SRT/VTT/ASS, burn Khmer subtitles and watermarks via FFmpeg, or render dubbed MP4", km: "នាំចេញ SRT/VTT/ASS ដុតបញ្ចូលចំណងជើងរង និង watermark ដោយ FFmpeg ឬបញ្ចូលសំឡេង", ko: "SRT/VTT/ASS 내보내기, FFmpeg 자막·워터마크 합성 및 더빙 MP4 렌더링" },
    ],
    note: null,
    caseStudy: {
      tagline: {
        en: "Turn Chinese dramas into natural Khmer subtitles and dubbed releases.",
        km: "បម្លែងរឿងភាគចិនទៅជាចំណងជើងរង និងសំឡេងបញ្ចូលភាសាខ្មែរធម្មជាតិ។",
        ko: "중국 드라마를 자연스러운 크메르어 자막과 더빙 영상으로 변환합니다.",
      },
      problem: {
        en: "Localizing long-form drama episodes into Khmer normally requires manual transcription, fixing homophones, careful pronoun translation, subtitle timing, rendering with proper Khmer font shaping, and re-mixing voiceovers. Video Translator Khmer automates the entire pipeline behind a single workspace while keeping a human editor in control before final export.",
        km: "ការបកប្រែរឿងភាគចិនទៅជាភាសាខ្មែរជាធម្មតាត្រូវការការស្តាប់សរសេរឡើងវិញដោយដៃ កែពាក្យសំឡេងដូចគ្នា ប្រែសព្វនាមឱ្យត្រូវបរិបទ កំណត់ពេលអក្សរ និងបញ្ចូលសំឡេង។ Video Translator Khmer ធ្វើស្វ័យប្រវត្តិកម្មលំហូរការងារទាំងមូលក្នុងកន្លែងតែមួយ ខណៈអ្នកកែសម្រួលអាចពិនិត្យកែលម្អមុននាំចេញ។",
        ko: "중국 드라마를 크메르어로 현지화하려면 대사 받아쓰기, 동음이의어 교정, 호칭·대명사 번역, 자막 싱크 조정, 크메르어 폰트 셰이핑 렌더링, 더빙 믹싱까지 많은 수작업이 필요합니다. Video Translator Khmer는 전체 파이프라인을 자동화하고 최종 내보내기 전 편집자가 직접 검수할 수 있게 합니다.",
      },
      rolesKind: "interfaces",
      roles: [
        {
          title: { en: "Dashboard & Upload Drawer", km: "ផ្ទាំងគ្រប់គ្រង និងការបង្ហោះ", ko: "대시보드 및 업로드 드로어" },
          features: [
            { en: "Drag-and-drop video upload and social URL import with episode grouping, search, sort, and filters", km: "អូសទម្លាក់វីដេអូ និងនាំចូលតំណបណ្តាញសង្គម ជាមួយការរៀបក្រុមតាមភាគ ស្វែងរក និងចម្រោះ", ko: "드래그 앤 드롭 업로드, URL 가져오기, 드라마·회차 그룹화 및 검색·필터" },
            { en: "Automatic multi-episode splitting and real-time job progress polling", km: "បំបែកភាគដោយស្វ័យប្រវត្តិ និងតាមដានដំណើរការការងារជាក់ស្តែង", ko: "자동 다회차 분할 및 실시간 작업 진행률 모니터링" },
            { en: "Facebook post studio for generating localized captions alongside finished videos", km: "ស្ទូឌីយោរៀបចំបង្ហោះ Facebook សម្រាប់បង្កើត caption ជាមួយវីដេអូដែលបានបញ្ចប់", ko: "완성 영상용 페이스북 게시물 캡션 생성 스튜디오" },
          ],
        },
        {
          title: { en: "Synchronized Subtitle Editor", km: "កម្មវិធីកែចំណងជើងរង", ko: "동기화 자막 에디터" },
          features: [
            { en: "Video playback synced line-by-line with editable Chinese source and Khmer translations", km: "ចាក់វីដេអូស្របតាមបន្ទាត់អក្សរចិន និងអក្សរប្រែខ្មែរដែលអាចកែបាន", ko: "중국어 원문과 크메르어 번역 자막을 영상 재생과 줄 단위로 동기화 편집" },
            { en: "Export subtitle tracks as SRT, VTT, or ASS files", km: "នាំចេញឯកសារចំណងជើងរងជាទម្រង់ SRT, VTT ឬ ASS", ko: "SRT, VTT, ASS 형식 자막 파일 내보내기" },
            { en: "Watermark configuration and dynamic subtitle toggle prior to burning", km: "កំណត់ watermark និងជម្រើសបើក/បិទចំណងជើងរងមុនដុតបញ្ចូល", ko: "합성 전 워터마크 설정 및 동적 자막 토글 지원" },
          ],
        },
        {
          title: { en: "Library & Playback", km: "បណ្ណាល័យ និងការចាក់វីដេអូ", ko: "라이브러리 및 재생" },
          features: [
            { en: "Dedicated library workspace to preview and download finished subtitled or dubbed exports", km: "បណ្ណាល័យសម្រាប់មើលសាកល្បង និងទាញយកវីដេអូដែលបានបកប្រែ ឬបញ្ចូលសំឡេងរួច", ko: "완료된 자막·더빙 결과물을 미리보기하고 다운로드하는 전용 라이브러리" },
            { en: "JWT-authenticated access to user projects, jobs, and exported media", km: "ការគ្រប់គ្រងសិទ្ធិចូលប្រើគម្រោង និងឯកសារនាំចេញដោយ JWT", ko: "JWT 인증 기반 사용자별 프로젝트·작업·미디어 접근 관리" },
          ],
        },
      ],
      architecture: {
        principle: {
          en: "Heavy media and AI work runs asynchronously behind FastAPI, falling back gracefully from Celery/Redis and PostgreSQL to local BackgroundTasks and SQLite during development.",
          km: "ការងារដំណើរការវីដេអូ និង AI ធ្ងន់ៗត្រូវបានដំណើរការក្រោយឆាកពីក្រោយ FastAPI ហើយអាចបត់បែនពី Celery/Redis និង PostgreSQL មក BackgroundTasks និង SQLite សម្រាប់ការអភិវឌ្ឍ។",
          ko: "무거운 미디어·AI 작업은 FastAPI 뒤에서 비동기 파이프라인으로 실행되며, 개발 환경에서는 Celery/Redis·PostgreSQL 대신 BackgroundTasks·SQLite 폴백 모드를 지원합니다.",
        },
        steps: [
          {
            title: { en: "Ingest & Transcribe", km: "នាំចូល និងបម្លែងសំឡេង", ko: "수집 및 음성 인식" },
            body: {
              en: "FastAPI validates uploads and queues FFmpeg audio extraction, speech transcription, and OCR frame refinement.",
              km: "FastAPI ផ្ទៀងផ្ទាត់ការបង្ហោះ និងដាក់ជួរ FFmpeg ស្រង់សំឡេង បម្លែងអត្ថបទ និងផ្ទៀងផ្ទាត់ដោយ OCR។",
              ko: "FastAPI가 업로드를 검증하고 FFmpeg 오디오 추출, 음성 인식, OCR 프레임 보정을 큐에 등록합니다.",
            },
          },
          {
            title: { en: "Contextual Translation", km: "ការបកប្រែតាមបរិបទ", ko: "문맥 번역" },
            body: {
              en: "Dialogue batches are translated with Gemini, OpenAI, or Ollama to preserve drama tone, pronouns, and honorifics in Khmer.",
              km: "បកប្រែការសន្ទនាជាក្រុមដោយ Gemini, OpenAI ឬ Ollama ដើម្បីរក្សាអារម្មណ៍ សព្វនាម និងគារវកិច្ចក្នុងភាសាខ្មែរ។",
              ko: "Gemini, OpenAI, Ollama로 대사를 묶어 번역해 크메르어 어조, 대명사, 존칭의 일관성을 유지합니다.",
            },
          },
          {
            title: { en: "Render & Dub", km: "ដំណើរការ និងបញ្ចូលសំឡេង", ko: "렌더링 및 더빙" },
            body: {
              en: "Pillow (HarfBuzz/raqm Khmer shaping) and FFmpeg burn subtitles and watermarks, while Demucs and TTS mix dubbed audio stems.",
              km: "Pillow (ជាមួយ HarfBuzz/raqm សម្រាប់អក្សរខ្មែរ) និង FFmpeg ដុតបញ្ចូលចំណងជើងរង ខណៈ Demucs និង TTS លាយសំឡេងបញ្ចូល។",
              ko: "Pillow(HarfBuzz 크메르어 셰이핑)와 FFmpeg로 자막·워터마크를 합성하고 Demucs·TTS로 더빙 오디오를 믹싱합니다.",
            },
          },
        ],
      },
      technical: [
        {
          title: { en: "Khmer Script Shaping & Burning", km: "ការបង្ហាញអក្សរខ្មែរ និងការដុតបញ្ចូល", ko: "크메르어 셰이핑 및 자막 합성" },
          body: {
            en: "Complex Khmer consonant clusters and diacritics break under naive text renderers. Using Pillow with HarfBuzz/raqm piped into FFmpeg preserves accurate Khmer ligatures, borders, shadows, and watermark placement.",
            km: "អក្សរខ្មែរដែលមានជើង និងស្រៈច្រើនងាយខូចទ្រង់ទ្រាយលើកម្មវិធីបង្ហាញអត្ថបទធម្មតា។ ការប្រើ Pillow ជាមួយ HarfBuzz/raqm បញ្ជូនទៅ FFmpeg ជួយរក្សារូបរាងអក្សរខ្មែរ ស្រមោល និង watermark បានត្រឹមត្រូវ។",
            ko: "크메르어 합자·발음기호는 일반 렌더러에서 깨지기 쉽습니다. HarfBuzz/raqm 기반 Pillow 렌더링을 FFmpeg 파이프로 연결해 정확한 크메르어 글리프, 테두리, 그림자, 워터마크를 출력합니다.",
          },
        },
        {
          title: { en: "Source Separation & AI Dubbing", km: "ការបំបែកសំឡេង និងការបញ្ចូលសំឡេង AI", ko: "음원 분리 및 AI 더빙" },
          body: {
            en: "Demucs removes original Chinese dialogue while retaining music and sound-effect stems, then mixes time-aligned Khmer TTS generated via Edge TTS, OpenAI, or gTTS with sidechain ducking.",
            km: "Demucs លុបសំឡេងសន្ទនាចិនដើមដោយរក្សាភ្លេង និងសំឡេងបរិយាកាស រួចលាយសំឡេងខ្មែរ AI ពី Edge TTS, OpenAI ឬ gTTS តាមពេលវេលាកំណត់។",
            ko: "Demucs로 원본 중국어 대사를 분리하고 배경음악·효과음 스템을 유지한 뒤 Edge TTS, OpenAI, gTTS로 생성한 크메르어 음성을 사이드체인 덕킹과 함께 믹싱합니다.",
          },
        },
        {
          title: { en: "Hybrid Local / Cloud Worker Queue", km: "ជួរការងារកូនកាត់ Local / Cloud", ko: "하이브리드 로컬·클라우드 워커 큐" },
          body: {
            en: "Runs across Dockerized Next.js, FastAPI, Celery, Redis, and PostgreSQL in production, with automatic fallback to SQLite and FastAPI BackgroundTasks for lightweight local testing.",
            km: "ដំណើរការលើ Docker ជាមួយ Next.js, FastAPI, Celery, Redis និង PostgreSQL ព្រមទាំងអាចប្តូរមក SQLite និង BackgroundTasks ដោយស្វ័យប្រវត្តិសម្រាប់ការសាកល្បងក្នុងម៉ាស៊ីន។",
            ko: "운영 환경에서는 Docker 기반 Next.js, FastAPI, Celery, Redis, PostgreSQL로 동작하며, 로컬 개발 시에는 SQLite와 FastAPI BackgroundTasks로 자동 전환됩니다.",
          },
        },
      ],
      stackGroups: [
        { title: { en: "Frontend", km: "Frontend", ko: "프론트엔드" }, items: ["Next.js", "React", "TypeScript", "Tailwind CSS"] },
        { title: { en: "Backend & Queue", km: "Backend និង Queue", ko: "백엔드 및 큐" }, items: ["Python", "FastAPI", "SQLAlchemy", "Celery", "Redis", "PostgreSQL", "SQLite"] },
        { title: { en: "AI & Media Pipeline", km: "AI និងដំណើរការវីដេអូ", ko: "AI 및 미디어 파이프라인" }, items: ["Faster Whisper", "EasyOCR", "Gemini API", "OpenAI API", "Ollama", "Demucs", "FFmpeg", "Edge TTS", "Pillow"] },
        { title: { en: "Infrastructure", km: "ហេដ្ឋារចនាសម្ព័ន្ធ", ko: "인프라" }, items: ["Docker", "Docker Compose", "REST APIs"] },
      ],
      mentors: [],
    },
    thumbnail: "/images/projects/video-translator-khmer.webp",
    art: "translator",
    github: "https://github.com/HornVanhong/DramTranslatorAI",
    demo: null,
  },
  {
    slug: "nextstep",
    title: "NextStep",
    category: {
      en: "Cambodia Career & Readiness Platform",
      km: "វេទិកាអាជីព និងត្រៀមខ្លួនការងារកម្ពុជា",
      ko: "캄보디아 커리어 및 취업 준비 플랫폼",
    },
    filters: ["web"],
    description: {
      en: "A full-stack career discovery, readiness, and recruitment platform built for university students, fresh graduates, and verified employers in Cambodia. Guides candidates from discovery through preparation, PDF CV upload, application tracking, Telegram HR reachability, and employer SaaS analytics.",
      km: "វេទិកាស្វែងរកការងារ ត្រៀមខ្លួន និងជ្រើសរើសបុគ្គលិកពេញលេញសម្រាប់និស្សិត អ្នកទើបបញ្ចប់ការសិក្សា និងក្រុមហ៊ុនដែលបានផ្ទៀងផ្ទាត់នៅកម្ពុជា។ ណែនាំបេក្ខជនពីការស្វែងរក ការរៀបចំខ្លួន ការបង្ហោះ CV PDF ការតាមដានពាក្យស្នើសុំ រហូតដល់ការវិភាគសម្រាប់និយោជក។",
      ko: "캄보디아 대학생·신입 구직자와 검증된 기업을 연결하는 풀스택 커리어 탐색·취업 준비·채용 플랫폼입니다. 탐색부터 준비, PDF 이력서 업로드, 지원 현황 추적, 텔레그램 HR 연결, 기업용 채용 분석까지 하나의 흐름으로 제공합니다.",
    },
    stack: ["Vue 3", "TypeScript", "Tailwind CSS", "Java", "Spring Boot", "PostgreSQL", "Docker", "REST APIs"],
    highlights: [
      { en: "5-Stage Career Journey", km: "ដំណើរអាជីព ៥ ដំណាក់កាល", ko: "5단계 커리어 여정" },
      { en: "Employer SaaS Analytics", km: "ការវិភាគសម្រាប់និយោជក", ko: "기업용 채용 분석 대시보드" },
      { en: "PDF CV Workspace", km: "កន្លែងគ្រប់គ្រង CV PDF", ko: "PDF 이력서 워크스페이스" },
      { en: "Verified Trust Console", km: "ផ្ទាំងផ្ទៀងផ្ទាត់សុវត្ថិភាព", ko: "검증·신뢰 관리 콘솔" },
    ],
    flow: [
      { en: "Discover internships and entry-level roles using Cards or Split Inspector view with keyboard shortcuts", km: "ស្វែងរកការងារហាត់ការ និងការងារកម្រិតដំបូង ជាមួយទម្រង់ Cards ឬ Split Inspector និងផ្លូវកាត់ក្តារចុច", ko: "카드·분할 인스펙터 뷰와 단축키로 인턴십 및 신입 포지션 탐색" },
      { en: "Check transparent readiness criteria along the 5-stage career journey before applying", km: "ពិនិត្យលក្ខខណ្ឌត្រៀមខ្លួនច្បាស់លាស់តាមដំណើរអាជីព ៥ ដំណាក់កាលមុនដាក់ពាក្យ", ko: "지원 전 5단계 커리어 여정의 투명한 준비 기준 확인" },
      { en: "Upload, validate, and preview a PDF CV and attach it in one click", km: "បង្ហោះ ផ្ទៀងផ្ទាត់ និងមើលសាកល្បង CV PDF ហើយភ្ជាប់ដោយចុចម្តង", ko: "PDF 이력서 업로드·검증·미리보기 및 원클릭 첨부" },
      { en: "Track application stages with direct Telegram HR and Google Maps interview links", km: "តាមដានដំណាក់កាលដាក់ពាក្យ ជាមួយតំណ Telegram HR និងផែនទីសម្ភាសន៍ Google Maps", ko: "지원 단계 추적 및 텔레그램 HR·구글 지도 면접 위치 바로가기" },
      { en: "Employers review applicants with analytics while admins verify companies and moderate reports", km: "និយោជកពិនិត្យបេក្ខជនជាមួយស្ថិតិ ខណៈអ្នកគ្រប់គ្រងផ្ទៀងផ្ទាត់ក្រុមហ៊ុន និងត្រួតពិនិត្យរបាយការណ៍", ko: "기업은 분석과 함께 지원자를 검토하고, 관리자는 기업 인증과 신고를 처리" },
    ],
    note: null,
    caseStudy: {
      tagline: {
        en: "Discover → Prepare → Apply → Track → Get Hired.",
        km: "ស្វែងរក → ត្រៀមខ្លួន → ដាក់ពាក្យ → តាមដាន → ទទួលបានការងារ។",
        ko: "탐색 → 준비 → 지원 → 추적 → 채용.",
      },
      problem: {
        en: "Entry-level job boards often leave students guessing what employers actually expect and offer zero visibility after hitting submit. NextStep structures hiring around transparent readiness checklists, verified employer profiles, local contact channels (Telegram HR and Google Maps), and end-to-end application tracking.",
        km: "វេទិកាស្វែងរកការងារទូទៅច្រើនតែធ្វើឱ្យនិស្សិតមិនដឹងច្បាស់ថាក្រុមហ៊ុនរំពឹងអ្វី និងគ្មានព័ត៌មានបន្តក្រោយពេលដាក់ពាក្យ។ NextStep រៀបចំការជ្រើសរើសបុគ្គលិកជុំវិញបញ្ជីត្រៀមខ្លួនច្បាស់លាស់ ក្រុមហ៊ុនដែលបានផ្ទៀងផ្ទាត់ បណ្តាញទាក់ទង Telegram/Google Maps និងការតាមដានពាក្យស្នើសុំ។",
        ko: "일반 채용 게시판은 학생이 기업 요구 수준을 파악하기 어렵고 지원 후 진행 상황도 알기 힘듭니다. NextStep은 투명한 준비 체크리스트, 인증된 기업 프로필, 텔레그램 HR·구글 지도 연결, 지원 단계 추적으로 채용 과정을 구조화합니다.",
      },
      roles: [
        {
          title: { en: "For Candidates", km: "សម្រាប់បេក្ខជន", ko: "구직자용" },
          features: [
            { en: "Filter roles by location, type, and level with Cards and Split Inspector views plus ⌘K search", km: "ចម្រោះការងារតាមទីតាំង ប្រភេទ និងកម្រិត ជាមួយទម្រង់ Cards, Split Inspector និងស្វែងរក ⌘K", ko: "지역·유형·레벨 필터, 카드/분할 인스펙터 뷰, ⌘K 단축키 검색" },
            { en: "Interactive 5-stage career readiness guide and milestone checklists", km: "ការណែនាំត្រៀមខ្លួនអាជីព ៥ ដំណាក់កាល និងបញ្ជីគោលដៅ", ko: "대화형 5단계 커리어 준비 가이드 및 마일스톤 체크리스트" },
            { en: "PDF CV upload, validation, preview, and one-click attach (up to 5 MB)", km: "បង្ហោះ ផ្ទៀងផ្ទាត់ មើលសាកល្បង និងភ្ជាប់ CV PDF (រហូតដល់ 5 MB)", ko: "최대 5MB PDF 이력서 업로드, 검증, 미리보기 및 원클릭 첨부" },
            { en: "Live status tracking (SUBMITTED → IN_REVIEW → INTERVIEW → HIRED/REJECTED) with withdraw option", km: "តាមដានស្ថានភាពពាក្យស្នើសុំផ្ទាល់ និងអាចដកពាក្យវិញបាន", ko: "실시간 지원 상태 추적 및 지원 철회 기능" },
          ],
        },
        {
          title: { en: "For Employers", km: "សម្រាប់និយោជក", ko: "기업용" },
          features: [
            { en: "SaaS portal with verification status, active roles, custom logo upload, and applicant pipeline metrics", km: "ផ្ទាំងគ្រប់គ្រង SaaS ជាមួយស្ថានភាពផ្ទៀងផ្ទាត់ រូបសញ្ញាក្រុមហ៊ុន និងស្ថិតិបេក្ខជន", ko: "인증 상태, 활성 공고, 로고 업로드, 지원 파이프라인 지표를 담은 SaaS 포털" },
            { en: "Full job CRUD with salary ranges, readiness criteria, Telegram HR links, and Google Maps interview URLs", km: "បង្កើត កែ លុបការងារ ជាមួយកម្រិតប្រាក់ខែ លក្ខខណ្ឌ និងតំណ Telegram/Google Maps", ko: "급여 범위, 준비 기준, 텔레그램 HR, 구글 지도 면접 링크 포함 공고 CRUD" },
            { en: "Applicant filtering, inline PDF CV previews, review notes, and stage updates", km: "ចម្រោះបេក្ខជន មើល CV PDF ផ្ទាល់ កំណត់ចំណាំ និងប្តូរដំណាក់កាល", ko: "지원자 필터링, 인라인 PDF 이력서 미리보기, 메모 및 단계 변경" },
            { en: "Interactive ApexCharts funnel, reachability, and applicants-per-job dashboards", km: "តារាងវិភាគ ApexCharts សម្រាប់ funnel និងចំនួនបេក្ខជនតាមការងារ", ko: "ApexCharts 기반 채용 퍼널, 연락 가능률, 공고별 지원자 분석" },
          ],
        },
        {
          title: { en: "For Administrators", km: "សម្រាប់អ្នកគ្រប់គ្រង", ko: "관리자용" },
          features: [
            { en: "Approve or reject employer verification requests with review notes", km: "អនុម័ត ឬបដិសេធសំណើផ្ទៀងផ្ទាត់ក្រុមហ៊ុនដោយមានកំណត់ចំណាំ", ko: "메모를 포함한 기업 인증 요청 승인 및 반려" },
            { en: "Moderate candidate safety reports, toggle featured listings, and manage user accounts", km: "ត្រួតពិនិត្យរបាយការណ៍សុវត្ថិភាព ការងារពិសេស និងគណនីអ្នកប្រើ", ko: "구직자 안전 신고 처리, 추천 공고 관리, 사용자 계정 관리" },
            { en: "Platform-wide breakdown charts powered by ApexCharts", km: "តារាងស្ថិតិទូទាំងវេទិកាដោយ ApexCharts", ko: "ApexCharts 기반 플랫폼 전체 현황 차트" },
          ],
        },
      ],
      technical: [
        {
          title: { en: "Cookie-JWT Auth & Validation", km: "ការផ្ទៀងផ្ទាត់ Cookie-JWT និងការត្រួតពិនិត្យ", ko: "쿠키 JWT 인증 및 검증" },
          body: {
            en: "Spring Security hashes passwords with BCrypt and issues signed HttpOnly JWT session cookies alongside strict client/server validators for PDF uploads, company logos, Telegram handles, and Google Maps links.",
            km: "Spring Security ការពារពាក្យសម្ងាត់ដោយ BCrypt និងប្រើ HttpOnly JWT cookie ព្រមទាំងការផ្ទៀងផ្ទាត់ PDF រូបសញ្ញា តំណ Telegram និង Google Maps។",
            ko: "Spring Security가 BCrypt 해싱과 서명된 HttpOnly JWT 쿠키 세션을 발급하며, PDF·로고 업로드와 텔레그램·구글 지도 URL을 엄격히 검증합니다.",
          },
        },
        {
          title: { en: "Versioned Schema & Dual Dev Profiles", km: "រចនាសម្ព័ន្ធទិន្នន័យ និងទម្រង់អភិវឌ្ឍន៍ពីរ", ko: "버전 관리 스키마 및 이중 개발 프로필" },
          body: {
            en: "Flyway migrations (V1–V4) evolve the relational model cleanly across PostgreSQL 16 (Docker Compose) and a zero-Docker H2 PostgreSQL-mode development profile.",
            km: "Flyway migrations (V1–V4) គ្រប់គ្រងរចនាសម្ព័ន្ធទិន្នន័យលើ PostgreSQL 16 និងទម្រង់ H2 ដោយមិនចាំបាច់ប្រើ Docker។",
            ko: "Flyway 마이그레이션(V1~V4)이 Docker PostgreSQL 16과 무설치 H2 PostgreSQL 호환 개발 프로필 모두를 일관되게 관리합니다.",
          },
        },
        {
          title: { en: "Hiring Funnel Analytics", km: "ការវិភាគដំណើរការជ្រើសរើសបុគ្គលិក", ko: "채용 퍼널 분석" },
          body: {
            en: "Vue 3 + Pinia stores feed ApexCharts visualizations showing candidate funnel conversion, Telegram/map reachability coverage, and per-role applicant velocity.",
            km: "Vue 3 + Pinia ភ្ជាប់ទិន្នន័យទៅ ApexCharts ដើម្បីបង្ហាញការផ្លាស់ប្តូរដំណាក់កាល និងចំនួនបេក្ខជនតាមការងារ។",
            ko: "Vue 3·Pinia 스토어가 ApexCharts 시각화에 연동되어 지원자 퍼널 전환율, 텔레그램·지도 제공률, 공고별 지원 추이를 보여줍니다.",
          },
        },
      ],
      stackGroups: [
        { title: { en: "Frontend", km: "Frontend", ko: "프론트엔드" }, items: ["Vue 3", "TypeScript", "Vite", "Pinia", "Tailwind CSS", "HeroUI", "ApexCharts"] },
        { title: { en: "Backend & Data", km: "Backend និងទិន្នន័យ", ko: "백엔드 및 데이터" }, items: ["Java", "Spring Boot", "Spring Security", "PostgreSQL", "Flyway", "REST APIs"] },
        { title: { en: "Tooling & Infra", km: "ឧបករណ៍ និងហេដ្ឋារចនាសម្ព័ន្ធ", ko: "도구 및 인프라" }, items: ["Docker", "Docker Compose", "Git", "GitHub"] },
      ],
      mentors: [],
    },
    thumbnail: "/images/projects/nextstep.webp",
    art: "career",
    github: "https://github.com/HornVanhong/find_job",
    demo: null,
  },
  {
    slug: "resort-booking-cambodia",
    title: "Resort Booking Cambodia",
    category: {
      en: "Bilingual Multi-Resort Marketplace",
      km: "វេទិកាទីផ្សារកក់រីសតច្រើនកន្លែងពីរភាសា",
      ko: "이중 언어 다중 리조트 예약 마켓플레이스",
    },
    filters: ["web"],
    description: {
      en: "A bilingual (Khmer and English) multi-resort marketplace designed for Cambodia with pay-at-property booking. The completed public UI delivers responsive discovery, category browsing, and filtered resort search tested with Playwright and axe-core, backed by a Spring Boot 3 and PostgreSQL foundation.",
      km: "វេទិកាទីផ្សារកក់រីសតច្រើនកន្លែងជាពីរភាសា (ខ្មែរ និងអង់គ្លេស) សម្រាប់ប្រទេសកម្ពុជាដោយបង់ប្រាក់នៅទីតាំង។ ផ្នែក UI សាធារណៈដែលបានបញ្ចប់ផ្តល់ការស្វែងរក និងចម្រោះរីសតបានយ៉ាងល្អ ផ្ទៀងផ្ទាត់ដោយ Playwright និង axe-core លើមូលដ្ឋាន Spring Boot 3 និង PostgreSQL។",
      ko: "캄보디아를 위한 크메르어·영어 이중 언어 다중 리조트 마켓플레이스입니다. 현장 결제 모델을 기반으로 하며, Playwright와 axe-core 검증을 마친 반응형 탐색·카테고리·필터 검색 UI와 Spring Boot 3·PostgreSQL 백엔드 기반을 갖추고 있습니다.",
    },
    stack: ["Angular 21", "TypeScript", "Tailwind CSS", "Java", "Spring Boot", "PostgreSQL", "Docker", "REST APIs"],
    highlights: [
      { en: "Bilingual KM / EN UI", km: "ចំណុចប្រទាក់ខ្មែរ និងអង់គ្លេស", ko: "크메르어·영어 이중 언어 UI" },
      { en: "Accessible Design System", km: "ប្រព័ន្ធរចនាងាយស្រួលប្រើ", ko: "접근성 검증 디자인 시스템" },
      { en: "Pay-at-Property Model", km: "គំរូបង់ប្រាក់នៅរីសត", ko: "현장 결제 예약 모델" },
      { en: "Spec-Driven Phases", km: "ការអភិវឌ្ឍតាមឯកសារបញ្ជាក់", ko: "명세 기반 단계적 개발" },
    ],
    flow: [
      { en: "Switch between English and Khmer across the homepage and resort discovery views", km: "ប្តូរភាសារវាងអង់គ្លេស និងខ្មែរលើទំព័រដើម និងទំព័រស្វែងរករីសត", ko: "홈 및 리조트 탐색 화면 전반에서 영어·크메르어 전환" },
      { en: "Explore destinations like Koh Rong, Kampot, Siem Reap, Kep, and Mondulkiri via category rails", km: "ស្វែងរកគោលដៅដូចជា កោះរ៉ុង កំពត សៀមរាប កែប និងមណ្ឌលគិរី", ko: "코롱, 캄폿, 씨엠립, 켑, 몬둘키리 등 지역 및 테마별 탐색" },
      { en: "Filter stays by destination, stay type, check-in/out dates, guests, and price sorting", km: "ចម្រោះរីសតតាមទីតាំង ប្រភេទកន្លែងស្នាក់ កាលបរិច្ឆេទ ចំនួនភ្ញៀវ និងតម្លៃ", ko: "목적지, 숙소 유형, 체크인·아웃 날짜, 인원, 가격 정렬 필터링" },
      { en: "Planned next phase: owner dashboards, live room inventory, and transactional booking API", km: "ជំហានបន្ទាប់៖ ផ្ទាំងម្ចាស់រីសត ស្តុកបន្ទប់ផ្ទាល់ និង API កក់បន្ទប់", ko: "후속 단계 예정: 업주 대시보드, 실시간 객실 재고, 트랜잭션 예약 API" },
    ],
    note: {
      en: "Phase 1 and Phase 2A public UI are complete using local mock data; backend booking, owner, and admin flows are scaffolded and planned.",
      km: "UI សាធារណៈដំណាក់កាលទី 1 និង 2A បានបញ្ចប់ដោយប្រើទិន្នន័យសាកល្បង ចំណែក backend កក់បន្ទប់ ម្ចាស់រីសត និង admin កំពុងរៀបចំបន្ត។",
      ko: "Phase 1 및 Phase 2A 공개 UI는 로컬 목업 데이터로 완료되었으며, 예약·업주·관리자 백엔드 워크플로는 스캐폴드 및 설계 단계입니다.",
    },
    caseStudy: {
      tagline: {
        en: "Find your own kind of paradise across Cambodia.",
        km: "ស្វែងរកកន្លែងសម្រាកលំហែក្នុងក្តីស្រមៃរបស់អ្នកនៅកម្ពុជា។",
        ko: "캄보디아 곳곳에서 나만의 휴양지를 찾아보세요.",
      },
      context: {
        en: "Phase 1 & 2A Complete · Modular Monolith Blueprint",
        km: "ដំណាក់កាលទី 1 និង 2A បញ្ចប់ · ស្ថាបត្យកម្ម Modular Monolith",
        ko: "Phase 1 & 2A 완료 · 모듈러 모놀리스 기반",
      },
      problem: {
        en: "Many Cambodian resorts rely on chat messages for inquiries, leaving travelers without unified bilingual discovery or transparent USD nightly pricing. Resort Booking Cambodia starts with a verified, accessible bilingual storefront and pairs it with strict specification-driven backend planning for safe room inventory.",
        km: "រីសតជាច្រើននៅកម្ពុជាពឹងផ្អែកលើការជជែកតាមសារ ដែលធ្វើឱ្យភ្ញៀវពិបាកស្វែងរកព័ត៌មានជាពីរភាសា និងតម្លៃ USD ច្បាស់លាស់។ គម្រោងនេះចាប់ផ្តើមពី UI ពីរភាសាដែលបានផ្ទៀងផ្ទាត់ ជាមួយផែនការ backend ច្បាស់លាស់។",
        ko: "캄보디아의 많은 리조트가 메신저 문의에 의존해 통합된 이중 언어 검색과 투명한 USD 요금 비교가 어렵습니다. Resort Booking Cambodia는 검증된 접근성 기반 이중 언어 UI와 명세 주도 백엔드 설계로 이를 해결합니다.",
      },
      roles: [
        {
          title: { en: "Completed: Public Discovery & Listing", km: "បានបញ្ចប់៖ ការស្វែងរក និងបញ្ជីរីសត", ko: "완료: 공개 탐색 및 리스팅" },
          features: [
            { en: "Editorial tropical homepage with ambient hero, destination cards, and category rail", km: "ទំព័រដើមបែបរីសតទំនើប ជាមួយកាតគោលដៅ និងរបារប្រភេទកន្លែងស្នាក់", ko: "앰비언트 히어로, 지역 카드, 카테고리 레일을 갖춘 에디토리얼 홈" },
            { en: "Full bilingual English and Khmer localization with segmented language switcher", km: "គាំទ្រភាសាអង់គ្លេស និងខ្មែរពេញលេញជាមួយប៊ូតុងប្តូរភាសា", ko: "세그먼트 언어 전환기를 통한 영어·크메르어 완전 지원" },
            { en: "Multi-filter search listing with date validation, mobile filter drawer, skeleton loaders, and pagination", km: "បញ្ជីស្វែងរកចម្រោះច្រើនលក្ខខណ្ឌ ជាមួយការផ្ទៀងផ្ទាត់កាលបរិច្ឆេទ និង drawer លើទូរស័ព្ទ", ko: "날짜 검증, 모바일 필터 드로어, 스켈레톤 로더, 페이지네이션 지원 검색" },
            { en: "Motion/depth micro-interactions and semantic design tokens inspired by shadcn/ui", km: "ចលនា micro-interaction និង semantic design tokens ស្របតាម shadcn/ui", ko: "시맨틱 디자인 토큰 및 모션·깊이감 마이크로 인터랙션 적용" },
          ],
        },
        {
          title: { en: "Planned: Owner & Admin Workflows", km: "គ្រោងបន្ត៖ ម្ចាស់រីសត និង Admin", ko: "예정: 업주 및 관리자 워크플로" },
          features: [
            { en: "Spring Boot 3 + Spring Security modular monolith scaffold with PostgreSQL and Flyway", km: "គ្រោង backend Spring Boot 3 + Spring Security ជាមួយ PostgreSQL និង Flyway", ko: "PostgreSQL·Flyway 기반 Spring Boot 3·Spring Security 모듈러 모놀리스 스캐폴드" },
            { en: "Property onboarding, room inventory management, and instant confirmation on transactional reservation", km: "ការចុះបញ្ជីរីសត ការគ្រប់គ្រងបន្ទប់ និងការបញ្ជាក់ការកក់ដោយសុវត្ថិភាព", ko: "숙소 등록, 객실 재고 관리, 트랜잭션 기반 즉시 확정 예약" },
          ],
        },
      ],
      technical: [
        {
          title: { en: "Angular 21 Signals & Reactive Forms", km: "Angular 21 Signals និង Reactive Forms", ko: "Angular 21 시그널 및 리액티브 폼" },
          body: {
            en: "Built with standalone Angular 21 components, Signals, RxJS, and Tailwind CSS, handling query recovery, invalid date ranges, and smooth responsive layouts from 375px to 1440px.",
            km: "បង្កើតដោយ Angular 21 standalone components, Signals, RxJS និង Tailwind CSS ដែលឆ្លើយតបបានល្អពី 375px ដល់ 1440px។",
            ko: "독립형 Angular 21 컴포넌트, Signals, RxJS, Tailwind CSS로 잘못된 쿼리 복구, 날짜 검증, 375px~1440px 반응형 레이아웃을 구현했습니다.",
          },
        },
        {
          title: { en: "Traceable QA & Accessibility", km: "ការផ្ទៀងផ្ទាត់គុណភាព និង Accessibility", ko: "추적 가능한 QA 및 접근성" },
          body: {
            en: "Every approved requirement maps to test cases verified with Vitest unit tests, bilingual Playwright E2E suites, and automated axe-core accessibility audits.",
            km: "តម្រូវការនីមួយៗត្រូវបានភ្ជាប់ទៅករណីតេស្ត ដែលផ្ទៀងផ្ទាត់ដោយ Vitest, Playwright E2E ពីរភាសា និង axe-core។",
            ko: "승인된 요구사항을 테스트 케이스와 연결해 Vitest 단위 테스트, 이중 언어 Playwright E2E, axe-core 접근성 검사로 검증했습니다.",
          },
        },
      ],
      stackGroups: [
        { title: { en: "Frontend", km: "Frontend", ko: "프론트엔드" }, items: ["Angular 21", "TypeScript", "RxJS", "Tailwind CSS"] },
        { title: { en: "Backend & Data", km: "Backend និងទិន្នន័យ", ko: "백엔드 및 데이터" }, items: ["Java", "Spring Boot", "Spring Security", "PostgreSQL", "Flyway", "REST APIs"] },
        { title: { en: "Testing & Infra", km: "ការធ្វើតេស្ត និងហេដ្ឋារចនាសម្ព័ន្ធ", ko: "테스트 및 인프라" }, items: ["Vitest", "Playwright", "axe-core", "Docker", "Docker Compose"] },
      ],
      mentors: [],
    },
    thumbnail: "/images/projects/resort-booking.webp",
    art: "resort",
    github: "https://github.com/HornVanhong/resort_booking",
    demo: null,
  },
  {
    slug: "korealearn",
    title: "KoreaLearn",
    category: {
      en: "Free AI Korean Learning Platform",
      km: "វេទិកាសិក្សាភាសាកូរ៉េដោយ AI ឥតគិតថ្លៃ",
      ko: "무료 AI 한국어 학습 플랫폼",
    },
    filters: ["ai", "web"],
    description: {
      en: "A free Korean language learning platform built for English and Khmer speakers. Combines Hangul mastery, categorized vocabulary and dictionary lookup, grammar lessons, TOPIK practice and quizzes, SM-2 spaced repetition flashcards, oral speaking practice, TTS audio, and a Gemini-powered AI Korean tutor.",
      km: "វេទិកាសិក្សាភាសាកូរ៉េឥតគិតថ្លៃសម្រាប់អ្នកនិយាយភាសាអង់គ្លេស និងខ្មែរ។ រួមបញ្ចូលការរៀនអក្សរ Hangul វាក្យសព្ទ និងវចនានុក្រម មេរៀនវេយ្យាករណ៍ លំហាត់ TOPIK ប័ណ្ណពាក្យ SM-2 ការហាត់និយាយ សំឡេង TTS និងជំនួយការ AI ភាសាកូរ៉េដោយ Gemini។",
      ko: "영어·크메르어 사용자를 위한 무료 한국어 학습 플랫폼입니다. 한글 익히기, 어휘·사전 검색, 문법 레슨, TOPIK 연습 및 퀴즈, SM-2 간격 반복 플래시카드, 말하기 연습, TTS 오디오, Gemini 기반 AI 한국어 튜터를 결합했습니다.",
    },
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL", "Prisma", "Gemini API"],
    highlights: [
      { en: "AI Tutor (Teacher Seon)", km: "គ្រូ AI (Teacher Seon)", ko: "AI 한국어 튜터 (Teacher Seon)" },
      { en: "SM-2 SRS Flashcards", km: "ប័ណ្ណពាក្យ SM-2 SRS", ko: "SM-2 간격 반복 플래시카드" },
      { en: "EN / KM Explanations", km: "ការពន្យល់ជាអង់គ្លេស និងខ្មែរ", ko: "영어·크메르어 이중 설명" },
      { en: "TOPIK & Speaking Prep", km: "ត្រៀម TOPIK និងការនិយាយ", ko: "TOPIK 및 말하기 대비" },
    ],
    flow: [
      { en: "Learn Hangul fundamentals, numbers, and daily conversations with English and Khmer support", km: "រៀនអក្សរ Hangul លេខ និងការសន្ទនាប្រចាំថ្ងៃជាមួយការពន្យល់អង់គ្លេស និងខ្មែរ", ko: "영어·크메르어 설명과 함께 한글 기초, 숫자, 일상 회화 학습" },
      { en: "Explore categorized vocabulary, dictionary lookup, grammar patterns, and TOPIK sentences", km: "រុករកវាក្យសព្ទ វចនានុក្រម ទម្រង់វេយ្យាករណ៍ និងប្រយោគ TOPIK", ko: "어휘, 사전 검색, 문법 패턴, TOPIK 문장 학습" },
      { en: "Review words with SM-2 spaced repetition flashcards and audio pronunciation via TTS API", km: "រំលឹកពាក្យដោយប័ណ្ណពាក្យ SM-2 និងស្តាប់ការបញ្ចេញសំឡេងតាម TTS API", ko: "SM-2 간격 반복 플래시카드와 TTS 발음 오디오로 복습" },
      { en: "Test knowledge across grammar, listening, vocabulary quizzes, and oral speaking topics", km: "សាកល្បងចំណេះដឹងតាមលំហាត់វេយ្យាករណ៍ ការស្តាប់ វាក្យសព្ទ និងការនិយាយ", ko: "문법·듣기·어휘 퀴즈 및 말하기 주제로 실력 점검" },
      { en: "Chat and receive instant sentence grading from the Gemini-powered AI Korean tutor", km: "ជជែក និងទទួលការកែប្រយោគភ្លាមៗពីគ្រូ AI ភាសាកូរ៉េ Gemini", ko: "Gemini 기반 AI 튜터와 대화하고 실시간 문장 첨삭 받기" },
    ],
    note: null,
    caseStudy: {
      tagline: {
        en: "From Hangul basics to TOPIK practice — free for English and Khmer learners.",
        km: "ពីមូលដ្ឋាន Hangul រហូតដល់ការត្រៀមប្រឡង TOPIK ឥតគិតថ្លៃសម្រាប់អ្នករៀនខ្មែរ និងអង់គ្លេស។",
        ko: "한글 기초부터 TOPIK 대비까지 — 영어·크메르어 학습자를 위한 무료 플랫폼.",
      },
      problem: {
        en: "Quality Korean learning tools rarely provide Khmer explanations, and most bundle TOPIK prep, flashcards, and speaking practice behind paid subscriptions. KoreaLearn unifies structured lessons, bilingual dictionary search, spaced repetition, and AI sentence feedback in one open, zero-paywall app.",
        km: "ឧបករណ៍សិក្សាភាសាកូរ៉េដែលមានគុណភាពកម្រមានការពន្យល់ជាភាសាខ្មែរ ហើយភាគច្រើនតម្រូវឱ្យបង់ប្រាក់ប្រចាំខែ។ KoreaLearn រួមបញ្ចូលមេរៀន វចនានុក្រម ប័ណ្ណពាក្យរំលឹក និងការកែប្រយោគដោយ AI ក្នុងកម្មវិធីតែមួយដោយឥតគិតថ្លៃ។",
        ko: "양질의 한국어 학습 서비스 중 크메르어 설명을 지원하는 곳은 드물고 대부분 유료 구독이 필요합니다. KoreaLearn은 체계적인 레슨, 사전, 간격 반복 복습, AI 문장 피드백을 무료로 한곳에 모았습니다.",
      },
      rolesKind: "interfaces",
      roles: [
        {
          title: { en: "Foundations & Reference", km: "មូលដ្ឋាន និងឯកសារយោង", ko: "기초 및 사전" },
          features: [
            { en: "Hangul basics, Korean numbers, daily conversations, and interactive word-of-the-day dashboard", km: "អក្សរ Hangul លេខកូរ៉េ ការសន្ទនាប្រចាំថ្ងៃ និងពាក្យប្រចាំថ្ងៃលើផ្ទាំងគ្រប់គ្រង", ko: "한글, 숫자, 일상 회화, 오늘의 단어 대시보드" },
            { en: "Dictionary lookup route backed by Next.js API endpoints and PostgreSQL/Prisma", km: "ទំព័រស្វែងរកវចនានុក្រមភ្ជាប់ជាមួយ Next.js API និង PostgreSQL/Prisma", ko: "Next.js API와 PostgreSQL/Prisma 기반 사전 검색 기능" },
            { en: "TOPIK sentence study cards with bilingual English and Khmer meanings", km: "កាតសិក្សាប្រយោគ TOPIK ជាមួយអត្ថន័យអង់គ្លេស និងខ្មែរ", ko: "영어·크메르어 뜻이 포함된 TOPIK 문장 카드" },
          ],
        },
        {
          title: { en: "Practice, Quizzes & Progress", km: "ការអនុវត្ត លំហាត់ និងវឌ្ឍនភាព", ko: "연습, 퀴즈 및 진도" },
          features: [
            { en: "Grammar, listening, and vocabulary quiz routes with XP, levels, streaks, and leaderboard models", km: "លំហាត់វេយ្យាករណ៍ ការស្តាប់ និងវាក្យសព្ទ ជាមួយ XP កម្រិត និងកំណត់ត្រាសិក្សា", ko: "문법·듣기·어휘 퀴즈 및 XP, 레벨, 연속 학습, 리더보드 모델" },
            { en: "Spaced repetition flashcard review flow built on SM-2 scheduling", km: "ប្រព័ន្ធរំលឹកប័ណ្ណពាក្យដោយប្រើវិធីសាស្ត្រ SM-2", ko: "SM-2 스케줄링 기반 간격 반복 플래시카드 복습" },
            { en: "Oral speaking test practice with illustrated prompts and pronunciation view", km: "ការហាត់និយាយតាមប្រធានបទ ជាមួយរូបភាពជំនួយ និងទំព័រហាត់បញ្ចេញសំឡេង", ko: "시각 자료 기반 말하기 연습 및 발음 화면" },
          ],
        },
        {
          title: { en: "AI Korean Tutor & Grading", km: "គ្រូ AI និងការកែប្រយោគ", ko: "AI 한국어 튜터 및 첨삭" },
          features: [
            { en: "Conversational AI chat endpoint (/api/ai) powered by Gemini for learner Q&A", km: "មុខងារជជែកជាមួយ AI (/api/ai) ដំណើរការដោយ Gemini សម្រាប់សួរសំណួរ", ko: "Gemini 기반 질문·대화용 AI 튜터 엔드포인트 (/api/ai)" },
            { en: "Dedicated sentence grading API (/api/ai/grade-sentence) for instant writing feedback", km: "API កែប្រយោគ (/api/ai/grade-sentence) ផ្តល់មតិកែលម្អភ្លាមៗ", ko: "실시간 작문 피드백용 문장 첨삭 API (/api/ai/grade-sentence)" },
            { en: "Text-to-speech endpoint (/api/tts) supporting listening and pronunciation review", km: "API បម្លែងអត្ថបទជាសំឡេង (/api/tts) សម្រាប់ការស្តាប់ និងបញ្ចេញសំឡេង", ko: "듣기·발음 복습을 지원하는 TTS 엔드포인트 (/api/tts)" },
          ],
        },
      ],
      technical: [
        {
          title: { en: "Structured Relational Curriculum", km: "មូលដ្ឋានទិន្នន័យមេរៀនមានរចនាសម្ព័ន្ធ", ko: "구조화된 관계형 학습 데이터" },
          body: {
            en: "Prisma models connect Users, Vocabulary, Grammar, Lessons, Quizzes, QuizQuestions, Progress, Flashcards, PronunciationRecords, Achievements, and AIChats on PostgreSQL.",
            km: "Prisma ភ្ជាប់ទំនាក់ទំនងរវាង Users, Vocabulary, Grammar, Lessons, Quizzes, Progress, Flashcards, Achievements និង AIChats លើ PostgreSQL។",
            ko: "Prisma 스키마로 사용자, 어휘, 문법, 레슨, 퀴즈, 학습 진도, 플래시카드, 발음 기록, 업적, AI 대화를 PostgreSQL에 구조화했습니다.",
          },
        },
        {
          title: { en: "Modern App Router State & Motion", km: "ការគ្រប់គ្រង State និងចលនាលើ App Router", ko: "App Router 상태 관리 및 모션" },
          body: {
            en: "Pairs Next.js 15 (React 19) with TanStack Query for server data, Zustand for lightweight client state, Tailwind CSS v4, and Framer Motion transitions.",
            km: "ប្រើ Next.js 15 (React 19) ជាមួយ TanStack Query, Zustand, Tailwind CSS v4 និងចលនា Framer Motion។",
            ko: "Next.js 15(React 19)에 TanStack Query, Zustand, Tailwind CSS v4, Framer Motion을 조합해 매끄러운 학습 경험을 구성했습니다.",
          },
        },
      ],
      stackGroups: [
        { title: { en: "Frontend", km: "Frontend", ko: "프론트엔드" }, items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "TanStack Query", "Zustand", "Framer Motion"] },
        { title: { en: "Backend & Data", km: "Backend និងទិន្នន័យ", ko: "백엔드 및 데이터" }, items: ["PostgreSQL", "Prisma", "REST APIs"] },
        { title: { en: "AI & Audio", km: "AI និងសំឡេង", ko: "AI 및 오디오" }, items: ["Gemini API", "TTS API"] },
      ],
      mentors: [],
    },
    thumbnail: "/images/projects/korealearn.webp",
    art: "korean",
    github: "https://github.com/HornVanhong/Korea-Learn",
    demo: null,
  },
  {
    slug: "khmer-wedding-platform",
    title: "Khmer Wedding Platform",
    category: {
      en: "Digital Wedding Invitation Platform",
      km: "វេទិកាធៀបការឌីជីថលខ្មែរ",
      ko: "디지털 크메르 웨딩 청첩장 플랫폼",
    },
    filters: ["web"],
    description: {
      en: "A Cambodian-first multi-tenant platform architecture for creating, customizing, and sharing mobile-first digital wedding invitations via /w/{slug} links and QR codes. Features an approved MVP specification, PostgreSQL schema migration, REST API contract, and a Vue 3 + TypeScript frontend starter.",
      km: "ស្ថាបត្យកម្មវេទិកាបង្កើត កែសម្រួល និងចែករំលែកធៀបការឌីជីថលសម្រាប់កម្ពុជា តាមរយៈតំណ /w/{slug} និង QR code។ មានឯកសារបញ្ជាក់ MVP ដែលបានអនុម័ត រចនាសម្ព័ន្ធ PostgreSQL កិច្ចសន្យា REST API និងគម្រោងចាប់ផ្តើម Vue 3 + TypeScript។",
      ko: "/w/{slug} 링크와 QR 코드로 모바일 최적화 디지털 웨딩 청첩장을 만들고 공유하는 캄보디아 특화 멀티테넌트 플랫폼입니다. 승인된 MVP 명세서, PostgreSQL 초기 마이그레이션, REST API 설계, Vue 3·TypeScript 스타터를 갖추고 있습니다.",
    },
    stack: ["Vue 3", "TypeScript", "Tailwind CSS", "Java", "Spring Boot", "PostgreSQL", "REST APIs"],
    highlights: [
      { en: "Live Visual Editor Spec", km: "ឯកសារ Live Visual Editor", ko: "실시간 비주얼 에디터 설계" },
      { en: "Open & Invite-Only RSVP", km: "RSVP បើកចំហ និងតាមតំណអញ្ជើញ", ko: "공개·초대 전용 RSVP" },
      { en: "3 Template Themes", km: "ទម្រង់រចនា ៣ ប្រភេទ", ko: "3종 템플릿 테마" },
      { en: "Khmer / English Support", km: "គាំទ្រភាសាខ្មែរ និងអង់គ្លេស", ko: "크메르어·영어 지원" },
    ],
    flow: [
      { en: "Choose from Luxury Champagne, Khmer Traditional, or Modern Minimalist templates", km: "ជ្រើសរើសទម្រង់ Luxury Champagne, Khmer Traditional ឬ Modern Minimalist", ko: "럭셔리 샴페인, 크메르 전통, 모던 미니멀 템플릿 중 선택" },
      { en: "Customize cover, story, schedule, venue map, and gallery in a live visual editor with autosave", km: "កែសម្រួលក្រប រឿងរ៉ាវ កាលវិភាគ ទីតាំង និងរូបភាពក្នុងកម្មវិធីកែផ្ទាល់ជាមួយ autosave", ko: "자동 저장되는 실시간 비주얼 에디터에서 커버·스토리·일정·장소·갤러리 편집" },
      { en: "Publish immutable snapshots to /w/{slug} URLs formatted for Cambodia time (Asia/Phnom_Penh)", km: "បោះពុម្ពទំព័រ /w/{slug} ដោយបង្ហាញម៉ោងកម្ពុជា (Asia/Phnom_Penh)", ko: "캄보디아 시간대(Asia/Phnom_Penh) 기준 /w/{slug} 스냅샷 발행" },
      { en: "Share links or QR codes via Telegram and Messenger with open or token-gated RSVP modes", km: "ចែករំលែកតំណ ឬ QR code តាម Telegram/Messenger ជាមួយ RSVP បើកចំហ ឬប្រើ token", ko: "텔레그램·메신저로 링크/QR 공유 및 공개·토큰 기반 초대 전용 RSVP 운영" },
    ],
    note: {
      en: "Architecture, database migrations, and MVP specification are approved; frontend starter is initialized and full implementation is planned.",
      km: "ស្ថាបត្យកម្ម មូលដ្ឋានទិន្នន័យ និងឯកសារបញ្ជាក់ MVP បានអនុម័តរួច ហើយគម្រោង frontend ចាប់ផ្តើមបានរៀបចំសម្រាប់ការអនុវត្តបន្ត។",
      ko: "아키텍처, DB 마이그레이션, MVP 명세서가 승인되었으며 프론트엔드 스타터가 구성된 단계입니다.",
    },
    caseStudy: {
      tagline: {
        en: "Mobile-first Khmer & English wedding invitations designed for Telegram and QR sharing.",
        km: "ធៀបការឌីជីថលខ្មែរ និងអង់គ្លេសសម្រាប់ទូរស័ព្ទ ចែករំលែកតាម Telegram និង QR។",
        ko: "텔레그램·QR 공유에 최적화된 크메르어·영어 모바일 웨딩 청첩장.",
      },
      context: {
        en: "Approved MVP Spec · Schema & Starter Ready",
        km: "ឯកសារបញ្ជាក់ MVP បានអនុម័ត · រចនាសម្ព័ន្ធ និង Starter រួចរាល់",
        ko: "MVP 명세 승인 · 스키마 및 스타터 준비",
      },
      problem: {
        en: "Traditional paper invitations are hard to update when schedules shift, while generic international templates miss Khmer typography, local ceremony schedules, and Telegram/QR sharing habits. This platform designs a reusable multi-tenant model separating wedding content from template presentation.",
        km: "ធៀបការក្រដាសពិបាកកែប្រែពេលកាលវិភាគប្តូរ ចំណែកគំរូបរទេសទូទៅមិនសមស្របនឹងអក្សរខ្មែរ កម្មវិធីមង្គលការខ្មែរ និងការចែករំលែកតាម Telegram/QR ទេ។ គម្រោងនេះបំបែកទិន្នន័យមង្គលការចេញពីទម្រង់រចនាដើម្បីងាយប្រើឡើងវិញ។",
        ko: "종이 청첩장은 일정 변경 시 수정이 어렵고 해외 템플릿은 크메르어 타이포그래피와 현지 예식 일정, 텔레그램·QR 공유 문화를 반영하기 어렵습니다. 이 플랫폼은 콘텐츠와 템플릿 렌더러를 분리한 멀티테넌트 구조로 설계했습니다.",
      },
      roles: [
        {
          title: { en: "Couples & Editors", km: "គូស្នេហ៍ និងអ្នកកែសម្រួល", ko: "예비부부 및 편집자" },
          features: [
            { en: "Live visual editor with split preview, debounced autosave, and optimistic concurrency checks", km: "កម្មវិធីកែផ្ទាល់ជាមួយ autosave និងការការពារការកែជាន់គ្នា", ko: "실시간 미리보기, 디바운스 자동 저장, 낙관적 동시성 제어 에디터" },
            { en: "Editable sections for story, ceremony schedule, map links, gallery, and closing note", km: "ផ្នែករឿងរ៉ាវ កាលវិភាគពិធី ផែនទី រូបភាព និងសារបញ្ចប់", ko: "스토리, 예식 일정, 지도 링크, 갤러리, 감사 인사 편집" },
            { en: "Explicit draft-vs-published snapshots so edits never alter the live invite prematurely", km: "រក្សាទុក snapshot រវាងសេចក្តីព្រាង និងការបោះពុម្ពជាក់ស្តែង", ko: "편집 중인 초안이 공개 청첩장을 덮어쓰지 않는 명시적 스냅샷 발행" },
          ],
        },
        {
          title: { en: "Guests & Privacy", km: "ភ្ញៀវ និងភាពឯកជន", ko: "하객 및 개인정보 보호" },
          features: [
            { en: "Two RSVP modes: OPEN for public sharing and INVITED_ONLY via unguessable guest tokens", km: "RSVP ពីររបៀប៖ បើកចំហ (OPEN) និងតាមតំណឯកជន (INVITED_ONLY)", ko: "공개(OPEN) 및 추측 불가능한 토큰 기반 초대 전용(INVITED_ONLY) RSVP" },
            { en: "Private guest lists are never exposed publicly; unknown slugs return generic 404 responses", km: "បញ្ជីភ្ញៀវឯកជនមិនត្រូវបានបង្ហាញជាសាធារណៈឡើយ", ko: "비공개 하객 명단 보호 및 미발행 슬러그에 대한 일반 404 응답" },
          ],
        },
      ],
      technical: [
        {
          title: { en: "Template-Independent View Model", km: "ទម្រង់ទិន្នន័យឯករាជ្យពីរចនាបថ", ko: "템플릿 독립적 뷰 모델" },
          body: {
            en: "All three template keys (luxury-champagne, khmer-classic, modern-minimal) consume a single typed PublicWeddingInvitation contract with validated JSON theme options and zero arbitrary user HTML/CSS.",
            km: "ទម្រង់រចនាទាំងបីប្រើកិច្ចសន្យាទិន្នន័យ PublicWeddingInvitation តែមួយ ជាមួយការកំណត់ JSON ដែលបានផ្ទៀងផ្ទាត់ និងមិនអនុញ្ញាតកូដ HTML/CSS សេរីឡើយ។",
            ko: "3종 템플릿 키(luxury-champagne, khmer-classic, modern-minimal)가 검증된 JSON 설정과 단일 타입 뷰 모델을 공유하며 임의 HTML/CSS 입력을 차단합니다.",
          },
        },
        {
          title: { en: "Security & Multi-Tenant Design", km: "សន្តិសុខ និងការរចនា Multi-Tenant", ko: "보안 및 멀티테넌트 설계" },
          body: {
            en: "Role-scoped membership (OWNER, EDITOR, VIEWER) is verified per wedding on the backend, using random credential tokens rather than sequential IDs or phone numbers for private RSVPs.",
            km: "សិទ្ធិសមាជិក (OWNER, EDITOR, VIEWER) ត្រូវបានផ្ទៀងផ្ទាត់តាមមង្គលការនីមួយៗ ហើយប្រើ token ចៃដន្យសម្រាប់ RSVP ឯកជន។",
            ko: "웨딩별 멤버십 권한(OWNER, EDITOR, VIEWER)을 서버에서 검증하며, 비공개 RSVP에는 순차 ID나 전화번호 대신 랜덤 토큰을 사용합니다.",
          },
        },
      ],
      stackGroups: [
        { title: { en: "Frontend Starter", km: "Frontend Starter", ko: "프론트엔드 스타터" }, items: ["Vue 3", "TypeScript", "Vite", "Pinia", "Tailwind CSS"] },
        { title: { en: "Backend Blueprint", km: "Backend Blueprint", ko: "백엔드 설계" }, items: ["Java", "Spring Boot", "Spring Security", "PostgreSQL", "Flyway", "REST APIs"] },
      ],
      mentors: [],
    },
    thumbnail: "/images/projects/khmer-wedding.webp",
    art: "wedding",
    github: null,
    demo: null,
  },
];

/** Every technology a project names: its card tags plus its full grouped stack. */
export const projectTech = (p: Project): string[] => [...new Set([...p.stack, ...(p.caseStudy?.stackGroups?.flatMap((g) => g.items) ?? [])])];

/** Number of reserved slots shown after the real projects. Set to 0 to hide them. */
export const reservedProjectSlots = 1;
