import React, { useState, useEffect } from 'react';
import { Layers, RefreshCw, Bot, Wrench, Navigation, Plug, Gauge, Building2, Landmark, Truck, Home, Maximize2, Sparkles } from 'lucide-react';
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
      headline: 'Seamless EV charging from above.',
      subHeadline: 'Track-mounted robots that maximize your parking efficiency with zero stall-specific hardware.',
      primaryCta: 'Request a Demo',
      secondaryCta: 'Learn More',
    },
    whyWeCharging: {
      title: 'Why WeCharging',
      card1: {
        title: 'No Charger per Stall',
        description: 'Eliminate per-stall chargers and reduce infrastructure cost.',
      },
      card2: {
        title: 'Improved Parking Turnover',
        description: 'EVs no longer occupy stalls while charging.',
      },
      card3: {
        title: 'Autonomous Operation',
        description: 'Robots dock automatically with minimal operator involvement.',
      },
    },
    howItWorks: {
      title: 'How WeCharging Works',
      step1: {
        title: 'Ceiling Rail Installation',
        description: 'Our robots are installed on existing ceiling rails, utilizing unused overhead space.',
      },
      step2: {
        title: 'Autonomous Navigation',
        description: 'Robots autonomously navigate to available parking spots, guided by advanced sensors.',
      },
      step3: {
        title: 'Automatic Docking & Charging',
        description: 'The robot automatically docks with the EV and initiates charging.',
      },
      step4: {
        title: 'Smart Power Management',
        description: 'Integrated smart power management optimizes energy distribution and prevents overload.',
      },
    },
    differentiators: {
      title: 'Our Core Differentiators',
      diff1: {
        title: 'No Charger per Stall',
        description: 'Eliminate the need for individual chargers per parking spot, reducing infrastructure investment.',
      },
      diff2: {
        title: 'Improved Parking Efficiency',
        description: 'Resolve issues of occupied spaces during charging, improving parking turnover and space utilization.',
      },
      diff3: {
        title: 'Autonomous Movement & Docking',
        description: 'Reduce operational personnel and management burden through autonomous movement and automatic docking.',
      },
    },
    industriesPreview: {
      title: 'Industries We Serve',
      card1: {
        title: 'Commercial Parking',
        description: 'Optimizing charging solutions for commercial parking operators and large property owners.',
      },
      card2: {
        title: 'Public Institutions',
        description: 'Providing efficient EV charging for public parking lots managed by local governments and public organizations.',
      },
      card3: {
        title: 'EV Fleet Operators',
        description: 'Tailored charging solutions for logistics and shared vehicle fleet operators.',
      },
      card4: {
        title: 'Residential Complexes',
        description: 'Addressing charging needs in apartment complexes with high EV penetration.',
      },
      viewAll: 'View All Industries',
    },
    bottomCta: {
      headline: 'Explore WeCharging for Your Facility',
      subHeadline: 'Contact us to learn how WeCharging can work with your parking infrastructure.',
      primaryCta: 'Request a Demo',
      secondaryCta: 'Contact Sales',
    },
  },
    ko: {
    hero: {
      headline: '천장에서 시작되는 매끄러운 전기차 충전.',
      subHeadline: '주차면별 하드웨어 없이 주차 효율을 개선하는 레일 이동형 로봇.',
      primaryCta: '도입 상담 신청',
      secondaryCta: '자세히 보기',
    },
    whyWeCharging: {
      title: '왜 WeCharging인가',
      card1: {
        title: '주차면 전용 하드웨어 불필요',
        description: '주차면마다 충전기를 둘 필요가 없어 인프라 비용을 절감합니다.',
      },
      card2: {
        title: '주차 회전율 개선',
        description: '충전 중 자리 점유 문제가 사라져 주차 효율이 개선됩니다.',
      },
      card3: {
        title: '자율 운영',
        description: '로봇이 자율 이동·도킹하므로 운영 인력을 줄일 수 있습니다.',
      },
    },
    howItWorks: {
      title: '위차징 작동 원리',
      step1: {
        title: '천장 레일 설치',
        description: '위차징 로봇은 기존 천장 레일에 설치되어 유휴 공간을 활용합니다.',
      },
      step2: {
        title: '자율 주행',
        description: '내장 센서가 충전 대상 차량을 인식하면 천장 레일을 따라 자율 이동합니다.',
      },
      step3: {
        title: '자동 도킹 및 충전',
        description: '로봇은 전기차에 자동으로 도킹하여 충전을 시작합니다.',
      },
      step4: {
        title: '스마트 전력 관리',
        description: '통합 전력 관리 시스템이 충전 부하를 분산하여 과부하를 방지합니다.',
      },
    },
    differentiators: {
      title: '핵심 차별점',
      diff1: {
        title: '주차면당 충전기 불필요',
        description: '주차면마다 개별 충전기를 설치할 필요가 없어 인프라 투자 비용을 절감합니다.',
      },
      diff2: {
        title: '주차 효율 개선',
        description: '충전 중 자리 점유 문제를 해소하여 주차 회전율 및 공간 활용 효율을 개선합니다.',
      },
      diff3: {
        title: '자율 이동 및 자동 도킹',
        description: '자율 이동 및 자동 도킹을 통해 운영 인력 및 관리 부담을 줄입니다.',
      },
    },
    industriesPreview: {
      title: '산업별 활용',
      card1: {
        title: '상업용 주차장',
        description: '상업용 주차장 운영사 및 대형 부동산 소유주를 위한 최적의 충전 솔루션입니다.',
      },
      card2: {
        title: '공공기관',
        description: '지자체 및 공공기관이 운영하는 공영 주차장을 위한 효율적인 전기차 충전 솔루션을 제공합니다.',
      },
      card3: {
        title: '전기차 플릿 운영사',
        description: '물류 및 공유 차량 플릿 운영사를 위한 맞춤형 충전 솔루션입니다.',
      },
      card4: {
        title: '주거 단지',
        description: '전기차 보급률이 높은 아파트 단지의 충전 인프라 수요에 대응합니다.',
      },
      viewAll: '모든 산업 보기',
    },
    bottomCta: {
      headline: '귀사 시설에 WeCharging 도입을 검토해 보세요',
      subHeadline: 'WeCharging이 귀사 주차 운영에 어떻게 도움이 될 수 있는지 상담해 드립니다.',
      primaryCta: '도입 상담 신청',
      secondaryCta: '영업팀 문의',
    },
  },
};

