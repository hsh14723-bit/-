import React, { useState } from 'react';
import { SafeHtml } from 'react';
import {
  Settings,
  Lock,
  Brush,
  Plus,
  Trash2,
  Edit3,
  MailWarning,
  FileText,
  ToggleLeft,
  ToggleRight,
  RefreshCw,
  ArrowRight,
  TrendingUp,
  Sliders,
  CheckCircle,
  HelpCircle,
  FolderSync
} from 'lucide-react';
import { Product, BrushCategory, Inquiry, PopupItem, BannerSlide } from '../types';
import { brushSvgs } from '../data/initialData';

interface AdminPanelProps {
  products: Product[];
  onAddProduct: (product: Product) => void;
  onEditProduct: (product: Product) => void;
  onDeleteProduct: (id: string) => void;
  
  inquiries: Inquiry[];
  onUpdateInquiryStatus: (id: string, status: Inquiry['status'], response?: string) => void;
  
  popups: PopupItem[];
  onUpdatePopup: (index: number, updated: PopupItem) => void;
  
  banners: BannerSlide[];
  onUpdateBanner: (id: string, updated: BannerSlide) => void;
  
  onClose: () => void;
}

export default function AdminPanel({
  products,
  onAddProduct,
  onEditProduct,
  onDeleteProduct,
  inquiries,
  onUpdateInquiryStatus,
  popups,
  onUpdatePopup,
  banners,
  onUpdateBanner,
  onClose,
}: AdminPanelProps) {
  // 인증 관련 상태
  const [pin, setPin] = useState('');
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [authError, setAuthError] = useState('');

  // 현재 관리 탭 상태: 'products' | 'inquiries' | 'popups' | 'banners'
  const [adminTab, setAdminTab] = useState<'products' | 'inquiries' | 'popups' | 'banners'>('products');

  // 제품 폼 입력 상태
  const [editingProdId, setEditingProdId] = useState<string | null>(null);
  const [prodName, setProdName] = useState('');
  const [prodCategory, setProdCategory] = useState<BrushCategory>('롤 브러쉬');
  const [prodDesc, setProdDesc] = useState('');
  const [prodMaterial, setProdMaterial] = useState('');
  const [prodBrushHeight, setProdBrushHeight] = useState('');
  const [prodCoreMaterial, setProdCoreMaterial] = useState('');
  const [prodPurpose, setProdPurpose] = useState('');
  const [prodImagePreset, setProdImagePreset] = useState<'roll' | 'circular' | 'strip' | 'special' | 'custom'>('roll');
  const [customImageUrl, setCustomImageUrl] = useState('');

  // 문의 피드백 입력 상태
  const [selectedInqId, setSelectedInqId] = useState<string | null>(null);
  const [inqResponseText, setInqResponseText] = useState('');
  const [inqStatusSelect, setInqStatusSelect] = useState<Inquiry['status']>('검토중');

  // 1. PIN 패스워드 인증 처리 ("hansol1234" 로 설정)
  const handlePinAuth = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin === 'hansol1234' || pin === 'admin') {
      setIsAdminAuthenticated(true);
      setAuthError('');
    } else {
      setAuthError('올바른 관리자 PIN 비밀번호를 입력해 주세요. (힌트: hansol1234)');
    }
  };

  // 2. 새 제품 등록/수정 제출 처리
  const handleProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prodName || !prodDesc) {
      alert('제품명과 설명을 가김 없이 입력해 주십시오.');
      return;
    }

    const imageUrl = customImageUrl || brushSvgs[prodImagePreset];

    const targetProduct: Product = {
      id: editingProdId || 'prod-' + Date.now(),
      name: prodName,
      category: prodCategory,
      description: prodDesc,
      image: imageUrl,
      specs: {
        material: prodMaterial || '용도 맞춤 특수 가공 원사',
        brushHeight: prodBrushHeight || '25mm',
        coreMaterial: prodCoreMaterial || '강화 POM 사출',
        purpose: prodPurpose || '표면 먼지 실링 연마',
      },
    };

    if (editingProdId) {
      onEditProduct(targetProduct);
      alert('제품 스펙이 수정 완료되었습니다.');
    } else {
      onAddProduct(targetProduct);
      alert('새로운 브러쉬 제품이 성공적으로 카탈로그에 등록되었습니다.');
    }

    // 폼 초기화
    setEditingProdId(null);
    setProdName('');
    setProdDesc('');
    setProdMaterial('');
    setProdBrushHeight('');
    setProdCoreMaterial('');
    setProdPurpose('');
    setCustomImageUrl('');
  };

  // 기존 제품 수정 모드 트리거
  const handleStartEdit = (prod: Product) => {
    setEditingProdId(prod.id);
    setProdName(prod.name);
    setProdCategory(prod.category);
    setProdDesc(prod.description);
    setProdMaterial(prod.specs.material);
    setProdBrushHeight(prod.specs.brushHeight);
    setProdCoreMaterial(prod.specs.coreMaterial);
    setProdPurpose(prod.specs.purpose);
    setCustomImageUrl(prod.image.startsWith('data:image') ? '' : prod.image);
  };

  // 3. 문의 상태 및 엔지니어 의견 등록 처리
  const handleInquiryActionSubmit = (id: string) => {
    onUpdateInquiryStatus(id, inqStatusSelect, inqResponseText);
    alert('견적서 검토 의견 및 상태 정보가 성공적으로 반영되었습니다.');
    setSelectedInqId(null);
    setInqResponseText('');
  };

  const categories: BrushCategory[] = [
    '산업용 브러쉬',
    '롤 브러쉬',
    '원형 브러쉬',
    '특수 제작 브러쉬',
    '주문 제작 브러쉬',
  ];

  // 인증되지 않았을 시 잠금 화면 렌더링
  if (!isAdminAuthenticated) {
    return (
      <div className="fixed inset-0 z-50 bg-[#0f172a]/95 flex items-center justify-center p-4 backdrop-blur-sm">
        <div className="bg-white rounded-3xl max-w-md w-full p-8 shadow-2xl border border-slate-200">
          <div className="text-center space-y-4">
            <div className="bg-amber-100 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto text-amber-600">
              <Lock className="h-8 w-8" />
            </div>
            
            <h3 className="text-xl font-black text-slate-900 tracking-tight">
              한솔종합부러쉬 관리자 로그인
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              본 영역은 한솔 홈페이지 제품 관리, 신규 팝업 제어 및 접수된 견적 문의서를 검토하고 피드백 답장을 발송하는 전용 관리 센터입니다.
            </p>

            <form onSubmit={handlePinAuth} className="space-y-4 pt-4">
              <div>
                <label className="block text-left text-xs font-bold text-slate-650 mb-1">
                  보안 PIN 비밀번호를 입력해 주세요 *
                </label>
                <input
                  type="password"
                  required
                  placeholder="관리자 접근 비밀번호"
                  value={pin}
                  onChange={(e) => {
                    setPin(e.target.value);
                    setAuthError('');
                  }}
                  className="w-full bg-slate-50 text-center border font-mono tracking-widest text-lg border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              {authError && (
                <p className="text-xs text-rose-600 font-semibold text-center animate-shake">
                  ⚠️ {authError}
                </p>
              )}

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 py-3 rounded-xl text-sm font-bold transition"
                >
                  메인으로 돌아가기
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-sky-600 hover:bg-sky-500 text-white py-3 rounded-xl text-sm font-bold shadow-md transition"
                >
                  인증 및 진입
                </button>
              </div>
            </form>
            
            <p className="text-[10px] text-slate-400 font-mono">
              ※ 시스템 테스트용 기본 PIN: <span className="font-bold underline text-slate-500">hansol1234</span> 또는 <span className="font-bold underline text-slate-500">admin</span>
            </p>
          </div>
        </div>
      </div>
    );
  }

  // 관리자 대시보드 통계 계산
  const pendingInqCount = inquiries.filter((i) => i.status === '대기중').length;
  const reviewedInqCount = inquiries.filter((i) => i.status === '검토중').length;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900 text-slate-100 overflow-y-auto flex flex-col font-sans">
      
      {/* 관리 헤더 */}
      <header className="sticky top-0 z-10 bg-slate-950 border-b border-slate-800 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="bg-amber-500 text-slate-950 p-2 rounded-lg">
            <Settings className="h-5 w-5 animate-spin-slow" />
          </div>
          <div>
            <span className="font-black text-base text-white block">한솔종합부러쉬 통합 관리 시스템</span>
            <span className="text-[10px] text-amber-400 font-mono uppercase tracking-wide">Hansol Private Administrative suite</span>
          </div>
        </div>

        <button
          onClick={onClose}
          className="bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white px-4 py-2 rounded-xl text-xs font-bold shadow transition"
        >
          관리자 모드 종료
        </button>
      </header>

      {/* 종합 현황 요약 벤토 보드 */}
      <div className="max-w-7xl mx-auto px-6 py-6 w-full grid grid-cols-1 sm:grid-cols-4 gap-4">
        
        <div className="bg-slate-950/40 border border-slate-800/80 rounded-2xl p-5 flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 block font-semibold">총 등록 카탈로그 제품</span>
            <h3 className="text-2xl font-black text-white mt-1">{products.length}건</h3>
          </div>
          <Brush className="h-8 w-8 text-sky-400 opacity-60" />
        </div>

        <div className="bg-slate-950/40 border border-slate-800/80 rounded-2xl p-5 flex items-center justify-between bg-amber-900/10">
          <div>
            <span className="text-xs text-amber-300 block font-semibold">답변 대기 도면문의</span>
            <h3 className="text-2xl font-black text-amber-400 mt-1">{pendingInqCount}건</h3>
          </div>
          <MailWarning className="h-8 w-8 text-amber-400 opacity-60" />
        </div>

        <div className="bg-slate-950/40 border border-slate-800/80 rounded-2xl p-5 flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 block font-semibold">기획 검토 중 건수</span>
            <h3 className="text-2xl font-black text-slate-200 mt-1">{reviewedInqCount}건</h3>
          </div>
          <FolderSync className="h-8 w-8 text-emerald-400 opacity-60" />
        </div>

        <div className="bg-slate-950/40 border border-slate-800/80 rounded-2xl p-5 flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 block font-semibold">공지/이벤트 팝업 활성수</span>
            <h3 className="text-2xl font-black text-white mt-1">{popups.filter(p => p.isActive).length}개</h3>
          </div>
          <TrendingUp className="h-8 w-8 text-amber-500 opacity-60" />
        </div>

      </div>

      {/* 내부 보조 관리 탭 스위치 */}
      <div className="max-w-7xl mx-auto px-6 w-full flex border-b border-slate-800 mb-6">
        <button
          onClick={() => setAdminTab('products')}
          className={`px-5 py-4 text-sm font-bold transition border-b-2 ${
            adminTab === 'products'
              ? 'border-sky-500 text-sky-400'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          📋 카탈로그 제품 추가/수정
        </button>
        <button
          onClick={() => setAdminTab('inquiries')}
          className={`px-5 py-4 text-sm font-bold transition border-b-2 relative ${
            adminTab === 'inquiries'
              ? 'border-sky-500 text-sky-400'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          ✉️ 사양별 도면문의서 관리
          {pendingInqCount > 0 && (
            <span className="absolute top-2 right-1.5 bg-amber-500 text-slate-950 text-[10px] px-1.5 py-0.5 rounded-full font-black animate-pulse">
              {pendingInqCount}
            </span>
          )}
        </button>
        <button
          onClick={() => setAdminTab('popups')}
          className={`px-5 py-4 text-sm font-bold transition border-b-2 ${
            adminTab === 'popups'
              ? 'border-sky-500 text-sky-400'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          👁️ 인앱 긴급 팝업 관리
        </button>
        <button
          onClick={() => setAdminTab('banners')}
          className={`px-5 py-4 text-sm font-bold transition border-b-2 ${
            adminTab === 'banners'
              ? 'border-sky-500 text-sky-400'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          🎪 메인 배너 카피 수정
        </button>
      </div>

      {/* 본 관리 컨텐츠 영역 */}
      <main className="max-w-7xl mx-auto px-6 pb-24 w-full flex-1">
        
        {/* 모듈 1: 제품 관리 */}
        {adminTab === 'products' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-fade-in">
            {/* 좌측: 제품 등록 / 수정 폼 */}
            <form onSubmit={handleProductSubmit} className="lg:col-span-5 bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-4">
              <h3 className="font-extrabold text-base border-b border-slate-800 pb-3 text-sky-400 flex items-center space-x-1.5">
                <Plus className="h-4 w-4" />
                <span>{editingProdId ? '기존 브러쉬 정보 수정 가공' : '새로운 공정 브러쉬 추가 등록'}</span>
              </h3>

              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1">제품 한글 및 영문 정식명 *</label>
                <input
                  type="text"
                  required
                  placeholder="예: 클리닝 초미세 돈모 휠 브러쉬"
                  value={prodName}
                  onChange={(e) => setProdName(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3.5 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1">대분류 카테고리</label>
                  <select
                    value={prodCategory}
                    onChange={(e) => setProdCategory(e.target.value as BrushCategory)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2 py-2 text-sm text-white focus:outline-none"
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1">기본 추천 모장(솔높이)</label>
                  <input
                    type="text"
                    placeholder="예: 35mm"
                    value={prodBrushHeight}
                    onChange={(e) => setProdBrushHeight(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3.5 py-2 text-sm text-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1">브러쉬 코어가공 재질 정보</label>
                <input
                  type="text"
                  placeholder="예: 고강도 MC나일론 블록"
                  value={prodCoreMaterial}
                  onChange={(e) => setProdCoreMaterial(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3.5 py-2 text-sm text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1">솔 입식 원사 재질 정보 (Material)</label>
                <input
                  type="text"
                  placeholder="예: 탄소섬유 정전기방지 제전모"
                  value={prodMaterial}
                  onChange={(e) => setProdMaterial(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3.5 py-2 text-sm text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1">브러쉬 제품 상세 소개설명 *</label>
                <textarea
                  required
                  rows={3}
                  placeholder="이 브러쉬 장치의 구체적인 마찰 장점이나 수명 주기 특징을 소개해 주세요."
                  value={prodDesc}
                  onChange={(e) => setProdDesc(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg p-3 text-sm text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1">주요 기계 가공 용도</label>
                <input
                  type="text"
                  placeholder="예: 전자 회로 기판 잔유 스케일 세척"
                  value={prodPurpose}
                  onChange={(e) => setProdPurpose(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3.5 py-2 text-sm text-white focus:outline-none"
                />
              </div>

              {/* 이미지 가이드라인 프리셋 선택 */}
              <div className="border-t border-slate-800 pt-4">
                <label className="block text-xs font-bold text-sky-400 mb-2">
                  제품 가이드라인 시각용 그래픽 선택
                </label>
                <div className="grid grid-cols-5 gap-2">
                  {(['roll', 'circular', 'strip', 'special', 'custom'] as const).map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => {
                        setProdImagePreset(preset);
                        setCustomImageUrl('');
                      }}
                      className={`text-[10px] font-bold p-1 rounded hover:bg-slate-800 border transition ${
                        prodImagePreset === preset && !customImageUrl
                          ? 'bg-sky-900 border-sky-500 text-white'
                          : 'bg-slate-900 border-slate-800 text-slate-400'
                      }`}
                    >
                      {preset.toUpperCase()}
                    </button>
                  ))}
                </div>
                <div className="mt-3.5">
                  <label className="block text-[10px] font-bold text-slate-455 mb-1">또는 인터넷 이미지 주소(URL) 기입</label>
                  <input
                    type="url"
                    placeholder="https://images.unsplash.com/..."
                    value={customImageUrl}
                    onChange={(e) => setCustomImageUrl(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none font-mono"
                  />
                </div>
              </div>

              <div className="flex gap-2.5 pt-2">
                {editingProdId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingProdId(null);
                      setProdName('');
                      setProdDesc('');
                      setProdMaterial('');
                      setProdBrushHeight('');
                      setProdCoreMaterial('');
                      setProdPurpose('');
                      setCustomImageUrl('');
                    }}
                    className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold py-2.5 rounded-lg text-xs"
                  >
                    수정 취소
                  </button>
                )}
                <button
                  type="submit"
                  className="flex-1 bg-sky-600 hover:bg-sky-500 text-white font-bold py-2.5 rounded-lg text-xs transition"
                >
                  {editingProdId ? '수정정보 확정 저장' : '새로운 제품 추가등록'}
                </button>
              </div>
            </form>

            {/* 우측: 기존 카탈로그 목록 */}
            <div className="lg:col-span-7 bg-slate-950 p-6 rounded-2xl border border-slate-800">
              <h3 className="font-extrabold text-base border-b border-slate-800 pb-3 text-slate-300 mb-4">
                현재 활성화된 카탈로그 목록 ({products.length}개)
              </h3>

              <div className="space-y-3 max-h-[580px] overflow-y-auto pr-2 scrollbar-none">
                {products.map((prod) => (
                  <div
                    key={prod.id}
                    className="bg-slate-900/55 border border-slate-805/80 p-4 rounded-xl flex items-center justify-between gap-4"
                  >
                    {/* 미니 썸네일 */}
                    <div className="w-12 h-12 bg-slate-950 rounded overflow-hidden shrink-0 flex items-center justify-center p-0.5 border border-slate-800">
                      <img src={prod.image} alt="" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-1.5">
                        <span className="bg-slate-800 text-[10px] text-sky-400 font-bold px-1.5 py-0.5 rounded">
                          {prod.category}
                        </span>
                        <h4 className="font-bold text-sm text-slate-200 truncate">{prod.name}</h4>
                      </div>
                      <p className="text-slate-500 text-xs truncate mt-0.5">{prod.description}</p>
                    </div>

                    <div className="flex items-center space-x-2.5">
                      <button
                        onClick={() => handleStartEdit(prod)}
                        className="p-2 text-slate-400 hover:text-sky-400 rounded-lg hover:bg-slate-800 transition"
                        title="제품 스펙 수정"
                      >
                        <Edit3 className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => {
                          if (confirm('정말로 이 제품을 카탈로그에서 삭제하시겠습니까?')) {
                            onDeleteProduct(prod.id);
                          }
                        }}
                        className="p-2 text-slate-400 hover:text-rose-500 rounded-lg hover:bg-slate-850 transition"
                        title="카탈로그 삭제"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 모듈 2: 문의 관리 */}
        {adminTab === 'inquiries' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-fade-in">
            {/* 좌측: 도면문의 목록 일람 */}
            <div className="lg:col-span-6 bg-slate-950 p-6 rounded-2xl border border-slate-800">
              <h3 className="font-extrabold text-base border-b border-slate-800 pb-3 text-slate-350 mb-4 flex justify-between items-center">
                <span>실시간 수신된 도면문의 목록</span>
                <span className="text-xs bg-slate-800 text-slate-400 px-2 py-0.5 rounded font-mono">
                  TOTAL : {inquiries.length}건
                </span>
              </h3>

              <div className="space-y-3.5 max-h-[580px] overflow-y-auto pr-2 scrollbar-none">
                {inquiries.map((inq) => (
                  <div
                    key={inq.id}
                    id={`admin-inquiry-row-${inq.id}`}
                    onClick={() => {
                      setSelectedInqId(inq.id);
                      setInqResponseText(inq.adminResponse || '');
                      setInqStatusSelect(inq.status);
                    }}
                    className={`p-4 rounded-xl border transition cursor-pointer text-left ${
                      selectedInqId === inq.id
                        ? 'bg-slate-800 border-sky-500 shadow-md'
                        : 'bg-slate-900 border-slate-800/80 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <span className="text-[10px] font-mono text-slate-500">#{inq.id}</span>
                        <span className="bg-slate-800 text-[10px] text-slate-400 py-0.5 px-1.5 rounded">
                          {inq.brushCategory}
                        </span>
                      </div>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          inq.status === '답변완료'
                            ? 'bg-emerald-950/40 text-emerald-400 border border-emerald-800/40'
                            : inq.status === '검토중'
                            ? 'bg-amber-955/40 text-amber-400 border border-amber-800/40'
                            : 'bg-slate-800 text-slate-400'
                        }`}
                      >
                        {inq.status}
                      </span>
                    </div>

                    <h4 className="font-bold text-sm text-slate-205 truncate">{inq.title}</h4>
                    
                    <div className="flex items-center justify-between text-[11px] text-slate-500 mt-2.5">
                      <span>{inq.company ? `${inq.company} (${inq.name})` : inq.name}</span>
                      <span>{new Date(inq.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 우측: 선택된 치수 문의서 검토 및 회신 의견 기입창 */}
            <div className="lg:col-span-6">
              {selectedInqId ? (
                (() => {
                  const currentInq = inquiries.find((i) => i.id === selectedInqId);
                  if (!currentInq) return null;
                  return (
                    <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-6 text-left animate-fade-in" id="admin-inquiry-detail">
                      
                      <div className="border-b border-slate-800 pb-4">
                        <div className="flex justify-between items-start">
                          <span className="text-xs bg-sky-900/45 text-sky-400 font-bold px-2 py-1 rounded">
                            {currentInq.brushCategory} 견적조회
                          </span>
                          <span className="text-xs font-mono text-slate-500">
                            접수: {new Date(currentInq.createdAt).toLocaleString()}
                          </span>
                        </div>
                        <h3 className="font-black text-lg text-white mt-2.5 leading-snug">{currentInq.title}</h3>
                      </div>

                      {/* 고객 기본 프로필 */}
                      <div className="grid grid-cols-2 gap-4 text-xs bg-slate-900/60 p-4 rounded-xl border border-slate-850">
                        <div>
                          <span className="text-slate-500 block">신청회사</span>
                          <span className="font-bold text-slate-300 mt-0.5 block">{currentInq.company || '기입 안함'}</span>
                        </div>
                        <div>
                          <span className="text-slate-500 block">담당자 이름</span>
                          <span className="font-bold text-slate-300 mt-0.5 block">{currentInq.name}</span>
                        </div>
                        <div>
                          <span className="text-slate-500 block">전화연락처</span>
                          <a href={`tel:${currentInq.phone}`} className="font-bold text-sky-400 hover:underline mt-0.5 block">
                            {currentInq.phone}
                          </a>
                        </div>
                        <div>
                          <span className="text-slate-500 block">회신 이메일</span>
                          <span className="font-bold text-slate-300 mt-0.5 block">{currentInq.email || '기입 안함'}</span>
                        </div>
                      </div>

                      {/* 치수 규격 인자 일람 */}
                      <div>
                        <h4 className="text-xs font-bold text-sky-400 uppercase tracking-wider mb-2">
                          측정 규격 치수 상세표 (CAD SPECIFICATION)
                        </h4>
                        
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs bg-slate-900 p-3.5 rounded-xl border border-slate-850">
                          <div>
                            <span className="text-slate-500">솔 원사재질:</span>
                            <span className="font-bold text-slate-300 ml-1.5">{currentInq.specs.material}</span>
                          </div>
                          <div>
                            <span className="text-slate-500">브러쉬 외경:</span>
                            <span className="font-bold text-slate-300 ml-1.5">{currentInq.specs.brushDiameter}</span>
                          </div>
                          <div>
                            <span className="text-slate-500">내경/축경:</span>
                            <span className="font-bold text-slate-300 ml-1.5">{currentInq.specs.coreDiameter}</span>
                          </div>
                          <div>
                            <span className="text-slate-500">노출 모장:</span>
                            <span className="font-bold text-slate-300 ml-1.5">{currentInq.specs.bristleHeight}</span>
                          </div>
                          <div>
                            <span className="text-slate-500">체결 기장:</span>
                            <span className="font-bold text-slate-300 ml-1.5">{currentInq.specs.totalLength}</span>
                          </div>
                          <div>
                            <span className="text-slate-500">의뢰 수량:</span>
                            <span className="font-bold text-emerald-400 ml-1.5">{currentInq.specs.quantity}</span>
                          </div>
                        </div>
                      </div>

                      {/* 내용 본문 */}
                      <div className="bg-slate-900/35 p-4 rounded-xl border border-slate-850/70 text-xs leading-relaxed text-slate-300 whitespace-pre-wrap">
                        {currentInq.content}
                      </div>

                      {/* 의견 기입 영역 */}
                      <div className="border-t border-slate-800 pt-5 space-y-4">
                        <div className="flex gap-4 items-center">
                          <label className="text-xs font-bold text-slate-400">처리 상태 분류:</label>
                          <div className="flex gap-2">
                            {(['대기중', '검토중', '답변완료'] as const).map((stat) => (
                              <button
                                key={stat}
                                type="button"
                                onClick={() => setInqStatusSelect(stat)}
                                className={`text-xs font-semibold px-3 py-1 rounded-md border transition ${
                                  inqStatusSelect === stat
                                    ? 'bg-amber-550 border-amber-500 text-slate-950 font-bold'
                                    : 'bg-slate-900 border-slate-800 text-slate-450 hover:bg-slate-800'
                                }`}
                              >
                                {stat}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-400 mb-1.5">
                            한솔 가공팀 엔지니어 검토 피드백 기재창 *
                          </label>
                          <textarea
                            rows={4}
                            placeholder="사용자 마이페이지 및 이메일로 송출될 최종 기술 의견서 내용을 상세히 채워주세요."
                            value={inqResponseText}
                            onChange={(e) => setInqResponseText(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-800 rounded-lg p-3 text-xs text-white leading-relaxed focus:outline-none focus:ring-2 focus:ring-sky-500"
                          />
                        </div>

                        <button
                          onClick={() => handleInquiryActionSubmit(currentInq.id)}
                          className="w-full bg-sky-600 hover:bg-sky-500 text-white font-bold py-3 rounded-lg text-xs tracking-wide shadow"
                        >
                          답변 검토의견 전송 및 상태 갱신
                        </button>
                      </div>

                    </div>
                  );
                })()
              ) : (
                <div className="bg-slate-950/60 p-12 border border-slate-800 rounded-2xl flex flex-col justify-center items-center text-center text-slate-500">
                  <FileText className="h-10 w-10 text-slate-600 mb-4" />
                  <p className="font-semibold mb-1">상세 검토할 문의서를 선택해 주십시오.</p>
                  <p className="text-xs">치수 도표 판독 전용창이 활성화됩니다.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* 모듈 3: 팝업 관리 */}
        {adminTab === 'popups' && (
          <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 max-w-2xl mx-auto animate-fade-in text-left">
            <h3 className="font-extrabold text-base border-b border-slate-800 pb-3 text-slate-300 mb-6 flex justify-between items-center">
              <span>인앱 공지 팝업 긴급 제어판</span>
            </h3>

            <div className="space-y-6">
              {popups.map((pop, idx) => (
                <div key={pop.id} className="bg-slate-900 p-5 rounded-xl border border-slate-800 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="bg-slate-800 text-xs px-2 py-0.5 rounded text-amber-400 font-mono">
                      POPUP ID : {pop.id}
                    </span>
                    
                    {/* 활성/비활성 토글 */}
                    <button
                      type="button"
                      onClick={() => onUpdatePopup(idx, { ...pop, isActive: !pop.isActive })}
                      className="flex items-center space-x-1.5 focus:outline-none"
                    >
                      {pop.isActive ? (
                        <span className="flex items-center text-emerald-400 text-xs font-bold font-sans">
                          <span className="inline-block w-2 h-2 rounded-full bg-emerald-450 mr-1.5 animate-pulse"></span>
                          실시간 노출 중
                          <ToggleRight className="h-6 w-6 ml-1.5 text-emerald-400" />
                        </span>
                      ) : (
                        <span className="flex items-center text-slate-500 text-xs font-bold font-sans">
                          대기중 (꺼짐)
                          <ToggleLeft className="h-6 w-6 ml-1.5 text-slate-700" />
                        </span>
                      )}
                    </button>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 mb-1">팝업 제목 타이틀</label>
                      <input
                        type="text"
                        value={pop.title}
                        onChange={(e) => onUpdatePopup(idx, { ...pop, title: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 mb-1">상세 안내 공지 본문 내용</label>
                      <textarea
                        rows={4}
                        value={pop.content}
                        onChange={(e) => onUpdatePopup(idx, { ...pop, content: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs text-white leading-relaxed"
                      />
                    </div>
                  </div>
                  
                  <div className="text-[10px] text-slate-500 italic mt-1 bg-slate-950 p-2.5 rounded">
                    📌 본 알림은 사용자가 ‘오늘 하루 보지 않기’를 마찰하지 않는 이상 홈페이지 로딩 시 중앙에 오버레이 팝업으로 연계 돌출됩니다.
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 모듈 4: 슬라이드 배너 관리 */}
        {adminTab === 'banners' && (
          <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 max-w-3xl mx-auto animate-fade-in text-left">
            <h3 className="font-extrabold text-base border-b border-slate-800 pb-3 text-sky-400 mb-6">
              메인페이지 비주얼 배너 슬라이드 문구 및 배경 관리
            </h3>

            <div className="space-y-8">
              {banners.map((slide, idx) => (
                <div key={slide.id} className="bg-slate-900 p-6 rounded-xl border border-slate-800 space-y-4">
                  <span className="bg-slate-950 text-xs px-2 py-0.5 rounded text-sky-400 font-mono">
                    SLIDER BANNER #{idx + 1}
                  </span>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 mb-1">메인 볼드 타이틀 (카피 문구) *</label>
                      <textarea
                        rows={2}
                        value={slide.title}
                        onChange={(e) => onUpdateBanner(slide.id, { ...slide, title: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-805 rounded-lg p-2.5 text-xs text-white font-extrabold"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 mb-1">보조 설명 문구 (서브 카피) *</label>
                      <textarea
                        rows={2}
                        value={slide.subtitle}
                        onChange={(e) => onUpdateBanner(slide.id, { ...slide, subtitle: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-805 rounded-lg p-2.5 text-xs text-white leading-relaxed"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="sm:col-span-2">
                      <label className="block text-[10px] font-bold text-slate-400 mb-1">배경 이미지 주소(Unsplash 등)</label>
                      <input
                        type="text"
                        value={slide.image}
                        onChange={(e) => onUpdateBanner(slide.id, { ...slide, image: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-805 rounded-lg px-3 py-1.5 text-xs text-white font-mono"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 mb-1">CTA 액션 버튼 이름</label>
                      <input
                        type="text"
                        value={slide.ctaText}
                        onChange={(e) => onUpdateBanner(slide.id, { ...slide, ctaText: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-805 rounded-lg px-3 py-1.5 text-xs text-white"
                      />
                    </div>
                  </div>

                  <div className="aspect-[4/1] w-full bg-slate-950 rounded-lg overflow-hidden relative">
                    <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${slide.image})` }} />
                    <div className="absolute inset-0 bg-black/60 flex items-center p-3 text-xs font-bold text-slate-200">
                      💡 배너 적용 미리보기
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </main>
    </div>
  );
}
