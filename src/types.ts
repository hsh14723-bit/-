export type Role = 'user' | 'admin';

export interface User {
  id: string;
  email: string;
  name: string;
  phone: string;
  company: string;
  role: Role;
}

export type BrushCategory = '산업용 브러쉬' | '롤 브러쉬' | '원형 브러쉬' | '특수 제작 브러쉬' | '주문 제작 브러쉬';

export interface ProductSpec {
  material: string;      // 브러쉬 모 재질 (예: 나일론, 주석, 강선, 돈모, 양모 등)
  brushHeight: string;   // 브러쉬 모 높이
  coreMaterial: string;  // 코어 재질 (예: PVC, 스틸, SUS 등)
  purpose: string;       // 용도 (예: 세척, 연마, 이물 제거, 먼지 정전기 방지)
}

export interface Product {
  id: string;
  name: string;
  category: BrushCategory;
  description: string;
  image: string;
  specs: ProductSpec;
}

export interface BannerSlide {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  ctaText: string;
}

export interface PopupItem {
  id: string;
  title: string;
  content: string;
  image?: string;
  link?: string;
  isActive: boolean;
}

export type InquiryStatus = '대기중' | '검토중' | '답변완료';

export interface Inquiry {
  id: string;
  userId?: string; // 회원 작성 시 회원 ID 연결
  name: string;
  phone: string;
  company: string;
  email: string;
  brushCategory: BrushCategory | '기타';
  title: string;
  content: string;
  // 도면/스펙 정보
  specs: {
    material: string;
    brushDiameter: string; // 외경 
    coreDiameter: string;  // 내경/샤프트경
    bristleHeight: string; // 모장
    totalLength: string;    // 기장 (전체 길이)
    quantity: string;      // 수량
  };
  status: InquiryStatus;
  adminResponse?: string;
  createdAt: string;
}
