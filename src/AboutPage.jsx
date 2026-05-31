import React, { useState, useEffect } from 'react';
import {
  GraduationCap, Code2, Users, UserPlus,
  Rocket, Bot, Network,
  Handshake, School,
  Award, Sparkles,
  ChevronRight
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
      eyebrow: 'About Autonomous PCC',
      headline: 'Reimagining how EVs charge.',
      subHeadline: 'Autonomous PCC is building a fundamentally new charging paradigm — autonomous robots above your parking space, not chargers in front of it.',
      primaryCta: 'Request a Demo',
      secondaryCta: 'Contact Sales',
    },
    mission: {
      title: 'Why We Exist',
      p1: 'EV adoption is growing 38% year-over-year in Korea, yet 71% of EV drivers report inconvenience with charging. Fixed charging infrastructure consumes parking space, creates conflicts between EV and non-EV drivers, and operates at just 30-40% utilization.',
      source: 'Korea Consumer Agency, 2023 / Korea Environment Corp.',
      p2: 'We believe charging shouldn\'t compete with parking — it should happen above it. By moving charging to overhead rails, we eliminate the trade-off and bring charging directly to where vehicles park.',
      visualPlaceholder: 'Mission visual placeholder',
    },
    team: {
      title: 'Built by Engineers Who Know Vehicles and Vision',
      sub: 'A team of 5 (and growing) with deep expertise in autonomous mobility, computer vision, and embedded systems — backed by a senior academic advisor.',
      card1: {
        title: 'Senior Academic Advisor',
        desc: 'Electrical & Electronic Engineering Professor with 20 years of tenure',
      },
      card2: {
        title: 'CTO — Software Lead',
        desc: 'M.S. in Electronic Engineering, 2+ years in computer vision development',
      },
      card3: {
        title: 'Engineering Team',
        desc: '3 software engineers with backgrounds in computer vision, simulation·LiDAR, and vehicle control systems',
      },
      card4: {
        title: 'Hiring (Planned)',
        desc: 'CMO (marketing) and additional SW engineer joining during the contract period',
      },
    },
    roadmap: {
      title: 'Where We\'re Going',
      phase1: {
        label: 'Phase 01',
        title: 'MVP (2026.05 — 2027.02)',
        desc: 'Robot prototype, iOS/Android apps, management console, regulatory sandbox entry',
      },
      phase2: {
        label: 'Phase 02',
        title: 'Automation (2027.01 — 2028.03)',
        desc: '6-axis robotic arm with VLA auto-docking, EV port database for 1,000+ vehicles, pilot expansion 3→10 sites',
      },
      phase3: {
        label: 'Phase 03',
        title: 'Agent (2028.01 — 2029.02)',
        desc: 'Vehicle-robot agent communication SDK, OEM API integration, shared EV platform integration',
      },
    },
    partnerships: {
      title: 'Who We Work With',
      sub: 'From open innovation programs to academic pilots to industry collaborators.',
      active: 'Active / In discussion',
      planned: 'Planned collaborations',
      sk: {
        title: 'SK Ecoplant',
        desc: 'Open Innovation participant — infrastructure expertise, construction & operations network',
      },
      knu: {
        title: 'Kyungpook National University',
        desc: 'Pilot deployment partnership in early discussion',
      },
      tier2: [
        { title: 'Hyundai AutoEver', desc: 'S/W tools, testing equipment' },
        { title: 'Terranox', desc: 'Hardware prototyping' },
        { title: 'Nemo Gamseong', desc: 'Software development' },
        { title: 'Byeokchon', desc: 'Data collection' },
      ],
    },
    recognition: {
      title: 'Recognized by Korean Government Programs',
      card1: {
        title: 'K-ICorps 2025',
        sub: 'Ministry of Science and ICT — 2025.12',
      },
      card2: {
        title: 'Pre-Startup Package — Deep Tech, 2025',
        sub: 'Ministry of SMEs and Startups — 2025.10',
      },
    },
    bottomCta: {
      headline: 'Want to learn more about Autonomous PCC?',
      subHeadline: 'We\'re always open to conversations with parking operators, property owners, and partners exploring autonomous EV charging.',
      primaryCta: 'Request a Demo',
      secondaryCta: 'Contact Sales',
    },
  },
  ko: {
    hero: {
      eyebrow: '오토노머스피씨씨 소개',
      headline: '전기차 충전 방식을 다시 설계합니다.',
      subHeadline: '오토노머스피씨씨는 주차면 앞이 아닌 주차면 위에서 움직이는 자율 로봇으로, 전혀 새로운 충전 패러다임을 만들고 있습니다.',
      primaryCta: '도입 상담 신청',
      secondaryCta: '영업팀 문의',
    },
    mission: {
      title: '우리가 존재하는 이유',
      p1: '국내 전기차 보급은 매년 38% 성장하고 있지만, 충전 이용자의 71%가 충전 불편을 호소합니다. 고정형 충전 인프라는 주차 공간을 점유하고 전기차·비전기차 운전자 간 갈등을 만들며, 30~40%의 낮은 가동률로 운영됩니다.',
      source: '한국소비자원, 2023 / 한국환경공단',
      p2: '충전이 주차와 경쟁해서는 안 됩니다 — 주차 위에서 일어나야 합니다. 충전을 천장 레일로 옮김으로써 트레이드오프를 없애고, 차량이 주차된 자리로 충전을 직접 가져옵니다.',
      visualPlaceholder: 'Mission visual placeholder',
    },
    team: {
      title: '차량과 비전 AI를 아는 엔지니어들이 만듭니다',
      sub: '자율주행·컴퓨터비전·임베디드 시스템에 깊은 전문성을 가진 5인 팀(확장 중) + 시니어 학계 자문.',
      card1: {
        title: '시니어 학계 자문',
        desc: '전자전기공학부 교수 (재직 20년)',
      },
      card2: {
        title: 'CTO — 소프트웨어 총괄',
        desc: '전자공학 석사, 컴퓨터비전 개발 경력 2년 이상',
      },
      card3: {
        title: '엔지니어링 팀',
        desc: '컴퓨터비전·시뮬레이션·라이다·차량 제어 분야 SW 엔지니어 3명',
      },
      card4: {
        title: '채용 예정',
        desc: '협약기간 내 CMO 및 SW 엔지니어 추가 채용 예정',
      },
    },
    roadmap: {
      title: '우리의 로드맵',
      phase1: {
        label: 'Phase 01',
        title: 'MVP (2026.05 — 2027.02)',
        desc: '충전 로봇 프로토타입, iOS/Android 앱, 관리 콘솔, 규제 샌드박스 진입',
      },
      phase2: {
        label: 'Phase 02',
        title: 'Automation (2027.01 — 2028.03)',
        desc: '6축 로봇팔 + VLA 자동 체결, 차종별 충전 포트 DB 1,000개 이상, 파일럿 3→10곳 확장',
      },
      phase3: {
        label: 'Phase 03',
        title: 'Agent (2028.01 — 2029.02)',
        desc: '차량-로봇 에이전트 통신 SDK, 완성차 API 연동, 공유 EV 플랫폼 연동',
      },
    },
    partnerships: {
      title: '우리의 파트너',
      sub: '오픈 이노베이션 프로그램부터 학계 파일럿, 산업 협력까지.',
      active: '활발한 협업 / 협의 중',
      planned: '협력 예정',
      sk: {
        title: 'SK에코플랜트',
        desc: '벤처브릿지 오픈 이노베이션 참여 — 인프라 사업 노하우 및 시공·운영 네트워크',
      },
      knu: {
        title: '경북대학교',
        desc: '파일럿 도입 협력 기초 협의 중',
      },
      tier2: [
        { title: '현대오토에버', desc: 'S/W 툴, 테스트 장비' },
        { title: '테라녹스', desc: '하드웨어 시제품 제작' },
        { title: '네모감성', desc: 'SW 제작·개발' },
        { title: '벽촌', desc: 'DB·데이터 수집·가공' },
      ],
    },
    recognition: {
      title: '정부 프로그램 선정',
      card1: {
        title: '한국형 아이코어 사업 2025',
        sub: '과학기술정보통신부 — 2025년 12월',
      },
      card2: {
        title: '예비창업패키지 — 딥테크 분야, 2025',
        sub: '중소벤처기업부 — 2025년 10월',
      },
    },
    bottomCta: {
      headline: '오토노머스피씨씨에 대해 더 알아보고 싶으신가요?',
      subHeadline: '자율 EV 충전을 검토하는 주차장 운영사, 건물주, 파트너와의 대화를 언제든 환영합니다.',
      primaryCta: '도입 상담 신청',
      secondaryCta: '영업팀 문의',
    },
  },
};

