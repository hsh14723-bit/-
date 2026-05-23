import React, { useState, useEffect } from 'react';
import { X, CheckSquare, Square, Bell, ExternalLink } from 'lucide-react';
import { PopupItem } from '../types';

interface PopupProps {
  popup: PopupItem;
  onClose: () => void;
}

export default function Popup({ popup, onClose }: PopupProps) {
  const [hideForToday, setHideForToday] = useState(false);

  const handleDismiss = () => {
    if (hideForToday) {
      // 24시간 만료 타임스탬프 계산 및 저장
      const expiry = Date.now() + 24 * 60 * 60 * 1000;
      localStorage.setItem(`popup_dismissed_${popup.id}`, expiry.toString());
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 backdrop-blur-xs animate-fade-in" id={`user-home-popup-${popup.id}`}>
      <div className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border border-slate-200 flex flex-col">
        
        {/* 상단 액센트 배너 */}
        <div className="bg-sky-600 text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Bell className="h-5 w-5 animate-bounce" />
            <span className="font-extrabold text-sm tracking-wide uppercase">한솔종합부러쉬 긴급 공지</span>
          </div>
          <button
            onClick={handleDismiss}
            className="text-white/80 hover:text-white p-1 rounded-full hover:bg-white/10 transition"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* 팝업 본문 */}
        <div className="p-6 text-left space-y-4">
          <h3 className="font-extrabold text-slate-900 text-lg leading-snug">
            {popup.title}
          </h3>
          
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed whitespace-pre-line">
            {popup.content}
          </p>

          {popup.link && (
            <a
              href={popup.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-1.5 text-xs font-bold text-sky-600 hover:underline"
            >
              <span>상세 안내 링크 이동</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>

        {/* 하단 보지 않기 홀딩 기어 */}
        <div className="bg-slate-50 border-t border-slate-100 px-6 py-4.5 flex items-center justify-between text-xs text-slate-500">
          <button
            type="button"
            onClick={() => setHideForToday(!hideForToday)}
            className="flex items-center space-x-2 select-none hover:text-slate-800"
          >
            {hideForToday ? (
              <CheckSquare className="h-4.5 w-4.5 text-sky-600" />
            ) : (
              <Square className="h-4.5 w-4.5 text-slate-400" />
            )}
            <span className="font-medium">오늘 하루 동안 이 창을 열지 않겠습니다.</span>
          </button>

          <button
            onClick={handleDismiss}
            className="font-bold text-slate-800 hover:text-sky-600 outline-none"
          >
            닫기
          </button>
        </div>

      </div>
    </div>
  );
}
