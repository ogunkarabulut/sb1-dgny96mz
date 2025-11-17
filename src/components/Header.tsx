import React from 'react';
import { Camera, Menu } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-xl flex items-center justify-center">
              <Camera className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Kalori AI</h1>
              <p className="text-xs text-gray-500">Akıllı Beslenme Analizörü</p>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center space-x-6">
            <a href="#" className="text-gray-600 hover:text-emerald-600 transition-colors font-medium">Ana Sayfa</a>
            <a href="#" className="text-gray-600 hover:text-emerald-600 transition-colors font-medium">Özellikler</a>
            <a href="#" className="text-gray-600 hover:text-emerald-600 transition-colors font-medium">İletişim</a>
            <a href="#upload" className="bg-gradient-to-r from-emerald-500 to-blue-500 text-white px-6 py-2 rounded-lg hover:shadow-lg hover:scale-105 transition-all duration-200 font-medium">
              Başla
            </a>
          </nav>
          
          <button className="md:hidden p-2 text-gray-600 hover:text-emerald-600 transition-colors">
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;