// SEO helper: Update meta tags
const updateMetaTags = (locale) => {
  const baseUrl = import.meta.env.VITE_SITE_URL || 'https://wecharging.com';
  const currentPath = '/';
  const currentUrl = locale === 'ko' ? `${baseUrl}/ko${currentPath}` : `${baseUrl}${currentPath}`;

  // Update or create title
  document.title = locale === 'en'
    ? 'WeCharging | Autonomous EV Charging Robots'
    : '위차징 | 천장 레일 이동형 전기차 자동 충전 로봇';

  // Update or create meta description
  let metaDesc = document.querySelector('meta[name="description"]');
  if (!metaDesc) {
    metaDesc = document.createElement('meta');
    metaDesc.setAttribute('name', 'description');
    document.head.appendChild(metaDesc);
  }
  metaDesc.setAttribute('content', locale === 'en'
    ? 'Seamless EV charging from above. Track-mounted robots that maximize your parking efficiency with zero stall-specific hardware.'
    : '천장에서 시작되는 매끄러운 전기차 충전. 주차면별 하드웨어 없이 주차 효율을 극대화하는 레일 이동형 로봇.');

  // Update or create hreflang tags
  const hreflangEn = document.querySelector('link[hreflang="en"]') || document.createElement('link');
  hreflangEn.setAttribute('rel', 'alternate');
  hreflangEn.setAttribute('hreflang', 'en');
  hreflangEn.setAttribute('href', `${baseUrl}${currentPath}`);
  if (!document.querySelector('link[hreflang="en"]')) {
    document.head.appendChild(hreflangEn);
  }

  const hreflangKo = document.querySelector('link[hreflang="ko"]') || document.createElement('link');
  hreflangKo.setAttribute('rel', 'alternate');
  hreflangKo.setAttribute('hreflang', 'ko');
  hreflangKo.setAttribute('href', `${baseUrl}/ko${currentPath}`);
  if (!document.querySelector('link[hreflang="ko"]')) {
    document.head.appendChild(hreflangKo);
  }

  const hreflangDefault = document.querySelector('link[hreflang="x-default"]') || document.createElement('link');
  hreflangDefault.setAttribute('rel', 'alternate');
  hreflangDefault.setAttribute('hreflang', 'x-default');
  hreflangDefault.setAttribute('href', `${baseUrl}${currentPath}`);
  if (!document.querySelector('link[hreflang="x-default"]')) {
    document.head.appendChild(hreflangDefault);
  }

  // Update or create Open Graph tags
  const ogTags = [
    { property: 'og:title', content: locale === 'en' ? 'WeCharging | Autonomous EV Charging Robots' : '위차징 | 천장 레일 이동형 전기차 자동 충전 로봇' },
    { property: 'og:description', content: locale === 'en' ? 'Seamless EV charging from above. Track-mounted robots that maximize your parking efficiency with zero stall-specific hardware.' : '천장에서 시작되는 매끄러운 전기차 충전. 주차면별 하드웨어 없이 주차 효율을 극대화하는 레일 이동형 로봇.' },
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

const HomePage = ({ initialLocale = 'en' }) => {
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
    applySeoExtras(locale, '/');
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
      {/* Skip to content link for accessibility */}
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-0 focus:left-0 focus:z-50 focus:text-white focus:px-4 focus:py-2" style={{ backgroundColor: '#2F80ED' }}>
        Skip to main content
      </a>

      {/* Language Banner */}
      <LanguageBanner
        show={showLanguageBanner}
        locale={locale}
        onSwitchToKorean={() => toggleLocale('ko')}
        onDismiss={() => { setShowLanguageBanner(false); localStorage.setItem('locale', 'en'); }}
      />

      {/* Header */}
      <Header
        locale={locale}
        currentPage="home"
        onToggleLocale={toggleLocale}
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
      />

      {/* Mobile Menu */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        locale={locale}
        currentPage="home"
        onToggleLocale={toggleLocale}
      />

      {/* Main Content */}
      <main id="main-content">
        {/* Hero Section */}
        <section className="relative text-white py-20 md:py-32 flex items-center justify-center min-h-[60vh] overflow-hidden" style={{ backgroundColor: '#0B1220' }}>
          <HeroPatternBackground />
          <div className="container mx-auto text-center relative z-10 px-4">
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4 max-w-4xl mx-auto">
              {t.hero.headline}
            </h1>
            <p className="text-lg md:text-xl mb-10 max-w-3xl mx-auto text-gray-300">
              {t.hero.subHeadline}
            </p>
            <div className="flex justify-center space-x-4 flex-wrap gap-4">
              <Link
                to={localizedHref('/contact', locale)}
                className="text-white px-8 py-3 rounded-md text-lg font-semibold hover:opacity-90 transition-opacity duration-300"
                style={{ backgroundColor: '#2F80ED' }}
              >
                {t.hero.primaryCta}
              </Link>
              <Link
                to={localizedHref('/product', locale)}
                className="border border-white text-white px-8 py-3 rounded-md text-lg font-semibold hover:bg-white hover:bg-opacity-10 transition-colors duration-300"
              >
                {t.hero.secondaryCta}
              </Link>
            </div>
          </div>
        </section>

        {/* Why WeCharging Section */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-16 text-gray-900">{t.whyWeCharging.title}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="flex flex-col items-center p-6 bg-white rounded-lg shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <div className="mb-6 p-4 rounded-lg" style={{ backgroundColor: 'rgba(47, 128, 237, 0.085)' }}>
                  <Layers size={36} style={{ color: '#2F80ED' }} />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-gray-900">{t.whyWeCharging.card1.title}</h3>
                <p className="text-gray-600 text-center">{t.whyWeCharging.card1.description}</p>
              </div>
              <div className="flex flex-col items-center p-6 bg-white rounded-lg shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <div className="mb-6 p-4 rounded-lg" style={{ backgroundColor: 'rgba(47, 128, 237, 0.085)' }}>
                  <RefreshCw size={36} style={{ color: '#2F80ED' }} />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-gray-900">{t.whyWeCharging.card2.title}</h3>
                <p className="text-gray-600 text-center">{t.whyWeCharging.card2.description}</p>
              </div>
              <div className="flex flex-col items-center p-6 bg-white rounded-lg shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <div className="mb-6 p-4 rounded-lg" style={{ backgroundColor: 'rgba(47, 128, 237, 0.085)' }}>
                  <Bot size={36} style={{ color: '#2F80ED' }} />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-gray-900">{t.whyWeCharging.card3.title}</h3>
                <p className="text-gray-600 text-center">{t.whyWeCharging.card3.description}</p>
              </div>
            </div>
          </div>
        </section>

        {/* How WeCharging Works */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-16 text-gray-900">{t.howItWorks.title}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
              <div className="flex flex-col items-center">
                <div className="relative mb-6">
                  <div className="text-5xl font-bold text-gray-300" style={{ opacity: 0.5 }}>01</div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Wrench size={32} style={{ color: '#2F80ED' }} />
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-2 text-gray-900">{t.howItWorks.step1.title}</h3>
                <p className="text-gray-600 text-center">{t.howItWorks.step1.description}</p>
              </div>
              <div className="flex flex-col items-center">
                <div className="relative mb-6">
                  <div className="text-5xl font-bold text-gray-300" style={{ opacity: 0.5 }}>02</div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Navigation size={32} style={{ color: '#2F80ED' }} />
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-2 text-gray-900">{t.howItWorks.step2.title}</h3>
                <p className="text-gray-600 text-center">{t.howItWorks.step2.description}</p>
              </div>
              <div className="flex flex-col items-center">
                <div className="relative mb-6">
                  <div className="text-5xl font-bold text-gray-300" style={{ opacity: 0.5 }}>03</div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Plug size={32} style={{ color: '#2F80ED' }} />
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-2 text-gray-900">{t.howItWorks.step3.title}</h3>
                <p className="text-gray-600 text-center">{t.howItWorks.step3.description}</p>
              </div>
              <div className="flex flex-col items-center">
                <div className="relative mb-6">
                  <div className="text-5xl font-bold text-gray-300" style={{ opacity: 0.5 }}>04</div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Gauge size={32} style={{ color: '#2F80ED' }} />
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-2 text-gray-900">{t.howItWorks.step4.title}</h3>
                <p className="text-gray-600 text-center">{t.howItWorks.step4.description}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Core Differentiators */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-16 text-gray-900">{t.differentiators.title}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="flex flex-col items-center p-6 bg-white rounded-lg shadow-md">
                <div className="w-24 h-24 rounded-full flex items-center justify-center mb-6" style={{ backgroundColor: 'rgba(47, 128, 237, 0.085)' }}>
                  <Layers size={40} style={{ color: '#2F80ED' }} />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">{t.differentiators.diff1.title}</h3>
                <p className="text-gray-600 text-center">{t.differentiators.diff1.description}</p>
              </div>
              <div className="flex flex-col items-center p-6 bg-white rounded-lg shadow-md">
                <div className="w-24 h-24 rounded-full flex items-center justify-center mb-6" style={{ backgroundColor: 'rgba(47, 128, 237, 0.085)' }}>
                  <Maximize2 size={40} style={{ color: '#2F80ED' }} />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">{t.differentiators.diff2.title}</h3>
                <p className="text-gray-600 text-center">{t.differentiators.diff2.description}</p>
              </div>
              <div className="flex flex-col items-center p-6 bg-white rounded-lg shadow-md">
                <div className="w-24 h-24 rounded-full flex items-center justify-center mb-6" style={{ backgroundColor: 'rgba(47, 128, 237, 0.085)' }}>
                  <Sparkles size={40} style={{ color: '#2F80ED' }} />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">{t.differentiators.diff3.title}</h3>
                <p className="text-gray-600 text-center">{t.differentiators.diff3.description}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Industries Preview */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-16 text-gray-900">{t.industriesPreview.title}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
              <div className="p-6 bg-gray-50 rounded-lg shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <div className="mb-4">
                  <Building2 size={40} style={{ color: '#2F80ED' }} />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-gray-900">{t.industriesPreview.card1.title}</h3>
                <p className="text-gray-600">{t.industriesPreview.card1.description}</p>
              </div>
              <div className="p-6 bg-gray-50 rounded-lg shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <div className="mb-4">
                  <Landmark size={40} style={{ color: '#2F80ED' }} />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-gray-900">{t.industriesPreview.card2.title}</h3>
                <p className="text-gray-600">{t.industriesPreview.card2.description}</p>
              </div>
              <div className="p-6 bg-gray-50 rounded-lg shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <div className="mb-4">
                  <Truck size={40} style={{ color: '#2F80ED' }} />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-gray-900">{t.industriesPreview.card3.title}</h3>
                <p className="text-gray-600">{t.industriesPreview.card3.description}</p>
              </div>
              <div className="p-6 bg-gray-50 rounded-lg shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <div className="mb-4">
                  <Home size={40} style={{ color: '#2F80ED' }} />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-gray-900">{t.industriesPreview.card4.title}</h3>
                <p className="text-gray-600">{t.industriesPreview.card4.description}</p>
              </div>
            </div>
            <Link
              to={localizedHref('/industries', locale)}
              className="inline-block text-white px-8 py-3 rounded-md text-lg font-semibold hover:opacity-90 transition-opacity duration-300"
              style={{ backgroundColor: '#2F80ED' }}
            >
              {t.industriesPreview.viewAll}
            </Link>
          </div>
        </section>

        {/* Bottom CTA Section */}
        <section className="py-20 text-white" style={{ backgroundColor: '#2F80ED' }}>
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              {t.bottomCta.headline}
            </h2>
            <p className="text-lg mb-10 max-w-3xl mx-auto">
              {t.bottomCta.subHeadline}
            </p>
            <div className="flex justify-center space-x-4 flex-wrap gap-4">
              <Link
                to={localizedHref('/contact', locale)}
                className="bg-white px-8 py-3 rounded-md text-lg font-semibold hover:bg-gray-100 transition-colors duration-300"
                style={{ color: '#2F80ED' }}
              >
                {t.bottomCta.primaryCta}
              </Link>
              <Link
                to={localizedHref('/contact', locale)}
                className="border border-white text-white px-8 py-3 rounded-md text-lg font-semibold hover:opacity-75 transition-opacity duration-300"
              >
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

export default HomePage;
