import React, { useState } from 'react';
import { Search, Eye, Filter, ArrowUpRight, HelpCircle, X, ShoppingCart } from 'lucide-react';
import { Product, BrushCategory } from '../types';

interface ProductSectionProps {
  products: Product[];
  onSelectInquiryProduct: (product: Product) => void;
}

export default function ProductSection({ products, onSelectInquiryProduct }: ProductSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<BrushCategory | '전체'>('전체');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const categories: (BrushCategory | '전체')[] = [
    '전체',
    '산업용 브러쉬',
    '롤 브러쉬',
    '원형 브러쉬',
    '특수 제작 브러쉬',
    '주문 제작 브러쉬',
  ];

  // 필터링 및 검색 로직
  const filteredProducts = products.filter((prod) => {
    const matchesCategory = selectedCategory === '전체' || prod.category === selectedCategory;
    const matchesSearch =
      prod.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.specs.material.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.specs.purpose.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleInquiryRedirect = (product: Product) => {
    onSelectInquiryProduct(product);
    setSelectedProduct(null); // 모달 닫기
  };

  return (
    <div className="bg-white py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 섹션 타이틀 */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-bold text-blue-900 tracking-wider uppercase bg-blue-50 px-3 py-1.5 rounded-full inline-block mb-3">
            Hansol Products Catalogue
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            산업용 및 특수 제작 브러쉬 소개
          </h2>
          <p className="text-slate-500 mt-3 text-base">
            산업 최전선에서 오랜 성능이 검증된 대표 제품군입니다. 모든 규격은 주문자 도면에 맞춰 가공됩니다.
          </p>
          <div className="h-1 w-12 bg-blue-900 mx-auto mt-4 rounded"></div>
        </div>

        {/* 필터 및 검색 유틸 바 */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12 bg-slate-50 p-6 rounded-2xl border border-slate-200">
          {/* 카테고리 필터 스크롤 탭 */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                id={`filter-btn-${cat.replace(/\s+/g, '-')}`}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2.5 rounded-xl text-sm font-bold transition-all duration-150 ${
                  selectedCategory === cat
                    ? 'bg-blue-900 text-white shadow-md'
                    : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200 hover:border-slate-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* 검색 박스 */}
          <div className="relative w-full md:w-80">
            <input
              type="text"
              id="product-search"
              placeholder="제품명, 소재, 용도 검색..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white pl-10 pr-4 py-2.5 rounded-xl text-sm font-medium text-slate-900 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-blue-900 transition-all [&:not(:placeholder-shown)]:border-blue-900"
            />
            <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-3.5 text-xs text-slate-400 hover:text-slate-600"
              >
                초기화
              </button>
            )}
          </div>
        </div>

        {/* 제품 결과 목록 */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
            <HelpCircle className="h-12 w-12 text-slate-400 mx-auto mb-4" />
            <p className="text-slate-600 font-semibold mb-1">검색 결과에 맞는 제품이 없습니다.</p>
            <p className="text-slate-400 text-sm">다른 키워드를 입력하거나 카테고리를 다시 설정해 보세요.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredProducts.map((prod) => (
              <div
                key={prod.id}
                id={`product-card-${prod.id}`}
                className="group bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl hover:border-blue-900/30 transform hover:-translate-y-1 transition-all duration-200 flex flex-col h-full"
              >
                {/* 썸네일 영역 */}
                <div className="relative bg-slate-950 aspect-[4/3] flex items-center justify-center overflow-hidden border-b border-slate-100">
                  <img
                    src={prod.image}
                    alt={prod.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm px-2.5 py-1 rounded-lg text-[11px] font-bold text-slate-800 shadow-sm border border-slate-150">
                    {prod.category}
                  </div>
                  
                  {/* 호버 오버레이 */}
                  <div className="absolute inset-0 bg-slate-900/80 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center space-x-2">
                    <button
                      onClick={() => setSelectedProduct(prod)}
                      id={`btn-view-quick-${prod.id}`}
                      className="bg-white hover:bg-blue-900 text-slate-900 hover:text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center space-x-1.5 shadow transition-all duration-150"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>크게보기</span>
                    </button>
                    <button
                      onClick={() => handleInquiryRedirect(prod)}
                      id={`btn-direct-inq-${prod.id}`}
                      className="bg-blue-900 hover:bg-blue-800 text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center space-x-1.5 shadow transition-all duration-150"
                    >
                      <ShoppingCart className="h-3.5 w-3.5" />
                      <span>견적의뢰</span>
                    </button>
                  </div>
                </div>

                {/* 정보 영역 */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-slate-900 group-hover:text-blue-900 text-[16px] leading-snug line-clamp-2 transition-colors mb-2">
                      {prod.name}
                    </h3>
                    <p className="text-slate-500 text-xs line-clamp-3 leading-relaxed mb-4">
                      {prod.description}
                    </p>
                  </div>

                  {/* 재질 일람 요약 */}
                  <div className="border-t border-slate-100 pt-4 mt-auto">
                    <div className="flex justify-between text-[11px]">
                      <span className="text-slate-400 font-semibold font-sans">BRISTLE MATERIAL</span>
                      <span className="text-slate-800 font-bold truncate max-w-[140px]">{prod.specs.material}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 제품 상세 스펙 모달 */}
        {selectedProduct && (
          <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in">
            <div className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl relative flex flex-col md:flex-row">
              
              {/* 이미지 가로 영역 */}
              <div className="md:w-1/2 bg-slate-950 flex items-center justify-center p-4 relative min-h-[220px]">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain rounded-xl max-h-[320px]"
                />
                <div className="absolute top-4 left-4 bg-blue-900 text-white rounded-full px-3 py-1 text-xs font-bold">
                  {selectedProduct.category}
                </div>
              </div>

              {/* 스펙 표 및 설명 */}
              <div className="p-8 md:w-1/2 flex flex-col justify-between relative">
                <button
                  onClick={() => setSelectedProduct(null)}
                  id="btn-close-modal"
                  className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 bg-slate-100 hover:bg-slate-200 p-1.5 rounded-full transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>

                <div>
                  <h3 className="font-extrabold text-xl text-slate-900 leading-tight pr-6 mb-3">
                    {selectedProduct.name}
                  </h3>
                  <p className="text-slate-600 text-xs leading-relaxed mb-6">
                    {selectedProduct.description}
                  </p>

                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                    기술 사양 가이드 (Technical Specifications)
                  </h4>
                  
                  {/* 스펙 테이블 - 오차범위 전혀 표기하지 않음 */}
                  <div className="border border-slate-150 rounded-xl overflow-hidden text-xs bg-slate-50 divide-y divide-slate-150 mb-6">
                    <div className="grid grid-cols-3 p-2.5">
                      <span className="font-semibold text-slate-500">브러쉬 모 재질</span>
                      <span className="col-span-2 text-slate-800 font-bold">{selectedProduct.specs.material}</span>
                    </div>
                    <div className="grid grid-cols-3 p-2.5">
                      <span className="font-semibold text-slate-500">기본 모장(솔높이)</span>
                      <span className="col-span-2 text-slate-850 font-bold">{selectedProduct.specs.brushHeight}</span>
                    </div>
                    <div className="grid grid-cols-3 p-2.5">
                      <span className="font-semibold text-slate-500">목심/코어 재질</span>
                      <span className="col-span-2 text-slate-850 font-bold">{selectedProduct.specs.coreMaterial}</span>
                    </div>
                    <div className="grid grid-cols-3 p-2.5">
                      <span className="font-semibold text-slate-500">주요 사용 용도</span>
                      <span className="col-span-2 text-slate-800 font-medium leading-relaxed">{selectedProduct.specs.purpose}</span>
                    </div>
                  </div>
                </div>

                {/* 모달 하단 액션 버튼 */}
                <button
                  onClick={() => handleInquiryRedirect(selectedProduct)}
                  id={`modal-cta-quote-${selectedProduct.id}`}
                  className="w-full bg-blue-900 hover:bg-blue-800 text-white font-bold py-3 px-4 rounded-xl text-xs flex items-center justify-center space-x-2 shadow-md transition-all duration-150"
                >
                  <span>이 제품 기준 맞춤 제작 견적 신청</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
