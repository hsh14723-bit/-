import React from 'react';
import { Lightbulb, Wrench, Settings2, BarChart4, Cpu } from 'lucide-react';

export default function Manufacturing() {
  const steps = [
    {
      step: '01',
      title: '용도 및 구동 환경 종합 분석',
      desc: '장비 마찰 속도, 접촉 부위 화학 약품 적용 유무, 가용 온도 범위를 면밀히 검토하여 최적의 모 형태를 결정합니다.',
    },
    {
      step: '02',
      title: '맞춤형 원사 및 기질 선정',
      desc: '나일론, 금속강선, 황동선, 천연돈모, 내열성 특수 PBT 등 마모 성질과 접지 성격에 맞게 소재 배합비를 선택합니다.',
    },
    {
      step: '03',
      title: '정밀 도면 치수 설계',
      desc: '롤 코어 외경, 축 가공 형태, 솔 조밀 심개 간격을 한치 양보도 없이 정교하게 도면화하여 오작동 가능성을 원천 차단합니다.',
    },
    {
      step: '04',
      title: '시제품(Sample) 제작 및 검증',
      desc: '단 수 시간 만에 시제품 샘플을 도장하여 장비 탈착 적합도, 원사 인장강도 이탈성, 구름 충격 내마모도를 완성합니다.',
    },
    {
      step: '05',
      title: '본 생산 및 철저한 품질 전수 검사',
      desc: '최신 자동 충전 기계 및 축 가공 그라인딩 장비로 대량 완품을 신속히 사출하고, 모 빠짐 검사 후 포장 수송합니다.',
    },
  ];

  return (
    <div className="bg-slate-900 text-white py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 헤더 타이틀 */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-bold text-blue-300 tracking-wider uppercase bg-slate-800 px-3 py-1.5 rounded-full inline-block mb-3">
            Manufacturing & Development
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
            한솔종합부러쉬의 차별화된 개발 역량
          </h2>
          <div className="h-1 w-12 bg-blue-900 mx-auto mt-4 rounded"></div>
        </div>

        {/* 설득형 강력 듀얼 카피 영역 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          
          {/* 카피 1 */}
          <div className="bg-slate-800 border border-slate-700/65 rounded-2xl p-8 sm:p-10 relative overflow-hidden group hover:border-blue-900 transition-all">
            <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
              <Lightbulb className="h-24 w-24" />
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-blue-300 mb-4">
              “기성품으로 해결되지 않는다면, 직접 개발해야 합니다.”
            </h3>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              모든 현장의 자동화 장비 규격과 가공 공정 속도는 저마다 상이합니다.
              잘못 선택된 값싼 기성 브러쉬는 브러쉬 자체 수명 단축뿐만 아니라 장비 결합 모터 부하, 디테일 제품 흡집 등 더 막대한 원가 손실을 일으킵니다. 한솔종합부러쉬는 사용 용도, 마찰 환경, 내구성, 화학 한계 소재까지 종합 고려하여 단 하나의 고유 현장 맞춤형 브러쉬를 개발합니다.
            </p>
          </div>

          {/* 카피 2 */}
          <div className="bg-slate-800 border border-slate-700/65 rounded-2xl p-8 sm:p-10 relative overflow-hidden group hover:border-blue-900 transition-all">
            <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
              <BarChart4 className="h-24 w-24" />
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-emerald-400 mb-4">
              “생산 효율은 브러쉬 하나로 완벽히 바뀔 수 있습니다.”
            </h3>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              정확한 브러쉬 설계와 소재는 단순한 청소용품을 넘어 공정 지연을 차단하는 필수 설비 장치입니다.
              한솔만의 고밀도로 묶인 특수 원사의 강력한 복원성과 마찰 저감 기공 배합은 귀사의 고정 생산 한그루 장치 가동률을 영구 향상시키고 부품 유지 보수 소모품 주기를 이상 배로 늘려 드립니다.
            </p>
          </div>

        </div>

        {/* 5단계 제작 프로세스 타임라인 */}
        <div>
          <h3 className="text-xl font-bold mb-10 text-center flex items-center justify-center space-x-2">
            <Cpu className="h-5 w-5 text-blue-300" />
            <span>한솔종합부러쉬 고탄성 맞춤 제작 공정 프로세스</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 relative">
            {steps.map((item, index) => (
              <div
                key={index}
                className="bg-slate-950/60 border border-slate-800 rounded-xl p-6 relative flex flex-col justify-between hover:bg-slate-950 hover:border-slate-700 transition"
              >
                <div>
                  <span className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-blue-300 to-slate-800 block mb-4">
                    {item.step}
                  </span>
                  <h4 className="text-base font-bold text-slate-100 mb-2 leading-snug">
                    {item.title}
                  </h4>
                </div>
                <p className="text-slate-400 text-xs leading-relaxed mt-2 font-light">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
