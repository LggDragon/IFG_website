import React from 'react';
import { SafeerDiagonalArrow } from './SafeerNavbar';

/* Exact Safeer Gooey Filter Definition (target ID matches CSS filter: url(#gooey)) */
export const SafeerGooeyFilter: React.FC = () => (
  <div className="gooey-effect w-embed">
    <svg width="0" height="0" style={{ position: 'absolute' }}>
      <defs>
        <filter id="gooey" x="-20%" y="-50%" width="140%" height="200%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur" />
          <feColorMatrix
            in="blur"
            mode="matrix"
            values="1 0 0 0 0
                    0 1 0 0 0
                    0 0 1 0 0
                    0 0 0 22 -9"
            result="goo"
          />
          <feComposite in="SourceGraphic" in2="goo" operator="atop" />
        </filter>
      </defs>
    </svg>
  </div>
);

/* 18-Card 3D Rotating Cylindrical Ring Items (2 IFG Logo Cards + 16 Flags & Landmarks) */
export const hero3DItems = [
  {
    isLogo: true,
    country: 'IFG GLOBAL',
    title: 'Fulfillment & Freight',
    alt: 'IFG Fulfillment Global Logo',
  },
  {
    src: '/assets/08-co-va-dia-danh/co-philippines.png',
    isFlag: true,
    country: 'PHILIPPINES',
    title: 'Quốc Kỳ Philippines',
    alt: 'Cờ Philippines',
  },
  {
    src: '/assets/08-co-va-dia-danh/dia-danh-philippines.jpg',
    isFlag: false,
    country: 'PHILIPPINES',
    title: 'El Nido · Palawan',
    alt: 'Địa danh Philippines - El Nido Palawan',
  },
  {
    src: '/assets/08-co-va-dia-danh/co-thai-lan.png',
    isFlag: true,
    country: 'THAILAND',
    title: 'Quốc Kỳ Thái Lan',
    alt: 'Cờ Thái Lan',
  },
  {
    src: '/assets/08-co-va-dia-danh/dia-danh-thai-lan.jpg',
    isFlag: false,
    country: 'THAILAND',
    title: 'Wat Arun · Bangkok',
    alt: 'Địa danh Thái Lan - Chùa Bình Minh Wat Arun',
  },
  {
    src: '/assets/08-co-va-dia-danh/co-malaysia.png',
    isFlag: true,
    country: 'MALAYSIA',
    title: 'Quốc Kỳ Malaysia',
    alt: 'Cờ Malaysia',
  },
  {
    src: '/assets/08-co-va-dia-danh/dia-danh-malaysia.jpg',
    isFlag: false,
    country: 'MALAYSIA',
    title: 'Petronas Towers · KL',
    alt: 'Địa danh Malaysia - Tháp đôi Petronas',
  },
  {
    src: '/assets/08-co-va-dia-danh/co-myanmar.png',
    isFlag: true,
    country: 'MYANMAR',
    title: 'Quốc Kỳ Myanmar',
    alt: 'Cờ Myanmar',
  },
  {
    src: '/assets/08-co-va-dia-danh/dia-danh-myanmar.jpg',
    isFlag: false,
    country: 'MYANMAR',
    title: 'Bagan · Cố Đô Vàng',
    alt: 'Địa danh Myanmar - Quần thể di sản Bagan',
  },
  {
    isLogo: true,
    country: 'IFG GLOBAL',
    title: 'Smart Cross-Border Hub',
    alt: 'IFG Smart Warehouse Logistics',
  },
  {
    src: '/assets/08-co-va-dia-danh/co-philippines.png',
    isFlag: true,
    country: 'PHILIPPINES',
    title: 'Quốc Kỳ Philippines',
    alt: 'Cờ Philippines',
  },
  {
    src: '/assets/08-co-va-dia-danh/dia-danh-philippines.jpg',
    isFlag: false,
    country: 'PHILIPPINES',
    title: 'Manila · Intramuros',
    alt: 'Địa danh Philippines - Manila',
  },
  {
    src: '/assets/08-co-va-dia-danh/co-thai-lan.png',
    isFlag: true,
    country: 'THAILAND',
    title: 'Quốc Kỳ Thái Lan',
    alt: 'Cờ Thái Lan',
  },
  {
    src: '/assets/08-co-va-dia-danh/dia-danh-thai-lan.jpg',
    isFlag: false,
    country: 'THAILAND',
    title: 'Grand Palace · Bangkok',
    alt: 'Địa danh Thái Lan - Cung điện Hoàng Gia',
  },
  {
    src: '/assets/08-co-va-dia-danh/co-malaysia.png',
    isFlag: true,
    country: 'MALAYSIA',
    title: 'Quốc Kỳ Malaysia',
    alt: 'Cờ Malaysia',
  },
  {
    src: '/assets/08-co-va-dia-danh/dia-danh-malaysia.jpg',
    isFlag: false,
    country: 'MALAYSIA',
    title: 'Batu Caves · Selangor',
    alt: 'Địa danh Malaysia - Động Batu',
  },
  {
    src: '/assets/08-co-va-dia-danh/co-myanmar.png',
    isFlag: true,
    country: 'MYANMAR',
    title: 'Quốc Kỳ Myanmar',
    alt: 'Cờ Myanmar',
  },
  {
    src: '/assets/08-co-va-dia-danh/dia-danh-myanmar.jpg',
    isFlag: false,
    country: 'MYANMAR',
    title: 'Shwedagon Pagoda',
    alt: 'Địa danh Myanmar - Chùa Vàng Shwedagon',
  },
];

