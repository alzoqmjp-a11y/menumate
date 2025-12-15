import React, { useState } from 'react';
import { ViewState, UserPreferences, Recommendation } from './types';
import { generateDinnerRecommendations } from './services/geminiService';
import { PreferenceForm } from './components/PreferenceForm';
import { RecipeResults } from './components/RecipeResults';
import { Button } from './components/Button';
import { AdPlaceholder } from './components/AdPlaceholder';

function App() {
  const [view, setView] = useState<ViewState>('LANDING');
  const [recipes, setRecipes] = useState<Recommendation[]>([]);
  const [error, setError] = useState<string | null>(null);

  const startApp = () => setView('PREFERENCES');

  const handlePreferenceSubmit = async (prefs: UserPreferences) => {
    setView('LOADING');
    setError(null);
    try {
      const results = await generateDinnerRecommendations(prefs);
      setRecipes(results);
      setView('RESULTS');
    } catch (err) {
      setError("AI 요리사가 잠시 휴식 중입니다. 잠시 후 다시 시도해주세요.");
      setView('PREFERENCES');
    }
  };

  const resetApp = () => {
    setRecipes([]);
    setView('PREFERENCES');
  };

  // --- Render Functions ---

  const renderLanding = () => (
    <div className="animate-fade-in">
      <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 text-center">
        <div className="bg-orange-100 p-6 rounded-full mb-8 text-6xl shadow-lg shadow-orange-100">
          🍽️
        </div>
        <h1 className="text-4xl md:text-6xl font-black text-slate-800 mb-6 leading-tight break-keep">
          오늘 저녁,<br />
          <span className="text-orange-500">무엇을 먹을지</span> 고민되시나요?
        </h1>
        <p className="text-lg text-slate-500 mb-10 max-w-md break-keep">
          요리, 배달, 외식 모두 OK! <br />
          자유로운 요청사항으로 딱 맞는 메뉴를 찾아드립니다.
        </p>
        <Button onClick={startApp} className="text-xl px-12 py-4 shadow-orange-300 shadow-xl hover:shadow-orange-400 hover:shadow-2xl hover:-translate-y-1 transition-all">
          메뉴 추천 시작하기 🚀
        </Button>
      </div>

      <div className="max-w-4xl mx-auto px-4 mb-20">
        <AdPlaceholder />
        
        {/* SEO Content Section */}
        <div className="grid md:grid-cols-2 gap-8 mt-16 text-left">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <h3 className="text-xl font-bold text-slate-800 mb-3">💡 오늘 저녁 뭐 먹지?</h3>
            <p className="text-slate-600 leading-relaxed text-sm">
              매일 반복되는 "오늘 뭐 먹지" 고민, 이제 AI에게 맡겨보세요. 
              한식, 중식, 일식, 양식은 물론 비 오는 날, 스트레스 받는 날 등 
              당신의 현재 기분과 상황에 딱 맞는 저녁 메뉴를 추천해드립니다.
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <h3 className="text-xl font-bold text-slate-800 mb-3">🛵 배달 음식 & 맛집 추천</h3>
            <p className="text-slate-600 leading-relaxed text-sm">
              직접 요리하기 귀찮은 날에는 배달 꿀조합이나 외식 메뉴를 추천받아보세요.
              "매운거 땡겨", "살 안 찌는 야식" 처럼 원하는 조건을 자유롭게 입력하면
              AI가 가장 적절한 메뉴를 찾아드립니다.
            </p>
          </div>
        </div>

        {/* Keywords Section for SEO */}
        <div className="mt-12 text-center">
          <h4 className="text-sm font-bold text-slate-400 mb-4 uppercase tracking-wider">Popular Keywords</h4>
          <div className="flex flex-wrap justify-center gap-2">
            {['저녁메뉴추천', '오늘저녁뭐먹지', '점심메뉴추천', '배달음식순위', '혼밥메뉴', '간단한저녁메뉴', '자취요리', '야식추천', '비오는날음식', '집들이음식'].map(keyword => (
              <span key={keyword} className="px-3 py-1 bg-slate-100 rounded-full text-xs text-slate-500">
                #{keyword}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderLoading = () => (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center animate-pulse px-4">
      <div className="text-6xl mb-6 animate-bounce">🤔</div>
      <h2 className="text-2xl font-bold text-slate-800 mb-2">최고의 메뉴를 고민 중...</h2>
      <p className="text-slate-500">요청하신 조건에 딱 맞는 맛있는 선택지를 찾고 있어요.</p>
      <AdPlaceholder className="max-w-md mx-auto h-24 mt-8" />
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-orange-200">
      <header className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-40 border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="font-bold text-xl flex items-center gap-2 cursor-pointer" onClick={() => setView('LANDING')}>
            <span className="bg-orange-500 text-white w-8 h-8 rounded-lg flex items-center justify-center text-sm">M</span>
            <span className="text-slate-800">MenuMate</span>
          </div>
          {view === 'RESULTS' && (
            <button 
              onClick={resetApp} 
              className="text-sm font-medium text-slate-500 hover:text-orange-600 transition-colors"
            >
              다시 하기
            </button>
          )}
        </div>
      </header>

      <main className="pt-24 pb-12 min-h-screen">
        <div className="max-w-7xl mx-auto px-4">
          {error && (
            <div className="max-w-md mx-auto mb-8 bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl flex items-center gap-2 animate-shake">
              <span>⚠️</span> {error}
            </div>
          )}

          {view === 'LANDING' && renderLanding()}
          {view === 'PREFERENCES' && (
            <div className="flex flex-col items-center animate-fade-in-up">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-slate-800">취향을 알려주세요</h2>
                <p className="text-slate-500 mt-1">자세히 적어주실수록 정확한 추천이 가능합니다.</p>
              </div>
              <PreferenceForm onSubmit={handlePreferenceSubmit} />
            </div>
          )}
          {view === 'LOADING' && renderLoading()}
          {view === 'RESULTS' && <RecipeResults recipes={recipes} onReset={resetApp} />}
        </div>
      </main>

      <footer className="bg-slate-900 text-slate-400 py-12 mt-12">
        <div className="max-w-5xl mx-auto px-4 grid md:grid-cols-2 gap-8">
          <div>
            <div className="font-bold text-xl text-white mb-4 flex items-center gap-2">
               <span className="bg-orange-500 text-white w-6 h-6 rounded flex items-center justify-center text-xs">M</span>
               MenuMate
            </div>
            <p className="text-sm mb-4">
              AI 기술을 활용해 매일의 식사 고민을 해결해드리는<br/>
              스마트한 메뉴 추천 서비스입니다.
            </p>
            <p className="text-xs text-slate-500">
              © 2024 MenuMate. Powered by Gemini AI.
            </p>
          </div>
          <div className="flex flex-col md:items-end justify-center gap-4">
            <a href="#" className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-400 hover:bg-yellow-500 text-yellow-900 rounded-lg font-bold text-sm transition-colors w-fit">
              <span>☕</span> 개발자에게 커피 쏘기 (후원)
            </a>
            <div className="flex gap-4 text-sm">
              <a href="#" className="hover:text-white transition-colors">이용약관</a>
              <a href="#" className="hover:text-white transition-colors">개인정보처리방침</a>
              <a href="#" className="hover:text-white transition-colors">제휴/광고 문의</a>
            </div>
          </div>
        </div>
      </footer>
      
      {/* Global CSS for animations */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        .animate-fade-in-up { animation: fadeInUp 0.5s ease-out forwards; }
        .animate-shake { animation: shake 0.82s cubic-bezier(.36,.07,.19,.97) both; transform: translate3d(0, 0, 0); }
        @keyframes shake {
          10%, 90% { transform: translate3d(-1px, 0, 0); }
          20%, 80% { transform: translate3d(2px, 0, 0); }
          30%, 50%, 70% { transform: translate3d(-4px, 0, 0); }
          40%, 60% { transform: translate3d(4px, 0, 0); }
        }
      `}</style>
    </div>
  );
}

export default App;