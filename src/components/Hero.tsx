import React from 'react';
import { Camera, Sparkles, TrendingUp, Zap, CheckCircle, Upload } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="text-center py-16 md:py-24">
      <div className="max-w-4xl mx-auto">
        <div className="inline-flex items-center space-x-2 bg-white/60 backdrop-blur-sm rounded-full px-4 py-2 mb-6 border border-emerald-200">
          <Sparkles className="h-4 w-4 text-emerald-600" />
          <span className="text-sm font-medium text-emerald-700">AI Destekli Teknologi</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-8 leading-tight">
          Yemeklerinizi
          <span className="bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent"> Fotoğrafla </span>
          Analiz Edin
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
          Yapay zekâ ile saniyeler içinde besin değerlerini öğrenin
        </p>
        
        {/* 3 Key Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 max-w-4xl mx-auto">
          <div className="flex flex-col items-center text-center p-6 bg-white/50 backdrop-blur-sm rounded-2xl border border-emerald-100 hover:shadow-lg transition-all duration-300">
            <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-2xl flex items-center justify-center mb-4">
              <Upload className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">📸 Fotoğraf Yükle</h3>
            <p className="text-gray-600">Anında analiz</p>
          </div>
          
          <div className="flex flex-col items-center text-center p-6 bg-white/50 backdrop-blur-sm rounded-2xl border border-blue-100 hover:shadow-lg transition-all duration-300">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-4">
              <Zap className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">⚡ &lt;3s Analiz Süresi</h3>
            <p className="text-gray-600">Hızlı sonuç</p>
          </div>
          
          <div className="flex flex-col items-center text-center p-6 bg-white/50 backdrop-blur-sm rounded-2xl border border-green-100 hover:shadow-lg transition-all duration-300">
            <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-2xl flex items-center justify-center mb-4">
              <CheckCircle className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">✅ 95% Doğruluk Oranı</h3>
            <p className="text-gray-600">Güvenilir analiz</p>
          </div>
        </div>
        
        {/* CTA Button */}
        <div className="mb-16">
          <a href="#upload" className="inline-flex items-center space-x-3 bg-gradient-to-r from-emerald-500 to-blue-500 text-white px-12 py-4 rounded-2xl text-xl font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300 transform">
            <Camera className="h-6 w-6" />
            <span>Fotoğraf Yükle</span>
          </a>
        </div>
        
        {/* Trust Indicators */}
        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8 text-gray-600">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
            <span className="font-medium">10K+ kullanıcı analiz yaptı</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            <span className="font-medium">Bilimsel veritabanı</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;