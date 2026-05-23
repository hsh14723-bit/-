import { Product, BannerSlide, PopupItem, Inquiry } from '../types';

// 고해상도 맞춤형 벨트/롤/원형 브러쉬 SVG 벡터 생성 (오프라인 호환 및 완벽한 화질 확보)
export const brushSvgs = {
  roll: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="100%" height="100%"><rect width="100%" height="100%" fill="%231e293b"/><defs><linearGradient id="metal" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="%2394a3b8"/><stop offset="50%" stop-color="%23f1f5f9"/><stop offset="100%" stop-color="%2364748b"/></linearGradient><linearGradient id="bristle" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="%2338bdf8" stop-opacity="0.8"/><stop offset="100%" stop-color="%230284c7" stop-opacity="0.3"/></linearGradient></defs><rect x="50" y="110" width="300" height="80" rx="40" fill="url(%23bristle)"/><rect x="30" y="135" width="340" height="30" rx="5" fill="url(%23metal)"/><line x1="20" y1="150" x2="380" y2="150" stroke="%23cbd5e1" stroke-width="8" stroke-linecap="round"/><g stroke="%2338bdf8" stroke-width="2" opacity="0.95">${Array.from({ length: 48 }).map((_, i) => {
    const x = 60 + i * 6;
    return `<path d="M ${x} 110 L ${x - 5} 70 M ${x} 110 L ${x + 5} 70 M ${x} 190 L ${x - 5} 230 M ${x} 190 L ${x + 5} 230 M ${x} 135 L ${x - 3} 115 M ${x} 165 L ${x + 3} 185" />`;
  }).join('')}</g><circle cx="200" cy="150" r="15" fill="%230f172a" opacity="0.3"/><text x="200" y="280" fill="%2394a3b8" font-family="sans-serif" font-size="14" text-anchor="middle" letter-spacing="1">HANSOL ROLLER BRUSH MODEL</text></svg>`,

  circular: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="100%" height="100%"><rect width="100%" height="100%" fill="%231e293b"/><defs><radialGradient id="hub" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="%23cbd5e1"/><stop offset="70%" stop-color="%2394a3b8"/><stop offset="100%" stop-color="%23475569"/></radialGradient></defs><g transform="translate(200, 140)"><g stroke="%23fbbf24" stroke-width="1.5" opacity="0.8">${Array.from({ length: 120 }).map((_, i) => {
    const angle = (i * 360) / 120;
    const rad = (angle * Math.PI) / 180;
    const x1 = Math.cos(rad) * 45;
    const y1 = Math.sin(rad) * 45;
    const x2 = Math.cos(rad) * 115;
    const y2 = Math.sin(rad) * 115;
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" />`;
  }).join('')}</g><circle cx="0" cy="0" r="50" fill="url(%23hub)" stroke="%23ffffff" stroke-width="2"/><circle cx="0" cy="0" r="22" fill="%230f172a"/><path d="M -8 -8 L 8 8 M 8 -8 L -8 8" stroke="%23ef4444" stroke-width="2"/></g><text x="200" y="280" fill="%2394a3b8" font-family="sans-serif" font-size="14" text-anchor="middle" letter-spacing="1">HANSOL WHEEL BRUSH MODEL</text></svg>`,

  strip: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="100%" height="100%"><rect width="100%" height="100%" fill="%231e293b"/><defs><linearGradient id="bronze" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%23ca8a04"/><stop offset="100%" stop-color="%23854d0e"/></linearGradient></defs><rect x="40" y="70" width="320" height="30" rx="3" fill="url(%23bronze)" stroke="%23eab308" stroke-width="1.5"/><g stroke="%2334d399" stroke-width="2" opacity="0.95">${Array.from({ length: 65 }).map((_, i) => {
    const x = 50 + i * 4.7;
    return `<path d="M ${x} 100 L ${x - 8} 210 M ${x} 100 L ${x + 8} 210" />`;
  }).join('')}</g><text x="200" y="280" fill="%2394a3b8" font-family="sans-serif" font-size="14" text-anchor="middle" letter-spacing="1">HANSOL CHANNEL STRIP BRUSH</text></svg>`,

  special: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="100%" height="100%"><rect width="100%" height="100%" fill="%231e293b"/><defs><linearGradient id="gradientSpecial" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%23ec4899"/><stop offset="100%" stop-color="%238b5cf6"/></linearGradient><linearGradient id="steel" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="%23e2e8f0"/><stop offset="100%" stop-color="%23475569"/></linearGradient></defs><rect x="60" y="100" width="280" height="100" fill="none" stroke="url(%23gradientSpecial)" stroke-width="3" stroke-dasharray="10 15" rx="10"/><rect x="30" y="140" width="340" height="20" rx="4" fill="url(%23steel)"/><g stroke="%23a78bfa" stroke-width="2.5" opacity="0.85">${Array.from({ length: 30 }).map((_, i) => {
    const x = 70 + i * 9.5;
    const offset = Math.sin(i * 0.8) * 40;
    return `<line x1="${x}" y1="${150 + offset}" x2="${x}" y2="${150 - offset}" />`;
  }).join('')}</g><text x="200" y="280" fill="%2394a3b8" font-family="sans-serif" font-size="14" text-anchor="middle" letter-spacing="1">HANSOL CUSTOM SPECIAL SPIRAL</text></svg>`,

  custom: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="100%" height="100%"><rect width="100%" height="100%" fill="%231e293b"/><defs><linearGradient id="brass" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="%23f59e0b"/><stop offset="100%" stop-color="%23b45309"/></linearGradient></defs><rect x="50" y="130" width="300" height="40" rx="20" fill="url(%23brass)"/><path d="M 40 150 L 360 150" stroke="%2394a3b8" stroke-width="12" stroke-linecap="round"/><g stroke="%23fb7185" stroke-width="2" opacity="0.9">${Array.from({ length: 40 }).map((_, i) => {
    const angle = (i / 40) * Math.PI * 8;
    const x = 70 + i * 6.5;
    const length = 35 + Math.sin(angle) * 15;
    return `<line x1="${x}" y1="130" x2="${x}" y2="${130 - length}" /><line x1="${x}" y1="170" x2="${x}" y2="${170 + length}" />`;
  }).join('')}</g><text x="200" y="280" fill="%2394a3b8" font-family="sans-serif" font-size="14" text-anchor="middle" letter-spacing="1">HANSOL TAILORED ORDER BRUSH</text></svg>`
};

