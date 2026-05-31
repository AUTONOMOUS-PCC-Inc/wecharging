import React, { useState, useEffect } from 'react';
import {
  Layers, Package, Cpu, Cloud, Server,
  Camera, Scan, Bot, Sparkles,
  Shield, Eye, AlertCircle, Zap, Lock,
  Wrench, Navigation, Plug, Gauge,
  Search, Database, Check,
  ChevronRight, ArrowRight
} from 'lucide-react';
import Header from './components/Header';
import MobileMenu from './components/MobileMenu';
import Footer from './components/Footer';
import LanguageBanner from './components/LanguageBanner';
import HeroPatternBackground from './components/HeroPatternBackground';
import { localizedHref } from './lib/localizedHref';
import { applySeoExtras } from './lib/seo';
import { Link, useNavigate, useLocation } from 'react-router-dom';

const translations = {
  en: {
    hero: {
      eyebrow: 'Engineering Deep Dive',
      headline: 'How WeCharging actually works.',
      subHeadline: 'Three layers of engineering — physical rails, control intelligence, and the service stack — working together to charge EVs without occupying parking space.',
      primaryCta: 'Request a Demo',
      secondaryCta: 'See the Product',
    },
    architecture: {
      title: 'Three Layers, One System',
      sub: 'Each layer is independently designed and integrated through standardized interfaces.',
      layer1: {
        label: 'Physical Layer',
        title: 'Physical Layer — Rails, Power, Winch',
        desc: 'H-profile aluminum rail (ceiling-mounted) carries the robot in X-Y axes. Integrated busbar delivers continuous power. A winch module lowers and retracts the charging cable along the Z-axis.',
        bullets: [
          'H-rail: X-axis travel, stable load support',
          'Busbar: continuous high-voltage power supply with safety cutoff',
          'Winch: Z-axis cable deployment, precision height control',
        ],
      },
      layer2: {
        label: 'Control Layer',
        title: 'Control Layer — Robot Controller + AI Vision',
        desc: 'The robot controller handles motion planning, collision avoidance, and device interfaces. An AI vision sensor identifies vehicle charging ports and assists precision alignment.',
        bullets: [
          'Robot Controller: motion planning, obstacle avoidance, status monitoring',
          'AI Vision Sensor: charging port detection + alignment assist',
          'Determinism: encoder feedback for accurate positioning',
        ],
      },
      layer3: {
        label: 'Service Layer',
        title: 'Service Layer — Management Web + User App',
        desc: 'A management dashboard handles operations, billing, and analytics. A mobile app provides users with real-time charging status, location, and payment.',
        bullets: [
          'Management Web: session monitoring, billing, alerts, statistics',
          'User App: iOS/Android, charging status, payment, notifications',
          'Cloud + Edge: 5G/Wi-Fi field network, edge compute, central database',
        ],
      },
      flowNote: 'Data flows top-down: user request → control orchestration → physical execution. Status flows bottom-up.',
    },
    vision: {
      title: 'The AI Vision Pipeline',
      sub: 'From camera frames to millimeter-precise connector docking.',
      step1: {
        title: 'Data Collection',
        desc: 'Charging port images collected across top 10 Korean EV models — 500+ images per model',
      },
      step2: {
        title: 'Detection Model',
        desc: 'OpenCV + YOLOv8 based charging port localization (Phase 1 — in development)',
      },
      step3: {
        title: 'Auto-Docking',
        desc: 'Vision-guided step motor control achieves ±1 mm docking precision',
      },
      step4: {
        title: 'VLA Future',
        desc: 'Vision-Language-Action model for 100+ vehicle types — Phase 2 roadmap',
      },
    },
    safety: {
      title: 'Safety as a System, Not a Feature',
      sub: 'Safety is engineered across all three layers — not bolted on at the end. Each safeguard is in active development for pilot deployment.',
      s1: {
        title: 'Physical Safeguards',
        desc: 'Reinforced rail mounting, max payload 30 kg, structural integrity checks',
      },
      s2: {
        title: 'Motion Safety',
        desc: 'Collision avoidance via sensors, emergency stop circuit, deterministic path control',
      },
      s3: {
        title: 'Electrical Safety',
        desc: 'EMC pre-test (in preparation), insulation testing, automated power cutoff',
      },
      s4: {
        title: 'Operational Controls',
        desc: 'User access protocols, height-limited deployment, regulatory sandbox compliance',
      },
      footer: 'Targeting KC certification + regulatory sandbox approval (planned 2026 Q4).',
    },
    stack: {
      title: 'Built On Modern Engineering Foundations',
      sub: 'A pragmatic stack chosen for reliability, scalability, and integration with automotive standards.',
      col1: {
        title: 'Hardware / Robotics',
        items: [
          'BLDC geared motor (Z-axis winch)',
          'Stepper motor + timing belt (X·Y axes)',
          'PLC over busbar communication',
          'Vision sensor + encoder',
        ],
      },
      col2: {
        title: 'Software / AI',
        items: [
          'Computer vision: OpenCV + YOLOv8',
          'Future: Vision-Language-Action models',
          'Edge compute over 5G / Wi-Fi',
          'ROS-based control framework (in development)',
        ],
      },
      col3: {
        title: 'Standards / Integration',
        items: [
          'DC Combo CCS2 + AC 3-pin charging',
          'AC 400 V operation',
          'AUTOSAR-aligned vehicle interfaces (future)',
          'Open APIs for facility management systems',
        ],
      },
    },
    roadmap: {
      title: 'Where the Technology is Heading',
      sub: 'Three phases — from semi-autonomous prototype to vehicle-agent integration.',
      phase1: {
        label: 'Phase 01',
        title: 'Semi-Autonomous MVP (2026.05 — 2027.02)',
        desc: 'Cable-drop charging with vision-guided alignment. Mobile app, management console, regulatory sandbox entry.',
      },
      phase2: {
        label: 'Phase 02',
        title: 'Full Auto-Docking (2027.01 — 2028.03)',
        desc: '6-axis robotic arm + VLA model. Charging port DB across 1,000+ vehicles. Pilot expansion 3→10 sites.',
      },
      phase3: {
        label: 'Phase 03',
        title: 'Vehicle Agent Integration (2028.01 — 2029.02)',
        desc: 'Vehicle-robot agent communication SDK. OEM API integration. Shared EV / robotaxi platform integration.',
      },
    },
    moats: {
      title: 'Our Technical Moats',
      moat1: {
        title: 'Patent Portfolio',
        desc: '3 patent applications in preparation — rail-based mobile charging structure (2), automatic port recognition & docking method (1).',
      },
      moat2: {
        title: 'IP Whitespace',
        desc: 'No prior Korean patents in ceiling-rail EV charging (Korea Patent Office, April 2025) — first-mover technical territory.',
      },
      moat3: {
        title: 'Data Moat',
        desc: 'Proprietary EV charging port database growing with each pilot deployment — foundation for cross-OEM automation.',
      },
    },
    bottomCta: {
      headline: 'Want to dive deeper with our engineers?',
      primaryCta: 'Request a Demo',
    },
  },
  ko: {
    hero: {
      eyebrow: '엔지니어링 심층 소개',
      headline: 'WeCharging은 실제로 어떻게 작동할까요.',
      subHeadline: '물리 레일, 제어 지능, 서비스 계층 — 세 층의 엔지니어링이 함께 작동하여, 주차 공간을 점유하지 않고 전기차를 충전합니다.',
      primaryCta: '도입 상담 신청',
      secondaryCta: '제품 보러 가기',
    },
    architecture: {
      title: '하나의 시스템, 세 개의 계층',
      sub: '각 계층은 독립적으로 설계되며 표준화된 인터페이스로 통합됩니다.',
      layer1: {
        label: '물리 계층',
        title: '물리 계층 — 레일·전원·윈치',
        desc: '천장 고정형 H형강 알루미늄 레일이 로봇을 X·Y축으로 이송합니다. 일체형 버스바가 연속 전력을 공급하고, 윈치 모듈이 Z축 케이블 승강을 담당합니다.',
        bullets: [
          'H-레일: X축 주행, 안정적 하중 지지',
          '버스바: 연속 고전압 전력 공급 + 안전 차단',
          '윈치: Z축 케이블 승강, 정밀 높이 제어',
        ],
      },
      layer2: {
        label: '제어 계층',
        title: '제어 계층 — 로봇 컨트롤러 + AI 비전',
        desc: '로봇 컨트롤러가 경로 계획·충돌 회피·장치 인터페이스를 담당하고, AI 비전 센서가 차량 충전 포트를 식별하고 정밀 정렬을 보조합니다.',
        bullets: [
          '로봇 컨트롤러: 경로 계획, 충돌 회피, 상태 모니터링',
          'AI 비전 센서: 충전 포트 인식 + 정렬 보조',
          '엔코더 피드백 기반 결정적(deterministic) 경로 제어',
        ],
      },
      layer3: {
        label: '서비스 계층',
        title: '서비스 계층 — 관리자 웹 + 사용자 앱',
        desc: '관리자 대시보드가 운영·결제·분석을 담당하고, 모바일 앱이 사용자에게 실시간 충전 상태·위치·결제를 제공합니다.',
        bullets: [
          '관리자 웹: 세션 모니터링, 요금 관리, 알림, 통계',
          '사용자 앱: iOS/Android, 충전 상태, 결제, 알림',
          '클라우드 + 엣지: 5G/Wi-Fi 현장 네트워크, 엣지 컴퓨팅, 중앙 DB',
        ],
      },
      flowNote: '데이터는 위에서 아래로: 사용자 요청 → 제어 → 물리 실행. 상태는 아래에서 위로.',
    },
    vision: {
      title: 'AI 비전 파이프라인',
      sub: '카메라 프레임으로부터 밀리미터 단위의 정밀 도킹까지.',
      step1: {
        title: '데이터 수집',
        desc: '국내 주요 EV 10개 차종 × 500장 이상 충전 포트 이미지 수집',
      },
      step2: {
        title: '인식 모델',
        desc: 'OpenCV + YOLOv8 기반 충전 포트 위치 인식 (1단계, 개발 중)',
      },
      step3: {
        title: '자동 체결',
        desc: '비전 가이드 스텝모터 제어로 ±1 mm 도킹 정밀도 달성',
      },
      step4: {
        title: 'VLA 진화',
        desc: 'Vision-Language-Action 모델로 100+ 차종 자동 대응 — 2단계 로드맵',
      },
    },
    safety: {
      title: '기능이 아닌 시스템으로 설계된 안전',
      sub: '안전은 세 계층 전반에 걸쳐 설계됩니다. 모든 안전 장치는 파일럿 배치를 위해 현재 개발 중입니다.',
      s1: {
        title: '물리적 안전',
        desc: '강화된 레일 장착, 최대 허용 하중 30 kg, 구조 무결성 검증',
      },
      s2: {
        title: '운동 안전',
        desc: '센서 기반 충돌 회피, 비상 정지 회로, 결정적 경로 제어',
      },
      s3: {
        title: '전기 안전',
        desc: 'EMC 사전 테스트 준비 중, 절연 검사, 자동 전원 차단',
      },
      s4: {
        title: '운영 통제',
        desc: '사용자 접근 통제, 하강 높이 제한, 규제 샌드박스 준수',
      },
      footer: 'KC 인증 + 규제 샌드박스 승인 목표 (2026년 4분기 예정)',
    },
    stack: {
      title: '현대 엔지니어링 기반 위에 구축',
      sub: '신뢰성·확장성, 차량 표준과의 호환성을 기준으로 선정한 실용적 스택.',
      col1: {
        title: '하드웨어',
        items: [
          'BLDC 기어드 모터 (Z축 윈치)',
          '스텝모터 + 타이밍벨트 (X·Y축)',
          '버스바 기반 PLC 통신',
          '비전 센서 + 엔코더',
        ],
      },
      col2: {
        title: '소프트웨어·AI',
        items: [
          '컴퓨터비전: OpenCV + YOLOv8',
          '향후: Vision-Language-Action 모델',
          '5G / Wi-Fi 기반 엣지 컴퓨팅',
          'ROS 기반 제어 프레임워크 (개발 중)',
        ],
      },
      col3: {
        title: '표준·통합',
        items: [
          'DC 콤보 CCS2 + AC 3핀 충전',
          'AC 400V 운영',
          'AUTOSAR 정렬 차량 인터페이스 (향후)',
          '시설 관리 시스템 연동 Open API',
        ],
      },
    },
    roadmap: {
      title: '기술 진화 로드맵',
      sub: '반자동 프로토타입에서 차량 에이전트 통합까지, 세 단계.',
      phase1: {
        label: 'Phase 01',
        title: 'MVP (2026.05 — 2027.02)',
        desc: '비전 가이드 정렬 기반 케이블 하강식 충전. 모바일 앱, 관리 콘솔, 규제 샌드박스 진입.',
      },
      phase2: {
        label: 'Phase 02',
        title: 'Automation (2027.01 — 2028.03)',
        desc: '6축 로봇팔 + VLA 모델. 1,000+ 차종 충전 포트 DB. 파일럿 3→10곳 확장.',
      },
      phase3: {
        label: 'Phase 03',
        title: 'Agent (2028.01 — 2029.02)',
        desc: '차량-로봇 에이전트 통신 SDK. 완성차 API 연동. 공유 EV / 로보택시 플랫폼 연동.',
      },
    },
    moats: {
      title: '우리의 기술 해자',
      moat1: {
        title: '특허 포트폴리오',
        desc: '특허 3건 출원 예정 — 레일 기반 이동형 충전 구조 (2건), 충전 포트 자동 인식·체결 방법 (1건).',
      },
      moat2: {
        title: 'IP Whitespace',
        desc: '천장 레일 방식 EV 충전 관련 국내 선행 출원 없음 (특허청, 2025.04) — 선점 가능한 IP 공백.',
      },
      moat3: {
        title: '데이터 자산',
        desc: '파일럿마다 누적되는 차종별 충전 포트 데이터베이스 — OEM 횡단 자동화의 기반 자산.',
      },
    },
    bottomCta: {
      headline: '엔지니어와 더 깊이 이야기하고 싶으신가요?',
      primaryCta: '도입 상담 신청',
    },
  },
};

