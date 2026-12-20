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
];

/** Every technology a project names: its card tags plus its full grouped stack. */
export const projectTech = (p: Project): string[] => [...new Set([...p.stack, ...(p.caseStudy?.stackGroups?.flatMap((g) => g.items) ?? [])])];

/** Number of reserved slots shown after the real projects. Set to 0 to hide them. */
export const reservedProjectSlots = 1;