export interface SafeerHeroProps {
  title: string;
  desc: string;
  ctaText: string;
  ctaHref: string;
  backgroundImage?: string;
  show3DRing?: boolean;
}

export const SafeerHero: React.FC<SafeerHeroProps> = ({
  title,
  desc,
  ctaText,
  ctaHref,
  backgroundImage = '/assets/02-dich-vu-fulfillment-kho-van/kho-thong-minh-a-warehouse-hero.jpg',
  show3DRing = true,
}) => {
  return (
    <section
      className={`section_hero ${show3DRing ? '' : 'no-3d-ring'}`}
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="padding-global">
        <div className="w-layout-blockcontainer container-large w-container">
          <div className="hero_wrapper">
            <div className="hero-content_wrapper">
              <div className="hero-title" style={{ maxWidth: '960px', textAlign: 'center' }}>
                <h1 className="display-heading text-color-white">{title}</h1>
              </div>
              <div className="hero-desc" style={{ maxWidth: '720px', textAlign: 'center' }}>
                <p className="display-xl text-color-white is-mobile">{desc}</p>
              </div>
              <div className="hero-button">
                <a href={ctaHref} className="button-primary w-inline-block">
                  <div className="button-primary_text-block">
                    <div className="button-primary_text">{ctaText}</div>
                  </div>
                  <div className="button-primary_icon-block">
                    <div className="button-primary_icon w-embed">
                      <SafeerDiagonalArrow />
                    </div>
                  </div>
                  <SafeerGooeyFilter />
                </a>
              </div>
            </div>

            {/* 18-Card 3D Cylindrical Ring: Rendered on Homepage, omitted on About page */}
            {show3DRing && (
              <div className="hero-cards_wrapper">
                <div className="three-d_wrapper">
                  <div className="three-d_track" style={{ '--quantity': hero3DItems.length } as React.CSSProperties}>
                    {hero3DItems.map((item, idx) => (
                      <div
                        key={idx}
                        className="three-d_image-wrapper"
                        style={{ '--position': idx + 1 } as React.CSSProperties}
                      >
                        <div className="three-d_card_inner">
                          {item.isLogo ? (
                            /* Premium Official IFG Logo Brand Card */
                            <div
                              style={{
                                width: '100%',
                                height: '100%',
                                background: 'linear-gradient(150deg, #0A1633 0%, #060e22 55%, #15254d 100%)',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                position: 'relative',
                                overflow: 'hidden',
                                padding: '16px 10px 42px 10px',
                                boxSizing: 'border-box',
                              }}
                            >
                              {/* Ambient Luminous Glow */}
                              <div
                                style={{
                                  position: 'absolute',
                                  top: '32%',
                                  left: '50%',
                                  transform: 'translate(-50%, -50%)',
                                  width: '120px',
                                  height: '120px',
                                  borderRadius: '50%',
                                  background: 'radial-gradient(circle, rgba(231,63,50,0.4) 0%, rgba(254,189,26,0.2) 48%, transparent 75%)',
                                  filter: 'blur(14px)',
                                  pointerEvents: 'none',
                                }}
                              />

                              {/* Prominent IFG Main SVG Logo */}
                              <img
                                src="/assets/01-logo-va-doi-tac/main-logo.svg"
                                alt="IFG Global"
                                style={{
                                  width: '56px',
                                  height: '56px',
                                  objectFit: 'contain',
                                  position: 'relative',
                                  zIndex: 2,
                                  filter: 'drop-shadow(0 6px 14px rgba(0,0,0,0.55))',
                                }}
                              />

                              {/* Brand Typography */}
                              <div
                                style={{
                                  marginTop: '10px',
                                  textAlign: 'center',
                                  position: 'relative',
                                  zIndex: 2,
                                  display: 'flex',
                                  flexDirection: 'column',
                                  alignItems: 'center',
                                }}
                              >
                                <span
                                  style={{
                                    fontWeight: 900,
                                    fontSize: '13.5px',
                                    letterSpacing: '0.04em',
                                    color: '#ffffff',
                                    lineHeight: 1.15,
                                    fontFamily: 'Saprona, "Be Vietnam Pro", sans-serif',
                                  }}
                                >
                                  IFG GLOBAL
                                </span>
                                <span
                                  style={{
                                    fontWeight: 700,
                                    fontSize: '8px',
                                    letterSpacing: '0.2em',
                                    color: '#febd1a',
                                    textTransform: 'uppercase',
                                    marginTop: '2px',
                                    fontFamily: "'JetBrains Mono', monospace",
                                  }}
                                >
                                  EXPRESS & WMS
                                </span>
                              </div>

                              {/* Card Bottom Caption */}
                              <div className="three-d_card_caption">
                                <div className="three-d_tag" style={{ color: '#E73F32' }}>OFFICIAL HUB</div>
                                <div className="three-d_name">IFG Fulfillment</div>
                              </div>
                            </div>
                          ) : (
                            /* Country Flag / Landmark Card - 100% Full-bleed with zero corner black gaps */
                            <>
                              <img
                                src={item.src}
                                alt={item.alt}
                                className="three-d_image"
                                loading="eager"
                              />
                              <div className="three-d_card_caption">
                                <div className="three-d_tag">{item.country}</div>
                                <div className="three-d_name">{item.title}</div>
                              </div>
                            </>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <div
        className="black-overlay"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 1,
          background:
            'linear-gradient(180deg, rgba(10,14,26,0.68) 0%, rgba(10,14,26,0.48) 55%, rgba(10,14,26,0.75) 100%)',
          pointerEvents: 'none',
        }}
      />
    </section>
  );
};
