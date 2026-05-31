import React, { useState, useEffect } from 'react';
import { Move3d, Bot, Gauge, Shield, Network, Monitor, ArrowUp, Weight, Zap, Building2, Landmark, Truck } from 'lucide-react';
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
      eyebrow: 'The WeCharging Robot',
      headline: 'A robot that comes to your car.',
      subHeadline: 'Mounted on a ceiling rail, the WeCharging robot autonomously navigates above your parking facility and docks with each vehicle to begin charging.',
      primaryCta: 'Request a Demo',
      secondaryCta: 'Request Spec Sheet',
    },
    projectedBenefits: {
      section: {
        title: 'Projected Benefits',
        sub: 'Designed to deliver meaningful operational gains over fixed charger deployments.',
      },
      card1: {
        prefix: 'up to',
        value: '20%',
        description: 'Projected gain in parking efficiency',
        source: 'Source: WeCharging design projection, 2025',
      },
      card2: {
        prefix: 'up to',
        value: '40%',
        description: 'Projected reduction in infrastructure cost vs. fixed chargers',
        source: 'Source: WeCharging design projection, 2025',
      },
      card3: {
        prefix: 'up to',
        value: '5x',
        description: 'Projected increase in utilization per robot',
        source: 'Source: WeCharging design projection, 2025',
      },
    },
    keyFeatures: {
      title: 'Key Features',
      feature1: {
        title: 'Overhead Mobility',
        description: 'Moves freely along ceiling rails without occupying parking space.',
      },
      feature2: {
        title: 'Autonomous Docking',
        description: 'Precision sensors enable mm-level accuracy for automatic connector alignment.',
      },
      feature3: {
        title: 'Smart Power Distribution',
        description: 'Central PDU manages real-time load distribution to prevent facility overload.',
      },
      feature4: {
        title: 'Safety Features (In Development)',
        description: 'Collision avoidance and emergency stop systems designed for safe operation.',
      },
      feature5: {
        title: 'Multi-Vehicle Coverage',
        description: 'Single rail covers 20-30 parking spaces with optimized routing.',
      },
      feature6: {
        title: 'Remote Monitoring',
        description: 'Real-time system status and charging analytics via dashboard.',
      },
    },
    howItWorks: {
      title: 'How It Works',
      step1: {
        title: 'Installation',
        description: 'The H-profile aluminum rail is mounted to existing ceiling structures. Power distribution and control systems are integrated into the facility infrastructure. Installation is non-invasive and compatible with existing parking layouts.',
      },
      step2: {
        title: 'Autonomous Navigation',
        description: 'The robot autonomously navigates along the ceiling rail using precision motors and advanced positioning algorithms. It identifies available parking spaces and routes efficiently to minimize wait times.',
      },
      step3: {
        title: 'Automatic Docking & Charging',
        description: 'Upon reaching the target vehicle, the robot deploys the charging connector using vision sensors for precise alignment. The connector docks with the vehicle\'s charging port and charging begins automatically.',
      },
      step4: {
        title: 'Smart Power Management',
        description: 'The central Power Distribution Unit monitors facility load in real-time, distributing charging power across multiple vehicles to prevent electrical overload while maintaining optimal charging speeds.',
      },
    },
    specifications: {
      title: 'Specifications',
      chargingPower: 'Charging Power',
      robotDimensions: 'Robot Dimensions (L × W × H)',
      robotWeight: 'Robot Weight',
      railLength: 'Rail Length per Unit',
      connectorType: 'Connector Type(s)',
      compatibleVehicles: 'Compatible Vehicles',
      operatingTemp: 'Operating Temperature Range',
      safetyFeatures: 'Safety Features',
      tbd: 'TBD',
      collisionAvoidance: 'Collision avoidance, emergency stop, vision-based docking',
    },
    installationRequirements: {
      title: 'Installation Requirements',
      ceilingHeight: {
        title: 'Ceiling Height',
        description: 'Sufficient overhead clearance for rail mounting and robot operation.',
      },
      structuralLoad: {
        title: 'Structural Load',
        description: 'Facility must support rail and robot weight distribution.',
      },
      powerSupply: {
        title: 'Power Supply',
        description: 'Dedicated power circuit with capacity for simultaneous multi-vehicle charging.',
      },
      contactDetails: 'Contact us for detailed installation requirements',
    },
    industriesServed: {
      title: 'Which Industries Does This Fit?',
      viewMore: 'Read more about industries we serve',
    },
    bottomCta: {
      headline: 'Want to see WeCharging in action?',
      subHeadline: 'We\'ll walk you through the system and discuss how it could fit your facility.',
      primaryCta: 'Request a Demo',
      secondaryCta: 'Contact Sales',
    },
  },
  ko: {
    hero: {
      eyebrow: 'WeCharging 로봇',
      headline: '차량을 향해 다가오는 충전 로봇.',
      subHeadline: '천장 레일에 장착된 WeCharging 로봇이 주차장 상부에서 자율 이동하며 각 차량에 도킹하여 충전을 시작합니다.',
      primaryCta: '도입 상담 신청',
      secondaryCta: '스펙 시트 요청',
    },
    projectedBenefits: {
      section: {
        title: '기대 효과',
        sub: '고정형 충전기 대비 의미 있는 운영 개선을 목표로 설계되었습니다.',
      },
      card1: {
        prefix: '최대',
        value: '20%',
        description: '주차 효율 향상 (기대 효과)',
        source: '출처: 위차징 설계 추정, 2025',
      },
      card2: {
        prefix: '최대',
        value: '40%',
        description: '고정형 충전기 대비 인프라 비용 절감 (기대 효과)',
        source: '출처: 위차징 설계 추정, 2025',
      },
      card3: {
        prefix: '최대',
        value: '5배',
        description: '로봇 1대당 가동률 증대 (기대 효과)',
        source: '출처: 위차징 설계 추정, 2025',
      },
    },
    keyFeatures: {
      title: '핵심 기능',
      feature1: {
        title: '천장 이동',
        description: '천장 레일을 따라 자유롭게 이동하며 주차 공간을 점유하지 않습니다.',
      },
      feature2: {
        title: '자동 도킹',
        description: '정밀 센서가 mm 단위의 정확도로 자동 커넥터 정렬을 가능하게 합니다.',
      },
      feature3: {
        title: '스마트 전력 분배',
        description: '중앙 PDU가 실시간 부하 분산을 관리하여 시설 과부하를 방지합니다.',
      },
      feature4: {
        title: '안전 센서',
        description: '충돌 회피 및 긴급 정지 시스템이 안전한 운영을 보장합니다.',
      },
      feature5: {
        title: '다중 차량 커버',
        description: '단일 레일이 최적화된 라우팅으로 20~30개 주차 공간을 커버합니다.',
      },
      feature6: {
        title: '원격 모니터링',
        description: '대시보드를 통해 실시간 시스템 상태 및 충전 분석을 제공합니다.',
      },
    },
    howItWorks: {
      title: '작동 원리',
      step1: {
        title: '설치',
        description: 'H형 알루미늄 레일이 기존 천장 구조에 장착됩니다. 전력 분배 및 제어 시스템이 시설 인프라에 통합되며, 설치는 비침투적이고 기존 주차 레이아웃과 호환됩니다.',
      },
      step2: {
        title: '자율 주행',
        description: '로봇이 정밀 모터와 고급 위치 지정 알고리즘을 사용하여 천장 레일을 따라 자율 이동합니다. 사용 가능한 주차 공간을 식별하고 대기 시간을 최소화하도록 효율적으로 라우팅합니다.',
      },
      step3: {
        title: '자동 도킹 및 충전',
        description: '목표 차량에 도달하면 로봇이 비전 센서를 사용하여 정밀 정렬로 충전 커넥터를 배치합니다. 커넥터가 차량의 충전 포트에 도킹되고 충전이 자동으로 시작됩니다.',
      },
      step4: {
        title: '스마트 전력 관리',
        description: '중앙 전력 분배 장치가 시설 부하를 실시간으로 모니터링하며, 여러 차량에 충전 전력을 분산하여 전기 과부하를 방지하면서 최적의 충전 속도를 유지합니다.',
      },
    },
    specifications: {
      title: '사양',
      chargingPower: '충전 전력',
      robotDimensions: '로봇 크기 (길이 × 폭 × 높이)',
      robotWeight: '로봇 무게',
      railLength: '레일 길이 (단위당)',
      connectorType: '커넥터 유형',
      compatibleVehicles: '호환 차량',
      operatingTemp: '작동 온도 범위',
      safetyFeatures: '안전 기능',
      tbd: '미정',
      collisionAvoidance: '충돌 회피, 긴급 정지, 비전 기반 도킹',
    },
    installationRequirements: {
      title: '설치 요구사항',
      ceilingHeight: {
        title: '천장 높이',
        description: '레일 장착 및 로봇 운영을 위한 충분한 오버헤드 공간이 필요합니다.',
      },
      structuralLoad: {
        title: '구조 하중',
        description: '시설이 레일 및 로봇 무게 분산을 지탱할 수 있어야 합니다.',
      },
      powerSupply: {
        title: '전력 공급',
        description: '동시 다중 차량 충전 용량을 갖춘 전용 전력 회로가 필요합니다.',
      },
      contactDetails: '상세한 설치 요구사항은 문의하시기 바랍니다',
    },
    industriesServed: {
      title: '어떤 산업에 적합한가요?',
      viewMore: '당사가 제공하는 산업별 활용 사례 더 보기',
    },
    bottomCta: {
      headline: 'WeCharging의 실제 작동을 확인해 보고 싶으신가요?',
      subHeadline: '시스템 시연과 함께 귀사 시설에 어떻게 적용될 수 있는지 안내해 드립니다.',
      primaryCta: '도입 상담 신청',
      secondaryCta: '영업팀 문의',
    },
  },
};