const updateMetaTags = (locale) => {
  const baseUrl = import.meta.env.VITE_SITE_URL || 'https://wecharging.com';
  const currentPath = '/about';
  const currentUrl = locale === 'ko' ? `${baseUrl}/ko${currentPath}` : `${baseUrl}${currentPath}`;

  document.title = locale === 'en'
    ? 'About | Autonomous PCC'
    : '회사 소개 | 오토노머스피씨씨';

  let metaDesc = document.querySelector('meta[name="description"]');
  if (!metaDesc) {
    metaDesc = document.createElement('meta');
    metaDesc.setAttribute('name', 'description');
    document.head.appendChild(metaDesc);
  }
  metaDesc.setAttribute('content', locale === 'en'
    ? 'Learn about Autonomous PCC, the team reimagining EV charging with autonomous robots.'
    : '자율 주행 로봇으로 전기차 충전 방식을 혁신하는 오토노머스피씨씨와 팀을 소개합니다.');

  const ogTags = [
    { property: 'og:title', content: locale === 'en' ? 'About | Autonomous PCC' : '회사 소개 | 오토노머스피씨씨' },
    { property: 'og:description', content: locale === 'en' ? 'Reimagining how EVs charge.' : '전기차 충전 방식을 다시 설계합니다.' },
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

const AboutPage = ({ initialLocale = 'en' }) => {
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
    applySeoExtras(locale, '/about');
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
        currentPage="about"
        onToggleLocale={toggleLocale}
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
      />

      {/* Mobile Menu */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        locale={locale}
        currentPage="about"
        onToggleLocale={toggleLocale}
      />

      <main id="main-content">
        {/* Hero Section */}
        <section className="relative py-20 md:py-32 overflow-hidden text-center" style={{ backgroundColor: '#0B1220' }}>
          <HeroPatternBackground />
          <div className="container mx-auto px-6 relative z-10">
            <div className="max-w-3xl mx-auto">
              <p className="text-sm font-semibold mb-4" style={{ color: '#2F80ED' }}>{t.hero.eyebrow}</p>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">{t.hero.headline}</h1>
              <p className="text-lg text-gray-300 mb-8">{t.hero.subHeadline}</p>
              <div className="flex flex-col md:flex-row gap-4 justify-center">
                <Link to={localizedHref('/contact', locale)} className="px-6 py-3 text-white rounded font-semibold" style={{ backgroundColor: '#2F80ED' }}>
                  {t.hero.primaryCta}
                </Link>
                <Link to={localizedHref('/contact', locale)} className="px-6 py-3 text-white border border-white rounded font-semibold hover:bg-white hover:text-gray-900 transition">
                  {t.hero.secondaryCta}
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Our Mission */}
        <section className="py-16 md:py-24 bg-white">
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row gap-12 items-center">
              <div className="md:w-1/2">
                <h2 className="text-3xl font-bold mb-8" style={{ color: '#0B1220' }}>{t.mission.title}</h2>
                <div className="space-y-6 text-gray-600">
                  <div>
                    <p className="mb-2">{t.mission.p1}</p>
                    <p className="text-xs text-gray-400 italic">({t.mission.source})</p>
                  </div>
                  <p className="text-lg font-medium text-gray-800 border-l-4 pl-6" style={{ borderColor: '#2F80ED' }}>
                    {t.mission.p2}
                  </p>
                </div>
              </div>
              <div className="md:w-1/2 bg-gray-200 rounded-lg w-full h-64 md:h-96 flex items-center justify-center">
                <div role="img" aria-label="Mission visual placeholder" className="text-gray-400">{t.mission.visualPlaceholder}</div>
              </div>
            </div>
          </div>
        </section>

        {/* The Team */}
        <section className="py-16 md:py-24" style={{ backgroundColor: '#F5F6F8' }}>
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4" style={{ color: '#0B1220' }}>{t.team.title}</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">{t.team.sub}</p>
            </div>
            <div className="grid md:grid-cols-4 gap-6">
              {[
                { data: t.team.card1, icon: <GraduationCap size={32} /> },
                { data: t.team.card2, icon: <Code2 size={32} /> },
                { data: t.team.card3, icon: <Users size={32} /> },
                { data: t.team.card4, icon: <UserPlus size={32} /> }
              ].map((member, idx) => (
                <div key={idx} className="p-8 rounded-lg bg-white border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition text-center">
                  <div className="flex justify-center mb-6" style={{ color: '#2F80ED' }}>{member.icon}</div>
                  <h3 className="text-lg font-bold mb-3" style={{ color: '#0B1220' }}>{member.data.title}</h3>
                  <p className="text-gray-500 text-sm">{member.data.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Roadmap */}
        <section className="py-16 md:py-24 bg-white overflow-hidden">
          <div className="container mx-auto px-6">
            <h2 className="text-3xl font-bold mb-16 text-center" style={{ color: '#0B1220' }}>{t.roadmap.title}</h2>
            <div className="relative flex flex-col md:flex-row gap-8">
              {/* Connector line for desktop */}
              <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-gray-100 -translate-y-1/2 z-0"></div>

              {[
                { data: t.roadmap.phase1, icon: <Rocket size={40} /> },
                { data: t.roadmap.phase2, icon: <Bot size={40} /> },
                { data: t.roadmap.phase3, icon: <Network size={40} /> }
              ].map((phase, idx) => (
                <div key={idx} className="relative z-10 flex-1 p-8 rounded-lg bg-white border border-gray-100 shadow-sm hover:shadow-xl transition">
                  <div className="absolute top-4 right-6 text-4xl font-black opacity-5" style={{ color: '#0B1220' }}>{phase.data.label}</div>
                  <div className="mb-6" style={{ color: '#2F80ED' }}>{phase.icon}</div>
                  <h3 className="text-xl font-bold mb-4" style={{ color: '#0B1220' }}>{phase.data.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{phase.data.desc}</p>
                  {idx < 2 && (
                    <div className="md:hidden flex justify-center mt-6">
                      <ChevronRight className="rotate-90 text-gray-200" size={32} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Partnerships */}
        <section className="py-16 md:py-24" style={{ backgroundColor: '#F5F6F8' }}>
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4" style={{ color: '#0B1220' }}>{t.partnerships.title}</h2>
              <p className="text-gray-600">{t.partnerships.sub}</p>
            </div>

            <div className="mb-12">
              <h4 className="text-sm font-bold uppercase tracking-wider mb-6 text-gray-400 text-center">{t.partnerships.active}</h4>
              <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                <div className="p-8 rounded-lg bg-white border border-gray-100 shadow-sm flex gap-6">
                  <div className="flex-shrink-0" style={{ color: '#2F80ED' }}><Handshake size={40} /></div>
                  <div>
                    <h3 className="text-xl font-bold mb-2" style={{ color: '#0B1220' }}>{t.partnerships.sk.title}</h3>
                    <p className="text-gray-500 text-sm">{t.partnerships.sk.desc}</p>
                  </div>
                </div>
                <div className="p-8 rounded-lg bg-white border border-gray-100 shadow-sm flex gap-6">
                  <div className="flex-shrink-0" style={{ color: '#2F80ED' }}><School size={40} /></div>
                  <div>
                    <h3 className="text-xl font-bold mb-2" style={{ color: '#0B1220' }}>{t.partnerships.knu.title}</h3>
                    <p className="text-gray-500 text-sm">{t.partnerships.knu.desc}</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider mb-6 text-gray-400 text-center">{t.partnerships.planned}</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
                {t.partnerships.tier2.map((partner, idx) => (
                  <div key={idx} className="p-6 rounded-lg bg-white border border-gray-50 shadow-sm text-center">
                    <h5 className="text-sm font-bold mb-1" style={{ color: '#0B1220' }}>{partner.title}</h5>
                    <p className="text-xs text-gray-400">{partner.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Recognition */}
        <section className="py-16 md:py-24 bg-white">
          <div className="container mx-auto px-6">
            <h2 className="text-3xl font-bold mb-12 text-center" style={{ color: '#0B1220' }}>{t.recognition.title}</h2>
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <div className="p-10 rounded-lg border-2 border-dashed border-gray-100 flex flex-col items-center text-center hover:border-blue-100 transition">
                <div className="mb-6 p-4 rounded-full bg-blue-50" style={{ color: '#2F80ED' }}><Award size={48} /></div>
                <h3 className="text-xl font-bold mb-2" style={{ color: '#0B1220' }}>{t.recognition.card1.title}</h3>
                <p className="text-gray-500">{t.recognition.card1.sub}</p>
              </div>
              <div className="p-10 rounded-lg border-2 border-dashed border-gray-100 flex flex-col items-center text-center hover:border-blue-100 transition">
                <div className="mb-6 p-4 rounded-full bg-blue-50" style={{ color: '#2F80ED' }}><Sparkles size={48} /></div>
                <h3 className="text-xl font-bold mb-2" style={{ color: '#0B1220' }}>{t.recognition.card2.title}</h3>
                <p className="text-gray-500">{t.recognition.card2.sub}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="py-16 md:py-24" style={{ backgroundColor: '#0B1220' }}>
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">{t.bottomCta.headline}</h2>
            <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">{t.bottomCta.subHeadline}</p>
            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <Link to={localizedHref('/contact', locale)} className="px-6 py-3 text-white rounded font-semibold" style={{ backgroundColor: '#2F80ED' }}>
                {t.bottomCta.primaryCta}
              </Link>
              <Link to={localizedHref('/contact', locale)} className="px-6 py-3 text-white border border-white rounded font-semibold hover:bg-white hover:text-gray-900 transition">
                {t.bottomCta.secondaryCta}
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer locale={locale} />
    </div>
  );
};

export default AboutPage;
