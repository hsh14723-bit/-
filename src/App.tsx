import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User, Product, BannerSlide, PopupItem, Inquiry, BrushCategory } from './types';
import {
  initialProducts,
  initialBanners,
  initialPopups,
  initialInquiries
} from './data/initialData';

// 컴포넌트 임포트
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import ProductSection from './components/ProductSection';
import Manufacturing from './components/Manufacturing';
import InquiryForm from './components/InquiryForm';
import Footer from './components/Footer';
import Popup from './components/Popup';
import AdminPanel from './components/AdminPanel';
import UserPanel from './components/UserPanel';

// 아이콘 임포트
import { CheckCircle2, ShieldCheck, Mail, ArrowUpRight, HelpCircle, PhoneCall, ExternalLink, Settings } from 'lucide-react';

export default function App() {
  // 1. 코어 데이터 로컬 스토리지 동기화 설계
  const [activeTab, setActiveTab] = useState<string>('home');
  const [products, setProducts] = useState<Product[]>([]);
  const [banners, setBanners] = useState<BannerSlide[]>([]);
  const [popups, setPopups] = useState<PopupItem[]>([]);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  
  // 인증 유저 
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  // 모달 제어 상태
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  // 팝업 제어 상태 (오늘 하루 안보기 설정 검토)
  const [activePopup, setActivePopup] = useState<PopupItem | null>(null);

  // 제품 카탈로그 -> 견적문의 프리필 전이 상태 기어
  const [prefilledProduct, setPrefilledProduct] = useState<{
    name: string;
    category: BrushCategory;
    specs: any;
  } | null>(null);

  // 2. 컴포넌트 마운트 시 로컬 가동
  useEffect(() => {
    // 가상의 로컬 데이터베이스 로드
    const storedProducts = localStorage.getItem('hansol_products');
    const storedBanners = localStorage.getItem('hansol_banners');
    const storedPopups = localStorage.getItem('hansol_popups');
    const storedInquiries = localStorage.getItem('hansol_inquiries');
    const storedUsers = localStorage.getItem('hansol_users');
    const storedCurrentUser = localStorage.getItem('hansol_current_user');

    if (storedProducts) {
      setProducts(JSON.parse(storedProducts));
    } else {
      setProducts(initialProducts);
      localStorage.setItem('hansol_products', JSON.stringify(initialProducts));
    }

    if (storedBanners) {
      setBanners(JSON.parse(storedBanners));
    } else {
      setBanners(initialBanners);
      localStorage.setItem('hansol_banners', JSON.stringify(initialBanners));
    }

    if (storedPopups) {
      setPopups(JSON.parse(storedPopups));
    } else {
      setPopups(initialPopups);
      localStorage.setItem('hansol_popups', JSON.stringify(initialPopups));
    }

    if (storedInquiries) {
      setInquiries(JSON.parse(storedInquiries));
    } else {
      setInquiries(initialInquiries);
      localStorage.setItem('hansol_inquiries', JSON.stringify(initialInquiries));
    }

    // 기본 가상 회원 구성
    if (storedUsers) {
      setUsers(JSON.parse(storedUsers));
    } else {
      const defaultUsers: User[] = [
        {
          id: 'usr-1',
          email: 'partner@daum.net',
          name: '김대덕',
          phone: '010-1234-5678',
          company: '대화정밀테크',
          role: 'user',
        },
      ];
      setUsers(defaultUsers);
      localStorage.setItem('hansol_users', JSON.stringify(defaultUsers));
    }

    if (storedCurrentUser) {
      setCurrentUser(JSON.parse(storedCurrentUser));
    }
  }, []);

  // 3. 오늘 하루 보지 않기 제외 대상 팝업 필터링 연쇄 개시
  useEffect(() => {
    if (popups.length === 0) return;
    
    // 첫 활성형 팝업 선발
    const livePopup = popups.find((p) => p.isActive);
    if (!livePopup) {
      setActivePopup(null);
      return;
    }

    // 만료 시간 체크
    const dismissKey = `popup_dismissed_${livePopup.id}`;
    const dismissedExpiry = localStorage.getItem(dismissKey);
    
    if (dismissedExpiry) {
      const isExpired = Date.now() > parseInt(dismissedExpiry, 10);
      if (!isExpired) {
        // 아직 24시간 미경과 시 출력 잠금
        setActivePopup(null);
        return;
      } else {
        localStorage.removeItem(dismissKey);
      }
    }

    setActivePopup(livePopup);
  }, [popups]);

  // 4. 제품 관련 조작 함수군 (Admin 연계)
  const handleAddProduct = (newProd: Product) => {
    const updated = [newProd, ...products];
    setProducts(updated);
    localStorage.setItem('hansol_products', JSON.stringify(updated));
  };

  const handleEditProduct = (editedProd: Product) => {
    const updated = products.map((p) => (p.id === editedProd.id ? editedProd : p));
    setProducts(updated);
    localStorage.setItem('hansol_products', JSON.stringify(updated));
  };

  const handleDeleteProduct = (prodId: string) => {
    const updated = products.filter((p) => p.id !== prodId);
    setProducts(updated);
    localStorage.setItem('hansol_products', JSON.stringify(updated));
  };

  // 5. 문의 및 상담 등록 처리
  const handleRegisterInquiry = (inquiryData: Omit<Inquiry, 'id' | 'status' | 'createdAt'>) => {
    const newInquiry: Inquiry = {
      ...inquiryData,
      id: 'inq-' + (1000 + inquiries.length + 1).toString(),
      status: '대기중',
      createdAt: new Date().toISOString(),
    };

    const updated = [newInquiry, ...inquiries];
    setInquiries(updated);
    localStorage.setItem('hansol_inquiries', JSON.stringify(updated));
  };

  // 관리자 답변 기재 및 상태 변경
  const handleUpdateInquiryStatus = (id: string, status: Inquiry['status'], responseText?: string) => {
    const updated = inquiries.map((inq) => {
      if (inq.id === id) {
        return {
          ...inq,
          status,
          adminResponse: responseText,
        };
      }
      return inq;
    });
    setInquiries(updated);
    localStorage.setItem('hansol_inquiries', JSON.stringify(updated));
  };

  // 6. 팝업 상태 조작 (Admin 연계)
  const handleUpdatePopup = (index: number, updatedItem: PopupItem) => {
    const updated = [...popups];
    updated[index] = updatedItem;
    setPopups(updated);
    localStorage.setItem('hansol_popups', JSON.stringify(updated));
  };

  // 7. 배너 정보 수정 조작 (Admin 연계)
  const handleUpdateBanner = (id: string, updatedItem: BannerSlide) => {
    const updated = banners.map((b) => (b.id === id ? updatedItem : b));
    setBanners(updated);
    localStorage.setItem('hansol_banners', JSON.stringify(updated));
  };

  // 8. 인증 처리 함수군
  const handleRegisterUser = (newUser: User) => {
    const updated = [newUser, ...users];
    setUsers(updated);
    localStorage.setItem('hansol_users', JSON.stringify(updated));
  };

  const handleLoginSuccess = (user: User) => {
    setCurrentUser(user);
    localStorage.setItem('hansol_current_user', JSON.stringify(user));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('hansol_current_user');
    alert('로그아웃 되었습니다. 주말 무관 상시 연계 대기에 감사드립니다.');
    setActiveTab('home');
  };

  // 9. 제품소개에서 특정 브러쉬 사양으로 바로 견적의뢰 시 가용
  const handleSelectInquiryProduct = (product: Product) => {
    setPrefilledProduct({
      name: product.name,
      category: product.category,
      specs: product.specs,
    });
    // 견적문의 탭으로 강제 이동
    setActiveTab('inquiry');
    window.scrollTo({ top: 380, behavior: 'smooth' });
  };

  // 유저 개인 계정별 작성한 문의만 발췌
  const userFilteredInquiries = inquiries.filter(
    (inq) => currentUser && inq.userId === currentUser.id
  );

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between selection:bg-sky-500 selection:text-white">
      
      {/* 글로벌 네비게이션 */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        currentUser={currentUser}
        onLogout={handleLogout}
        onOpenAuth={() => setIsAuthOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
      />

      {/* 대화형 메인 영역 - 모션 페이드 아웃 라우트 트랙 전환 */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="w-full"
          >
            {activeTab === 'home' && (
              <div>
                {/* 메인 풀스크린 캐러셀 배너 */}
                <Hero banners={banners} onCtaClick={setActiveTab} />
                
                {/* 회사 요약 카드 섹션 */}
                <About />
                
                {/* 오차범위 전혀 노출 없이 완결한 개발 역량 설명 */}
                <Manufacturing />

                {/* 대표 제품 가이드 샘플 소개 (미니 제품 섹션) */}
                <div className="bg-slate-50 py-16 border-t border-slate-200">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h3 className="text-xl sm:text-2xl font-black text-slate-900 mb-2">
                      한솔종합부러쉬 제품 갤러리 엿보기
                    </h3>
                    <p className="text-slate-500 text-xs sm:text-sm max-w-xl mx-auto mb-10">
                      수많은 산업 파트 현장에서 신도가 입증되었습니다. 전체 치수와 소재 배합은 기업별 1:1 맞춤 설계로 개시됩니다.
                    </p>
                    
                    {/* 카드 3종 가벼운 표시 */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-10">
                      {products.slice(0, 3).map((p) => (
                        <div key={p.id} className="bg-white border p-6 rounded-2xl flex flex-col items-center">
                          <img src={p.image} alt="" className="h-40 w-40 object-contain rounded-xl mb-4" />
                          <span className="bg-slate-150 text-[10px] text-slate-650 px-2.5 py-0.5 rounded-full font-bold mb-2">
                            {p.category}
                          </span>
                          <h4 className="font-extrabold text-slate-900 text-sm mb-2">{p.name}</h4>
                          <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">{p.description}</p>
                        </div>
                      ))}
                    </div>

                    <button
                      onClick={() => {
                        setActiveTab('products');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="bg-blue-900 hover:bg-blue-800 text-white font-bold px-7 py-3 rounded-xl text-sm transition shadow-md"
                    >
                      전체 브러쉬 카탈로그 및 사양 비교하기
                    </button>
                  </div>
                </div>

                {/* 상담 유도 CTA 배리언트 */}
                <section className="bg-slate-900 text-slate-100 py-16 text-center border-t border-slate-950 relative overflow-hidden">
                  <div className="absolute inset-0 bg-slate-950/20" />
                  <div className="absolute top-0 right-0 transform translate-x-24 -translate-y-24 w-72 h-72 bg-white/5 rounded-full blur-3xl pointer-events-none" />
                  
                  <div className="relative max-w-4xl mx-auto px-4">
                    <h3 className="text-2xl sm:text-3xl font-black text-white leading-tight mb-4">
                      기성품으로 풀리지 않는 고민, 한솔종합부러쉬가 완전 해결해 드립니다.
                    </h3>
                    <p className="text-slate-200 text-xs sm:text-sm max-w-2xl mx-auto mb-8 leading-relaxed">
                      마모, 내화학 붕괴, 불특정 모 빠짐 현상 등으로 생산 공정에 지장이 생기고 계신가요?
                      지금 하단 전용 기입서에 축경 도표 규격을 남기시면 당사 설계팀이 무료 시뮬레이션을 전담 기획해 드립니다.
                    </p>
                    <div className="flex justify-center gap-4 flex-wrap">
                      <button
                        onClick={() => {
                          setActiveTab('inquiry');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="bg-white hover:bg-slate-100 text-slate-900 font-bold px-8 py-3.5 rounded-xl text-sm shadow-md"
                      >
                        온라인 사양별 견적 요청하기
                      </button>
                      <a
                        href="tel:010-4610-3701"
                        className="bg-blue-900 hover:bg-blue-800 text-white font-extrabold px-8 py-3.5 rounded-xl text-sm shadow"
                      >
                        상담 전화 연결: 010-4610-3701
                      </a>
                    </div>
                  </div>
                </section>
              </div>
            )}

            {activeTab === 'about' && <About />}

            {activeTab === 'products' && (
              <ProductSection
                products={products}
                onSelectInquiryProduct={handleSelectInquiryProduct}
              />
            )}

            {activeTab === 'manufacturing' && <Manufacturing />}

            {activeTab === 'inquiry' && (
              <InquiryForm
                currentUser={currentUser}
                selectedProductPreFill={prefilledProduct}
                onClearPreFill={() => setPrefilledProduct(null)}
                onSubmitInquiry={handleRegisterInquiry}
                userInquiries={userFilteredInquiries}
                onOpenAuth={() => setIsAuthOpen(true)}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* 로케이션 정보 및 공적 크레딧 푸터 */}
      <Footer onNavClick={setActiveTab} />

      {/* 인앱 공지 팝업 (가장 상위 오버레이 중 하나) */}
      {activePopup && (
        <Popup
          popup={activePopup}
          onClose={() => setActivePopup(null)}
        />
      )}

      {/* 관리자 백오피스 통합 도구 오버레이 */}
      {isAdminOpen && (
        <AdminPanel
          products={products}
          onAddProduct={handleAddProduct}
          onEditProduct={handleEditProduct}
          onDeleteProduct={handleDeleteProduct}
          inquiries={inquiries}
          onUpdateInquiryStatus={handleUpdateInquiryStatus}
          popups={popups}
          onUpdatePopup={handleUpdatePopup}
          banners={banners}
          onUpdateBanner={handleUpdateBanner}
          onClose={() => setIsAdminOpen(false)}
        />
      )}

      {/* 사용자 인증 (로그인/회원가입) 모달 오버레이 */}
      {isAuthOpen && (
        <UserPanel
          onLoginSuccess={handleLoginSuccess}
          onClose={() => setIsAuthOpen(false)}
          existingUsers={users}
          onRegisterUser={handleRegisterUser}
        />
      )}

    </div>
  );
}
