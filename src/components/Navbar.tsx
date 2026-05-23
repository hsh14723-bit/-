import React, { useState } from 'react';
import { Menu, X, Phone, Settings, User, LogIn, LogOut, ClipboardList, PenTool } from 'lucide-react';
import { Role } from '../types';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  currentUser: { email: string; name: string; role: Role } | null;
  onLogout: () => void;
  onOpenAuth: () => void;
  onOpenAdmin: () => void;
}

export default function Navbar({
  activeTab,
  setActiveTab,
  currentUser,
  onLogout,
  onOpenAuth,
  onOpenAdmin,
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  // 네비게이션 메뉴 목록 정의
  const navItems = [
    { id: 'home', label: '홈' },
    { id: 'about', label: '회사소개' },
    { id: 'products', label: '제품소개' },
    { id: 'manufacturing', label: '제작 및 개발' },
    { id: 'inquiry', label: '견적 및 문의하기' },
  ];

  const handleNavClick = (tabId: string) => {
    setActiveTab(tabId);
    setIsOpen(false);
    // Smooth scroll to top when changing high-level tabs
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 bg-white text-slate-900 shadow-xs border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* 로고 영역 */}
          <div 
            className="flex items-center space-x-3 cursor-pointer group"
            onClick={() => handleNavClick('home')}
            id="nav-logo"
          >
            <div className="bg-blue-900 p-2 rounded flex items-center justify-center transform group-hover:scale-105 transition-transform duration-200">
              <PenTool className="h-6 w-6 text-white" />
            </div>
            <div>
              <span className="font-extrabold text-xl tracking-tight text-blue-900 block">
                한솔종합부러쉬
              </span>
              <span className="text-[10px] text-slate-400 font-mono tracking-widest block uppercase font-bold">
                Hansol Brush Technology
              </span>
            </div>
          </div>

          {/* PC 네비게이션 */}
          <nav className="hidden lg:flex space-x-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`px-4 py-2 rounded-lg text-[15px] font-semibold transition-all duration-150 ${
                  activeTab === item.id
                    ? 'bg-blue-50/80 text-blue-900 border border-blue-105'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* 우측 로그인 / 관리자 세션 */}
          <div className="hidden lg:flex items-center space-x-3">
            {currentUser ? (
              <div className="flex items-center space-x-2">
                <div className="flex items-center space-x-1.5 bg-slate-50 px-3 py-1.5 rounded-md border border-slate-200">
                  <User className="h-4 w-4 text-blue-900" />
                  <span className="text-xs font-semibold text-slate-700">
                    {currentUser.name} 님 ({currentUser.role === 'admin' ? '관리자' : '회원'})
                  </span>
                </div>
                
                {currentUser.role === 'admin' ? (
                  <button
                    onClick={onOpenAdmin}
                    id="btn-admin-dashboard"
                    className="flex items-center space-x-1.5 bg-blue-900 hover:bg-blue-800 text-white px-3 py-1.5 rounded-lg text-xs font-bold shadow-xs transition-all duration-150"
                  >
                    <Settings className="h-3.5 w-3.5" />
                    <span>관리자 도구</span>
                  </button>
                ) : (
                  <button
                    onClick={() => handleNavClick('inquiry')}
                    className="flex items-center space-x-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 transition-all duration-150"
                  >
                    <ClipboardList className="h-3.5 w-3.5 text-blue-900" />
                    <span>내 문의내역</span>
                  </button>
                )}

                <button
                  onClick={onLogout}
                  id="btn-logout"
                  className="p-1.5 text-slate-400 hover:text-red-500 rounded-lg hover:bg-slate-100 transition-colors"
                  title="로그아웃"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={onOpenAuth}
                id="btn-login-trigger"
                className="flex items-center space-x-1.5 bg-slate-50 hover:bg-slate-100 text-slate-800 px-4 py-2 rounded-lg text-sm font-semibold border border-slate-200 shadow-xs transition-all duration-150"
              >
                <LogIn className="h-4 w-4 text-blue-900" />
                <span>로그인 / 회원가입</span>
              </button>
            )}

            {/* 빠른 상담 안내 */}
            <a
              href="tel:010-4610-3701"
              className="flex items-center space-x-2 bg-blue-900 hover:bg-blue-800 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-md hover:shadow transition-all duration-150"
            >
              <Phone className="h-4 w-4" />
              <span>010-4610-3701</span>
            </a>
          </div>

          {/* 모바일 햄버거 토글 */}
          <div className="flex items-center space-x-2 lg:hidden">
            {currentUser && (
              <span className="text-xs text-blue-900 bg-blue-50 px-2 py-1 rounded border border-blue-105 font-semibold">
                {currentUser.name} 님
              </span>
            )}
            <button
              onClick={() => setIsOpen(!isOpen)}
              id="btn-mobile-menu"
              className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-md focus:outline-none"
            >
              {isOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
            </button>
          </div>

        </div>
      </div>

      {/* 모바일  drawer 오프캔버스 드롭다운 */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100 shadow-lg animate-slide-down">
          <div className="px-2 pt-3 pb-4 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`mobile-nav-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`block w-full text-left px-4 py-3 rounded-lg text-base font-semibold ${
                  activeTab === item.id
                    ? 'bg-blue-50 text-blue-900 border-l-4 border-blue-900'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}

            {/* 모바일 특화 계정정보 및 연락처 가이드라인 */}
            <div className="pt-3 pb-1 border-t border-slate-150 px-4 mt-2">
              {currentUser ? (
                <div className="flex flex-col space-y-3">
                  <div className="text-slate-500 text-sm">
                    이메일: <span className="text-slate-800 font-semibold">{currentUser.email}</span>
                  </div>
                  <div className="flex space-x-2">
                    {currentUser.role === 'admin' ? (
                      <button
                        onClick={() => {
                          onOpenAdmin();
                          setIsOpen(false);
                        }}
                        className="flex-1 flex justify-center items-center space-x-1 bg-blue-900 hover:bg-blue-800 text-white py-2.5 rounded-lg text-sm font-bold"
                      >
                        <Settings className="h-4 w-4" />
                        <span>관리자 도구</span>
                      </button>
                    ) : (
                      <button
                        onClick={() => handleNavClick('inquiry')}
                        className="flex-1 flex justify-center items-center space-x-1 bg-slate-50 hover:bg-slate-100 text-slate-800 py-2.5 rounded-lg text-sm font-medium border border-slate-200"
                      >
                        <ClipboardList className="h-4 w-4 text-blue-900" />
                        <span>내 문의내역</span>
                      </button>
                    )}
                    <button
                      onClick={() => {
                        onLogout();
                        setIsOpen(false);
                      }}
                      className="bg-slate-50 hover:bg-red-50 text-red-500 p-2.5 rounded-lg border border-slate-200"
                      title="로그아웃"
                    >
                      <LogOut className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => {
                    onOpenAuth();
                    setIsOpen(false);
                  }}
                  className="w-full flex justify-center items-center space-x-1.5 bg-slate-50 hover:bg-slate-100 text-slate-850 py-2.5 rounded-lg text-sm font-semibold border border-slate-200"
                >
                  <LogIn className="h-4 w-4 text-blue-900" />
                  <span>로그인 / 회원가입</span>
                </button>
              )}

              <a
                href="tel:010-4610-3701"
                className="mt-3 w-full flex justify-center items-center space-x-2 bg-blue-900 hover:bg-blue-800 text-white py-2.5 rounded-lg text-sm font-bold shadow-xs"
              >
                <Phone className="h-4 w-4" />
                <span>상담 전화 바로걸기</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