export const initialProducts: Product[] = [
  {
    id: 'p1',
    name: '세척용 컨베이어 롤 브러쉬 (Cleaning Roll Brush)',
    category: '롤 브러쉬',
    description: '식품 및 부품 세척 공정에서 뛰어난 세척력과 균일한 위생 관리를 보장하는 대량 생산용 핵심 롤 브러쉬입니다.',
    image: brushSvgs.roll,
    specs: {
      material: '고밀도 나일론 612 / PBT 이종 혼합모',
      brushHeight: '25mm',
      coreMaterial: 'POM (엔지니어링 플라스틱) & SUS304 축',
      purpose: '디스플레이 유리기판, 반도체 웨이퍼 세척 및 식품 세관 벨트 클리닝'
    }
  },
  {
    id: 'p2',
    name: '고장력 연마 가공용 원형 브러쉬 (Circular Wheel Brush)',
    category: '원형 브러쉬',
    description: '금속 표면 연마, 용접 비드 스케일 리무버, 기계 가공 단면의 버(Burr) 제거용 고내구성 산업원형 브러쉬입니다.',
    image: brushSvgs.circular,
    specs: {
      material: '탄소강 파이아 스틸 와이어 (Steel Wire)',
      brushHeight: '40mm',
      coreMaterial: 'SS400 강화 열간 압연 아연용 코어 플레이트',
      purpose: '금속 Burr 제거, 철판 도금 전 세척 및 산화막 스케일 그라인딩'
    }
  },
  {
    id: 'p3',
    name: '공장 생산 자동화용 스트립 브러쉬 (Belt Strip Brush)',
    category: '산업용 브러쉬',
    description: '진동이나 열악한 마찰 환경에서도 브러쉬 이탈 없이 틈새를 완벽 밀폐하고 실링·제진하는 벨트 전용 브러쉬입니다.',
    image: brushSvgs.strip,
    specs: {
      material: '전도성 탄소 섬유 제전모 (ESD Nylon Bundle)',
      brushHeight: '50mm',
      coreMaterial: '고내식 알루미늄 채널 베이스',
      purpose: '생산라인 먼지 정전기 방지 쉴드, 컨베이어 가루 누출 방지 세이프 가드'
    }
  },
  {
    id: 'p4',
    name: '고열 마찰 특수 복합 나선 브러쉬 (Special Spiral Brush)',
    category: '특수 제작 브러쉬',
    description: '일반적인 공정 조건에서 마모되거나 고열로 변형되는 가혹한 마찰 조건에 대처하기 위해 맞춤 설계된 고온 특수 브러쉬입니다.',
    image: brushSvgs.special,
    specs: {
      material: '열풍 내성 특수 SUS316L 초미세 극철선',
      brushHeight: '30mm',
      coreMaterial: 'SUS304 원통 홀 가공 바',
      purpose: '정유 공장 고온 배관 내부 세관, 슬래그 크리닝 고장력 연마'
    }
  },
  {
    id: 'p5',
    name: '자동 부품 버핑용 디스크 브러쉬 (Custom Disc Brush)',
    category: '주문 제작 브러쉬',
    description: '기성 규격 제품으로는 대응할 수 없는 장비 내부 전용 사양으로, 정밀 조조도 가공과 연삭 효율을 상극으로 높인 주문제작 브러쉬입니다.',
    image: brushSvgs.custom,
    specs: {
      material: '다이아몬드 지립 나일론 그리스모 (Diamond Grit)',
      brushHeight: '35mm',
      coreMaterial: '강화 나일론 디스크 플레이트',
      purpose: '알루미늄 다이캐스팅 단면 정밀 연마, 대형 패널 도장 전 탈지 브러싱'
    }
  },
  {
    id: 'p6',
    name: '천연 화장/식가공 버핑용 돈모 솔 (Natural Bristle Strip)',
    category: '특수 제작 브러쉬',
    description: '정전기 유발율이 낮고 마찰 내열성이 높은 천연 멧돼지 돈모(Pig Hair)를 조밀하게 심어 연마광택을 최상으로 극대화한 브러쉬입니다.',
    image: brushSvgs.strip,
    specs: {
      material: '정제 천연 흑돼지 강돈모 (Pure Pig Bristle)',
      brushHeight: '18mm',
      coreMaterial: 'MC 나일론 블록 가공 베이스',
      purpose: '정밀 도장 광택 버핑, 화학 필름 정전기 없는 표면 이물 청소'
    }
  },
  {
    id: 'p7',
    name: '스파이럴 피드 롤 브러쉬 (Spiral Feed Roller Brush)',
    category: '롤 브러쉬',
    description: '원통에 나선 구조로 세밀하게 브러쉬를 감아 가동하여 가루나 가닥 가림 없이 흐름을 이송하고 세척하는 특화 제품입니다.',
    image: brushSvgs.roll,
    specs: {
      material: '내산성, 내알칼리성 폴리프로필렌(PP) 수지 솔',
      brushHeight: '35mm',
      coreMaterial: '고중량 강도 스틸 샤프트 유닛',
      purpose: '도금 라인 화학 시약 잔유 세관 및 직물/원단 습식 워싱 피딩'
    }
  },
  {
    id: 'p8',
    name: '초정밀 클리닝용 스테인리스 브러쉬 (Detail SUS Tube)',
    category: '주문 제작 브러쉬',
    description: '초정밀 도금 및 이물 없는 고주파 배선 접점 세관용 소형 특수 내외부 나선 브러쉬입니다.',
    image: brushSvgs.circular,
    specs: {
      material: 'SUS304 단사 와이어 소선(Stainless steel 0.1pi)',
      brushHeight: '12mm',
      coreMaterial: 'SUS304 트위스트 와이어 샤프트',
      purpose: '관로 내부 디버링, 실린더 볼 블록 정밀 세관 및 크롬 코팅 잔유물 정밀 연마'
    }
  }
];

