import React from 'react';
import { MapPin, Phone, Mail, Clock, ShieldCheck, Footprints, Bus, Car } from 'lucide-react';

interface FooterProps {
  onNavClick: (tabId: string) => void;
}

export default function Footer({ onNavClick }: FooterProps) {
  // SEO 핵심 검색어 리스트
  const seoKeywords = [
    '산업용부러쉬',
    '특수부러쉬제작',
    '브러쉬개발',
    '맞춤브러쉬',
    '대전 브러쉬 제작',
    '롤브러쉬설계',
    '브러쉬 공장 공급'
  ];

  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-900 font-sans">
      
      {/* 1. 대형 오시는 길 (Directions / Map) 섹션 */}
      <section className="bg-slate-900 border-b border-slate-950 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center md:text-left mb-10">
            <span className="text-[11px] font-bold text-sky-400 tracking-widest uppercase bg-slate-800 px-3 py-1 rounded">
              LOCATION & DIRECTIONS
            </span>
            <h3 className="text-2xl font-black text-white mt-2.5">한솔종합부러쉬 찾아오시는 길</h3>
            <p className="text-slate-400 text-xs mt-1">대전 중부권 교통 요지에 위치하여 전국 전철 화물 및 퀵 신속 조달 배송이 가능합니다.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* 정밀 벡터 맵 이미지 (구글 맵 iframe 포함) */}
            <div className="lg:col-span-7 bg-slate-955 rounded-2xl border border-slate-800 overflow-hidden relative min-h-[300px]">
              
              {/* 대전광역시 대덕구 대화동 구글맵 지도 임베딩 */}
              <iframe
                title="한솔종합부러쉬 대화동 공장 약도"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3212.8718915442537!2d127.41160407635293!3d36.363943491873195!2m3!1f0!2f0!3f0!3m2!1i1024!2i710!8m2!3i710!8m2!3i127.411604!3d36.363943!2m3!1f0!2f0!3f0!3m2!1i1024!2i710!8m2!3i2101!3m3!1m2!1s0x356540ecbf97df6f%3A0xc6c4f0ff07cca02!2z64yA7KCE6rSR7Jet7IucIOuMgOuNleq1rCDrjIDtmZTrj5kgMjk0LTE0!5e0!3m2!1sko!2skr!4v1716382022000!5m2!1sko!2skr"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '340px' }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              
              <div className="absolute bottom-3 left-3 bg-slate-950/85 backdrop-blur-sm px-3 py-1.5 rounded text-[10px] text-slate-300 pointer-events-none border border-slate-800">
                📌 대전광역시 대덕구 대화동 294-14 (대화산업공단 초입)
              </div>
            </div>

            {/* 오시는 길 상세 대중교통 설명 가이드 */}
            <div className="lg:col-span-5 bg-slate-950 p-6 rounded-2xl border border-slate-800 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-start space-x-3 text-xs">
                  <div className="p-2 bg-slate-900 rounded text-sky-400 shrink-0">
                    <MapPin className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-slate-200">정밀공장 소재지</h4>
                    <span className="text-slate-400 block mt-0.5">상호: 한솔종합부러쉬</span>
                    <span className="font-semibold text-sky-300 block">대전광역시 대덕구 대화동 294-14</span>
                  </div>
                </div>

                <div className="border-t border-slate-900 pt-3"></div>

                <div className="flex items-start space-x-3 text-xs">
                  <div className="p-2 bg-slate-900 rounded text-emerald-400 shrink-0">
                    <Car className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-slate-200">자차 및 고속도로 접근</h4>
                    <p className="text-slate-400 mt-0.5 leading-relaxed">
                      호남고속도로 지선 <strong>대전IC</strong> 또는 <strong>북대전IC</strong>에서 대화동 산업기지 방면으로 진입 후 약 10분 소요 (공장 마진 앞 주차 상시 가능)
                    </p>
                  </div>
                </div>

                <div className="border-t border-slate-900 pt-3"></div>

                <div className="flex items-start space-x-3 text-xs">
                  <div className="p-2 bg-slate-900 rounded text-yellow-500 shrink-0">
                    <Bus className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-slate-200">대중교통 버스 정거장</h4>
                    <p className="text-slate-400 mt-0.5 leading-relaxed">
                      주변 대화동 아파트단지 및 공단입구 버스정류장에서 도보 5분 거리 (주변 노선: 대전 시내버스 105번, 616번, 705번 연계 탑승 가능)
                    </p>
                  </div>
                </div>
              </div>

              {/* 빠른 길안내 확인 버튼 */}
              <a
                href="https://map.kakao.com/?q=%EB%8C%80%EC%A0%84%EA%B0%B5%EC%97%AD%EC%8B%9C%20%EB%8C%84%EB%8D%95%EA%B5%AC%20%EB%8C%80%ED%99%94%EB%8F%99%20294-14"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex justify-center items-center space-x-2 bg-slate-905 hover:bg-slate-800 text-slate-200 py-3.5 rounded-xl border border-slate-800 text-xs font-bold mt-4"
              >
                <span>네이버/카카오 모바일 지도 길찾기 연결</span>
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* 2. 회사 기본 크레딧 / 검색 키워드 노출 */}
      <section className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8 text-xs">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* 기업 이념 브랜드 슬로건 */}
          <div className="md:col-span-5 space-y-4 text-left">
            <div className="flex items-center space-x-2 text-white">
              <span className="font-extrabold text-base tracking-wider uppercase">한솔종합부러쉬</span>
            </div>
            <p className="text-slate-500 leading-relaxed max-w-sm">
              한솔종합부러쉬는 오랜 현장 기획력과 초정밀 전용 직조 가공 기계를 보유하여, 어떠한 가혹한 물리적 마모 환경에서도 오래 결합력을 유지하는 고강도 맞춤형 특수공정 브러쉬 제작에 앞장섭니다.
            </p>
          </div>

          {/* 중앙: SEO 검색 최적화 등록 노출 키워드 표시 */}
          <div className="md:col-span-4 text-left">
            <h4 className="text-slate-350 font-bold uppercase tracking-wider mb-3">
              SEO 웹 마스터 검색 최적화 태그
            </h4>
            <div className="flex flex-wrap gap-2">
              {seoKeywords.map((tag) => (
                <span
                  key={tag}
                  className="bg-slate-900/50 text-[#0284c7] border border-slate-900/80 px-2 py-1 rounded text-[10px] font-mono hover:text-white transition"
                >
                  #{tag}
                </span>
              ))}
            </div>
            <p className="text-[10px] text-slate-600 mt-3 leading-relaxed">
              본 포털은 구글 마스터 검색 봇 및 네이버 웹마스터 도구 로봇 메타 크롤을 최적으로 확보하여, 대전 신탄진 전역 및 전국 부도권 산업용 브러쉬 제작 공장 조회를 선순위로 마찰합니다.
            </p>
          </div>

          {/* 우측: 핵심 퀵 링크 및 주소정보 */}
          <div className="md:col-span-3 text-left space-y-3.5">
            <h4 className="text-slate-350 font-bold uppercase tracking-wider">상담 업무 시간</h4>
            
            <div className="flex items-center space-x-2">
              <Clock className="h-4 w-4 text-slate-500" />
              <span>평일/주말 상시 대응 가능 (08:00 ~ 21:00)</span>
            </div>

            <div className="text-slate-550 border-t border-slate-900 pt-3 flex flex-col space-y-1 text-[11px]">
              <span>대표자 전화: 010-4610-3701</span>
              <span>수송 공지 연락 및 팩스 접수 유선 지명</span>
              <span>이메일: hansolbrush@daum.net</span>
            </div>
          </div>

        </div>

        {/* 3. 최종 저작권 문구 카피라이팅 */}
        <div className="border-t border-slate-900 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-600">
          <p>© 2026 한솔종합부러쉬 Hansol Brush Technology. All Rights Reserved.</p>
          <div className="flex space-x-4">
            <span className="hover:text-slate-400 cursor-pointer" onClick={() => onNavClick('about')}>회사소개</span>
            <span>|</span>
            <span className="hover:text-slate-400 cursor-pointer" onClick={() => onNavClick('products')}>제품카탈로그</span>
            <span>|</span>
            <span className="hover:text-slate-400 cursor-pointer" onClick={() => onNavClick('inquiry')}>신속도면견적제출</span>
          </div>
        </div>

      </section>

    </footer>
  );
}
