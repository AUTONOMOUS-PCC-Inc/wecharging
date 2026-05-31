import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { localizedHref } from './lib/localizedHref';

// Minimal locale-aware 404. Locale is inferred from the URL prefix so a
// mistyped /ko/... path still offers the Korean copy and a Korean home link.
const NotFoundPage = () => {
  const { pathname } = useLocation();
  const locale = pathname === '/ko' || pathname.startsWith('/ko/') ? 'ko' : 'en';

  const copy = {
    en: {
      title: 'Page not found',
      desc: 'The page you are looking for doesn’t exist or has moved.',
      home: 'Back to home',
    },
    ko: {
      title: '페이지를 찾을 수 없습니다',
      desc: '요청하신 페이지가 존재하지 않거나 이동되었습니다.',
      home: '홈으로 가기',
    },
  }[locale];

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center text-center px-6 bg-white"
      style={{ fontFamily: locale === 'ko' ? '"Pretendard", "Noto Sans KR", sans-serif' : '"Inter", sans-serif' }}
    >
      <p className="text-6xl font-extrabold mb-4" style={{ color: '#2F80ED' }}>404</p>
      <h1 className="text-2xl font-bold mb-3" style={{ color: '#0B1220' }}>{copy.title}</h1>
      <p className="text-gray-500 mb-8 max-w-md">{copy.desc}</p>
      <Link
        to={localizedHref('/', locale)}
        className="px-6 py-3 text-white rounded font-semibold"
        style={{ backgroundColor: '#2F80ED' }}
      >
        {copy.home}
      </Link>
    </div>
  );
};

export default NotFoundPage;
