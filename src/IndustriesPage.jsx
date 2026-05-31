import React, { useState, useEffect } from 'react';
import { Building2, Landmark, Home, Truck, Search, Compass, Wrench, Activity, Check, Minus } from 'lucide-react';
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
      eyebrow: 'Built for Real Properties',
      headline: 'Wherever EVs charge, WeCharging fits.',
      subHeadline: 'From commercial garages to public lots, residential complexes to fleet depots — designed for every facility.',
      primaryCta: 'Request a Demo',
      secondaryCta: 'Talk to Sales',
    },
    marketContext: {
      title: 'A Market in Rapid Transition',
      stat1: {
        value: '8.4T by 2030',
        label: 'Korean EV charging service market',
        source: '(Source: KEPCO Research, 2024 — CAGR 32%)',
      },
      stat2: {
        value: '3.2%',
        label: 'University EV charger penetration',
        source: '(WeCharging internal analysis, 2025)',
      },
      stat3: {
        value: '4.5M',
        label: 'Government 2030 zero-emission vehicle target',
        source: '(Ministry of Environment policy, 2023)',
      },
    },
    industriesWeServe: {
      title: 'Industries We Serve',
      labels: {
        audience: 'Audience',
        challenges: 'Challenges',
        howItFits: 'How WeCharging fits',
      },
      commercial: {
        title: 'Commercial Parking',
        audience: 'Parking operators, large property owners, REITs',
        challenges: [
          '₩20-50M per charger investment with limited utilization',
          'EV-dedicated zones reduce overall parking turnover',
          'Tenant complaints about access friction',
        ],
        fits: [
          'Retrofit installation — no parking layout changes required',
          'Single rail covers 20-30 stalls',
          'Zero floor space consumed',
        ],
      },
      public: {
        title: 'Public Institutions',
        audience: 'Local governments, public agencies, national universities',
        challenges: [
          'Public sector EV mandate 100% in effect since 2023',
          'ESG·carbon-neutral campus requirements',
          'Fixed budgets vs. surging charging demand',
        ],
        fits: [
          'Government subsidy eligibility for shared infrastructure',
          'Visible ESG outcome metric for public reporting',
          'Pilot deployment partnership available (Planned)',
        ],
      },
      residential: {
        title: 'Residential Complexes',
        audience: 'Apartment complex management, construction firms, developers',
        challenges: [
          'Most severe charging conflicts among residents',
          '\'No parking in charging zones\' regulation reduces efficiency',
          'New construction must reserve EV charging space',
        ],
        fits: [
          'Eliminates dedicated EV charging zones — no resident conflict',
          'Rail design integrated at architectural planning stage',
          'Retrofit option for existing complexes',
        ],
      },
      fleet: {
        title: 'EV Fleet Operators',
        audience: 'Logistics fleets, shared mobility, future robotaxi operators',
        challenges: [
          'Synchronized charging of multiple vehicles on tight schedules',
          'Manual cable connection adds operational overhead',
          'Power load management across many vehicles',
        ],
        fits: [
          'Autonomous docking — no operator required for nightly charging',
          'Smart load distribution prevents facility overload',
          'Future integration with vehicle-side agents (Roadmap Phase 3)',
        ],
      },
    },
    comparison: {
      title: 'Why WeCharging vs. Fixed Chargers',
      headers: {
        feature: 'Feature',
        wecharging: 'WeCharging',
        fixed: 'Fixed Chargers',
      },
      row1: {
        label: 'Coverage per unit',
        wecharging: 'Up to 20-30 stalls per rail',
        fixed: '1 stall',
      },
      row2: {
        label: 'Installation cost',
        wecharging: '~₩5M per rail unit',
        fixed: '₩20-50M per charger',
      },
      row3: {
        label: 'Floor space',
        wecharging: 'Zero additional space',
        fixed: 'Dedicated zone required',
      },
      row4: {
        label: 'Retrofit',
        wecharging: 'Ceiling-mounted, no rewiring',
        fixed: 'Wiring work required',
      },
      footer: '(Source: WeCharging design comparison, Fixed charger data from Korea Environment Corp.)',
    },
    implementation: {
      title: 'How We Bring WeCharging to Your Facility',
      step1: {
        title: 'Site Survey',
        description: 'Comprehensive assessment of your parking facility structure and power capacity.',
      },
      step2: {
        title: 'Design & Quote',
        description: 'Custom rail layout design and detailed cost-benefit analysis.',
      },
      step3: {
        title: 'Installation',
        description: 'Non-invasive mounting of ceiling rails and integration of control systems.',
      },
      step4: {
        title: 'Operation & Support',
        description: 'Live system monitoring and ongoing maintenance support.',
      },
      timeline: 'Typical timeline: 4-8 weeks from initial inquiry to live operation (Planned — subject to site conditions)',
    },
    bottomCta: {
      headline: 'Not sure which fits your facility?',
      subHeadline: 'Tell us about your parking facility, and we\'ll walk you through how WeCharging applies.',
      primaryCta: 'Request a Demo',
      secondaryCta: 'Contact Sales',
    },
  },
  ko: {
    hero: {
      eyebrow: '실제 시설에 맞춘 솔루션',
      headline: '전기차가 충전되는 모든 곳에 WeCharging.',
      subHeadline: '상업용 주차장부터 공영 주차장, 주거 단지, 플릿 운영까지 — 모든 시설에 맞춰 설계되었습니다.',
      primaryCta: '도입 상담 신청',
      secondaryCta: '영업팀 문의',
    },
    marketContext: {
      title: '급변하는 EV 충전 시장',
      stat1: {
        value: '2030년 8.4조원',
        label: '국내 EV 충전 서비스 시장 전망',
        source: '(출처: 한국전력경제경영연구원, 2024 — CAGR 32%)',
      },
      stat2: {
        value: '3.2%',
        label: '대학 캠퍼스 충전기 보급률',
        source: '(위차징 자체 자료, 2025)',
      },
      stat3: {
        value: '450만 대',
        label: '정부 2030 무공해차 보급 목표',
        source: '(환경부 정책, 2023)',
      },
    },
    industriesWeServe: {
      title: 'WeCharging이 적용되는 산업',
      labels: {
        audience: '대상 고객',
        challenges: '기존 문제점',
        howItFits: 'WeCharging 적용 효과',
      },
      commercial: {
        title: '상업용 주차장',
        audience: '주차장 운영사, 대형 부동산 자산운용사, REIT',
        challenges: [
          '충전기 1기당 2,000~5,000만 원 투자에도 활용도 저하',
          'EV 전용 구역으로 인한 주차 회전율 감소',
          '이용자 접근 갈등으로 인한 민원',
        ],
        fits: [
          '기존 주차 구조 변경 없이 천장 후설치',
          '레일 1세트로 20~30개 주차면 커버',
          '바닥 공간 추가 점유 없음',
        ],
      },
      public: {
        title: '공공기관',
        audience: '지자체, 공공기관, 거점 국립대학교',
        challenges: [
          '공공기관 EV 의무구매 100% 적용 중 (2023~)',
          'ESG·탄소중립 캠퍼스 실현 요구',
          '한정된 예산 대비 충전 수요 폭증',
        ],
        fits: [
          '공유 인프라 정부 보조금 연계 가능',
          '공공 ESG 성과 지표로 활용',
          '파일럿 도입 협력 가능 (추진 예정)',
        ],
      },
      residential: {
        title: '주거 단지',
        audience: '아파트 관리사무소, 건설사, 시행사',
        challenges: [
          '입주민 간 충전 갈등이 가장 심한 영역',
          '\'충전기 앞 주차 금지\' 법규로 주차 효율 저하',
          '신축 단지 EV 충전 의무 면적 확보 부담',
        ],
        fits: [
          '전용 충전 구역 불필요 → 입주민 갈등 해소',
          '신축 설계 단계부터 레일 통합 설계 가능',
          '기축 단지 후설치도 가능',
        ],
      },
      fleet: {
        title: '전기차 플릿 운영사',
        audience: '물류 플릿, 공유 모빌리티 운영사, 로보택시 운영사 (예정)',
        challenges: [
          '다수 차량의 빡빡한 운행 일정에 맞춘 동시 충전 필요',
          '수동 케이블 연결로 인한 운영 부담',
          '다중 차량 전력 부하 관리 어려움',
        ],
        fits: [
          '자율 도킹으로 야간 무인 충전 가능',
          '스마트 부하 분산으로 시설 과부하 방지',
          '차량 측 에이전트 연동 예정 (로드맵 3단계)',
        ],
      },
    },
    comparison: {
      title: '기존 고정형 충전기와의 비교',
      headers: {
        feature: '비교 항목',
        wecharging: 'WeCharging',
        fixed: '고정형 충전기',
      },
      row1: {
        label: '기당 커버 범위',
        wecharging: '레일당 최대 20~30면',
        fixed: '1면',
      },
      row2: {
        label: '설치 비용',
        wecharging: '레일 유닛당 약 500만 원',
        fixed: '기당 2,000~5,000만 원',
      },
      row3: {
        label: '바닥 공간 점유',
        wecharging: '추가 점유 없음',
        fixed: '전용 구역 필요',
      },
      row4: {
        label: '기존 시설 호환성',
        wecharging: '천장 설치, 배선 공사 최소화',
        fixed: '대규모 배선 공사 필요',
      },
      footer: '(출처: 위차징 설계 비교, 고정형 데이터: 한국환경공단)',
    },
    implementation: {
      title: '도입 프로세스',
      step1: {
        title: '현장 실사',
        description: '주차 시설 구조 및 전력 용량에 대한 종합적인 평가를 실시합니다.',
      },
      step2: {
        title: '설계 및 견적',
        description: '맞춤형 레일 레이아웃 설계 및 상세 비용 대비 편익 분석을 제공합니다.',
      },
      step3: {
        title: '설치',
        description: '천장 레일 장착 및 제어 시스템 통합 작업을 비침투적으로 진행합니다.',
      },
      step4: {
        title: '운영 및 지원',
        description: '실시간 시스템 모니터링 및 지속적인 유지보수 지원을 제공합니다.',
      },
      timeline: '일반적 일정: 문의로부터 운영 개시까지 약 4-8주 (추진 예정 — 현장 조건에 따라 변동)',
    },
    bottomCta: {
      headline: '어떤 솔루션이 귀사 시설에 맞는지 확인하고 싶으신가요?',
      subHeadline: '주차 시설에 대해 알려주시면, WeCharging이 어떻게 적용될 수 있는지 상담해 드립니다.',
      primaryCta: '도입 상담 신청',
      secondaryCta: '영업팀 문의',
    },
  },
};

