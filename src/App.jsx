import React, { useState, useEffect, useMemo } from 'react';
import FullscreenLanding from './components/FullscreenLanding';
import FullscreenHomepage from './components/FullscreenHomepage';
import AppNavigationHeader from './components/AppNavigationHeader';
import GlobalFooter from './components/GlobalFooter';
import MyNatalChartPageView from './components/MyNatalChartPageView';
import MyPersonalJourneyView from './components/MyPersonalJourneyView';
import NumerologyPageView from './components/NumerologyPageView';
import UnifiedAnalysisPageView from './components/UnifiedAnalysisPageView';
import AIAstrologerPageView from './components/AIAstrologerPageView';
import DailyAstrologyView from './components/DailyAstrologyView';
import AboutUsView from './components/AboutUsView';
import SavedInsightsView from './components/SavedInsightsView';
import UserProfileView from './components/UserProfileView';
import { calculatePreciseNatalChart } from './utils/astrologyEngine';
import { calculateCompleteNumerology } from './utils/numerologyEngine';
import {
  loadUserProfile,
  saveUserProfile,
  loadSavedInsights,
  saveInsightItem,
  removeInsightItem
} from './utils/storage';

export default function App() {
  // 'welcome' | 'home' | 'natal-chart' | 'journey' | 'numerology' | 'unified' | 'ai-astrologer' | 'daily' | 'about' | 'saved' | 'profile'
  const [currentScreen, setCurrentScreen] = useState('welcome');
  const [userProfile, setUserProfile] = useState(() => loadUserProfile());
  const [savedInsights, setSavedInsights] = useState(() => loadSavedInsights());
  const [chartData, setChartData] = useState(null);
  const [isCalculating, setIsCalculating] = useState(false);

  // Independent Engine 1: Compute or restore natal chart on initial load or profile update
  useEffect(() => {
    if (userProfile && userProfile.birthDate) {
      const calculated = calculatePreciseNatalChart({
        name: userProfile.fullName || userProfile.name,
        birthDate: userProfile.birthDate,
        birthTime: userProfile.birthTime,
        birthTimeUnknown: userProfile.birthTimeUnknown,
        city: userProfile.city,
        lat: userProfile.lat || 41.0082,
        lng: userProfile.lng || 28.9784,
        tz: userProfile.tz ?? 3
      });
      setChartData(calculated);
    }
  }, [userProfile]);

  // Independent Engine 2: Compute complete Pythagorean numerology on initial load or profile update
  const numerologyData = useMemo(() => {
    if (!userProfile || !userProfile.birthDate) return null;
    return calculateCompleteNumerology(
      userProfile.birthDate,
      userProfile.fullName || userProfile.name || ''
    );
  }, [userProfile]);

  // Handle Navigation between views
  const handleNavigate = (screenId) => {
    setCurrentScreen(screenId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Transition from Welcome Screen to Fullscreen Homepage
  const handleEnterHomepage = () => {
    setCurrentScreen('home');
  };

  // Return to Welcome Screen
  const handleBackToWelcome = () => {
    setCurrentScreen('welcome');
  };

  // Handle Birth Chart Form Submission
  const handleCalculateChart = (formData) => {
    setIsCalculating(true);

    setTimeout(() => {
      const updatedProfile = {
        ...userProfile,
        name: formData.name,
        fullName: formData.name !== 'Star Soul' ? formData.name : userProfile.fullName,
        birthDate: formData.birthDate,
        birthTime: formData.birthTime,
        birthTimeUnknown: formData.birthTimeUnknown,
        city: formData.city,
        lat: formData.lat,
        lng: formData.lng,
        tz: formData.tz
      };

      setUserProfile(updatedProfile);
      saveUserProfile(updatedProfile);

      const calculated = calculatePreciseNatalChart(formData);
      setChartData(calculated);
      setIsCalculating(false);
      setCurrentScreen('natal-chart');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 450);
  };

  // Handle Saving Insights
  const handleSaveInsight = (insightItem) => {
    const updated = saveInsightItem(insightItem);
    setSavedInsights(updated);
  };

  // Handle Removing Insights
  const handleRemoveInsight = (id) => {
    const updated = removeInsightItem(id);
    setSavedInsights(updated);
  };

  // Handle Profile Update
  const handleUpdateProfile = (updatedProfile) => {
    setUserProfile(updatedProfile);
    saveUserProfile(updatedProfile);
  };

  return (
    <div className="relative min-h-screen bg-obsidian text-moonlight-ivory selection:bg-starlight-gold/20 selection:text-starlight-gold overflow-x-hidden font-sans">
      
      {/* 1. Opening / Welcome Full-Screen Page */}
      {currentScreen === 'welcome' && (
        <FullscreenLanding onEnter={handleEnterHomepage} />
      )}

      {/* 2. Main Full-Screen Homepage */}
      {currentScreen === 'home' && (
        <FullscreenHomepage
          onNavigate={handleNavigate}
          onBackToWelcome={handleBackToWelcome}
        />
      )}

      {/* 3. Dedicated Platform Sub-Pages with Navigation Header & Required Footer */}
      {currentScreen !== 'welcome' && currentScreen !== 'home' && (
        <div className="relative z-10 flex flex-col min-h-screen justify-between">
          
          {/* Universal Sticky Sub-Page Navigation Header */}
          <AppNavigationHeader
            currentScreen={currentScreen}
            onNavigate={handleNavigate}
            userProfile={userProfile}
            savedCount={savedInsights.length}
          />

          {/* Sub-Page Content Routing */}
          <main className="flex-1">
            {/* 1. MY NATAL CHART – Doğum Haritam */}
            {currentScreen === 'natal-chart' && (
              <MyNatalChartPageView
                userProfile={userProfile}
                userChart={chartData}
                onCalculateChart={handleCalculateChart}
                isCalculating={isCalculating}
                onNavigate={handleNavigate}
                onSaveInsight={handleSaveInsight}
              />
            )}

            {/* 2. MY PERSONAL JOURNEY – Kişisel Yolculuğum */}
            {currentScreen === 'journey' && (
              <MyPersonalJourneyView
                userProfile={userProfile}
                userChart={chartData}
                numerologyData={numerologyData}
                onSaveInsight={handleSaveInsight}
              />
            )}

            {/* 3. NUMEROLOGY – Pisagor Numeroloji Profili */}
            {currentScreen === 'numerology' && (
              <NumerologyPageView
                userProfile={userProfile}
                onUpdateProfile={handleUpdateProfile}
                onSaveInsight={handleSaveInsight}
              />
            )}

            {/* 4. UNIFIED ANALYSIS – Kişisel Keşif (Kozmik Sentez) */}
            {currentScreen === 'unified' && (
              <UnifiedAnalysisPageView
                userProfile={userProfile}
                userChart={chartData}
                numerologyData={numerologyData}
                onSaveInsight={handleSaveInsight}
                onNavigate={handleNavigate}
              />
            )}

            {/* 5. AI ASTROLOGER – AI Astroloğum */}
            {currentScreen === 'ai-astrologer' && (
              <AIAstrologerPageView
                userProfile={userProfile}
                userChart={chartData}
                numerologyData={numerologyData}
                onSaveInsight={handleSaveInsight}
              />
            )}

            {/* 6. DAILY ASTROLOGY & GUIDANCE – Günlük Astroloji & Rehberlik */}
            {currentScreen === 'daily' && (
              <DailyAstrologyView
                userProfile={userProfile}
                userChart={chartData}
                numerologyData={numerologyData}
                onSaveInsight={handleSaveInsight}
              />
            )}

            {/* 7. ABOUT US – Hakkımızda */}
            {currentScreen === 'about' && (
              <AboutUsView onNavigate={handleNavigate} />
            )}

            {/* 8. SAVED INSIGHTS – Kaydedilen Analizler */}
            {currentScreen === 'saved' && (
              <SavedInsightsView
                savedInsights={savedInsights}
                onRemoveInsight={handleRemoveInsight}
                onNavigate={handleNavigate}
              />
            )}

            {/* 9. USER PROFILE – Profilim */}
            {currentScreen === 'profile' && (
              <UserProfileView
                userProfile={userProfile}
                onUpdateProfile={handleUpdateProfile}
                onNavigate={handleNavigate}
              />
            )}
          </main>

          {/* REQUIRED GLOBAL FOOTER */}
          <GlobalFooter onNavigate={handleNavigate} />

        </div>
      )}

    </div>
  );
}
