import React, { useState } from 'react';
import { Camera, Upload, Zap, BarChart3, Heart, Star } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import PhotoUpload from './components/PhotoUpload';
import AnalysisResults from './components/AnalysisResults';
import TrustIndicators from './components/TrustIndicators';
import FAQ from './components/FAQ';
import { AnalysisResult } from './types';

function App() {
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalysisComplete = (result: AnalysisResult) => {
    setAnalysisResult(result);
  };

  const handleNewAnalysis = () => {
    setAnalysisResult(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-blue-50 to-indigo-100">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {!analysisResult ? (
          <>
            <Hero />
            <PhotoUpload 
              onAnalysisComplete={handleAnalysisComplete}
              isAnalyzing={isAnalyzing}
              setIsAnalyzing={setIsAnalyzing}
            />
            
            <TrustIndicators />
            <FAQ />
          </>
        ) : (
          <AnalysisResults 
            result={analysisResult} 
            onNewAnalysis={handleNewAnalysis}
          />
        )}
      </main>
      
      {!analysisResult && (
        <footer className="bg-white/50 backdrop-blur-sm border-t border-gray-200 py-8 mt-20">
          <div className="container mx-auto px-4 text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Camera className="h-6 w-6 text-emerald-600" />
              <span className="text-xl font-bold text-gray-900">Kalori AI</span>
            </div>
            <p className="text-gray-600 mb-6">Akıllı beslenme analiziyle sağlıklı yaşama adım atın</p>
            
            {/* Navigation Links */}
            <div className="flex items-center justify-center space-x-8 mb-6">
              <a href="#" className="text-gray-600 hover:text-emerald-600 transition-colors font-medium">Ana Sayfa</a>
              <a href="#" className="text-gray-600 hover:text-emerald-600 transition-colors font-medium">Özellikler</a>
              <a href="#" className="text-gray-600 hover:text-emerald-600 transition-colors font-medium">İletişim</a>
            </div>
            
            <div className="flex items-center justify-center space-x-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 text-amber-400 fill-current" />
              ))}
              <span className="text-sm text-gray-600 ml-2">10,000+ memnun kullanıcı</span>
            </div>
            
            <p className="text-xs text-gray-500">
              © 2024 Kalori AI. Tüm hakları saklıdır. | Gizlilik Politikası | Kullanım Şartları
            </p>
          </div>
        </footer>
      )}
    </div>
  );
}

export default App;