const updateMetaTags = (locale) => {
  const baseUrl = import.meta.env.VITE_SITE_URL || 'https://wecharging.com';
  const currentPath = '/industries';
  const currentUrl = locale === 'ko' ? `${baseUrl}/ko${currentPath}` : `${baseUrl}${currentPath}`;

  document.title = locale === 'en'
    ? 'Industries | WeCharging'
    : '산업별 활용 | WeCharging';

  let metaDesc = document.querySelector('meta[name="description"]');
  if (!metaDesc) {
    metaDesc = document.createElement('meta');
    metaDesc.setAttribute('name', 'description');
    document.head.appendChild(metaDesc);
  }
  metaDesc.setAttribute('content', locale === 'en'
    ? 'Explore how WeCharging fits various industries including commercial parking, public institutions, residential complexes, and EV fleets.'
    : '상업용 주차장, 공공기관, 주거 단지 및 전기차 플릿 등 다양한 산업 분야에서의 WeCharging 활용 사례를 확인하세요.');

  const ogTags = [
    { property: 'og:title', content: locale === 'en' ? 'Industries | WeCharging' : '산업별 활용 | WeCharging' },
    { property: 'og:description', content: locale === 'en' ? 'WeCharging solutions for various industries.' : '산업별 WeCharging 활용 솔루션' },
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

const IndustriesPage = ({ initialLocale = 'en' }) => {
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
    applySeoExtras(locale, '/industries');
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
        currentPage="industries"
        onToggleLocale={toggleLocale}
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
      />

      {/* Mobile Menu */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        locale={locale}
        currentPage="industries"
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

        {/* Market Context Section */}
        <section className="py-16 md:py-24 bg-white">
          <div className="container mx-auto px-6">
            <h2 className="text-3xl font-bold mb-12 text-center" style={{ color: '#0B1220' }}>{t.marketContext.title}</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[t.marketContext.stat1, t.marketContext.stat2, t.marketContext.stat3].map((stat, idx) => (
                <div key={idx} className="text-center p-8 rounded-lg bg-gray-50 border border-gray-100">
                  <div className="text-5xl md:text-6xl font-bold mb-4" style={{ color: '#2F80ED' }}>{stat.value}</div>
                  <p className="text-lg font-semibold mb-2" style={{ color: '#0B1220' }}>{stat.label}</p>
                  <p className="text-xs text-gray-400">{stat.source}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Industries We Serve */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-6">
            <h2 className="text-3xl font-bold mb-16 text-center" style={{ color: '#0B1220' }}>{t.industriesWeServe.title}</h2>
            <div className="space-y-24">
              {[
                { data: t.industriesWeServe.commercial, icon: <Building2 size={48} style={{ color: '#2F80ED' }} /> },
                { data: t.industriesWeServe.public, icon: <Landmark size={48} style={{ color: '#2F80ED' }} /> },
                { data: t.industriesWeServe.residential, icon: <Home size={48} style={{ color: '#2F80ED' }} /> },
                { data: t.industriesWeServe.fleet, icon: <Truck size={48} style={{ color: '#2F80ED' }} /> }
              ].map((industry, idx) => (
                <div key={idx} className={`flex flex-col ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-12 items-center`}>
                  <div className="md:w-1/2">
                    <div className="mb-6">{industry.icon}</div>
                    <h3 className="text-3xl font-bold mb-6" style={{ color: '#0B1220' }}>{industry.data.title}</h3>

                    <div className="mb-6">
                      <h4 className="text-sm font-bold uppercase tracking-wider mb-2 text-gray-400">{t.industriesWeServe.labels.audience}</h4>
                      <p className="text-gray-800 font-semibold">{industry.data.audience}</p>
                    </div>

                    <div className="mb-6">
                      <h4 className="text-sm font-bold uppercase tracking-wider mb-3 text-gray-400">{t.industriesWeServe.labels.challenges}</h4>
                      <ul className="space-y-2">
                        {industry.data.challenges.map((c, i) => (
                          <li key={i} className="flex items-start text-gray-600">
                            <Minus size={16} className="mt-1 mr-2 flex-shrink-0 text-gray-300" />
                            <span>{c}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-sm font-bold uppercase tracking-wider mb-3 text-gray-400">{t.industriesWeServe.labels.howItFits}</h4>
                      <ul className="space-y-2">
                        {industry.data.fits.map((f, i) => (
                          <li key={i} className="flex items-start text-gray-800 font-medium">
                            <Check size={18} className="mt-1 mr-2 flex-shrink-0" style={{ color: '#2F80ED' }} />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="md:w-1/2 bg-gray-200 rounded-lg w-full h-64 md:h-96 flex items-center justify-center">
                    <div role="img" aria-label="Industry visual placeholder" className="text-gray-400">Industry Visual Placeholder</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Comparison Strip */}
        <section className="py-16 md:py-24" style={{ backgroundColor: '#F5F6F8' }}>
          <div className="container mx-auto px-6">
            <h2 className="text-3xl font-bold mb-12 text-center" style={{ color: '#0B1220' }}>{t.comparison.title}</h2>
            <div className="bg-white rounded-lg shadow-sm overflow-hidden max-w-4xl mx-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr style={{ backgroundColor: '#0B1220' }}>
                    <th className="px-6 py-4 text-white font-semibold">{t.comparison.headers.feature}</th>
                    <th className="px-6 py-4 text-white font-semibold" style={{ backgroundColor: '#2F80ED' }}>{t.comparison.headers.wecharging}</th>
                    <th className="px-6 py-4 text-white font-semibold">{t.comparison.headers.fixed}</th>
                  </tr>
                </thead>
                <tbody>
                  {[t.comparison.row1, t.comparison.row2, t.comparison.row3, t.comparison.row4].map((row, idx) => (
                    <tr key={idx} className="border-b border-gray-100">
                      <td className="px-6 py-4 font-bold text-gray-500 text-sm uppercase tracking-wider">{row.label}</td>
                      <td className="px-6 py-4 font-bold" style={{ color: '#2F80ED' }}>{row.wecharging}</td>
                      <td className="px-6 py-4 text-gray-600">{row.fixed}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="p-4 bg-gray-50 text-xs text-gray-400 text-center italic">
                {t.comparison.footer}
              </div>
            </div>
          </div>
        </section>

        {/* Implementation Process */}
        <section className="py-16 md:py-24 bg-white">
          <div className="container mx-auto px-6">
            <h2 className="text-3xl font-bold mb-12 text-center" style={{ color: '#0B1220' }}>{t.implementation.title}</h2>
            <div className="grid md:grid-cols-4 gap-6">
              {[
                { data: t.implementation.step1, icon: <Search size={32} /> },
                { data: t.implementation.step2, icon: <Compass size={32} /> },
                { data: t.implementation.step3, icon: <Wrench size={32} /> },
                { data: t.implementation.step4, icon: <Activity size={32} /> }
              ].map((step, idx) => (
                <div key={idx} className="p-8 rounded-lg border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition text-center bg-white">
                  <div className="text-sm font-bold mb-4 opacity-20" style={{ color: '#0B1220' }}>STEP 0{idx + 1}</div>
                  <div className="flex justify-center mb-6" style={{ color: '#2F80ED' }}>{step.icon}</div>
                  <h3 className="text-xl font-bold mb-3" style={{ color: '#0B1220' }}>{step.data.title}</h3>
                  <p className="text-gray-500 text-sm">{step.data.description}</p>
                </div>
              ))}
            </div>
            <p className="text-center mt-12 text-gray-400 text-sm font-medium">
              {t.implementation.timeline}
            </p>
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

export default IndustriesPage;
