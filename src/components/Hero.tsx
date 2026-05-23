import React, { useState, useEffect } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, PenTool, ClipboardList, Shield } from 'lucide-react';
import { BannerSlide } from '../types';

interface HeroProps {
  banners: BannerSlide[];
  onCtaClick: (tabId: string) => void;
}

export default function Hero({ banners, onCtaClick }: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  // 자동 슬라이더 순환 기능
  useEffect(() => {
    if (banners.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [banners]);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % banners.length);
  };

  if (banners.length === 0) return null;

  return (
    <section className="relative bg-slate-950 overflow-hidden h-[540px] md:h-[640px]">
      {/* 슬라이드 이미지 및 텍스트 영역 */}
      {banners.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          {/* 이미지 배경 & 접근성 향상을 위한 어두운 그라데이션 오버레이 */}
          <div
            className="absolute inset-0 bg-cover bg-center transform scale-102 transition-transform duration-[6000ms] ease-out"
            style={{
              backgroundImage: `url(${slide.image})`,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/80 to-transparent" />
          <div className="absolute inset-0 bg-black/40" />

          {/* 메인 비주얼 문구 컨텐츠 */}
          <div className="absolute inset-0 flex items-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-20">
              <div className="max-w-2xl text-left">
                
                {/* 뱃지 */}
                <div className="inline-flex items-center space-x-1.5 bg-blue-900/40 border border-blue-500/50 text-blue-100 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-6 animate-fade-in font-sans">
                  <Shield className="h-3.5 w-3.5 text-blue-300" />
                  <span>산업용 브러쉬 전문 엔지니어링 기업</span>
                </div>

                {/* 메인 타이틀 */}
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight tracking-tight mb-5 drop-shadow">
                  {slide.title}
                </h1>

                {/* 서브 카피 */}
                <p className="text-slate-200 text-base sm:text-lg font-medium leading-relaxed mb-8 max-w-xl text-slate-300/90 [text-shadow:_0_1px_4px_rgba(0,0,0,0.6)]">
                  {slide.subtitle}
                </p>

                {/* 대화형 핵심 포지셔닝 CTA 버튼 */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={() => onCtaClick('inquiry')}
                    id={`hero-cta-quote-${slide.id}`}
                    className="flex justify-center items-center space-x-2 bg-blue-900 hover:bg-blue-800 text-white font-bold px-7 py-3.5 rounded-lg text-base shadow-lg hover:shadow-blue-900/20 hover:-translate-y-0.5 transition-all duration-150"
                  >
                    <span>견적요청 및 도면접수</span>
                    <ArrowRight className="h-4.5 w-4.5" />
                  </button>
                  <button
                    onClick={() => onCtaClick('products')}
                    id={`hero-cta-products-${slide.id}`}
                    className="flex justify-center items-center space-x-2 bg-white/95 hover:bg-slate-50 text-slate-800 border border-slate-205 font-semibold px-7 py-3.5 rounded-lg text-base backdrop-blur-sm transition-all duration-150"
                  >
                    <ClipboardList className="h-4.5 w-4.5 text-blue-900" />
                    <span>브러쉬 제품갤러리</span>
                  </button>
                </div>

              </div>
            </div>
          </div>
        </div>
      ))}

      {/* 수동 슬라이더 제어 화살표 (슬라이드가 2개 이상일 때) */}
      {banners.length > 1 && (
        <>
          <button
            onClick={prevSlide}
            id="btn-prev-slide"
            className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-2.5 rounded-full bg-slate-900/60 hover:bg-blue-900 text-white/80 hover:text-white border border-slate-700 transition-all duration-150 hidden md:block"
            aria-label="Previous slide"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            onClick={nextSlide}
            id="btn-next-slide"
            className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-2.5 rounded-full bg-slate-900/60 hover:bg-blue-900 text-white/80 hover:text-white border border-slate-700 transition-all duration-150 hidden md:block"
            aria-label="Next slide"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </>
      )}

      {/* 인디케이터 바닥 도트 */}
      {banners.length > 1 && (
        <div className="absolute bottom-6 left-0 right-0 z-30 flex justify-center space-x-2">
          {banners.map((_, idx) => (
            <button
              key={idx}
              id={`hero-dot-${idx}`}
              onClick={() => setCurrentSlide(idx)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                idx === currentSlide ? 'w-8 bg-blue-900' : 'w-2.5 bg-slate-600/70 hover:bg-slate-400'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      )}

      {/* 슬라이더 하단 기업 신뢰 브랜드 뱃지 그리드 */}
      <div className="absolute bottom-0 left-0 right-0 z-20 bg-slate-950/90 border-t border-slate-800/80 backdrop-blur-sm hidden sm:block">
        <div className="max-w-7xl mx-auto px-4 py-4.5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-3 gap-4 text-center divide-x divide-slate-800">
            <div>
              <p className="text-xs text-slate-400 uppercase tracking-widest font-mono">Precision Quality</p>
              <h4 className="text-sm font-bold text-slate-200 mt-0.5">100% 정밀 맞춤 치수설계</h4>
            </div>
            <div>
              <p className="text-xs text-slate-400 uppercase tracking-widest font-mono">Rapid Support</p>
              <h4 className="text-sm font-bold text-slate-200 mt-0.5">신속 샘플 제작 및 설계상담</h4>
            </div>
            <div>
              <p className="text-xs text-slate-400 uppercase tracking-widest font-mono">Expert Production</p>
              <h4 className="text-sm font-bold text-slate-200 mt-0.5">다양한 맞춤 재질·고강도 내구성</h4>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
