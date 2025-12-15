import React, { useState } from 'react';
import { Recommendation } from '../types';
import { Button } from './Button';
import { AdPlaceholder } from './AdPlaceholder';

interface RecipeResultsProps {
  recipes: Recommendation[];
  onReset: () => void;
}

export const RecipeResults: React.FC<RecipeResultsProps> = ({ recipes, onReset }) => {
  const [selectedRecipe, setSelectedRecipe] = useState<Recommendation | null>(null);

  const getCategoryLabel = (cat: string) => {
    switch(cat) {
      case 'COOKING': return '👩‍🍳 직접 요리';
      case 'DELIVERY': return '🛵 배달';
      case 'EAT_OUT': return '🍽️ 외식';
      default: return '메뉴 추천';
    }
  };

  const getSectionTitles = (cat: string) => {
    switch(cat) {
      case 'COOKING': return { components: '🛒 필요 재료', guide: '👩‍🍳 조리 순서' };
      case 'DELIVERY': return { components: '📋 추천 메뉴 구성', guide: '💡 주문 팁 & 검색' };
      case 'EAT_OUT': return { components: '📋 추천 메뉴', guide: '💡 맛집 찾기 팁' };
      default: return { components: '구성', guide: '가이드' };
    }
  };

  const Modal = ({ recipe, onClose }: { recipe: Recommendation; onClose: () => void }) => {
    const titles = getSectionTitles(recipe.category);
    
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
        <div className="bg-white rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
          <div className="sticky top-0 bg-white/95 backdrop-blur-sm p-4 border-b border-slate-100 flex justify-between items-center z-10">
            <div className="flex flex-col">
              <span className="text-xs font-bold text-orange-600 mb-1">{getCategoryLabel(recipe.category)}</span>
              <h2 className="text-xl font-bold text-slate-800">{recipe.name}</h2>
            </div>
            <button onClick={onClose} className="p-2 bg-slate-100 rounded-full hover:bg-slate-200">
              ✕
            </button>
          </div>
          
          <div className="p-6 space-y-6">
            <div className="flex gap-4 text-sm text-slate-600 bg-slate-50 p-4 rounded-xl">
               <div className="flex items-center gap-1">⏱️ {recipe.timeEstimate}</div>
               <div className="flex items-center gap-1">📊 {recipe.difficultyOrAccessibility}</div>
               <div className="flex items-center gap-1">🔥 {recipe.calories}</div>
            </div>

            <div>
              <h3 className="text-lg font-bold text-slate-800 mb-3 flex items-center gap-2">
                {titles.components}
              </h3>
              <ul className="grid grid-cols-2 gap-2">
                {recipe.components.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-400 flex-shrink-0"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-bold text-slate-800 mb-3 flex items-center gap-2">
                {titles.guide}
              </h3>
              <ol className="space-y-4">
                {recipe.guide.map((step, idx) => (
                  <li key={idx} className="flex gap-4">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center font-bold text-sm mt-0.5">
                      {idx + 1}
                    </div>
                    <p className="text-slate-700 leading-relaxed">{step}</p>
                  </li>
                ))}
              </ol>
            </div>
            
            {/* Ad inside modal */}
            <AdPlaceholder className="h-20 my-0 py-0" />
          </div>
          
          <div className="p-4 border-t border-slate-100 flex justify-end">
            <Button onClick={onClose} variant="secondary">닫기</Button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 pb-12">
      <div className="text-center mb-12 animate-fade-in-up">
        <h2 className="text-3xl font-bold text-slate-800 mb-2">오늘의 추천 메뉴는? 🍽️</h2>
        <p className="text-slate-500">요청사항을 반영해 가장 맛있는 선택지 3가지를 골랐어요.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
        {recipes.map((recipe, idx) => (
          <div 
            key={idx} 
            className="group bg-white rounded-3xl overflow-hidden shadow-lg shadow-slate-200/50 hover:shadow-xl hover:shadow-orange-100/50 hover:-translate-y-1 transition-all duration-300 border border-slate-100 flex flex-col animate-fade-in-up"
            style={{ animationDelay: `${idx * 150}ms` }}
          >
            {/* Visual Header */}
            <div className="h-44 bg-gradient-to-br from-orange-100 to-amber-50 relative overflow-hidden flex items-center justify-center p-4">
               <div className="absolute top-0 right-0 w-32 h-32 bg-orange-200/20 rounded-full translate-x-10 -translate-y-10"></div>
               <div className="absolute bottom-0 left-0 w-24 h-24 bg-amber-200/20 rounded-full -translate-x-5 translate-y-5"></div>
               
               <div className="text-center relative z-10 w-full">
                 <div className="mb-2">
                    <span className="inline-block px-2 py-0.5 bg-white/80 backdrop-blur text-[10px] font-bold tracking-wider text-orange-600 rounded-full uppercase border border-orange-100">
                        {getCategoryLabel(recipe.category)}
                    </span>
                 </div>
                 <h3 className="text-2xl font-black text-slate-800 break-keep leading-tight mb-2 px-2">
                   {recipe.name}
                 </h3>
                 <span className="inline-block px-3 py-1 bg-white/60 backdrop-blur-sm rounded-full text-xs font-bold text-slate-600">
                    {recipe.timeEstimate}
                 </span>
               </div>
            </div>

            <div className="p-6 flex-1 flex flex-col">
              <p className="text-slate-600 text-sm leading-relaxed mb-4 line-clamp-3">
                {recipe.description}
              </p>
              
              <div className="mt-auto">
                <div className="bg-orange-50 p-3 rounded-xl mb-4">
                  <p className="text-xs font-bold text-orange-800 mb-1">💡 추천 이유</p>
                  <p className="text-xs text-orange-700 leading-snug line-clamp-3">{recipe.reasoning}</p>
                </div>
                <Button 
                  fullWidth 
                  variant="outline" 
                  onClick={() => setSelectedRecipe(recipe)}
                >
                  자세히 보기
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 text-center">
        <AdPlaceholder className="max-w-xl mx-auto" />
        <Button onClick={onReset} variant="secondary" className="gap-2 mt-6">
          🔄 다시 추천받기
        </Button>
      </div>

      {selectedRecipe && (
        <Modal recipe={selectedRecipe} onClose={() => setSelectedRecipe(null)} />
      )}
    </div>
  );
};