const updateMetaTags = (locale) => {
  const baseUrl = import.meta.env.VITE_SITE_URL || 'https://wecharging.com';
  const currentPath = '/technology';
  const currentUrl = locale === 'ko' ? `${baseUrl}/ko${currentPath}` : `${baseUrl}${currentPath}`;

  document.title = locale === 'en'
    ? 'Technology | WeCharging'
    : '기술 | WeCharging';

  let metaDesc = document.querySelector('meta[name="description"]');
  if (!metaDesc) {
    metaDesc = document.createElement('meta');
    metaDesc.setAttribute('name', 'description');
    document.head.appendChild(metaDesc);
  }
  metaDesc.setAttribute('content', locale === 'en'
    ? 'Deep dive into WeCharging engineering — 3-layer architecture, AI vision docking, and safety systems.'
    : 'WeCharging의 엔지니어링 심층 분석 — 3계층 아키텍처, AI 비전 도킹, 그리고 안전 시스템.');

  const ogTags = [
    { property: 'og:title', content: locale === 'en' ? 'Technology | WeCharging' : '기술 | WeCharging' },
    { property: 'og:description', content: locale === 'en' ? 'How WeCharging actually works.' : 'WeCharging은 실제로 어떻게 작동할까요.' },
    { property: 'og:locale', content: locale === 'en' ? 'en_US' : 'ko_KR' },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: currentUrl },
  ];

  ogTags.forEach(({ property, content }) => {
    let tag = document.querySelector(`meta[property="${property}"]`);
    if (!tag) {
      tag = document.createElement('meta');
      tag.setAttribute('property', property);
      document.head.appendChild(tag);
    }
    tag.setAttribute('content', content);
  });
};

