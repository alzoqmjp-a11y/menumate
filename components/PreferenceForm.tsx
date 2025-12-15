import React, { useState } from 'react';
import { CuisineType, Mood, SpicinessLevel, UserPreferences, DiningOption } from '../types';
import { Button } from './Button';

interface PreferenceFormProps {
  onSubmit: (prefs: UserPreferences) => void;
}

export const PreferenceForm: React.FC<PreferenceFormProps> = ({ onSubmit }) => {
  const [mood, setMood] = useState<Mood | null>(null);
  const [cuisine, setCuisine] = useState<CuisineType | null>(null);
  const [diningOption, setDiningOption] = useState<DiningOption>(DiningOption.ANY);
  const [spiciness, setSpiciness] = useState<SpicinessLevel>(SpicinessLevel.NONE);
  const [additionalRequest, setAdditionalRequest] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mood && cuisine) {
      onSubmit({
        mood,
        cuisine,
        diningOption,
        spiciness,
        additionalRequest
      });
    }
  };

  const SectionTitle = ({ children }: { children: React.ReactNode }) => (
    <h3 className="text-lg font-bold text-slate-800 mb-3 mt-6 flex items-center gap-2">
      {children}
    </h3>
  );

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-lg mx-auto bg-white p-6 md:p-8 rounded-3xl shadow-xl shadow-slate-200/60 border border-slate-100">
      
      <SectionTitle>
        <span className="text-2xl">🍴</span> 어떻게 드실 건가요?
      </SectionTitle>
      <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
        {Object.values(DiningOption).map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => setDiningOption(option)}
            className={`px-4 py-3 sm:py-2 text-sm font-medium rounded-xl border flex-1 transition-all ${
              diningOption === option
                ? 'bg-slate-800 border-slate-800 text-white'
                : 'border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            {option}
          </button>
        ))}
      </div>

      <SectionTitle>
        <span className="text-2xl">🤔</span> 오늘 기분은 어때요?
      </SectionTitle>
      <div className="grid grid-cols-2 gap-3">
        {Object.values(Mood).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMood(m)}
            className={`p-3 text-sm font-medium rounded-xl border transition-all ${
              mood === m 
                ? 'bg-orange-50 border-orange-500 text-orange-700 ring-1 ring-orange-500' 
                : 'border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            {m}
          </button>
        ))}
      </div>

      <SectionTitle>
        <span className="text-2xl">🌏</span> 음식 스타일
      </SectionTitle>
      <div className="flex flex-wrap gap-2">
        {Object.values(CuisineType).map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCuisine(c)}
            className={`px-4 py-2 text-sm rounded-full border transition-all ${
              cuisine === c
                ? 'bg-orange-500 border-orange-500 text-white'
                : 'border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <SectionTitle>
        <span className="text-2xl">🌶️</span> 맵기 조절
      </SectionTitle>
      <div className="bg-slate-50 p-4 rounded-xl">
        <input 
          type="range" 
          min="0" 
          max="3" 
          step="1"
          className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-orange-500"
          value={Object.values(SpicinessLevel).indexOf(spiciness)}
          onChange={(e) => setSpiciness(Object.values(SpicinessLevel)[parseInt(e.target.value)])}
        />
        <div className="flex justify-between mt-2 text-xs text-slate-500 font-medium">
          <span>안 매움</span>
          <span>적당히</span>
          <span>매움!</span>
          <span className="text-red-600">불닭🔥</span>
        </div>
        <div className="text-center mt-2 font-bold text-orange-600">
          {spiciness}
        </div>
      </div>

      <SectionTitle>
        <span className="text-2xl">✏️</span> 자유 요청사항
      </SectionTitle>
      <textarea
        placeholder="예: 오이 빼주세요, 국물 있는거, 설거지 귀찮음 등등 자유롭게 적어주세요!"
        className="w-full p-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 min-h-[80px] text-sm resize-none"
        value={additionalRequest}
        onChange={(e) => setAdditionalRequest(e.target.value)}
      />

      <div className="mt-8">
        <Button 
          type="submit" 
          fullWidth 
          disabled={!mood || !cuisine}
          className="text-lg"
        >
          저녁 메뉴 추천받기 ✨
        </Button>
      </div>
    </form>
  );
};