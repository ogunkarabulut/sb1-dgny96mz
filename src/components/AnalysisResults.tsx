import React from 'react';
import { AnalysisResult } from '../types';
import { ArrowLeft, Zap, Target, TrendingUp, Share2, Download, RefreshCw } from 'lucide-react';

interface AnalysisResultsProps {
  result: AnalysisResult;
  onNewAnalysis: () => void;
}

const AnalysisResults: React.FC<AnalysisResultsProps> = ({ result, onNewAnalysis }) => {
  const MacroCard = ({ 
    label, 
    value, 
    unit, 
    percentage, 
    color,
    icon 
  }: { 
    label: string; 
    value: number; 
    unit: string; 
    percentage: number; 
    color: string;
    icon: React.ReactNode;
  }) => (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
      <div className="flex items-center justify-between mb-4">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}>
          {icon}
        </div>
        <span className="text-2xl font-bold text-gray-900">{value}{unit}</span>
      </div>
      <div className="mb-3">
        <div className="flex items-center justify-between text-sm mb-2">
          <span className="font-medium text-gray-700">{label}</span>
          <span className="text-gray-500">{percentage}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className={`h-2 rounded-full transition-all duration-1000 ease-out ${color.replace('bg-', 'bg-').replace('-100', '-500')}`}
            style={{ width: `${percentage}%` }}
          ></div>
        </div>
      </div>
    </div>
  );

  const totalMacros = result.protein + result.carbs + result.fat;
  const proteinPercentage = Math.round((result.protein / totalMacros) * 100);
  const carbsPercentage = Math.round((result.carbs / totalMacros) * 100);
  const fatPercentage = Math.round((result.fat / totalMacros) * 100);

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={onNewAnalysis}
          className="inline-flex items-center space-x-2 text-gray-600 hover:text-emerald-600 transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>Yeni Analiz</span>
        </button>
        
        <div className="flex items-center space-x-2">
          <button className="p-2 text-gray-600 hover:text-emerald-600 transition-colors">
            <Share2 className="h-5 w-5" />
          </button>
          <button className="p-2 text-gray-600 hover:text-emerald-600 transition-colors">
            <Download className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Food Image & Basic Info */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg mb-8">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <img 
              src={result.imageUrl} 
              alt={result.foodName}
              className="w-full h-64 object-cover rounded-2xl shadow-lg"
            />
          </div>
          <div>
            <div className="inline-flex items-center space-x-2 bg-emerald-100 rounded-full px-3 py-1 mb-4">
              <Zap className="h-4 w-4 text-emerald-600" />
              <span className="text-sm font-medium text-emerald-700">Analiz Tamamlandı</span>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{result.foodName}</h1>
            <p className="text-gray-600 mb-6">{result.description}</p>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-gradient-to-r from-emerald-50 to-blue-50 rounded-xl">
                <div className="text-2xl font-bold text-gray-900">{result.calories}</div>
                <div className="text-sm text-gray-600">Kalori</div>
              </div>
              <div className="text-center p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl">
                <div className="text-2xl font-bold text-gray-900">{result.portion}g</div>
                <div className="text-sm text-gray-600">Porsiyon</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Macro Nutrients */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <MacroCard
          label="Protein"
          value={result.protein}
          unit="g"
          percentage={proteinPercentage}
          color="bg-emerald-100"
          icon={<Target className="h-5 w-5 text-emerald-600" />}
        />
        <MacroCard
          label="Karbonhidrat"
          value={result.carbs}
          unit="g"
          percentage={carbsPercentage}
          color="bg-blue-100"
          icon={<Zap className="h-5 w-5 text-blue-600" />}
        />
        <MacroCard
          label="Yağ"
          value={result.fat}
          unit="g"
          percentage={fatPercentage}
          color="bg-amber-100"
          icon={<TrendingUp className="h-5 w-5 text-amber-600" />}
        />
      </div>

      {/* Detailed Analysis */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        {/* Detected Foods */}
        {result.detectedFoods && result.detectedFoods.length > 0 && (
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg md:col-span-2">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Tespit Edilen Besinler</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {result.detectedFoods.map((food, index) => (
                <div key={index} className="bg-gray-50 rounded-xl p-4">
                  <h4 className="font-semibold text-gray-900 mb-2">{food.name}</h4>
                  <p className="text-sm text-gray-600 mb-2">{food.quantity}</p>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <span className="text-gray-500">Kalori:</span>
                      <span className="font-medium ml-1">{food.calories}</span>
                    </div>
                    <div>
                      <span className="text-gray-500">Protein:</span>
                      <span className="font-medium ml-1">{food.protein}g</span>
                    </div>
                    <div>
                      <span className="text-gray-500">Karb:</span>
                      <span className="font-medium ml-1">{food.carbs}g</span>
                    </div>
                    <div>
                      <span className="text-gray-500">Yağ:</span>
                      <span className="font-medium ml-1">{food.fat}g</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Nutritional Benefits */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Beslenme Değeri</h3>
          <div className="space-y-3">
            {result.benefits.map((benefit, index) => (
              <div key={index} className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0"></div>
                <span className="text-gray-600">{benefit}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Health Score */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Sağlık Skoru</h3>
          <div className="text-center">
            <div className="text-4xl font-bold text-emerald-600 mb-2">{result.healthScore}/10</div>
            <p className="text-gray-600 mb-4">Genel Sağlık Değeri</p>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div 
                className="h-3 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-full transition-all duration-1000 ease-out"
                style={{ width: `${result.healthScore * 10}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button
          onClick={onNewAnalysis}
          className="inline-flex items-center justify-center space-x-2 bg-gradient-to-r from-emerald-500 to-blue-500 text-white px-8 py-4 rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-200 font-semibold text-lg"
        >
          <RefreshCw className="h-5 w-5" />
          <span>Tekrar Fotoğraf Yükle</span>
        </button>
        
        <button className="inline-flex items-center justify-center space-x-2 bg-white border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-xl hover:border-emerald-300 hover:bg-emerald-50 transition-all duration-200 font-semibold text-lg">
          <Download className="h-5 w-5" />
          <span>Raporu İndir</span>
        </button>
      </div>
    </div>
  );
};

export default AnalysisResults;