export const initialBanners: BannerSlide[] = [
  {
    id: 'b1',
    title: '현장에 꼭 맞는 부러쉬, 한솔종합부러쉬가 직접 개발합니다.',
    subtitle: '산업용 브러쉬 제작부터 맞춤 개발, 대량 납품까지 수많은 산업 현장에서 검증된 한솔의 탁월한 기술력을 직접 만나보십시오.',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1600&auto=format&fit=crop', // 깨끗한 정밀 공장 엔지니어 배경
    ctaText: '견적 및 제작 문의하기'
  },
  {
    id: 'b2',
    title: '“생산 효율은 브러쉬 하나로 완전히 달라질 수 있습니다”',
    subtitle: '기성품으로 해결되지 않는 마모, 마찰, 화학 내구성 문제에서 벗어나 정교하고 완벽한 한솔 커스텀 솔루션으로 장비 가동률을 올리세요.',
    image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=1600&auto=format&fit=crop', // 엔지니어링, 불꽃, 금속 가공 분위기
    ctaText: '대표 주요 제품 보기'
  }
];

export const initialPopups: PopupItem[] = [
  {
    id: 'pop1',
    title: '한솔종합부러쉬 맞춤 개발 견적센터 오픈 안내',
    content: '산업용·특수 브러쉬 주문 제작이 한층 수월해졌습니다. 홈페이지 내 실시간 ' +
      '견적요청 폼을 통해 도면 정보, 치수 사양과 사용 목적을 접수하시면 즉시 맞춤형 설계를 개시하여 견적 솔루션을 전달 드립니다.',
    isActive: true
  }
];

