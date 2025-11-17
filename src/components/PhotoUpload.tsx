import React, { useRef, useState } from 'react';
import { Camera, Upload, Image, Loader, X } from 'lucide-react';
import { analyzeFood } from '../utils/foodAnalyzer';
import { AnalysisResult } from '../types';

interface PhotoUploadProps {
  onAnalysisComplete: (result: AnalysisResult) => void;
  isAnalyzing: boolean;
  setIsAnalyzing: (analyzing: boolean) => void;
}

const PhotoUpload: React.FC<PhotoUploadProps> = ({ 
  onAnalysisComplete, 
  isAnalyzing, 
  setIsAnalyzing 
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);

  const handleFileSelect = async (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('Lütfen geçerli bir resim dosyası seçin');
      return;
    }

    const imageUrl = URL.createObjectURL(file);
    setSelectedImage(imageUrl);
    
    setIsAnalyzing(true);
    
    try {
      const result = await analyzeFood(file);
      onAnalysisComplete(result);
    } catch (error) {
      console.error('Analiz hatası:', error);
      alert('Analiz sırasında bir hata oluştu. Webhook bağlantısını kontrol edin veya tekrar deneyin.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const files = e.dataTransfer.files;
    if (files[0]) {
      handleFileSelect(files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const resetUpload = () => {
    setSelectedImage(null);
    setIsAnalyzing(false);
  };

  return (
    <section id="upload" className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
          Yemeğinizi Fotoğraflayın
        </h2>
        <p className="text-gray-600">
          JPG veya PNG formatında maksimum 10MB fotoğraf yükleyebilirsiniz
        </p>
      </div>

      <div 
        className={`relative bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg border-2 border-dashed transition-all duration-300 ${
          dragOver 
            ? 'border-emerald-400 bg-emerald-50/50' 
            : selectedImage 
            ? 'border-emerald-300' 
            : 'border-gray-300 hover:border-emerald-300'
        }`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={(e) => e.target.files?.[0] && handleFileSelect(e.target.files[0])}
          className="hidden"
        />
        
        <input
          ref={cameraInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          onChange={(e) => e.target.files?.[0] && handleFileSelect(e.target.files[0])}
          className="hidden"
        />

        {isAnalyzing ? (
          <div className="text-center py-12">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-full mb-6 animate-pulse">
              <Loader className="h-10 w-10 text-white animate-spin" />
            </div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-3">Webhook'a Gönderiliyor...</h3>
            <p className="text-gray-600 mb-4">AI modelimiz fotoğrafınızı analiz ediyor</p>
            <div className="flex items-center justify-center space-x-2">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
              <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
            </div>
            {selectedImage && (
              <div className="mt-6">
                <img 
                  src={selectedImage} 
                  alt="Analiz edilen yemek" 
                  className="w-32 h-32 object-cover rounded-xl mx-auto"
                />
              </div>
            )}
          </div>
        ) : selectedImage ? (
          <div className="text-center">
            <div className="relative inline-block">
              <img 
                src={selectedImage} 
                alt="Seçilen yemek" 
                className="w-48 h-48 object-cover rounded-2xl mx-auto mb-4 shadow-lg"
              />
              <button
                onClick={resetUpload}
                className="absolute -top-2 -right-2 w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="text-gray-600 mb-4">Başka bir fotoğraf seçmek için üstteki X'e basın</p>
          </div>
        ) : (
          <div className="text-center py-8">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-gradient-to-r from-emerald-100 to-blue-100 rounded-2xl flex items-center justify-center">
                <Camera className="h-10 w-10 text-emerald-600" />
              </div>
            </div>
            
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Sürükle-bırak veya dosya seç
            </h3>
            <p className="text-gray-600 mb-6">
              JPG, PNG formatlarında maksimum 10MB
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => cameraInputRef.current?.click()}
                className="inline-flex items-center space-x-2 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-6 py-3 rounded-xl hover:shadow-lg transition-all duration-200 font-medium"
              >
                <Camera className="h-5 w-5" />
                <span>Fotoğraf Çek</span>
              </button>
              
              <button
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center space-x-2 bg-white border-2 border-gray-300 text-gray-700 px-6 py-3 rounded-xl hover:border-emerald-300 hover:bg-emerald-50 transition-all duration-200 font-medium"
              >
                <Upload className="h-5 w-5" />
                <span>Galeriden Seç</span>
              </button>
            </div>
            
            <p className="text-sm text-gray-500 mt-4">
              Dosyaları buraya sürükleyip bırakabilirsiniz
            </p>
          </div>
        )}
      </div>
      
      {/* Tips Section */}
      <div className="mt-8 bg-blue-50/50 backdrop-blur-sm rounded-xl p-6 border border-blue-200">
        <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
          <Image className="h-5 w-5 text-blue-600 mr-2" />
          İyi Sonuç İçin İpuçları
        </h4>
        <ul className="text-sm text-gray-600 space-y-2">
          <li>• Yemeği yukarıdan, iyi ışıkta çekin</li>
          <li>• Tabağın tamamının görünür olduğundan emin olun</li>
          <li>• Mümkünse tek porsiyonluk yemekleri tercih edin</li>
          <li>• Bulanık olmayan, net fotoğraflar seçin</li>
        </ul>
      </div>
    </section>
  );
};

export default PhotoUpload;