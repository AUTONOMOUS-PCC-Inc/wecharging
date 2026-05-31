import React, { useState, useEffect } from 'react';
import {
  Building2, Phone, Clock,
  Inbox, PhoneCall, ClipboardCheck, FileText,
  CheckCircle2, ChevronDown
} from 'lucide-react';
import Header from './components/Header';
import MobileMenu from './components/MobileMenu';
import Footer from './components/Footer';
import LanguageBanner from './components/LanguageBanner';
import { localizedHref } from './lib/localizedHref';
import { applySeoExtras } from './lib/seo';
import { Link, useNavigate, useLocation } from 'react-router-dom';

// Map the form's option values to consistent English labels for the HubSpot
// message body, so the sales team always sees the same wording regardless of
// the visitor's UI language. (The dropdown display labels still follow locale.)
const FACILITY_LABELS_EN = {
  commercial: 'Commercial Parking',
  public: 'Public Institution',
  residential: 'Residential Complex',
  fleet: 'EV Fleet Operator',
  other: 'Other',
};

const PARKING_LABELS = {
  under50: 'Under 50',
  '50-200': '50–200',
  '200-500': '200–500',
  '500-1000': '500–1,000',
  over1000: 'Over 1,000',
};

const INQUIRY_LABELS_EN = {
  demo: 'Demo Request',
  quote: 'Quote Request',
  pilot: 'Pilot Partnership',
  general: 'General Inquiry',
};

