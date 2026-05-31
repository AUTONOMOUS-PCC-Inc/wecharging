import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Header from './components/Header';
import MobileMenu from './components/MobileMenu';
import Footer from './components/Footer';
import LanguageBanner from './components/LanguageBanner';
import { applySeoExtras } from './lib/seo';

const translations = {
  en: {
    hero: {
      title: 'Terms of Service',
      subtitle: 'The terms governing your use of this website.',
    },
    sections: [
      {
        heading: '1. Introduction',
        body: [
          'These Terms of Service govern your use of this website.',
          'By accessing this site, you are deemed to have agreed to these Terms.',
        ],
      },
      {
        heading: '2. Use of the Site',
        body: [
          'This site exists to provide information about WeCharging and to accept demo inquiries.',
          'Site content is provided for general information only and does not constitute a legally binding offer.',
          'Any deployment agreement is concluded through separate discussion and a written contract.',
        ],
      },
      {
        heading: '3. Intellectual Property',
        body: [
          'All content on this site (text, images, design, and logos) is the property of Autonomous PCC.',
          'Unauthorized reproduction or distribution is prohibited.',
          'Unauthorized use of the "WeCharging" trademark and related logos is prohibited.',
        ],
      },
      {
        heading: '4. Disclaimers',
        body: [
          'We strive for accuracy, but the information on this site may contain errors.',
          'Our roadmap and future plans are subject to change.',
          'Projected figures (such as parking-efficiency gains and cost savings) are design estimates, not guarantees, and are presented with their stated qualifications.',
        ],
      },
      {
        heading: '5. Limitation of Liability',
        body: [
          'To the extent permitted by law, our liability for any damages arising from use of this site is limited.',
          'Liability after a deployment agreement is governed by the separate contract.',
        ],
      },
      {
        heading: '6. Governing Law and Jurisdiction',
        body: [
          'These Terms are interpreted under the laws of the Republic of Korea.',
          'Any dispute shall be subject to the Cheonan Branch of the Daejeon District Court as the court of first instance.',
        ],
      },
      {
        heading: '7. Changes to These Terms',
        body: [
          'The Company reserves the right to modify these Terms.',
          'For material changes, we will provide notice via a banner on the site.',
        ],
      },
      {
        heading: '8. Contact',
        body: [
          'For inquiries about these Terms, use the contact form or call +82 10-2596-6265.',
        ],
      },
    ],
    lastUpdated: 'Last updated: 2025-05-29',
  },
  ko: {
    hero: {
      title: '이용약관',
      subtitle: '본 웹사이트 이용에 관한 약관입니다.',
    },
    sections: [
      {
        heading: '1. 약관 안내',
        body: [
          '본 약관은 본 웹사이트의 이용 조건을 규정합니다.',
          '이용자가 본 사이트에 접근하는 경우 본 약관에 동의한 것으로 간주됩니다.',
        ],
      },
      {
        heading: '2. 사이트 이용',
        body: [
          '본 사이트는 위차징 제품 정보 제공 및 도입 상담 신청을 위해 운영됩니다.',
          '사이트 콘텐츠는 일반적인 정보 제공을 목적으로 하며 법적 구속력 있는 제안이 아닙니다.',
          '도입 계약은 별도 협의 및 서면 계약을 통해 체결됩니다.',
        ],
      },
      {
        heading: '3. 지식재산권',
        body: [
          '사이트의 모든 콘텐츠(텍스트, 이미지, 디자인, 로고)는 오토노머스피씨씨의 자산입니다.',
          '무단 복제 및 배포를 금지합니다.',
          '\'WeCharging\' 상표 및 관련 로고의 무단 사용을 금지합니다.',
        ],
      },
      {
        heading: '4. 면책 조항',
        body: [
          '회사는 정보의 정확성을 위해 노력하나 사이트 정보에 오류가 있을 수 있습니다.',
          '로드맵 및 향후 계획은 변경될 수 있습니다.',
          '기대 효과 수치(주차 효율 향상, 비용 절감 등)는 설계 추정치이며 보증이 아니고, 명시된 단서와 함께 제공됩니다.',
        ],
      },
      {
        heading: '5. 책임 제한',
        body: [
          '회사는 본 사이트 이용으로 인해 발생한 손해에 대하여 법령이 허용하는 범위 내에서 책임을 제한합니다.',
          '도입 계약 체결 이후의 책임은 별도 계약서에 따릅니다.',
        ],
      },
      {
        heading: '6. 준거법 및 관할',
        body: [
          '본 약관은 대한민국 법령에 따라 해석됩니다.',
          '분쟁이 발생하는 경우 대전지방법원 천안지원을 1심 관할 법원으로 합니다.',
        ],
      },
      {
        heading: '7. 약관 변경',
        body: [
          '회사는 본 약관을 변경할 권리를 가집니다.',
          '중대한 변경 시 사이트 배너를 통해 안내합니다.',
        ],
      },
      {
        heading: '8. 문의처',
        body: [
          '본 약관에 관한 문의는 Contact 폼 또는 전화(+82 10-2596-6265)로 하실 수 있습니다.',
        ],
      },
    ],
    lastUpdated: '최종 수정일: 2025-05-29',
  },
};