export const initialInquiries: Inquiry[] = [
  {
    id: 'inq-1001',
    name: '김대리',
    phone: '010-1234-5678',
    company: '주식회사 테크라인',
    email: 'kdaeri@techline.co.kr',
    brushCategory: '롤 브러쉬',
    title: '컨베이어 이송 가루 제거용 초고밀도 나일론 롤 브러쉬 견적 요청',
    content: '설치되어 있던 수입 장비 속 롤 브러쉬가 너무 빨리 마모되어 국산화 교체 개발을 원합니다. 마찰 범위가 크고 가루 비산이 심하므로 고내열 나일론을 밀도 높게 심은 브러쉬 설계가 가능할지 확인 부탁드리며, 샘플 제작비와 대량 납품 시 단가표 상담을 원합니다. 전체 길이는 1200mm 정도입니다.',
    specs: {
      material: '내마모 나일론 100%',
      brushDiameter: '180mm',
      coreDiameter: '60mm',
      bristleHeight: '60mm',
      totalLength: '1200mm',
      quantity: '10개 (초도 테스트 후 연 120개 정기 납품)'
    },
    status: '답변완료',
    adminResponse: '안녕하세요 한솔종합부러쉬입니다. 문의하신 수입 장비 전용 컨베이어 제거용 롤 브러쉬 국산화 제작은 저희 전문 분야입니다. 기질 및 마찰 속도를 증대시키기 위해 고내열성 나일론 혼입 가공을 추천드립니다. 이메일로 대략적인 도면 레이아웃 가이드와 견적 단가를 발송드렸으니 확인해 보시고 회신 주시면 빠른 쌤플 제작에 들어가겠습니다. 감사합니다.',
    createdAt: '2026-05-20T14:32:00Z'
  },
  {
    id: 'inq-1002',
    name: '박창호',
    phone: '010-9876-5432',
    company: '성우정밀금속',
    email: 'chpark@sungwoometal.com',
    brushCategory: '원형 브러쉬',
    title: 'SUS 샤프트 외경 밀링 버 제거용 고강선 휠 브러쉬 견적의 건',
    content: '정밀 금속 가공품 단면 버제거 장비에 장착할 와이어 브러쉬입니다. 고장력 강선 사양이 필요합니다.',
    specs: {
      material: '0.3mm 황동 도금 스틸 강선',
      brushDiameter: '250mm',
      coreDiameter: '50mm',
      bristleHeight: '100mm',
      totalLength: '30mm',
      quantity: '50개'
    },
    status: '대기중',
    createdAt: '2026-05-22T09:15:00Z'
  }
];