const translations = {
  en: {
    hero: {
      eyebrow: 'Get in Touch',
      headline: 'Let\'s talk about your facility.',
      subHeadline: 'Tell us about your parking facility, and we\'ll get back to you within 1–2 business days.',
    },
    form: {
      labels: {
        companyName: 'Company name *',
        contactName: 'Contact name *',
        businessEmail: 'Business email *',
        phone: 'Phone',
        facilityType: 'Facility type',
        parkingSpaces: 'Number of parking spaces',
        inquiryType: 'Inquiry type',
        message: 'Message *',
      },
      options: {
        facility: {
          placeholder: 'Select facility type',
          commercial: 'Commercial Parking',
          public: 'Public Institution',
          residential: 'Residential Complex',
          fleet: 'EV Fleet Operator',
          other: 'Other',
        },
        spaces: {
          placeholder: 'Select number of spaces',
          under50: 'Under 50',
          s50_200: '50-200',
          s200_500: '200-500',
          s500_1000: '500-1000',
          over1000: 'Over 1000',
        },
        inquiry: {
          placeholder: 'Select inquiry type',
          demo: 'Demo request',
          quote: 'Quote request',
          pilot: 'Pilot partnership',
          general: 'General inquiry',
        },
      },
      submit: 'Submit Inquiry',
      submitting: 'Submitting...',
      errorMessage: 'There was an issue submitting your inquiry. Please try again or contact us by phone.',
      privacyNote: { pre: 'By submitting, you agree to our ', link: 'Privacy Policy', post: '' },
      thankYou: {
        title: 'Thank you for reaching out.',
        message: 'We\'ve received your inquiry and will respond within 1–2 business days. In the meantime, feel free to explore more about WeCharging.',
        sendAnother: 'Send another inquiry',
        exploreProduct: 'Explore the product',
      },
    },
    contactInfo: {
      office: {
        label: 'Office',
        value: 'Autonomous PCC\n3F, Room 304-11, 63 Buldang 36-gil, Seobuk-gu, Cheonan-si,\nChungcheongnam-do, Republic of Korea',
      },
      phone: {
        label: 'Phone',
        value: '+82 10-2596-6265',
      },
      responseTime: {
        label: 'Response time',
        value: 'Within 1–2 business days',
      },
      pilotNote: 'For pilot partnerships, please mention \'Pilot\' in the inquiry type.',
    },
    nextSteps: {
      title: 'What Happens Next',
      step1: {
        title: 'Inquiry Review',
        description: 'We review your inquiry within 1–2 business days.',
      },
      step2: {
        title: 'Initial Consultation',
        description: '30-min call to understand your facility and needs.',
      },
      step3: {
        title: 'Site Assessment',
        description: 'Optional on-site survey for accurate proposal.',
      },
      step4: {
        title: 'Custom Proposal',
        description: 'We deliver a tailored proposal with timeline and pricing.',
      },
    },
    faq: {
      title: 'Frequently Asked Questions',
      q1: 'How long does installation typically take?',
      a1: 'Typical installation timeline is 4–8 weeks from initial inquiry to live operation, depending on site conditions.',
      q2: 'What types of facilities are suitable for WeCharging?',
      a2: 'Commercial parking garages, public institution lots, residential complexes, and fleet depots are all candidates. The key requirements are sufficient ceiling height, structural load capacity, and dedicated power supply.',
      q3: 'How is pricing structured?',
      a3: 'Pricing is customized per site based on parking size and rail layout. Our model combines installation cost, monthly SaaS subscription for operations management, and per-kWh charging margin.',
      q4: 'Can we pilot WeCharging before full deployment?',
      a4: 'Yes. We actively welcome pilot deployment partnerships, especially with public institutions and large facilities. Select \'Pilot partnership\' as inquiry type.',
      q5: 'Is the system certified?',
      a5: 'Safety certifications (KC, EMC) are in preparation, and we are pursuing regulatory sandbox approval. We are committed to meeting all applicable safety standards before commercial deployment.',
      q6: 'Can I integrate WeCharging with my existing parking management system?',
      a6: 'Yes. Our management console provides API integration for facility management systems. Detailed integration scope is discussed during consultation.',
    },
  },
  ko: {
    hero: {
      eyebrow: '문의하기',
      headline: '귀사 시설에 대해 이야기해 봅시다.',
      subHeadline: '주차 시설에 대해 알려주시면 1–2영업일 이내에 회신드립니다.',
    },
    form: {
      labels: {
        companyName: '회사명 *',
        contactName: '담당자명 *',
        businessEmail: '업무 이메일 *',
        phone: '연락처',
        facilityType: '시설 유형',
        parkingSpaces: '주차면 수',
        inquiryType: '문의 유형',
        message: '문의 내용 *',
      },
      options: {
        facility: {
          placeholder: '시설 유형 선택',
          commercial: '상업용 주차장',
          public: '공공기관',
          residential: '주거 단지',
          fleet: '전기차 플릿 운영사',
          other: '기타',
        },
        spaces: {
          placeholder: '주차면 수 선택',
          under50: '50면 미만',
          s50_200: '50–200면',
          s200_500: '200–500면',
          s500_1000: '500–1,000면',
          over1000: '1,000면 이상',
        },
        inquiry: {
          placeholder: '문의 유형 선택',
          demo: '시연 신청',
          quote: '견적 문의',
          pilot: '파일럿 도입 협의',
          general: '일반 문의',
        },
      },
      submit: '문의 보내기',
      submitting: '전송 중...',
      errorMessage: '문의 전송 중 문제가 발생했습니다. 다시 시도하시거나 전화로 연락해 주세요.',
      privacyNote: { pre: '제출 시 ', link: '개인정보 처리방침', post: '에 동의하는 것으로 간주됩니다.' },
      thankYou: {
        title: '문의 감사합니다.',
        message: '문의가 정상 접수되었습니다. 1–2영업일 이내에 회신드리겠습니다. 그동안 WeCharging에 대해 더 알아보세요.',
        sendAnother: '추가 문의하기',
        exploreProduct: '제품 보러 가기',
      },
    },
    contactInfo: {
      office: {
        label: '본사',
        value: '오토노머스피씨씨\n충청남도 천안시 서북구 불당36길 63, 3층 304-11호',
      },
      phone: {
        label: '연락처',
        value: '+82 10-2596-6265',
      },
      responseTime: {
        label: '응답 시간',
        value: '1–2영업일 이내',
      },
      pilotNote: '파일럿 도입 협의는 문의 유형에서 \'파일럿 도입 협의\'를 선택해 주세요.',
    },
    nextSteps: {
      title: '문의 후 진행 단계',
      step1: {
        title: '문의 검토',
        description: '1–2영업일 이내 문의 내용을 검토합니다.',
      },
      step2: {
        title: '초기 상담',
        description: '30분 통화로 시설 환경과 요구사항을 파악합니다.',
      },
      step3: {
        title: '현장 실사',
        description: '정확한 제안을 위한 현장 실사 (선택).',
      },
      step4: {
        title: '맞춤 제안',
        description: '일정과 비용을 포함한 맞춤 제안을 전달합니다.',
      },
    },
    faq: {
      title: '자주 묻는 질문',
      q1: '설치에는 보통 얼마나 걸리나요?',
      a1: '초기 문의부터 운영 개시까지 일반적으로 4–8주 소요됩니다 (현장 조건에 따라 변동).',
      q2: '어떤 시설에 WeCharging이 적합한가요?',
      a2: '상업용 주차장, 공공기관 주차장, 주거 단지, 플릿 데포 모두 적용 가능합니다. 충분한 천장 높이, 구조 하중 지탱력, 전용 전력 공급이 핵심 요건입니다.',
      q3: '비용은 어떻게 책정되나요?',
      a3: '주차 규모와 레일 구성에 따라 사이트별 맞춤 견적입니다. 설치비, 월 SaaS 구독료(운영 관리), kWh당 충전 단가 마진으로 구성됩니다.',
      q4: '전면 도입 전에 파일럿으로 먼저 검증할 수 있나요?',
      a4: '네, 가능합니다. 공공기관·대형 시설과의 파일럿 도입 협력을 적극 환영합니다. 문의 유형에서 \'파일럿 도입 협의\'를 선택해 주세요.',
      q5: '시스템 인증은 받으셨나요?',
      a5: '안전 인증(KC, EMC)을 준비 중이며, 규제 샌드박스 승인을 추진하고 있습니다. 상용 배치 전 모든 안전 기준을 충족하는 것이 우리의 약속입니다.',
      q6: '기존 주차 관리 시스템과 연동 가능한가요?',
      a6: '네. 시설 관리 시스템과 API 연동을 제공합니다. 자세한 연동 범위는 상담 시 논의됩니다.',
    },
  },
};