const updateMetaTags = (locale) => {
  const baseUrl = import.meta.env.VITE_SITE_URL || 'https://wecharging.com';
  const currentPath = '/terms-of-service';
  const currentUrl = locale === 'ko' ? `${baseUrl}/ko${currentPath}` : `${baseUrl}${currentPath}`;

  document.title = locale === 'en' ? 'Terms of Service | WeCharging' : '이용약관 | WeCharging';

  let metaDesc = document.querySelector('meta[name="description"]');
  if (!metaDesc) {
    metaDesc = document.createElement('meta');
    metaDesc.setAttribute('name', 'description');
    document.head.appendChild(metaDesc);
  }
  metaDesc.setAttribute('content', locale === 'en'
    ? 'The terms governing use of the WeCharging website, including intellectual property, disclaimers, and governing law.'
    : 'WeCharging 웹사이트 이용에 관한 약관입니다. 지식재산권, 면책 조항, 준거법을 포함합니다.');

  const ogTags = [
    { property: 'og:title', content: locale === 'en' ? 'Terms of Service | WeCharging' : '이용약관 | WeCharging' },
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

const TermsOfServicePage = ({ initialLocale = 'en' }) => {
  const [locale, setLocale] = useState(initialLocale);
  const [showLanguageBanner, setShowLanguageBanner] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = translations[locale];
  const navigate = useNavigate();
  const location = useLocation();

  // URL is the source of truth for locale.
  useEffect(() => {
    setLocale(initialLocale);
  }, [initialLocale]);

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
    applySeoExtras(locale, '/terms-of-service');
  }, [locale]);

  const toggleLocale = (newLocale) => {
    localStorage.setItem('locale', newLocale);
    setShowLanguageBanner(false);
    const basePath = location.pathname.replace(/^\/ko(?=\/|$)/, '') || '/';
    navigate(newLocale === 'ko' ? (basePath === '/' ? '/ko' : `/ko${basePath}`) : basePath);
  };

  const lineHeightClass = locale === 'ko' ? 'leading-relaxed' : 'leading-normal';

  return (
    <div className={`font-sans text-gray-800 bg-white ${lineHeightClass}`} style={{ fontFamily: locale === 'ko' ? '"Pretendard", "Noto Sans KR", sans-serif' : '"Inter", sans-serif' }}>
      {/* Skip to content link (in-page anchor) */}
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

      {/* Header (no currentPage — legal pages are not in the primary nav) */}
      <Header
        locale={locale}
        onToggleLocale={toggleLocale}
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
      />

      {/* Mobile Menu */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        locale={locale}
        onToggleLocale={toggleLocale}
      />

      <main id="main-content">
        {/* Compact hero */}
        <section className="py-12 md:py-16 bg-gray-50 border-b border-gray-100">
          <div className="container mx-auto px-6">
            <h1 className="text-3xl md:text-4xl font-bold" style={{ color: '#0B1220' }}>{t.hero.title}</h1>
            <p className="text-gray-500 mt-3">{t.hero.subtitle}</p>
          </div>
        </section>

        {/* Prose body */}
        <div className="max-w-3xl mx-auto px-6 py-12">
          {t.sections.map((s, i) => (
            <section key={i}>
              <h2 className="text-2xl font-bold mt-12 mb-4" style={{ color: '#0B1220' }}>{s.heading}</h2>
              {s.body && s.body.map((p, j) => (
                <p key={j} className="text-gray-700 mb-4">{p}</p>
              ))}
              {s.bullets && (
                <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
                  {s.bullets.map((b, k) => (<li key={k}>{b}</li>))}
                </ul>
              )}
              {s.note && <p className="text-gray-700 mb-4">{s.note}</p>}
            </section>
          ))}
          <p className="text-sm text-gray-400 mt-12 pt-8 border-t border-gray-100">{t.lastUpdated}</p>
        </div>
      </main>

      {/* Footer */}
      <Footer locale={locale} />
    </div>
  );
};

export default TermsOfServicePage;
