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
      title: 'Privacy Policy',
      subtitle: 'How Autonomous PCC handles your personal information.',
    },
    sections: [
      {
        heading: '1. Overview',
        body: [
          'Autonomous PCC ("the Company") operates this website for WeCharging. This Privacy Policy explains how we collect, use, retain, and dispose of the personal information you provide through this site.',
          'We handle personal information in compliance with the Republic of Korea Personal Information Protection Act (PIPA).',
        ],
      },
      {
        heading: '2. Information We Collect',
        body: ['When you submit the contact form, we collect the following information:'],
        bullets: [
          'Required — company name, contact name, business email, and message',
          'Optional — phone number, facility type, number of parking spaces, and inquiry type',
          'Automatically collected — IP address, browser type, access time, and page-visit history, used for service analytics and security',
        ],
      },
      {
        heading: '3. Purpose of Use',
        body: ['We use the collected information for the following purposes:'],
        bullets: [
          'Responding to demo and sales inquiries and related business communication',
          'Improving our services and analyzing user experience',
          'Fulfilling obligations required by applicable law',
        ],
      },
      {
        heading: '4. Retention Period',
        body: [
          'We retain inquiry-related personal information for three (3) years after the inquiry is concluded, after which it is destroyed.',
          'If you request deletion, we process it without delay, except where retention is required by law.',
        ],
      },
      {
        heading: '5. Third-party Sharing',
        body: [
          'We do not currently provide your personal information to any third party.',
          'If this changes in the future, we will obtain your prior consent before doing so.',
        ],
      },
      {
        heading: '6. Your Rights as a Data Subject',
        body: ['Under PIPA, you may exercise the following rights regarding your personal information:'],
        bullets: [
          'Right to access your personal information',
          'Right to request correction or deletion',
          'Right to request suspension of processing',
        ],
        note: 'To exercise these rights, contact us through the contact form or at +82 10-2596-6265.',
      },
      {
        heading: '7. Security Measures',
        body: ['We take the following measures to keep your personal information safe:'],
        bullets: [
          'Technical — encrypted transmission over HTTPS and access-permission management',
          'Administrative — minimizing the number of staff who handle personal information and providing regular training',
        ],
      },
      {
        heading: '8. Cookies and Local Storage',
        body: [
          "This site uses your browser's localStorage to persist your language preference.",
          'We do not use tracking or advertising cookies.',
          'You can disable localStorage in your browser settings.',
        ],
      },
      {
        heading: '9. Privacy Officer',
        body: ['As required by PIPA, the Company designates the following Privacy Officer:'],
        bullets: [
          'Officer — Chief Executive Officer, Autonomous PCC',
          'Phone — +82 10-2596-6265',
          'Address — 3F, Room 304-11, 63 Buldang 36-gil, Seobuk-gu, Cheonan-si, Chungcheongnam-do, Republic of Korea',
        ],
      },
      {
        heading: '10. Changes to This Policy',
        body: [
          'We will announce any changes to this policy through this page.',
          'For material changes, we will provide additional notice via a banner on the site.',
        ],
      },
      {
        heading: '11. Contact',
        body: [
          'For privacy-related inquiries, we recommend using the contact form. You can also reach us by phone at +82 10-2596-6265.',
        ],
      },
    ],
    lastUpdated: 'Last updated: 2025-05-29',
  },
  ko: {
    hero: {
      title: '개인정보 처리방침',
      subtitle: '오토노머스피씨씨의 개인정보 처리 방침입니다.',
    },
    sections: [
      {
        heading: '1. 개인정보 처리방침 개요',
        body: [
          '오토노머스피씨씨(이하 \'회사\')는 위차징 서비스를 위해 본 웹사이트를 운영합니다. 본 방침은 이용자가 본 사이트를 통해 제공한 개인정보의 수집·이용·보관·파기에 관한 사항을 설명합니다.',
          '회사는 대한민국 개인정보 보호법(PIPA)을 준수하여 개인정보를 처리합니다.',
        ],
      },
      {
        heading: '2. 수집하는 개인정보 항목',
        body: ['도입 상담 폼 제출 시 다음 정보를 수집합니다:'],
        bullets: [
          '필수 — 회사명, 담당자명, 업무 이메일, 문의 내용',
          '선택 — 연락처, 시설 유형, 주차면 수, 문의 유형',
          '자동 수집 — IP 주소, 브라우저 종류, 접속 시간, 페이지 방문 기록 (서비스 분석 및 보안 목적)',
        ],
      },
      {
        heading: '3. 수집·이용 목적',
        body: ['회사는 수집한 개인정보를 다음 목적으로 이용합니다:'],
        bullets: [
          '도입 상담 응대 및 영업 커뮤니케이션',
          '서비스 개선 및 사용자 경험 분석',
          '관련 법령상 의무 이행',
        ],
      },
      {
        heading: '4. 보유 기간',
        body: [
          '회사는 도입 상담 종료 후 개인정보를 3년간 보관한 뒤 파기합니다.',
          '이용자가 삭제를 요청하는 경우 지체 없이 처리하며, 다만 법령상 보관 의무가 있는 경우는 예외로 합니다.',
        ],
      },
      {
        heading: '5. 제3자 제공',
        body: [
          '회사는 현재 이용자의 개인정보를 제3자에게 제공하지 않습니다.',
          '향후 제공이 필요한 경우 이용자의 사전 동의 절차를 거칩니다.',
        ],
      },
      {
        heading: '6. 정보주체의 권리',
        body: ['이용자는 개인정보 보호법에 따라 다음 권리를 행사할 수 있습니다:'],
        bullets: [
          '열람 요청권',
          '정정·삭제 요청권',
          '처리 정지 요청권',
        ],
        note: '권리 행사는 Contact 폼을 통한 요청 또는 전화(+82 10-2596-6265)로 하실 수 있습니다.',
      },
      {
        heading: '7. 안전성 확보 조치',
        body: ['회사는 개인정보를 안전하게 관리하기 위해 다음 조치를 시행합니다:'],
        bullets: [
          '기술적 조치 — HTTPS 암호화 전송 및 접근 권한 관리',
          '관리적 조치 — 개인정보 취급 직원 최소화 및 정기 교육',
        ],
      },
      {
        heading: '8. 쿠키 및 로컬 스토리지',
        body: [
          '본 사이트는 언어 설정을 유지하기 위해 브라우저 localStorage를 사용합니다.',
          '추적 쿠키 및 광고 쿠키는 사용하지 않습니다.',
          '이용자는 브라우저 설정에서 localStorage를 비활성화할 수 있습니다.',
        ],
      },
      {
        heading: '9. 개인정보 보호책임자',
        body: ['회사는 개인정보 보호법에 따라 다음과 같이 개인정보 보호책임자를 지정합니다:'],
        bullets: [
          '책임자 — 오토노머스피씨씨 대표(CEO)',
          '연락처 — +82 10-2596-6265',
          '주소 — 충청남도 천안시 서북구 불당36길 63, 3층 304-11호',
        ],
      },
      {
        heading: '10. 방침 변경',
        body: [
          '본 방침이 변경되는 경우 본 페이지를 통해 공지합니다.',
          '중대한 변경 사항은 사이트 배너를 통해 추가로 안내합니다.',
        ],
      },
      {
        heading: '11. 문의처',
        body: [
          '개인정보 관련 문의는 Contact 폼을 이용해 주시기 바라며, 전화(+82 10-2596-6265)로도 문의하실 수 있습니다.',
        ],
      },
    ],
    lastUpdated: '최종 수정일: 2025-05-29',
  },
};