const updateMetaTags = (locale) => {
  const baseUrl = import.meta.env.VITE_SITE_URL || 'https://wecharging.com';
  const currentPath = '/contact';
  const currentUrl = locale === 'ko' ? `${baseUrl}/ko${currentPath}` : `${baseUrl}${currentPath}`;

  document.title = locale === 'en'
    ? 'Contact | WeCharging'
    : '문의하기 | WeCharging';

  let metaDesc = document.querySelector('meta[name="description"]');
  if (!metaDesc) {
    metaDesc = document.createElement('meta');
    metaDesc.setAttribute('name', 'description');
    document.head.appendChild(metaDesc);
  }
  metaDesc.setAttribute('content', locale === 'en'
    ? 'Contact WeCharging for B2B EV charging solutions. Request a demo or get a quote for your parking facility.'
    : 'B2B 전기차 충전 솔루션 WeCharging에 문의하세요. 주차 시설을 위한 시연 신청 및 견적 문의가 가능합니다.');

  const ogTags = [
    { property: 'og:title', content: locale === 'en' ? 'Contact | WeCharging' : '문의하기 | WeCharging' },
    { property: 'og:description', content: locale === 'en' ? 'Let\'s talk about your facility.' : '귀사 시설에 대해 이야기해 봅시다.' },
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

const ContactPage = ({ initialLocale = 'en' }) => {
  const [locale, setLocale] = useState(initialLocale);
  const [showLanguageBanner, setShowLanguageBanner] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [expandedFaq, setExpandedFaq] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const initialFormData = {
    companyName: '',
    contactName: '',
    email: '',
    phone: '',
    facilityType: '',
    parkingSpaces: '',
    inquiryType: '',
    message: '',
  };
  const [formData, setFormData] = useState(initialFormData);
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
    applySeoExtras(locale, '/contact');
  }, [locale]);

  const toggleLocale = (newLocale) => {
    localStorage.setItem('locale', newLocale);
    setShowLanguageBanner(false);
    // Navigate to the same page in the other locale (SPA, updates the URL).
    const basePath = location.pathname.replace(/^\/ko(?=\/|$)/, '') || '/';
    navigate(newLocale === 'ko' ? (basePath === '/' ? '/ko' : `/ko${basePath}`) : basePath);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    const portalId = import.meta.env.VITE_HUBSPOT_PORTAL_ID;
    const formGuid = import.meta.env.VITE_HUBSPOT_FORM_GUID;

    // The optional selects don't map cleanly to default HubSpot contact
    // properties, so fold them into the message body.
    const facilityLabel = FACILITY_LABELS_EN[formData.facilityType] || formData.facilityType;
    const parkingLabel = PARKING_LABELS[formData.parkingSpaces] || formData.parkingSpaces;
    const inquiryLabel = INQUIRY_LABELS_EN[formData.inquiryType] || formData.inquiryType;

    const extraInfo = [
      formData.facilityType && `Facility type: ${facilityLabel}`,
      formData.parkingSpaces && `Parking spaces: ${parkingLabel}`,
      formData.inquiryType && `Inquiry type: ${inquiryLabel}`,
    ].filter(Boolean).join('\n');

    const fullMessage = extraInfo
      ? `${formData.message}\n\n---\n${extraInfo}`
      : formData.message;

    const payload = {
      fields: [
        { objectTypeId: '0-2', name: 'name', value: formData.companyName },     // Company.name
        { objectTypeId: '0-1', name: 'lastname', value: formData.contactName }, // Contact.lastname
        { objectTypeId: '0-1', name: 'email', value: formData.email },          // Contact.email
        { objectTypeId: '0-1', name: 'phone', value: formData.phone || '' },    // Contact.phone
        { objectTypeId: '0-1', name: 'message', value: fullMessage },           // Contact.message
      ].filter((f) => f.value !== ''),
      context: {
        pageUri: window.location.href,
        pageName: document.title,
      },
    };

    try {
      const response = await fetch(
        `https://api.hsforms.com/submissions/v3/integration/submit/${portalId}/${formGuid}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        }
      );

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `Submission failed (${response.status})`);
      }

      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      console.error('Form submission error:', err);
      setError(t.form.errorMessage);
    } finally {
      setSubmitting(false);
    }
  };

  const lineHeightClass = locale === 'ko' ? 'leading-relaxed' : 'leading-normal';

  const faqItems = [
    { q: t.faq.q1, a: t.faq.a1 },
    { q: t.faq.q2, a: t.faq.a2 },
    { q: t.faq.q3, a: t.faq.a3 },
    { q: t.faq.q4, a: t.faq.a4 },
    { q: t.faq.q5, a: t.faq.a5 },
    { q: t.faq.q6, a: t.faq.a6 },
  ];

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
        currentPage="contact"
        onToggleLocale={toggleLocale}
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
      />

      {/* Mobile Menu */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        locale={locale}
        currentPage="contact"
        onToggleLocale={toggleLocale}
      />

      <main id="main-content">
        {/* Hero Section */}
        <section className="py-12 md:py-16 bg-gray-50 border-b border-gray-100">
          <div className="container mx-auto px-6 text-center">
            <p className="text-sm font-semibold mb-4" style={{ color: '#2F80ED' }}>{t.hero.eyebrow}</p>
            <h1 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: '#0B1220' }}>{t.hero.headline}</h1>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">{t.hero.subHeadline}</p>
          </div>
        </section>

        {/* Form + Contact Info Section */}
        <section className="py-16 md:py-24 bg-white">
          <div className="container mx-auto px-6">
            <div className="flex flex-col lg:flex-row gap-16">
              {/* Left Column: Form */}
              <div className="lg:w-2/3">
                {submitted ? (
                  <div className="bg-blue-50 rounded-2xl p-12 text-center flex flex-col items-center">
                    <CheckCircle2 size={64} className="mb-6" style={{ color: '#2F80ED' }} />
                    <h2 className="text-2xl font-bold mb-4" style={{ color: '#0B1220' }}>{t.form.thankYou.title}</h2>
                    <p className="text-gray-600 mb-8 max-w-md">{t.form.thankYou.message}</p>
                    <div className="flex flex-col sm:flex-row gap-4">
                      <button
                        onClick={() => { setSubmitted(false); setFormData(initialFormData); setError(null); }}
                        className="px-6 py-3 text-white rounded font-semibold"
                        style={{ backgroundColor: '#2F80ED' }}
                      >
                        {t.form.thankYou.sendAnother}
                      </button>
                      <Link
                        to={localizedHref('/product', locale)}
                        className="px-6 py-3 text-gray-700 border border-gray-300 rounded font-semibold hover:bg-white transition"
                      >
                        {t.form.thankYou.exploreProduct}
                      </Link>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-gray-700">{t.form.labels.companyName}</label>
                        <input required type="text" name="companyName" value={formData.companyName} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-gray-700">{t.form.labels.contactName}</label>
                        <input required type="text" name="contactName" value={formData.contactName} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition" />
                      </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-gray-700">{t.form.labels.businessEmail}</label>
                        <input required type="email" name="email" value={formData.email} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-gray-700">{t.form.labels.phone}</label>
                        <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition" />
                      </div>
                    </div>
                    <div className="grid md:grid-cols-3 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-gray-700">{t.form.labels.facilityType}</label>
                        <select name="facilityType" value={formData.facilityType} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition bg-white">
                          <option value="">{t.form.options.facility.placeholder}</option>
                          <option value="commercial">{t.form.options.facility.commercial}</option>
                          <option value="public">{t.form.options.facility.public}</option>
                          <option value="residential">{t.form.options.facility.residential}</option>
                          <option value="fleet">{t.form.options.facility.fleet}</option>
                          <option value="other">{t.form.options.facility.other}</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-gray-700">{t.form.labels.parkingSpaces}</label>
                        <select name="parkingSpaces" value={formData.parkingSpaces} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition bg-white">
                          <option value="">{t.form.options.spaces.placeholder}</option>
                          <option value="under50">{t.form.options.spaces.under50}</option>
                          <option value="50-200">{t.form.options.spaces.s50_200}</option>
                          <option value="200-500">{t.form.options.spaces.s200_500}</option>
                          <option value="500-1000">{t.form.options.spaces.s500_1000}</option>
                          <option value="over1000">{t.form.options.spaces.over1000}</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-gray-700">{t.form.labels.inquiryType}</label>
                        <select name="inquiryType" value={formData.inquiryType} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition bg-white">
                          <option value="">{t.form.options.inquiry.placeholder}</option>
                          <option value="demo">{t.form.options.inquiry.demo}</option>
                          <option value="quote">{t.form.options.inquiry.quote}</option>
                          <option value="pilot">{t.form.options.inquiry.pilot}</option>
                          <option value="general">{t.form.options.inquiry.general}</option>
                        </select>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-gray-700">{t.form.labels.message}</label>
                      <textarea required rows={5} name="message" value={formData.message} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition"></textarea>
                    </div>
                    <div className="pt-4">
                      {error && (
                        <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg p-4 mb-4">
                          {error}
                        </div>
                      )}
                      <p className="text-xs text-gray-400 mb-4">{t.form.privacyNote.pre}<Link to={localizedHref('/privacy-policy', locale)} className="underline" style={{ color: '#2F80ED' }}>{t.form.privacyNote.link}</Link>{t.form.privacyNote.post}</p>
                      <button type="submit" disabled={submitting} className="w-full md:w-auto px-12 py-4 text-white rounded-lg font-bold text-lg shadow-lg hover:shadow-xl transition disabled:opacity-60 disabled:cursor-not-allowed" style={{ backgroundColor: '#2F80ED' }}>
                        {submitting ? t.form.submitting : t.form.submit}
                      </button>
                    </div>
                  </form>
                )}
              </div>

              {/* Right Column: Contact Info */}
              <div className="lg:w-1/3">
                <div className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm space-y-8">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0" style={{ color: '#2F80ED' }}><Building2 size={24} /></div>
                    <div>
                      <h4 className="font-bold mb-2" style={{ color: '#0B1220' }}>{t.contactInfo.office.label}</h4>
                      <p className="text-sm text-gray-500 whitespace-pre-line">{t.contactInfo.office.value}</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0" style={{ color: '#2F80ED' }}><Phone size={24} /></div>
                    <div>
                      <h4 className="font-bold mb-2" style={{ color: '#0B1220' }}>{t.contactInfo.phone.label}</h4>
                      <p className="text-sm text-gray-500">{t.contactInfo.phone.value}</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0" style={{ color: '#2F80ED' }}><Clock size={24} /></div>
                    <div>
                      <h4 className="font-bold mb-2" style={{ color: '#0B1220' }}>{t.contactInfo.responseTime.label}</h4>
                      <p className="text-sm text-gray-500">{t.contactInfo.responseTime.value}</p>
                    </div>
                  </div>
                  <div className="pt-6 border-t border-gray-50">
                    <p className="text-xs text-gray-400 italic leading-relaxed">
                      {t.contactInfo.pilotNote}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* What Happens Next Section */}
        <section className="py-16 md:py-24 bg-gray-50">
          <div className="container mx-auto px-6">
            <h2 className="text-3xl font-bold mb-16 text-center" style={{ color: '#0B1220' }}>{t.nextSteps.title}</h2>
            <div className="grid md:grid-cols-4 gap-8">
              {[
                { data: t.nextSteps.step1, icon: <Inbox size={32} /> },
                { data: t.nextSteps.step2, icon: <PhoneCall size={32} /> },
                { data: t.nextSteps.step3, icon: <ClipboardCheck size={32} /> },
                { data: t.nextSteps.step4, icon: <FileText size={32} /> }
              ].map((step, idx) => (
                <div key={idx} className="relative p-8 rounded-xl bg-white shadow-sm border border-gray-100 hover:shadow-md transition">
                  <div className="absolute -top-4 -left-4 text-6xl font-black opacity-5 select-none" style={{ color: '#0B1220' }}>0{idx + 1}</div>
                  <div className="mb-6 relative z-10" style={{ color: '#2F80ED' }}>{step.icon}</div>
                  <h3 className="text-xl font-bold mb-3 relative z-10" style={{ color: '#0B1220' }}>{step.data.title}</h3>
                  <p className="text-sm text-gray-500 relative z-10">{step.data.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 md:py-24 bg-white">
          <div className="container mx-auto px-6 max-w-3xl">
            <h2 className="text-3xl font-bold mb-12 text-center" style={{ color: '#0B1220' }}>{t.faq.title}</h2>
            <div className="space-y-4">
              {faqItems.map((item, idx) => (
                <div key={idx} className="border border-gray-100 rounded-xl overflow-hidden">
                  <button
                    onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
                    className="w-full px-6 py-5 flex justify-between items-center text-left hover:bg-gray-50 transition"
                  >
                    <span className="font-bold pr-8" style={{ color: '#0B1220' }}>{item.q}</span>
                    <ChevronDown
                      size={20}
                      className={`text-gray-400 transition-transform duration-300 ${expandedFaq === idx ? 'rotate-180' : ''}`}
                    />
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ${expandedFaq === idx ? 'max-h-96 border-t border-gray-50' : 'max-h-0'}`}
                  >
                    <div className="px-6 py-5 text-gray-600 text-sm leading-relaxed">
                      {item.a}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer locale={locale} />
    </div>
  );
};

export default ContactPage;
