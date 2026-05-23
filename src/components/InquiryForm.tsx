import React, { useState, useEffect } from 'react';
import { Phone, Mail, FileCheck, HelpCircle, MessageCircle, ArrowRight, UserCheck, ShieldAlert, History } from 'lucide-react';
import { BrushCategory, Inquiry, User } from '../types';

interface InquiryFormProps {
  currentUser: User | null;
  selectedProductPreFill: { name: string; category: BrushCategory; specs: any } | null;
  onClearPreFill: () => void;
  onSubmitInquiry: (inquiryData: Omit<Inquiry, 'id' | 'status' | 'createdAt'>) => void;
  userInquiries: Inquiry[];
  onOpenAuth: () => void;
}

export default function InquiryForm({
  currentUser,
  selectedProductPreFill,
  onClearPreFill,
  onSubmitInquiry,
  userInquiries,
  onOpenAuth,
}: InquiryFormProps) {
  // 폼 정보 상태 정의
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState<BrushCategory | '기타'>('롤 브러쉬');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  // 브러쉬 세밀 스펙 상태 정의 (오차 범위 없음)
  const [material, setMaterial] = useState('');
  const [brushDiameter, setBrushDiameter] = useState('');
  const [coreDiameter, setCoreDiameter] = useState('');
  const [bristleHeight, setBristleHeight] = useState('');
  const [totalLength, setTotalLength] = useState('');
  const [quantity, setQuantity] = useState('');

  const [activeSubTab, setActiveSubTab] = useState<'request' | 'history'>('request');
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // 회원 로그인 정보가 있으면 자동으로 기초값 채우기
  useEffect(() => {
    if (currentUser) {
      setName(currentUser.name || '');
      setPhone(currentUser.phone || '');
      setCompany(currentUser.company || '');
      setEmail(currentUser.email || '');
    }
  }, [currentUser]);

  // 제품 갤러리 프리필 연동 적용
  useEffect(() => {
    if (selectedProductPreFill) {
      setCategory(selectedProductPreFill.category);
      setTitle(`[제품 문의] ${selectedProductPreFill.name} 주문제작 사양 검토`);
      setMaterial(selectedProductPreFill.specs.material || '');
      setBristleHeight(selectedProductPreFill.specs.brushHeight || '');
      setContent(
        `홈페이지 제품 갤러리에 소개된 [${selectedProductPreFill.name}] 제품에 관련한 사양에 대해 상담 요청합니다.\n` +
        `제품의 세부 치수를 도면 정보와 같이 점검하고 조속한 기획 검토 수량 견적을 받고 싶습니다.`
      );
      setActiveSubTab('request');
    }
  }, [selectedProductPreFill]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name || !phone || !title || !content) {
      alert('성함, 연락처, 문의 제목 및 내용을 반드시 기재해 주십시오.');
      return;
    }

    onSubmitInquiry({
      name,
      phone,
      company,
      email,
      brushCategory: category,
      title,
      content,
      specs: {
        material: material || '기존 추천 사양 적용 희망',
        brushDiameter: brushDiameter || '상담 후 결정',
        coreDiameter: coreDiameter || '상담 후 결정',
        bristleHeight: bristleHeight || '상담 후 결정',
        totalLength: totalLength || '상담 후 결정',
        quantity: quantity || '1개(시제품 단계)',
      },
      userId: currentUser?.id,
    });

    setSubmitSuccess(true);
    onClearPreFill();

    // 입력폼 클리어 (회원은 계정정보 유지)
    setTitle('');
    setContent('');
    setMaterial('');
    setBrushDiameter('');
    setCoreDiameter('');
    setBristleHeight('');
    setTotalLength('');
    setQuantity('');

    // 5초 뒤 성공 뱃지 숨기기
    setTimeout(() => {
      setSubmitSuccess(false);
    }, 5000);
  };

  const categories: (BrushCategory | '기타')[] = [
    '산업용 브러쉬',
    '롤 브러쉬',
    '원형 브러쉬',
    '특수 제작 브러쉬',
    '주문 제작 브러쉬',
    '기타',
  ];

  return (
    <div className="bg-slate-50 py-16 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 헤더 섹션 */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-sm font-bold text-blue-900 tracking-wider uppercase bg-blue-50 px-3 py-1.5 rounded-full inline-block mb-3">
            Hansol Quote & Consultation
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            신속 견적 및 도면 제작 의뢰
          </h2>
          <p className="text-slate-500 mt-3 text-base">
            원하시는 브러쉬 사양을 입력해 주시면 축적된 가공 설계 데이터를 바탕으로 최적의 솔루션을 제안해 드립니다.
          </p>
          <div className="h-1 w-12 bg-blue-900 mx-auto mt-4 rounded border-0"></div>
        </div>

        {/* 회원 여부 분기 탭 (문의 작성 vs 나의 이력 현황) */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex bg-slate-200/60 p-1.5 rounded-2xl border border-slate-300/40">
            <button
              onClick={() => setActiveSubTab('request')}
              id="subtab-request"
              className={`flex items-center space-x-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${
                activeSubTab === 'request'
                  ? 'bg-white text-slate-900 shadow-md border border-slate-200'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <FileCheck className="h-4 w-4 text-blue-900" />
              <span>견적 및 상담 요청하기</span>
            </button>
            <button
              onClick={() => {
                if (!currentUser) {
                  const confirmLogin = confirm('문의 내역을 확인하시려면 실시간 회원 확인이 필요합니다.\n로그인 창으로 이동할까요?');
                  if (confirmLogin) onOpenAuth();
                  return;
                }
                setActiveSubTab('history');
              }}
              id="subtab-history"
              className={`flex items-center space-x-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${
                activeSubTab === 'history'
                  ? 'bg-white text-slate-900 shadow-md border border-slate-200'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <History className="h-4 w-4 text-blue-900" />
              <span>나의 문의내역 ({currentUser ? userInquiries.length : 0})</span>
            </button>
          </div>
        </div>

        {/* 서브 탭 분기 렌더링 1. 상담 폼 양식 */}
        {activeSubTab === 'request' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* 좌측: 오프라인 direct 문의 안내 */}
            <div className="lg:col-span-4 space-y-6">
              
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
                <h3 className="font-bold text-[#0f172a] text-[17px] border-b border-slate-100 pb-3 flex items-center space-x-2">
                  <Phone className="h-5 w-5 text-blue-900" />
                  <span>실시간 직통 유선전화</span>
                </h3>
                <p className="text-slate-500 text-xs leading-relaxed">
                  도면이 없으시거나 설명이 가벼운 사안의 경우, 기재 양식을 건너뛰고 대표 번호로 즉시 전화 문의해 주시면 최고 조율 속도로 상담해 드립니다.
                </p>
                <div className="bg-blue-50 text-blue-950 p-4 rounded-xl border border-blue-100">
                  <span className="text-[10px] text-blue-900 uppercase font-bold tracking-wider block">모바일 최적화 대표 상담원</span>
                  <a href="tel:010-4610-3701" className="text-2xl font-black block mt-0.5 hover:underline">
                    010-4610-3701
                  </a>
                  <p className="text-[10px] text-slate-400 mt-1">평일 주말 무관 상시 연계 대기</p>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
                <h3 className="font-bold text-[#0f172a] text-[17px] border-b border-slate-100 pb-3 flex items-center space-x-2">
                  <Mail className="h-5 w-5 text-emerald-650" />
                  <span>도면 및 사진 메일 접수</span>
                </h3>
                <p className="text-slate-500 text-xs leading-relaxed">
                  자체 캐드(CAD) 파일이나 실측 단편 스케치 이미지가 있으실 경우, 대표 메일로 직접 전송해 주시면 당사 수동 체크 후 상세 견적을 드립니다.
                </p>
                <a
                  href="mailto:hansolbrush@daum.net"
                  className="w-full flex justify-center items-center space-x-2 bg-slate-900 hover:bg-blue-900 text-white py-3 rounded-xl text-xs font-bold transition-all shadow"
                >
                  <Mail className="h-4 w-4" />
                  <span>hansolbrush@daum.net</span>
                </a>
              </div>

              <div className="bg-amber-50 rounded-2xl p-6 border border-amber-205 shadow-sm space-y-4">
                <h3 className="font-bold text-amber-900 text-[16px] flex items-center space-x-2">
                  <ShieldAlert className="h-5 w-5 text-amber-600" />
                  <span>비회원 견적 작성 안내</span>
                </h3>
                <p className="text-amber-800 text-xs leading-relaxed">
                  간단한 단발성 견적 조회의 경우, 추가적인 계정 가입을 진행하지 않고도 guest 정보 입력을 통해 누구나 본 도구를 이용할 수 있습니다.
                </p>
                {!currentUser && (
                  <button
                    onClick={onOpenAuth}
                    className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-2.5 rounded-xl text-xs transition"
                  >
                    내 과거 내역 연동을 위한 회원가입
                  </button>
                )}
              </div>

            </div>

            {/* 우측: 제작상담 및 정밀 도표 기입 폼 */}
            <form onSubmit={handleSubmit} className="lg:col-span-8 bg-white rounded-2xl p-8 border border-slate-200 shadow-sm space-y-6">
              
              {submitSuccess && (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-xl text-xs sm:text-sm font-semibold flex items-center space-x-2">
                  <FileCheck className="h-5 w-5 text-emerald-650" />
                  <span>견적 요청서가 정상 접수되었습니다. 관리자 확인 후 기재하신 회신처로 빠른 보답 단가를 유선 연락 드리겠습니다!</span>
                </div>
              )}

              {selectedProductPreFill && (
                <div className="bg-blue-50 border border-blue-200 text-blue-900 p-4 rounded-xl text-xs flex items-center justify-between">
                  <div>
                    <span>📌 제품 갤러리의 <strong>[{selectedProductPreFill.name}]</strong> 사양이 아래 폼에 프리필 적용 중입니다.</span>
                  </div>
                  <button
                    type="button"
                    onClick={onClearPreFill}
                    className="text-xs text-blue-900 hover:text-blue-950 font-bold underline"
                  >
                    프리필 초기화
                  </button>
                </div>
              )}

              <div className="border-b border-slate-100 pb-4">
                <h3 className="font-extrabold text-[#0f172a] text-lg">기본 고객 정보</h3>
                <p className="text-slate-400 text-xs">안정적인 견적 회신을 위해 연락 가능한 정보를 꼭 입력해 주세요.</p>
              </div>

              {/* 기본 가입 정보 그리드 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">신청자 성함(담당자) *</label>
                  <input
                    type="text"
                    required
                    placeholder="예: 김한솔 과장"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-900 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">회신 연락처 *</label>
                  <input
                    type="tel"
                    required
                    placeholder="예: 010-0000-0000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-900 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">회사명 / 상호</label>
                  <input
                    type="text"
                    placeholder="예: 한솔정밀공업 (개인이면 공란)"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-900 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">이메일 주소</label>
                  <input
                    type="email"
                    placeholder="예: example@daum.net"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-900 focus:bg-white"
                  />
                </div>
              </div>

              {/* 브러쉬 정밀 설계 도표 규격정보 - 오차범위 없음 */}
              <div className="border-b border-slate-100 pt-4 pb-4">
                <h3 className="font-extrabold text-[#0f172a] text-lg">원하는 브러쉬 상세 치수 규격</h3>
                <p className="text-slate-400 text-xs">치수를 아시는 범위 내에서 입력해 주세요. 미기입 시 공백으로 두셔도 괜찮습니다.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-extrabold text-slate-650 mb-1">모 재질 (Brush Material)</label>
                  <input
                    type="text"
                    placeholder="예: 나일론, 스틸, 제전모"
                    value={material}
                    onChange={(e) => setMaterial(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-900 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-slate-650 mb-1">외경 지름 (Outer Diameter)</label>
                  <input
                    type="text"
                    placeholder="예: 200mm"
                    value={brushDiameter}
                    onChange={(e) => setBrushDiameter(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-900 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-slate-650 mb-1">내경(축경) 지름 (Inner/Core)</label>
                  <input
                    type="text"
                    placeholder="예: 50mm"
                    value={coreDiameter}
                    onChange={(e) => setCoreDiameter(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-900 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-slate-650 mb-1">노출 솔 길이 (Bristle Height)</label>
                  <input
                    type="text"
                    placeholder="예: 75mm (모장)"
                    value={bristleHeight}
                    onChange={(e) => setBristleHeight(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-900 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-slate-650 mb-1">전체 총 길이 (Total Length)</label>
                  <input
                    type="text"
                    placeholder="예: 1500mm (기장)"
                    value={totalLength}
                    onChange={(e) => setTotalLength(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-900 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-slate-650 mb-1">필요 주문수량 (Quantity) *</label>
                  <input
                    type="text"
                    placeholder="예: 5개 / 100개"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-900 focus:bg-white text-sans font-bold"
                  />
                </div>
              </div>

              {/* 기본 상세 내용 기재 */}
              <div className="border-b border-slate-100 pt-4 pb-4">
                <h3 className="font-extrabold text-[#0f172a] text-lg">상담 희망 내용</h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-1">
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">대분류 카테고리 *</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as BrushCategory)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-900"
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">상담 요청 요약 제목 *</label>
                  <input
                    type="text"
                    required
                    placeholder="예: 특수 세척용 롤 브러쉬 제작 문의"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-900 focus:bg-white font-bold text-slate-900"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">사용환경 및 요구 조건 상세 설명 *</label>
                <textarea
                  required
                  rows={6}
                  placeholder="예: 부품 고속 컨베이어 라인에서 가동되는 장비 속에 장착되어 알칼리성 화약 약품 세척 공정에 투입됩니다. 원사나 코어 부분이 쉽게 산화되지 않도록 제작이 가능한지, 수명 증대를 향한 한솔만의 배합 노하우가 적용되었으면 좋겠습니다."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-900 focus:bg-white leading-relaxed"
                />
              </div>

              {/* 제출 완료 버튼 */}
              <button
                type="submit"
                id="btn-submit-quote-form"
                className="w-full flex justify-center items-center space-x-2 bg-blue-900 hover:bg-blue-800 text-white py-4 rounded-xl text-base font-bold shadow-lg hover:shadow-blue-900/20 hover:-translate-y-0.5 transition-all duration-150 animate-pulse"
              >
                <span>제작 검토 견적서 접수 및 전송</span>
                <ArrowRight className="h-5 w-5" />
              </button>

            </form>

          </div>
        ) : (
          /* 내 문의내역 (회원 인증 시에만 렌더링) */
          <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm max-w-4xl mx-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-5 mb-6">
              <div className="flex items-center space-x-2">
                <UserCheck className="h-5 w-5 text-blue-900" />
                <span className="font-extrabold text-[#0f172a] text-[17px]">
                  {currentUser?.name} 님의 지난 제작 도면 문의 목록
                </span>
              </div>
              <span className="text-slate-400 text-xs">총 {userInquiries.length}건</span>
            </div>

            {userInquiries.length === 0 ? (
              <div className="text-center py-16 text-slate-500">
                <p className="font-semibold mb-1">최근 신청하신 견적 상담 내역이 없습니다.</p>
                <p className="text-xs text-slate-400">맞춤형 기획 양식을 채워 전송해 보세요!</p>
              </div>
            ) : (
              <div className="space-y-6">
                {userInquiries.map((inq) => (
                  <div
                    key={inq.id}
                    id={`inquiry-record-${inq.id}`}
                    className="border border-slate-200 rounded-2xl p-6 hover:border-blue-900/30 transition"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                      <div className="flex items-center space-x-2.5">
                        <span className="text-xs font-mono text-slate-400">#{inq.id}</span>
                        <span className="text-slate-300">|</span>
                        <span className="bg-slate-100 text-slate-800 text-xs font-bold px-2 py-0.5 rounded">
                          {inq.brushCategory}
                        </span>
                        <h4 className="font-bold text-slate-850 text-base">{inq.title}</h4>
                      </div>
                      
                      {/* 상태 뱃지 */}
                      <span
                        className={`text-xs font-bold px-3 py-1 rounded-full ${
                          inq.status === '답변완료'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-150'
                            : inq.status === '검토중'
                            ? 'bg-amber-50 text-amber-700 border border-amber-150'
                            : 'bg-slate-100 text-slate-650'
                        }`}
                      >
                        {inq.status}
                      </span>
                    </div>

                    <div className="text-slate-600 text-sm leading-relaxed whitespace-pre-line bg-slate-50 p-4.5 rounded-xl border border-slate-100 mb-4 font-sans">
                      {inq.content}
                    </div>

                    {/* 치수 스펙 박스 - 오차범위 전혀 노출 안함 */}
                    <div className="bg-slate-100/50 rounded-xl p-4 gap-4 grid grid-cols-2 sm:grid-cols-4 text-xs text-slate-600 mb-4 border border-slate-200/50">
                      <div>
                        <span className="text-slate-400 block font-semibold mb-0.5 font-sans">원사 재질</span>
                        <span className="text-slate-800 font-bold">{inq.specs.material}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block font-semibold mb-0.5 font-sans">외경 규격</span>
                        <span className="text-slate-800 font-bold">{inq.specs.brushDiameter}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block font-semibold mb-0.5 font-sans">노출 솔높이</span>
                        <span className="text-slate-800 font-bold">{inq.specs.bristleHeight}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block font-semibold mb-0.5 font-sans">제작 수량</span>
                        <span className="text-slate-800 font-bold">{inq.specs.quantity}</span>
                      </div>
                    </div>

                    {/* 관리자 회신 */}
                    {inq.adminResponse ? (
                      <div className="bg-blue-50 hover:bg-blue-100/30 border border-blue-150 rounded-xl p-5 text-sm transition">
                        <div className="font-bold text-blue-900 flex items-center space-x-1 mb-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-950"></span>
                          <span>한솔종합부러쉬 전문 엔지니어 검토 의견</span>
                        </div>
                        <p className="text-blue-950 font-medium leading-relaxed whitespace-pre-line font-sans">
                          {inq.adminResponse}
                        </p>
                      </div>
                    ) : (
                      <div className="text-slate-400 text-xs mt-2 italic flex items-center space-x-1">
                        <span>●</span>
                        <span>현재 한솔종합부러쉬 가공팀에서 도면 사양 및 마찰 범위를 시뮬레이션 중입니다. 빠른 견적 전화를 드리겠습니다.</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </div>

      {/* 모바일 최적화 고정 Sticky 퀵전화 / 퀵카톡 상담 바 */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col space-y-3.5 sm:hidden">
        {/* 카카오톡 버튼 - 카카오 상담 가상 트리거 */}
        <a
          href="https://open.kakao.com/o/hansolbrush"
          onClick={(e) => {
            e.preventDefault();
            alert('카카오톡 비즈니스 채널 "한솔종합부러쉬"로 연계 이동 예정입니다.\n도면 및 스펙 실측 사진을 카카오 친구찾기 후 보내시면 확인가능합니다.');
          }}
          className="flex items-center justify-center bg-yellow-450 hover:bg-yellow-500 text-yellow-950 p-4 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition"
          title="카카오톡 채팅 상담"
        >
          <MessageCircle className="h-6 w-6 fill-current" />
        </a>

        {/* 모바일 다이렉트 긴급전화 바로가기 */}
        <a
          href="tel:010-4610-3701"
          className="flex items-center justify-center bg-blue-900 hover:bg-blue-800 text-white p-4 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition animate-bounce"
          title="전화 바로 연결"
        >
          <Phone className="h-6 w-6 fill-current" />
        </a>
      </div>

    </div>
  );
}
