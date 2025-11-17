import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Shield, Brain, Clock, Users } from 'lucide-react';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "Fotoğraf ne kadar doğru analiz edilir?",
      answer: "AI modelimiz %95 doğruluk oranıyla çalışır. Binlerce yemek fotoğrafı ile eğitilmiş derin öğrenme algoritmaları kullanarak besin değerlerini analiz eder. En iyi sonuçlar için yemeği yukarıdan, iyi ışıkta çekmenizi öneririz.",
      icon: <Brain className="h-5 w-5 text-emerald-600" />
    },
    {
      question: "Verilerim güvende mi?",
      answer: "Evet, gizliliğiniz bizim için çok önemli. Yüklediğiniz fotoğraflar sadece analiz için kullanılır ve analiz tamamlandıktan sonra sistemimizden silinir. Hiçbir kişisel veri saklanmaz veya üçüncü taraflarla paylaşılmaz.",
      icon: <Shield className="h-5 w-5 text-blue-600" />
    },
    {
      question: "Analiz süresi ne kadar?",
      answer: "Fotoğraf yüklendikten sonra analiz süreci ortalama 2-3 saniye sürer. Yüksek performanslı AI sunucularımız sayesinde neredeyse anında sonuç alabilirsiniz.",
      icon: <Clock className="h-5 w-5 text-amber-600" />
    },
    {
      question: "Hangi yemek türlerini analiz edebilirim?",
      answer: "Sistemimiz pizza, salata, et yemekleri, makarna, sushi ve daha birçok yemek türünü tanıyabilir. Türk mutfağından dünya mutfağına kadar geniş bir yelpazede yemekleri analiz edebilirsiniz.",
      icon: <Users className="h-5 w-5 text-purple-600" />
    }
  ];

  return (
    <section className="py-16 bg-white/30 backdrop-blur-sm">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Sıkça Sorulan Sorular
          </h2>
          <p className="text-lg text-gray-600">
            Kalori AI hakkında merak ettikleriniz
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-100 overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-6 text-left flex items-center justify-between hover:bg-gray-50/50 transition-colors"
              >
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0">
                    {faq.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {faq.question}
                  </h3>
                </div>
                <div className="flex-shrink-0">
                  {openIndex === index ? (
                    <ChevronUp className="h-5 w-5 text-gray-500" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-gray-500" />
                  )}
                </div>
              </button>
              
              {openIndex === index && (
                <div className="px-6 pb-6">
                  <div className="pl-9">
                    <p className="text-gray-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Trust Section */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-2 bg-emerald-100 rounded-full px-6 py-3 mb-6">
            <Shield className="h-5 w-5 text-emerald-600" />
            <span className="font-semibold text-emerald-700">Güvenilir AI Teknolojisi</span>
          </div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Bilimsel veritabanı ve gelişmiş makine öğrenmesi algoritmaları ile desteklenen 
            Kalori AI, beslenme uzmanları tarafından onaylanmış sonuçlar sunar.
          </p>
        </div>
      </div>
    </section>
  );
};

export default FAQ;