const updateMetaTags = (locale) => {
  const baseUrl = import.meta.env.VITE_SITE_URL || 'https://wecharging.com';
  const currentPath = '/product';
  const currentUrl = locale === 'ko' ? `${baseUrl}/ko${currentPath}` : `${baseUrl}${currentPath}`;

  document.title = locale === 'en'
    ? 'The Robot | WeCharging'
    : '제품 | WeCharging';

  let metaDesc = document.querySelector('meta[name="description"]');
  if (!metaDesc) {
    metaDesc = document.createElement('meta');
    metaDesc.setAttribute('name', 'description');
    document.head.appendChild(metaDesc);
  }
  metaDesc.setAttribute('content', locale === 'en'
    ? 'Autonomous ceiling-mounted EV charging robot. Learn about WeCharging\'s innovative technology and specifications.'
    : 'WeCharging 자율 충전 로봇의 기술 사양 및 특징을 알아보세요.');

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

  const ogTags = [
    { property: 'og:title', content: locale === 'en' ? 'The Robot | WeCharging' : '제품 | WeCharging' },
    { property: 'og:description', content: locale === 'en' ? 'Autonomous ceiling-mounted EV charging robot.' : 'WeCharging 자율 충전 로봇' },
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

const ProductPage = ({ initialLocale = 'en' }) => {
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
    applySeoExtras(locale, '/product');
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
        currentPage="product"
        onToggleLocale={toggleLocale}
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
      />

      {/* Mobile Menu */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        locale={locale}
        currentPage="product"
        onToggleLocale={toggleLocale}
      />

      {/* Main Content */}
      <main id="main-content">
        {/* Hero Section */}
        <section className="relative text-white py-20 md:py-32 flex items-center justify-center min-h-[60vh] overflow-hidden" style={{ backgroundColor: '#0B1220' }}>
          <HeroPatternBackground />
          <div className="container mx-auto text-center relative z-10 px-4">
            <p className="text-sm md:text-base font-semibold mb-4 opacity-80">{t.hero.eyebrow}</p>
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
                to={localizedHref('/contact', locale)}
                className="border border-white text-white px-8 py-3 rounded-md text-lg font-semibold hover:bg-white hover:bg-opacity-10 transition-colors duration-300"
              >
                {t.hero.secondaryCta}
              </Link>
            </div>
          </div>
        </section>

        {/* Projected Benefits */}
        <section className="py-20" style={{ backgroundColor: '#F5F6F8' }}>
          <div className="container mx-auto px-6">
            <div className="max-w-2xl mx-auto mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-center" style={{ color: '#0B1220' }}>{t.projectedBenefits.section.title}</h2>
              <p className="text-gray-600 text-center mt-4">{t.projectedBenefits.section.sub}</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {[t.projectedBenefits.card1, t.projectedBenefits.card2, t.projectedBenefits.card3].map((card, idx) => (
                <div key={idx} className="bg-white rounded-lg shadow-md p-8 text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                  <p className="text-xl font-semibold text-gray-500 mb-1">{card.prefix}</p>
                  <div className="text-5xl md:text-6xl font-bold mb-4 break-keep" style={{ color: '#2F80ED' }}>{card.value}</div>
                  <p className="text-gray-700 mb-4">{card.description}</p>
                  <p className="text-xs text-gray-500">{card.source}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Key Features */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-16 text-gray-900">{t.keyFeatures.title}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
              <div className="flex flex-col items-center p-6 bg-white rounded-lg shadow-md">
                <div className="w-24 h-24 rounded-full flex items-center justify-center mb-6" style={{ backgroundColor: 'rgba(47, 128, 237, 0.085)' }}>
                  <Move3d size={40} style={{ color: '#2F80ED' }} />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">{t.keyFeatures.feature1.title}</h3>
                <p className="text-gray-600 text-center">{t.keyFeatures.feature1.description}</p>
              </div>
              <div className="flex flex-col items-center p-6 bg-white rounded-lg shadow-md">
                <div className="w-24 h-24 rounded-full flex items-center justify-center mb-6" style={{ backgroundColor: 'rgba(47, 128, 237, 0.085)' }}>
                  <Bot size={40} style={{ color: '#2F80ED' }} />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">{t.keyFeatures.feature2.title}</h3>
                <p className="text-gray-600 text-center">{t.keyFeatures.feature2.description}</p>
              </div>
              <div className="flex flex-col items-center p-6 bg-white rounded-lg shadow-md">
                <div className="w-24 h-24 rounded-full flex items-center justify-center mb-6" style={{ backgroundColor: 'rgba(47, 128, 237, 0.085)' }}>
                  <Gauge size={40} style={{ color: '#2F80ED' }} />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">{t.keyFeatures.feature3.title}</h3>
                <p className="text-gray-600 text-center">{t.keyFeatures.feature3.description}</p>
              </div>
              <div className="flex flex-col items-center p-6 bg-white rounded-lg shadow-md">
                <div className="w-24 h-24 rounded-full flex items-center justify-center mb-6" style={{ backgroundColor: 'rgba(47, 128, 237, 0.085)' }}>
                  <Shield size={40} style={{ color: '#2F80ED' }} />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">{t.keyFeatures.feature4.title}</h3>
                <p className="text-gray-600 text-center">{t.keyFeatures.feature4.description}</p>
              </div>
              <div className="flex flex-col items-center p-6 bg-white rounded-lg shadow-md">
                <div className="w-24 h-24 rounded-full flex items-center justify-center mb-6" style={{ backgroundColor: 'rgba(47, 128, 237, 0.085)' }}>
                  <Network size={40} style={{ color: '#2F80ED' }} />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">{t.keyFeatures.feature5.title}</h3>
                <p className="text-gray-600 text-center">{t.keyFeatures.feature5.description}</p>
              </div>
              <div className="flex flex-col items-center p-6 bg-white rounded-lg shadow-md">
                <div className="w-24 h-24 rounded-full flex items-center justify-center mb-6" style={{ backgroundColor: 'rgba(47, 128, 237, 0.085)' }}>
                  <Monitor size={40} style={{ color: '#2F80ED' }} />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">{t.keyFeatures.feature6.title}</h3>
                <p className="text-gray-600 text-center">{t.keyFeatures.feature6.description}</p>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works - Expanded */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-16 text-center text-gray-900">{t.howItWorks.title}</h2>
            <div className="space-y-16">
              {/* Step 1 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div>
                  <h3 className="text-2xl font-bold mb-4 text-gray-900">{t.howItWorks.step1.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{t.howItWorks.step1.description}</p>
                </div>
                <div className="w-full h-64 bg-neutral-200 rounded-lg flex items-center justify-center text-gray-500">{/* TODO: replace with real asset */}</div>
              </div>

              {/* Step 2 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div className="w-full h-64 bg-neutral-200 rounded-lg flex items-center justify-center text-gray-500 md:order-2">{/* TODO: replace with real asset */}</div>
                <div className="md:order-1">
                  <h3 className="text-2xl font-bold mb-4 text-gray-900">{t.howItWorks.step2.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{t.howItWorks.step2.description}</p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div>
                  <h3 className="text-2xl font-bold mb-4 text-gray-900">{t.howItWorks.step3.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{t.howItWorks.step3.description}</p>
                </div>
                <div className="w-full h-64 bg-neutral-200 rounded-lg flex items-center justify-center text-gray-500">{/* TODO: replace with real asset */}</div>
              </div>

              {/* Step 4 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div className="w-full h-64 bg-neutral-200 rounded-lg flex items-center justify-center text-gray-500 md:order-2">{/* TODO: replace with real asset */}</div>
                <div className="md:order-1">
                  <h3 className="text-2xl font-bold mb-4 text-gray-900">{t.howItWorks.step4.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{t.howItWorks.step4.description}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Specifications */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-12 text-center text-gray-900">{t.specifications.title}</h2>
            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-4 border-b md:border-b md:border-r border-gray-200">
                  <p className="font-semibold text-gray-900">{t.specifications.chargingPower}</p>
                  <p className="text-gray-600">{t.specifications.tbd}</p>
                </div>
                <div className="p-4 border-b md:border-b border-gray-200">
                  <p className="font-semibold text-gray-900">{t.specifications.robotDimensions}</p>
                  <p className="text-gray-600">{t.specifications.tbd}</p>
                </div>
                <div className="p-4 border-b md:border-b md:border-r border-gray-200">
                  <p className="font-semibold text-gray-900">{t.specifications.robotWeight}</p>
                  <p className="text-gray-600">{t.specifications.tbd}</p>
                </div>
                <div className="p-4 border-b md:border-b border-gray-200">
                  <p className="font-semibold text-gray-900">{t.specifications.railLength}</p>
                  <p className="text-gray-600">{t.specifications.tbd}</p>
                </div>
                <div className="p-4 border-b md:border-b md:border-r border-gray-200">
                  <p className="font-semibold text-gray-900">{t.specifications.connectorType}</p>
                  <p className="text-gray-600">{t.specifications.tbd}</p>
                </div>
                <div className="p-4 border-b md:border-b border-gray-200">
                  <p className="font-semibold text-gray-900">{t.specifications.compatibleVehicles}</p>
                  <p className="text-gray-600">{t.specifications.tbd}</p>
                </div>
                <div className="p-4 border-b md:border-b md:border-r border-gray-200">
                  <p className="font-semibold text-gray-900">{t.specifications.operatingTemp}</p>
                  <p className="text-gray-600">{t.specifications.tbd}</p>
                </div>
                <div className="p-4 border-b md:border-b border-gray-200">
                  <p className="font-semibold text-gray-900">{t.specifications.safetyFeatures}</p>
                  <p className="text-gray-600">{t.specifications.collisionAvoidance}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Installation Requirements */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-16 text-gray-900">{t.installationRequirements.title}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="flex flex-col items-center p-6 bg-white rounded-lg shadow-md">
                <ArrowUp size={40} style={{ color: '#2F80ED' }} className="mb-4" />
                <h3 className="text-xl font-semibold mb-3 text-gray-900">{t.installationRequirements.ceilingHeight.title}</h3>
                <p className="text-gray-600 text-center">{t.installationRequirements.ceilingHeight.description}</p>
              </div>
              <div className="flex flex-col items-center p-6 bg-white rounded-lg shadow-md">
                <Weight size={40} style={{ color: '#2F80ED' }} className="mb-4" />
                <h3 className="text-xl font-semibold mb-3 text-gray-900">{t.installationRequirements.structuralLoad.title}</h3>
                <p className="text-gray-600 text-center">{t.installationRequirements.structuralLoad.description}</p>
              </div>
              <div className="flex flex-col items-center p-6 bg-white rounded-lg shadow-md">
                <Zap size={40} style={{ color: '#2F80ED' }} className="mb-4" />
                <h3 className="text-xl font-semibold mb-3 text-gray-900">{t.installationRequirements.powerSupply.title}</h3>
                <p className="text-gray-600 text-center">{t.installationRequirements.powerSupply.description}</p>
              </div>
            </div>
            <p className="mt-8 text-gray-600">{t.installationRequirements.contactDetails}</p>
          </div>
        </section>

        {/* Industries Served */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-16 text-gray-900">{t.industriesServed.title}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
              <div className="p-6 bg-gray-50 rounded-lg shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <Building2 size={40} style={{ color: '#2F80ED' }} className="mb-4" />
                <h3 className="text-lg font-semibold mb-2 text-gray-900">Commercial Parking</h3>
              </div>
              <div className="p-6 bg-gray-50 rounded-lg shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <Landmark size={40} style={{ color: '#2F80ED' }} className="mb-4" />
                <h3 className="text-lg font-semibold mb-2 text-gray-900">Public Institutions</h3>
              </div>
              <div className="p-6 bg-gray-50 rounded-lg shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <Truck size={40} style={{ color: '#2F80ED' }} className="mb-4" />
                <h3 className="text-lg font-semibold mb-2 text-gray-900">EV Fleet Operators</h3>
              </div>
            </div>
            <Link
              to={localizedHref('/industries', locale)}
              className="inline-block text-white px-8 py-3 rounded-md text-lg font-semibold hover:opacity-90 transition-opacity duration-300"
              style={{ backgroundColor: '#2F80ED' }}
            >
              {t.industriesServed.viewMore}
            </Link>
          </div>
        </section>

        {/* Bottom CTA */}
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

export default ProductPage;
