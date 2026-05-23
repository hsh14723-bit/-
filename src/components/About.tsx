import React from 'react';
import { ShieldCheck, Target, Award, MapPin, Phone, Mail, FileText, CheckCircle2 } from 'lucide-react';

export default function About() {
  const strengths = [
    {
      icon: <Award className="h-6 w-6 text-blue-900" />,
      title: '오랜 제작 경험과 독자적 노하우',
      desc: '다양한 공정 환경에 최적화된 마찰 기술력을 바탕으로 고기능성 특집 브러쉬 제작 기술력을 축적해 왔습니다.',
    },
    {
      icon: <ShieldCheck className="h-6 w-6 text-blue-900" />,
      title: '고정밀 맞춤형 품질 설계',
      desc: '용도, 속도, 내열성, 화학 약품에 맞는 정교한 브러쉬 모 재질 설계로 부품 유격 없는 견고한 결합력을 실현합니다.',
    },
    {
      icon: <Target className="h-6 w-6 text-blue-900" />,
      title: '신속한 시제품 개발 및 원가 절감',
      desc: '기획 설계부터 샘플 제작, 조기 수명 평가 테스트까지 직접 수행하여 도입 비용을 획기적으로 낮춥니다.',
    },
  ];

  return (
    <div className="bg-slate-50 py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 헤더 섹션 */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-bold text-blue-900 tracking-wider uppercase bg-blue-50 px-3 py-1.5 rounded-full inline-block mb-3">
            About hansol brush
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            한솔종합부러쉬를 소개합니다
          </h2>
          <div className="h-1 w-12 bg-blue-900 mx-auto mt-4 rounded"></div>
        </div>

        {/* 회사 비전 / 소개 텍스트 배치 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-2xl font-bold text-slate-800 leading-snug">
              “산업 현장에 최적화된 브러쉬 솔루션을 설계하고 제작하는 전문 기업”
            </h3>
            
            <p className="text-slate-600 text-base leading-relaxed">
              한솔종합부러쉬는 오랜 현장 경험과 축적된 검증 기술력을 바탕으로 산업용·특수 브러쉬를 전문적으로 개발 및 직접 제작하는 신뢰의 기업입니다.
            </p>
            
            <p className="text-slate-600 text-base leading-relaxed">
              수많은 제조 공정이나 산업 설비 마찰 환경에 기성 규격품을 단순 장착할 경우, 조기 마모나 기형적 구름 현상으로 생산 효율이 급격히 낮아질 수 있습니다. 한솔종합부러쉬는 고객사의 생산성과 가공 품질 향상을 최우선으로 삼아, 장비 환경과 가용 조건에 정밀하게 대응하는 맞춤형 브러쉬 솔루션을 공급하고 있습니다.
            </p>

            <div className="pt-4 border-t border-slate-200">
              <h4 className="text-sm font-bold text-slate-950 uppercase tracking-wider mb-4 flex items-center space-x-2">
                <CheckCircle2 className="h-4.5 w-4.5 text-blue-900" />
                <span>한솔의 약속 (Our Core Philosophy)</span>
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-600">
                <li className="flex items-center space-x-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-900"></span>
                  <span>최고 등급 가공용 원사 고밀도 고집</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-900"></span>
                  <span>단 한 조의 시제품 및 샘플도 제작 대응</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-900"></span>
                  <span>납기 일정 엄수 및 전철 철회 검사</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-900"></span>
                  <span>지속적인 피드백을 향한 최선 확보</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5 bg-slate-900 rounded-2xl p-8 text-white shadow-xl border border-slate-800 relative overflow-hidden">
            <div className="absolute top-0 right-0 transform translate-x-12 -translate-y-12 w-48 h-48 bg-blue-900/10 rounded-full blur-2xl pointer-events-none" />
            
            <h3 className="text-lg font-bold text-blue-400 mb-6 uppercase tracking-wider font-mono">
              Corporate Info
            </h3>

            {/* 회사 정보 테이블 형태로 고밀도 표기 */}
            <div className="space-y-6">
              <div className="flex items-start space-x-3.5">
                <div className="p-2 rounded bg-slate-800 text-blue-300 shrink-0">
                  <FileText className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs text-slate-400 font-semibold tracking-wider uppercase">상호명</h4>
                  <p className="text-base font-bold text-white mt-0.5">한솔종합부러쉬</p>
                </div>
              </div>

              <div className="flex items-start space-x-3.5 border-t border-slate-800/80 pt-4.5">
                <div className="p-2 rounded bg-slate-800 text-blue-300 shrink-0">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs text-slate-400 font-semibold tracking-wider uppercase">회사 주소</h4>
                  <p className="text-sm font-medium text-slate-200 mt-0.5">대전광역시 대덕구 대화동 294-14</p>
                </div>
              </div>

              <div className="flex items-start space-x-3.5 border-t border-slate-800/80 pt-4.5">
                <div className="p-2 rounded bg-slate-800 text-blue-300 shrink-0">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs text-slate-400 font-semibold tracking-wider uppercase">대표 유선전화</h4>
                  <a href="tel:010-4610-3701" className="text-base font-bold text-blue-300 hover:underline mt-0.5 block">
                    010-4610-3701
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-3.5 border-t border-slate-800/80 pt-4.5">
                <div className="p-2 rounded bg-slate-800 text-blue-300 shrink-0">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs text-slate-400 font-semibold tracking-wider uppercase">대표 이메일</h4>
                  <a href="mailto:hansolbrush@daum.net" className="text-sm font-medium text-slate-200 hover:underline mt-0.5 block">
                    hansolbrush@daum.net
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* 3대 핵심 경쟁력 카드 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {strengths.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-8 border border-slate-200/60 shadow-sm hover:shadow-md hover:border-slate-300/80 transition-all duration-150"
            >
              <div className="bg-sky-50 rounded-lg p-3 w-fit mb-6">
                {item.icon}
              </div>
              <h4 className="text-lg font-bold text-slate-900 mb-2">
                {item.title}
              </h4>
              <p className="text-slate-600 text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
