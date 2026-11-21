import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';

/* Exact Safeer Diagonal Arrow SVG */
export const SafeerDiagonalArrow: React.FC = () => (
  <svg width="100%" height="100%" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M3.375 14.625L14.625 3.375M14.625 11.8125V3.375H6.1875"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/* Enlarged Safeer Top Center Sculpted SVG Notch for Prominent IFG Branding */
export const SafeerLogoNotchSvg: React.FC = () => (
  <svg width="410" height="68" viewBox="0 0 410 68" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M0 0 Q26 0 36 18 L58 58 Q66 68 80 68 H330 Q344 68 352 58 L374 18 Q384 0 410 0 Z"
      fill="currentColor"
    />
  </svg>
);

/* Navigation Copy for 3 Languages */
const navTranslations = {
  vi: {
    home: 'Trang chủ',
    about: 'Về IFG',
    services: 'Dịch vụ',
    markets: 'Thị trường',
    news: 'Tin tức',
    bookNow: 'Nhận báo giá',
    serviceItems: [
      { label: '01. Fulfillment Kho Bản Địa', href: '/dich-vu/fulfillment' },
      { label: '02. Vận Chuyển Xuyên Biên Giới', href: '/dich-vu/van-chuyen' },
      { label: '03. Cung Ứng Nguyên Liệu Ecom', href: '/dich-vu/nguyen-lieu-ecom' },
    ],
  },
  en: {
    home: 'Home',
    about: 'About IFG',
    services: 'Services',
    markets: 'Markets',
    news: 'News',
    bookNow: 'Get a Quote',
    serviceItems: [
      { label: '01. Local Smart Fulfillment', href: '/dich-vu/fulfillment' },
      { label: '02. Cross-Border Shipping', href: '/dich-vu/van-chuyen' },
      { label: '03. E-Com Materials & Sourcing', href: '/dich-vu/nguyen-lieu-ecom' },
    ],
  },
  zh: {
    home: '首页',
    about: '关于我们',
    services: '核心业务',
    markets: '国际网络',
    news: '最新资讯',
    bookNow: '获取报价',
    serviceItems: [
      { label: '01. 本地智慧海外仓', href: '/dich-vu/fulfillment' },
      { label: '02. 跨境头程专线', href: '/dich-vu/van-chuyen' },
      { label: '03. 电商包材与源头直供', href: '/dich-vu/nguyen-lieu-ecom' },
    ],
  },
};

export const SafeerNavbar: React.FC = () => {
  const { lang, setLang, languages } = useLanguage();
  const location = useLocation();
  const pathname = location.pathname;

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropOpen, setServicesDropOpen] = useState(false);
  const dropdownTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesDropOpen(false);
  }, [pathname]);

  const nav = navTranslations[lang] || navTranslations.vi;
  const isHome = pathname === '/';
  const isAbout = pathname === '/about-us';
  const isNews = pathname === '/tin-tuc';

  const handleServicesMouseEnter = () => {
    if (dropdownTimerRef.current) clearTimeout(dropdownTimerRef.current);
    setServicesDropOpen(true);
  };

  const handleServicesMouseLeave = () => {
    dropdownTimerRef.current = setTimeout(() => {
      setServicesDropOpen(false);
    }, 150);
  };

  return (
    <div role="banner" className="navbar w-nav">
      <div className="padding-global">
        <div className="container-large w-container">
          <div className="navbar_wrapper">
            {/* Mobile Center Notch Logo */}
            <Link to="/" className="logo_wrapper is-mobile" aria-label="IFG Fulfillment Global">
              <div className="logo-bg-wrapper">
                <div className="logo-bg w-embed">
                  <SafeerLogoNotchSvg />
                </div>
              </div>
              <div className="logo-image-wrapper">
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <img
                    src="/assets/01-logo-va-doi-tac/main-logo.svg"
                    alt="IFG Global"
                    style={{ height: '44px', width: 'auto' }}
                  />
                  <span
                    style={{
                      fontWeight: 900,
                      fontSize: '21px',
                      letterSpacing: '-0.025em',
                      color: '#0A1633',
                    }}
                  >
                    IFG GLOBAL
                  </span>
                </div>
              </div>
            </Link>

            {/* Desktop Navigation Menu & Mobile Drawer */}
            <nav
              role="navigation"
              className="navigation w-nav-menu"
              style={mobileMenuOpen ? { display: 'block' } : undefined}
            >
              <div className="navigation-link_wrap">
                {/* Left 3 Nav Items */}
                <div className="navigation-link-group">
                  {/* Button 1: Trang chủ */}
                  <div className="navigation-link_wrapper">
                    <Link
                      to="/"
                      aria-current={isHome ? 'page' : undefined}
                      className={`navigation-link w-inline-block ${isHome ? 'w--current' : ''}`}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <div className="navigation-link_text">{nav.home}</div>
                      <div className="navigation-link_line" />
                    </Link>
                  </div>

                  {/* Button 2: Về IFG */}
                  <div className="navigation-link_wrapper">
                    <Link
                      to="/about-us"
                      aria-current={isAbout ? 'page' : undefined}
                      className={`navigation-link w-inline-block ${isAbout ? 'w--current' : ''}`}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <div className="navigation-link_text">{nav.about}</div>
                      <div className="navigation-link_line" />
                    </Link>
                  </div>

                  {/* Button 3: Dịch vụ + Clean Dropdown */}
                  <div
                    className="navigation-link_wrapper"
                    style={{ position: 'relative' }}
                    onMouseEnter={handleServicesMouseEnter}
                    onMouseLeave={handleServicesMouseLeave}
                  >
                    {isHome ? (
                      <a
                        href="#our-services"
                        onClick={() => setServicesDropOpen(!servicesDropOpen)}
                        className="navigation-link w-inline-block"
                      >
                        <div className="navigation-link_text" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <span>{nav.services}</span>
                          <span style={{ fontSize: '10px', opacity: 0.8 }}>▾</span>
                        </div>
                        <div className="navigation-link_line" />
                      </a>
                    ) : (
                      <Link
                        to="/#our-services"
                        onClick={() => setServicesDropOpen(!servicesDropOpen)}
                        className="navigation-link w-inline-block"
                      >
                        <div className="navigation-link_text" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <span>{nav.services}</span>
                          <span style={{ fontSize: '10px', opacity: 0.8 }}>▾</span>
                        </div>
                        <div className="navigation-link_line" />
                      </Link>
                    )}

                    {servicesDropOpen && (
                      <div
                        style={{
                          position: 'absolute',
                          top: '100%',
                          left: 0,
                          paddingTop: '10px',
                          zIndex: 1000,
                          minWidth: '250px',
                        }}
                      >
                        <div
                          style={{
                            backgroundColor: '#0f0a01',
                            borderRadius: '12px',
                            padding: '8px',
                            boxShadow: '0 12px 30px rgba(0,0,0,0.3)',
                            border: '1px solid rgba(255,255,255,0.12)',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '4px',
                          }}
                        >
                          {nav.serviceItems.map((s) => (
                            <Link
                              key={s.href}
                              to={s.href}
                              onClick={() => {
                                setServicesDropOpen(false);
                                setMobileMenuOpen(false);
                              }}
                              style={{
                                color: '#fff',
                                padding: '10px 12px',
                                borderRadius: '8px',
                                fontSize: '14px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                transition: 'background-color 0.2s ease',
                              }}
                              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)')}
                              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                            >
                              <span>{s.label}</span>
                              <span style={{ opacity: 0.7 }}>↗</span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Center Sculpted SVG Notch with Enlarged IFG Logo & Name */}
                <Link to="/" className="logo_wrapper" aria-label="IFG Fulfillment Global">
                  <div className="logo-bg-wrapper">
                    <div className="logo-bg w-embed">
                      <SafeerLogoNotchSvg />
                    </div>
                  </div>
                  <div className="logo-image-wrapper">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <img
                        src="/assets/01-logo-va-doi-tac/main-logo.svg"
                        alt="IFG Global"
                        style={{ height: '54px', width: 'auto' }}
                      />
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                        <span
                          style={{
                            fontWeight: 900,
                            fontSize: '24px',
                            letterSpacing: '-0.025em',
                            color: '#0A1633',
                            lineHeight: 1.05,
                          }}
                        >
                          IFG GLOBAL
                        </span>
                        <span
                          style={{
                            fontWeight: 700,
                            fontSize: '11px',
                            letterSpacing: '0.18em',
                            color: '#E73F32',
                            textTransform: 'uppercase',
                            fontFamily: '"JetBrains Mono", monospace',
                          }}
                        >
                          FULFILLMENT
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>

                {/* Right Nav Items + Language Switcher + Book Now Diagonal Arrow Button */}
                <div className="navigation-link-group">
                  {/* Button 4: Thị trường */}
                  <div className="navigation-link_wrapper">
                    {isHome ? (
                      <a
                        href="#explore-markets"
                        className="navigation-link w-inline-block"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <div className="navigation-link_text">{nav.markets}</div>
                        <div className="navigation-link_line" />
                      </a>
                    ) : isAbout ? (
                      <a
                        href="#explore-markets"
                        className="navigation-link w-inline-block"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <div className="navigation-link_text">{nav.markets}</div>
                        <div className="navigation-link_line" />
                      </a>
                    ) : (
                      <Link
                        to="/#explore-markets"
                        className="navigation-link w-inline-block"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <div className="navigation-link_text">{nav.markets}</div>
                        <div className="navigation-link_line" />
                      </Link>
                    )}
                  </div>

                  {/* Button 5: Tin tức */}
                  <div className="navigation-link_wrapper">
                    <Link
                      to="/tin-tuc"
                      aria-current={isNews ? 'page' : undefined}
                      className={`navigation-link w-inline-block ${isNews ? 'w--current' : ''}`}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <div className="navigation-link_text">{nav.news}</div>
                      <div className="navigation-link_line" />
                    </Link>
                  </div>

                  {/* Button 6: Compact Language Switcher Pill (VI / EN / 中) */}
                  <div
                    className="navigation-link_wrapper ifg-lang-switch"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '2px',
                      background: 'rgba(255,255,255,0.14)',
                      backdropFilter: 'blur(8px)',
                      padding: '3px',
                      borderRadius: '999px',
                      border: '1px solid rgba(255,255,255,0.2)',
                    }}
                  >
                    {languages.map((l) => (
                      <button
                        key={l.code}
                        type="button"
                        onClick={() => setLang(l.code)}
                        className={lang === l.code ? 'is-active' : ''}
                        style={{
                          border: 'none',
                          cursor: 'pointer',
                          padding: '3px 8px',
                          borderRadius: '999px',
                          fontSize: '11px',
                          fontWeight: 600,
                          backgroundColor: lang === l.code ? '#ffffff' : 'transparent',
                          color: lang === l.code ? '#0f0a01' : '#ffffff',
                          transition: 'all 0.2s ease',
                        }}
                      >
                        {l.shortLabel}
                      </button>
                    ))}
                  </div>

                  {/* Button 7: Book Now / Nhận báo giá */}
                  <div className="navigation-link_wrapper">
                    <a
                      href="#footer-quote"
                      className="text-button is-nav w-inline-block"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <div className="text-button-content">
                        <div className="navigation-link_text">{nav.bookNow}</div>
                        <div className="text-button-icon">
                          <div className="arrow-top-icon w-embed">
                            <SafeerDiagonalArrow />
                          </div>
                          <div className="arrow-top-icon hover w-embed">
                            <SafeerDiagonalArrow />
                          </div>
                        </div>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
            </nav>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="nav-menu-button w-nav-button"
              aria-label="Toggle navigation"
              style={{ background: 'transparent', border: 'none' }}
            >
              <div className="menu-button-line-wrapper">
                <div className="menu-button-line1" />
                <div className="menu-button-line2" />
                <div className="menu-button-line3" />
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
