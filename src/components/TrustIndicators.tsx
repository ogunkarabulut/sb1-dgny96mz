import React from 'react';
import { Users, Award, Shield, Zap, Star, CheckCircle } from 'lucide-react';

const TrustIndicators: React.FC = () => {
  const stats = [
    {
      icon: <Users className="h-8 w-8 text-emerald-600" />,
      number: "10,000+",
      label: "Aktif Kullanıcı",
      description: "Günlük analiz yapan kullanıcı sayısı"
    },
    {
      icon: <Award className="h-8 w-8 text-blue-600" />,
      number: "95%",
      label: "Doğruluk Oranı",
      description: "AI modelimizin başarı oranı"
    },
    {
      icon: <Zap className="h-8 w-8 text-amber-600" />,
      number: "<3s",
      label: "Analiz Süresi",
      description: "Ortalama işlem süresi"
    },
    {
      icon: <Shield className="h-8 w-8 text-purple-600" />,
      number: "100%",
      label: "Güvenli",
      description: "Veri gizliliği garantisi"
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-r from-emerald-50 to-blue-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-white/60 backdrop-blur-sm rounded-full px-4 py-2 mb-6 border border-emerald-200">
            <Star className="h-4 w-4 text-emerald-600" />
            <span className="text-sm font-medium text-emerald-700">Güven & Sosyal Kanıt</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Neden Kalori AI?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Binlerce kullanıcının güvendiği, bilimsel verilerle desteklenen AI teknolojisi
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center">
                  {stat.icon}
                </div>
              </div>
              <div className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                {stat.number}
              </div>
              <div className="font-semibold text-gray-700 mb-2">
                {stat.label}
              </div>
              <div className="text-sm text-gray-500">
                {stat.description}
              </div>
            </div>
          ))}
        </div>

        {/* Testimonial */}
        <div className="max-w-3xl mx-auto">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg text-center">
            <div className="flex justify-center mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 text-amber-400 fill-current" />
              ))}
            </div>
            <blockquote className="text-lg text-gray-700 mb-4 italic">
              "Kalori AI sayesinde beslenme alışkanlıklarımı kolayca takip edebiliyorum. 
              Fotoğraf çekmek kadar basit, sonuçlar çok doğru!"
            </blockquote>
            <div className="flex items-center justify-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-full flex items-center justify-center">
                <CheckCircle className="h-6 w-6 text-white" />
              </div>
              <div className="text-left">
                <div className="font-semibold text-gray-900">Ayşe K.</div>
                <div className="text-sm text-gray-500">Beslenme Uzmanı</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustIndicators;