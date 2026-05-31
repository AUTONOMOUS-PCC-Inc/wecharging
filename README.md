# WeCharging — B2B 마케팅 사이트

**오토노머스피씨씨(Autonomous PCC)** 의 전기차 자율 충전 로봇 제품 **위차징(WeCharging)** 의 B2B 마케팅 웹사이트입니다.

위차징은 천장 레일에 설치되어 X·Y·Z축으로 이동하며 차량 충전 포트에 자동 도킹하는 자율 충전 로봇입니다. 이 사이트의 1순위 목표는 **"도입 상담 신청(Request a Demo)"** 폼 전환이며, 주차장 운영사·공공기관·부동산 소유주·플릿 운영사를 타깃으로 합니다.

---

## 기술 스택

- **React 18** (함수형 컴포넌트 + hooks)
- **React Router** (`react-router-dom` v6)
- **Vite 5** (개발 서버 / 번들러)
- **Tailwind CSS 3** (core utility classes)
- **lucide-react** (아이콘)
- 일반 JSX (TypeScript 미사용)
- **HubSpot Free Forms** (도입 상담 폼 백엔드)

---

## 빠른 시작

```bash
# 1. 의존성 설치
npm install

# 2. 환경 변수 설정
cp .env.example .env   # Windows PowerShell: Copy-Item .env.example .env
#  → .env 파일을 열어 값 채우기 (아래 "환경 변수" 표 참고)

# 3. 개발 서버 실행
npm run dev

# 4. 프로덕션 빌드 / 빌드 미리보기
npm run build
npm run preview
```

> Node.js 18 이상을 권장합니다.

---

## 사용 가능한 스크립트

| 명령 | 설명 |
|---|---|
| `npm run dev` | 개발 서버 실행 (HMR) |
| `npm run build` | 프로덕션 빌드 (`dist/`) |
| `npm run preview` | 빌드 결과 로컬 미리보기 |

> 파비콘·OG 이미지는 `scripts/generate-assets.mjs`로 SVG에서 생성합니다. 소스 SVG(`public/favicon.svg`, `public/og-image.svg`) 변경 시 `node scripts/generate-assets.mjs`를 실행해 `public/`의 PNG/ICO를 재생성하세요.

---

## 환경 변수

`.env` 파일에 아래 값을 설정합니다. (`.env`는 `.gitignore`로 커밋되지 않으며, 템플릿인 `.env.example`만 추적됩니다.)

| 변수 | 설명 |
|---|---|
| `VITE_HUBSPOT_PORTAL_ID` | HubSpot 포털 ID. (Marketing → Forms → 해당 폼 → Share/embed code) |
| `VITE_HUBSPOT_FORM_GUID` | HubSpot 폼 GUID. |
| `VITE_SITE_URL` | 사이트 정식 origin (끝에 `/` 없이). canonical/hreflang/og:url 메타 태그에 사용. 실제 도메인 확정 시 이 값만 교체. |

> 참고: HubSpot 값은 프로덕션 빌드에 인라인되며 폼 제출 엔드포인트는 설계상 공개되는 값이라 비밀 정보가 아닙니다. 다만 `.env` 파일 자체는 저장소에 올리지 않습니다.

---

## 디렉터리 구조

```
.
├── public/                  # 정적 자산
│   ├── favicon.svg / .ico / *.png
│   ├── og-image.svg / .png
│   ├── robots.txt
│   └── sitemap.xml
├── scripts/
│   └── generate-assets.mjs  # SVG → favicon/OG 이미지 생성
├── src/
│   ├── main.jsx             # 엔트리 + 라우터
│   ├── index.css            # Tailwind 진입 CSS
│   ├── components/          # 공통 컴포넌트
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── MobileMenu.jsx
│   │   ├── LanguageBanner.jsx
│   │   └── HeroPatternBackground.jsx
│   ├── lib/                 # 헬퍼
│   │   ├── localizedHref.js    # locale별 경로 생성
│   │   ├── commonTranslations.js
│   │   └── seo.js              # 메타 태그 / canonical / hreflang
│   ├── HomePage.jsx
│   ├── ProductPage.jsx
│   ├── TechnologyPage.jsx
│   ├── IndustriesPage.jsx
│   ├── AboutPage.jsx
│   ├── ContactPage.jsx
│   ├── PrivacyPolicyPage.jsx
│   ├── TermsOfServicePage.jsx
│   └── NotFoundPage.jsx
├── index.html               # Vite 엔트리 HTML
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── .env.example             # 환경 변수 템플릿
├── Facts.md                 # 모든 사실 주장의 단일 출처 (신뢰도 마커 시스템)
├── ROADMAP.md               # 출시까지 남은 작업 (Phase 2~6)
└── CLAUDE.md                # 작업 규칙 / 컨텍스트
```

### 주요 페이지

| 경로 | 페이지 |
|---|---|
| `/` | Home |
| `/product` | The Robot |
| `/technology` | Engineering Deep Dive |
| `/industries` | Industries We Serve |
| `/about` | About Autonomous PCC |
| `/contact` | Request a Demo (도입 상담 폼) |
| `/privacy`, `/terms` | 개인정보처리방침 / 이용약관 |

> KO 페이지는 동일 경로에 `/ko` 접두사를 붙입니다 (예: `/ko/product`).

---

## 다국어 (i18n)

EN 기본 + KO 보조 2개 언어를 지원합니다.

- URL 규칙: `/path` = EN, `/ko/path` = KO (`lib/localizedHref.js`)
- 모든 UI 텍스트는 각 페이지의 `translations` 객체에 `en` / `ko` 키로 보관
- 사용자 선택 언어는 `localStorage['locale']`에 저장
- 첫 방문 시 `navigator.language`가 `ko*`면 언어 안내 배너(`LanguageBanner`) 자동 노출
- 폰트: Inter (EN) / Pretendard + Noto Sans KR (KO)

---

## 내부 문서

- **`Facts.md`** — 사이트의 모든 사실 주장(수치, 사양, 인증 등)의 단일 출처. 신뢰도 마커로 관리됩니다. 콘텐츠 수정 시 반드시 먼저 확인.
- **`ROADMAP.md`** — 인프라 리팩토링부터 출시까지 남은 단계.
- **`CLAUDE.md`** — 코드/콘텐츠 작업 규칙(디자인 시스템, 톤, 안티패턴 등).

---

## 라이선스 / 소유권

© Autonomous PCC. All rights reserved. (사내 프로젝트)
