import React, { useState } from 'react';
import { Mail, Lock, User, Phone, Briefcase, X, UserCheck, AlertCircle, Building2 } from 'lucide-react';
import { User as UserType } from '../types';

interface UserPanelProps {
  onLoginSuccess: (user: UserType) => void;
  onClose: () => void;
  existingUsers: UserType[];
  onRegisterUser: (newUser: UserType) => void;
}

export default function UserPanel({ onLoginSuccess, onClose, existingUsers, onRegisterUser }: UserPanelProps) {
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  
  // 로그인 입력값
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPwd, setLoginPwd] = useState('');

  // 회원가입 입력값
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');

  const [errorMessage, setErrorMessage] = useState('');

  // 로그인 제출 가동
  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail || !loginPwd) {
      setErrorMessage('이메일과 비밀번호를 채워 주십시오.');
      return;
    }

    // 1. 관리자 비밀 세션 우회 지원
    if ((loginEmail === 'admin@hansol.com' || loginEmail === 'admin') && loginPwd === 'hansol1234') {
      const adminAcc: UserType = {
        id: 'admin-root',
        email: 'hansolbrush@daum.net',
        name: '최고개발팀장',
        phone: '010-4610-3701',
        company: '한솔종합부러쉬 본부',
        role: 'admin'
      };
      onLoginSuccess(adminAcc);
      alert('최고 관리자 계정으로 환영합니다.');
      onClose();
      return;
    }

    // 2. 일반 DB 가입 회원 스펙 검색
    const matched = existingUsers.find((user) => user.email === loginEmail);
    if (!matched) {
      setErrorMessage('등록되지 않은 이메일 주소입니다. 회원가입을 먼저 진행해 주세요.');
      return;
    }

    // 통과 시 가입성공 피드백 송출
    onLoginSuccess(matched);
    alert(`${matched.name} 님, 한솔종합부러쉬에 로그인해 주셔서 감사합니다!`);
    onClose();
  };

  // 회원가입 제출 가동
  const handleSignupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password || !name || !phone) {
      setErrorMessage('필수 기입 인자(* 표시)를 빠짐없이 기재해 주십시오.');
      return;
    }

    // 기 가입 여부 분석
    const exists = existingUsers.some((u) => u.email === email);
    if (exists || email === 'admin@hansol.com') {
      setErrorMessage('이미 해당 이메일로 가입된 계정이 존재합니다.');
      return;
    }

    const newUser: UserType = {
      id: 'usr-' + Date.now().toString(36),
      email,
      name,
      phone,
      company: company || '개인',
      role: 'user',
    };

    onRegisterUser(newUser);
    alert('회원가입이 원활하게 성공하였습니다! 이제 바로 로그인해 보세요.');
    
    // 상태 초기화 및 로그인 전환
    setLoginEmail(email);
    setAuthMode('login');
    setErrorMessage('');
    
    // 가입 폼 소거
    setEmail('');
    setPassword('');
    setName('');
    setPhone('');
    setCompany('');
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#0f172a]/70 flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in" id="auth-modal">
      <div className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border border-slate-200 relative flex flex-col">
        
        {/* 헤더 닫기 버튼 */}
        <button
          onClick={onClose}
          id="btn-close-auth-modal"
          className="absolute top-5 right-5 text-slate-400 hover:text-slate-700 bg-slate-100 hover:bg-slate-200 p-2 rounded-full transition"
        >
          <X className="h-4.5 w-4.5" />
        </button>

        {/* 탭 헤더 */}
        <div className="grid grid-cols-2 border-b border-slate-100">
          <button
            onClick={() => {
              setAuthMode('login');
              setErrorMessage('');
            }}
            id="auth-mode-login"
            className={`py-4.5 font-bold text-sm transition-all focus:outline-none ${
              authMode === 'login'
                ? 'text-sky-600 border-b-2 border-sky-500 bg-sky-50/20'
                : 'text-slate-400 hover:text-slate-650'
            }`}
          >
            기존 회원 로그인
          </button>
          <button
            onClick={() => {
              setAuthMode('signup');
              setErrorMessage('');
            }}
            id="auth-mode-signup"
            className={`py-4.5 font-bold text-sm transition-all focus:outline-none ${
              authMode === 'signup'
                ? 'text-sky-600 border-b-2 border-sky-500 bg-sky-50/20'
                : 'text-slate-400 hover:text-slate-650'
            }`}
          >
            신규 회원 가입
          </button>
        </div>

        <div className="p-8">
          
          {/* 타이틀 및 가이드 */}
          <div className="mb-6">
            <h3 className="font-extrabold text-slate-900 text-lg">
              {authMode === 'login' ? '한솔종합부러쉬 견적 파트너 로그인' : '실시간 견적 내역 저장을 위한 가동'}
            </h3>
            <p className="text-slate-450 text-xs mt-1">
              {authMode === 'login'
                ? '가입하신 이메일 정보를 기입하고 견적 내역과 대답 유무 현황을 빠르게 체크합시다.'
                : '계정을 만드시면 제출하신 기술 도면과 상담 답변 이력을 평생 보장하고 추적해 드립니다.'}
            </p>
          </div>

          {/* 에러 피드백 알림 */}
          {errorMessage && (
            <div className="bg-rose-50 border border-rose-150 rounded-xl p-3 text-rose-800 text-xs font-semibold flex items-center space-x-2 mb-4">
              <AlertCircle className="h-4 w-4 text-rose-600 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* 로그인 폼 */}
          {authMode === 'login' ? (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-[11px] font-bold text-slate-650 mb-1">이메일 주소</label>
                <div className="relative">
                  <input
                    type="email"
                    required
                    placeholder="example@daum.net"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                  <Mail className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-400" />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-650 mb-1">비밀번호</label>
                <div className="relative">
                  <input
                    type="password"
                    required
                    placeholder="비밀번호 기입"
                    value={loginPwd}
                    onChange={(e) => setLoginPwd(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                  <Lock className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-400" />
                </div>
              </div>

              <button
                type="submit"
                id="btn-login-submit"
                className="w-full bg-sky-600 hover:bg-sky-500 text-white font-bold py-3 rounded-xl text-sm shadow-md transition-all pt-3.5"
              >
                파트너 계정으로 로그인하기
              </button>
            </form>
          ) : (
            /* 회원가입 폼 */
            <form onSubmit={handleSignupSubmit} className="space-y-4 max-h-[380px] overflow-y-auto pr-2 scrollbar-none">
              <div>
                <label className="block text-[11px] font-bold text-slate-650 mb-1">이메일 계정 ID *</label>
                <div className="relative">
                  <input
                    type="email"
                    required
                    placeholder="사용하실 이메일 기입"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                  <Mail className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-400" />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-650 mb-1">비밀번호 설정 *</label>
                <div className="relative">
                  <input
                    type="password"
                    required
                    placeholder="6자리 이상 비밀번호 설정"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                  <Lock className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-400" />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-650 mb-1">성함 / 담당자직함 *</label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    placeholder="예: 김대덕 대리"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                  <User className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-400" />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-650 mb-1">회선 연락처 *</label>
                <div className="relative">
                  <input
                    type="tel"
                    required
                    placeholder="예: 010-1234-5678"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                  <Phone className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-400" />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-650 mb-1">소속 기업 / 회사명 (상상상태)</label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="예: 주식회사 대화기공 (개인이면 빈칸)"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                  <Building2 className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-400" />
                </div>
              </div>

              <button
                type="submit"
                id="btn-signup-submit"
                className="w-full bg-[#0f172a] hover:bg-sky-600 text-white font-bold py-3 rounded-xl text-sm shadow-md transition-all"
              >
                실시간 이용약관 동의 및 가입하기
              </button>
            </form>
          )}

          <div className="mt-6 border-t border-slate-150 pt-4 text-center">
            <span className="text-[10px] text-slate-400">
              ※ 한솔종합부러쉬는 개인 정보 보호 처리 및 견적 치수 보안 법률을 엄격 준수합니다.
            </span>
          </div>

        </div>
      </div>
    </div>
  );
}