const updateMetaTags = (locale) => {
  const baseUrl = import.meta.env.VITE_SITE_URL || 'https://wecharging.com';
  const currentPath = '/privacy-policy';
  const currentUrl = locale === 'ko' ? `${baseUrl}/ko${currentPath}` : `${baseUrl}${currentPath}`;

  document.title = locale === 'en' ? 'Privacy Policy | WeCharging' : '개인정보 처리방침 | WeCharging';

  let metaDesc = document.querySelector('meta[name="description"]');
  if (!metaDesc) {
    metaDesc = document.createElement('meta');
    metaDesc.setAttribute('name', 'description');
    document.head.appendChild(metaDesc);
  }
  metaDesc.setAttribute('content', locale === 'en'
    ? "How Autonomous PCC collects, uses, and protects your personal information, in compliance with Korea's Personal Information Protection Act (PIPA)."
    : '오토노머스피씨씨의 개인정보 수집·이용·보호 방침입니다. 대한민국 개인정보 보호법(PIPA)을 준수합니다.');

  const ogTags = [
    { property: 'og:title', content: locale === 'en' ? 'Privacy Policy | WeCharging' : '개인정보 처리방침 | WeCharging' },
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

const PrivacyPolicyPage = ({ initialLocale = 'en' }) => {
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
    applySeoExtras(locale, '/privacy-policy');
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

export default PrivacyPolicyPage;
