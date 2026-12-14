import React, { useState } from 'react';
import BirthForm from './BirthForm';
import NatalChartResultView from './NatalChartResultView';

export default function MyNatalChartPageView({
  userProfile,
  userChart,
  onCalculateChart,
  isCalculating,
  onNavigate,
  onSaveInsight
}) {
  const [isEditing, setIsEditing] = useState(!userChart);

  const handleSubmit = (formData) => {
    onCalculateChart(formData);
    setIsEditing(false);
  };

  return (
    <div className="relative min-h-screen">
      {isEditing || !userChart ? (
        <div className="pt-28 pb-20 px-4 sm:px-8 max-w-4xl mx-auto space-y-6 animate-fadeIn">
          <div className="text-center space-y-2 mb-6">
            <span className="text-xs text-starlight-gold font-mono uppercase tracking-[0.25em]">
              ✦ DOĞUM BİLGİLERİNİ GİR ✦
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl text-moonlight-ivory">
              Kişisel Doğum Haritanı Hesapla
            </h1>
            <p className="text-sm text-nebula-gray font-light max-w-md mx-auto">
              Doğduğun anda gökyüzünün efemeris koordinatlarını, evlerini ve gezegen açılarını tam astronomik kesinlikle çıkaralım.
            </p>
          </div>

          <BirthForm
            onSubmit={handleSubmit}
            isCalculating={isCalculating}
            initialProfile={userProfile}
          />
        </div>
      ) : (
        <div className="animate-fadeIn">
          <NatalChartResultView
            chart={userChart}
            onReset={() => setIsEditing(true)}
            onNavigate={onNavigate}
            onSaveInsight={onSaveInsight}
          />
        </div>
      )}
    </div>
  );
}