const TechnologyPage = ({ initialLocale = 'en' }) => {
  const [locale, setLocale] = useState(initialLocale);
  const [showLanguageBanner, setShowLanguageBanner] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = translations[locale];
  const navigate = useNavigate();
  const location = useLocation();

  // URL is the source of truth for locale: keep state in sync with the route
  // prop so deep-links and browser back/forward render the correct language.
  useEffect(() => {
    setLocale(initialLocale);
  }, [initialLocale]);

  // First-visit nudge: on an English route with no saved preference, offer the
  // Korean version to Korean-language browsers.
  useEffect(() => {
    if (initialLocale === 'en' && !localStorage.getItem('locale')) {
      const browserLang = navigator.language.split('-')[0];
      if (browserLang === 'ko') {
        setShowLanguageBanner(true);
      }
    }
  }, [initialLocale]);

  useEffect(() => {
    updateMetaTags(locale);
    applySeoExtras(locale, '/technology');
  }, [locale]);

  const toggleLocale = (newLocale) => {
    localStorage.setItem('locale', newLocale);
    setShowLanguageBanner(false);
    // Navigate to the same page in the other locale (SPA, updates the URL).
    const basePath = location.pathname.replace(/^\/ko(?=\/|$)/, '') || '/';
    navigate(newLocale === 'ko' ? (basePath === '/' ? '/ko' : `/ko${basePath}`) : basePath);
  };

  const lineHeightClass = locale === 'ko' ? 'leading-relaxed' : 'leading-normal';

  return (
    <div className={`font-sans text-gray-800 bg-white ${lineHeightClass}`} style={{ fontFamily: locale === 'ko' ? '"Pretendard", "Noto Sans KR", sans-serif' : '"Inter", sans-serif' }}>
      {/* Skip to content link */}
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-0 focus:left-0 focus:z-50 focus:text-white focus:px-4 focus:py-2" style={{ backgroundColor: '#2F80ED' }}>
        Skip to main content
      </a>

      {/* Language Banner */}
      <LanguageBanner
        show={showLanguageBanner}
        locale={locale}
        onSwitchToKorean={() => toggleLocale('ko')}
        onDismiss={() => setShowLanguageBanner(false)}
      />

      {/* Header */}
      <Header
        locale={locale}
        currentPage="technology"
        onToggleLocale={toggleLocale}
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
      />

      {/* Mobile Menu */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        locale={locale}
        currentPage="technology"
        onToggleLocale={toggleLocale}
      />

      <main id="main-content">
        {/* Hero Section */}
        <section className="relative py-20 md:py-32 overflow-hidden" style={{ backgroundColor: '#0B1220' }}>
          <HeroPatternBackground />
          <div className="container mx-auto px-6 relative z-10 text-center">
            <p className="text-sm font-semibold mb-4" style={{ color: '#2F80ED' }}>{t.hero.eyebrow}</p>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white">{t.hero.headline}</h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-10">{t.hero.subHeadline}</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link to={localizedHref('/contact', locale)} className="px-8 py-4 text-white rounded-lg font-bold shadow-lg transition hover:opacity-90" style={{ backgroundColor: '#2F80ED' }}>
                {t.hero.primaryCta}
              </Link>
              <Link to={localizedHref('/product', locale)} className="px-8 py-4 text-white border border-white rounded-lg font-bold hover:bg-white hover:bg-opacity-10 transition">
                {t.hero.secondaryCta}
              </Link>
            </div>
          </div>
        </section>

        {/* System Architecture Section */}
        <section className="py-24 bg-white border-t border-gray-100">
          <div className="container mx-auto px-6">
            <div className="text-center mb-20">
              <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: '#0B1220' }}>{t.architecture.title}</h2>
              <p className="text-gray-500 max-w-2xl mx-auto">{t.architecture.sub}</p>
            </div>

            <div className="max-w-4xl mx-auto space-y-12">
              {/* Layer 1 */}
              <div className="flex flex-col md:flex-row gap-8 items-start p-8 rounded-2xl bg-gray-50 border border-gray-100 transition hover:shadow-md">
                <div className="p-4 rounded-xl bg-white shadow-sm" style={{ color: '#2F80ED' }}><Layers size={32} /></div>
                <div className="flex-1">
                  <p className="text-xs font-bold mb-2 uppercase tracking-wider" style={{ color: '#2F80ED' }}>{t.architecture.layer1.label}</p>
                  <h3 className="text-2xl font-bold mb-4" style={{ color: '#0B1220' }}>{t.architecture.layer1.title}</h3>
                  <p className="text-gray-600 mb-6">{t.architecture.layer1.desc}</p>
                  <ul className="grid sm:grid-cols-2 gap-3">
                    {t.architecture.layer1.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-500">
                        <Check size={16} className="mr-2" style={{ color: '#2F80ED' }} /> {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Layer 2 */}
              <div className="flex flex-col md:flex-row gap-8 items-start p-8 rounded-2xl bg-gray-50 border border-gray-100 transition hover:shadow-md">
                <div className="p-4 rounded-xl bg-white shadow-sm" style={{ color: '#2F80ED' }}><Cpu size={32} /></div>
                <div className="flex-1">
                  <p className="text-xs font-bold mb-2 uppercase tracking-wider" style={{ color: '#2F80ED' }}>{t.architecture.layer2.label}</p>
                  <h3 className="text-2xl font-bold mb-4" style={{ color: '#0B1220' }}>{t.architecture.layer2.title}</h3>
                  <p className="text-gray-600 mb-6">{t.architecture.layer2.desc}</p>
                  <ul className="grid sm:grid-cols-2 gap-3">
                    {t.architecture.layer2.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-500">
                        <Check size={16} className="mr-2" style={{ color: '#2F80ED' }} /> {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Layer 3 */}
              <div className="flex flex-col md:flex-row gap-8 items-start p-8 rounded-2xl bg-gray-50 border border-gray-100 transition hover:shadow-md">
                <div className="p-4 rounded-xl bg-white shadow-sm" style={{ color: '#2F80ED' }}><Cloud size={32} /></div>
                <div className="flex-1">
                  <p className="text-xs font-bold mb-2 uppercase tracking-wider" style={{ color: '#2F80ED' }}>{t.architecture.layer3.label}</p>
                  <h3 className="text-2xl font-bold mb-4" style={{ color: '#0B1220' }}>{t.architecture.layer3.title}</h3>
                  <p className="text-gray-600 mb-6">{t.architecture.layer3.desc}</p>
                  <ul className="grid sm:grid-cols-2 gap-3">
                    {t.architecture.layer3.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-500">
                        <Check size={16} className="mr-2" style={{ color: '#2F80ED' }} /> {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-16 text-center">
              <p className="text-sm text-gray-400 italic">{t.architecture.flowNote}</p>
            </div>
          </div>
        </section>

        {/* AI Vision Pipeline Section */}
        <section className="py-24 bg-gray-50">
          <div className="container mx-auto px-6">
            <div className="text-center mb-20">
              <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: '#0B1220' }}>{t.vision.title}</h2>
              <p className="text-gray-500 max-w-2xl mx-auto">{t.vision.sub}</p>
            </div>

            <div className="grid md:grid-cols-4 gap-8">
              {[
                { data: t.vision.step1, icon: <Camera size={32} /> },
                { data: t.vision.step2, icon: <Scan size={32} /> },
                { data: t.vision.step3, icon: <Bot size={32} /> },
                { data: t.vision.step4, icon: <Sparkles size={32} /> }
              ].map((step, idx) => (
                <div key={idx} className="relative p-8 rounded-xl bg-white shadow-sm border border-gray-100 flex flex-col items-center text-center">
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-blue-50 text-blue-600 text-xs font-bold px-3 py-1 rounded-full border border-blue-100">Step 0{idx + 1}</div>
                  <div className="mb-6 mt-2" style={{ color: '#2F80ED' }}>{step.icon}</div>
                  <h3 className="text-lg font-bold mb-3" style={{ color: '#0B1220' }}>{step.data.title}</h3>
                  <p className="text-sm text-gray-500">{step.data.desc}</p>
                  {idx < 3 && (
                    <div className="hidden md:block absolute -right-4 top-1/2 transform -translate-y-1/2 text-gray-200">
                      <ArrowRight size={24} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Safety Architecture Section */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-6">
            <div className="text-center mb-20">
              <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: '#0B1220' }}>{t.safety.title}</h2>
              <p className="text-gray-500 max-w-2xl mx-auto">{t.safety.sub}</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { data: t.safety.s1, icon: <Shield size={24} /> },
                { data: t.safety.s2, icon: <Eye size={24} /> },
                { data: t.safety.s3, icon: <Zap size={24} /> },
                { data: t.safety.s4, icon: <Lock size={24} /> }
              ].map((item, idx) => (
                <div key={idx} className="p-8 rounded-xl border border-gray-100 hover:border-blue-100 transition group">
                  <div className="mb-6 p-3 rounded-lg bg-gray-50 group-hover:bg-blue-50 transition" style={{ color: '#2F80ED' }}>{item.icon}</div>
                  <h3 className="text-lg font-bold mb-3" style={{ color: '#0B1220' }}>{item.data.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{item.data.desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-16 text-center">
              <p className="text-sm font-medium px-6 py-3 bg-gray-50 inline-block rounded-full text-gray-500">
                {t.safety.footer}
              </p>
            </div>
          </div>
        </section>

        {/* Engineering Stack Section */}
        <section className="py-24 bg-gray-50">
          <div className="container mx-auto px-6">
            <div className="text-center mb-20">
              <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: '#0B1220' }}>{t.stack.title}</h2>
              <p className="text-gray-500 max-w-2xl mx-auto">{t.stack.sub}</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Col 1 */}
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-8">
                  <div style={{ color: '#2F80ED' }}><Wrench size={24} /></div>
                  <h3 className="text-xl font-bold" style={{ color: '#0B1220' }}>{t.stack.col1.title}</h3>
                </div>
                <ul className="space-y-4">
                  {t.stack.col1.items.map((item, idx) => (
                    <li key={idx} className="flex items-start text-sm text-gray-600">
                      <Check size={16} className="mr-3 mt-0.5 flex-shrink-0" style={{ color: '#2F80ED' }} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Col 2 */}
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-8">
                  <div style={{ color: '#2F80ED' }}><Cpu size={24} /></div>
                  <h3 className="text-xl font-bold" style={{ color: '#0B1220' }}>{t.stack.col2.title}</h3>
                </div>
                <ul className="space-y-4">
                  {t.stack.col2.items.map((item, idx) => (
                    <li key={idx} className="flex items-start text-sm text-gray-600">
                      <Check size={16} className="mr-3 mt-0.5 flex-shrink-0" style={{ color: '#2F80ED' }} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Col 3 */}
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-8">
                  <div style={{ color: '#2F80ED' }}><Navigation size={24} /></div>
                  <h3 className="text-xl font-bold" style={{ color: '#0B1220' }}>{t.stack.col3.title}</h3>
                </div>
                <ul className="space-y-4">
                  {t.stack.col3.items.map((item, idx) => (
                    <li key={idx} className="flex items-start text-sm text-gray-600">
                      <Check size={16} className="mr-3 mt-0.5 flex-shrink-0" style={{ color: '#2F80ED' }} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* R&D Roadmap Section */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-6">
            <div className="text-center mb-20">
              <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: '#0B1220' }}>{t.roadmap.title}</h2>
              <p className="text-gray-500 max-w-2xl mx-auto">{t.roadmap.sub}</p>
            </div>

            <div className="max-w-5xl mx-auto relative">
              {/* Connector line */}
              <div className="hidden md:block absolute top-12 left-0 right-0 h-0.5 bg-gray-100 z-0"></div>

              <div className="grid md:grid-cols-3 gap-12">
                {[t.roadmap.phase1, t.roadmap.phase2, t.roadmap.phase3].map((phase, idx) => (
                  <div key={idx} className="relative z-10 flex flex-col items-center md:items-start text-center md:text-left">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center font-bold mb-6 border-4 border-white shadow-sm" style={{ backgroundColor: '#2F80ED', color: 'white' }}>
                      {idx + 1}
                    </div>
                    <p className="text-xs font-bold mb-2 uppercase tracking-widest" style={{ color: '#2F80ED' }}>{phase.label}</p>
                    <h3 className="text-lg font-bold mb-4" style={{ color: '#0B1220' }}>{phase.title}</h3>
                    <p className="text-sm text-gray-500 leading-relaxed">{phase.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* IP & Competitive Moats Section */}
        <section className="py-24 bg-gray-50">
          <div className="container mx-auto px-6">
            <div className="text-center mb-20">
              <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: '#0B1220' }}>{t.moats.title}</h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="p-8 rounded-2xl bg-white shadow-sm border border-gray-100 flex flex-col items-center text-center">
                <div className="mb-6 p-4 rounded-full bg-blue-50" style={{ color: '#2F80ED' }}><Lock size={32} /></div>
                <h3 className="text-xl font-bold mb-4" style={{ color: '#0B1220' }}>{t.moats.moat1.title}</h3>
                <p className="text-sm text-gray-500">{t.moats.moat1.desc}</p>
              </div>
              <div className="p-8 rounded-2xl bg-white shadow-sm border border-gray-100 flex flex-col items-center text-center">
                <div className="mb-6 p-4 rounded-full bg-blue-50" style={{ color: '#2F80ED' }}><Search size={32} /></div>
                <h3 className="text-xl font-bold mb-4" style={{ color: '#0B1220' }}>{t.moats.moat2.title}</h3>
                <p className="text-sm text-gray-500">{t.moats.moat2.desc}</p>
              </div>
              <div className="p-8 rounded-2xl bg-white shadow-sm border border-gray-100 flex flex-col items-center text-center">
                <div className="mb-6 p-4 rounded-full bg-blue-50" style={{ color: '#2F80ED' }}><Database size={32} /></div>
                <h3 className="text-xl font-bold mb-4" style={{ color: '#0B1220' }}>{t.moats.moat3.title}</h3>
                <p className="text-sm text-gray-500">{t.moats.moat3.desc}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom CTA Section */}
        <section className="py-20 text-white" style={{ backgroundColor: '#0B1220' }}>
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-8">{t.bottomCta.headline}</h2>
            <Link to={localizedHref('/contact', locale)} className="inline-block px-10 py-5 text-white rounded-xl font-bold text-lg shadow-lg transition hover:opacity-90" style={{ backgroundColor: '#2F80ED' }}>
              {t.bottomCta.primaryCta}
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer locale={locale} />
    </div>
  );
};

export default TechnologyPage;
