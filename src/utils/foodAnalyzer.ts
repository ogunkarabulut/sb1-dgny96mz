import { AnalysisResult } from '../types';

export const analyzeFood = async (file: File): Promise<AnalysisResult> => {
  // Create image URL for display
  const imageUrl = URL.createObjectURL(file);
  
  try {
    // Prepare form data for webhook
    const formData = new FormData();
    formData.append('image', file);
    
    // Send to webhook
    const response = await fetch('/api/webhook/kalori-hesap', {
      method: 'POST',
      body: formData,
    });
    
    if (!response.ok) {
      throw new Error(`Webhook error: ${response.status}`);
    }
    
    const data = await response.json();
    console.log('Webhook response:', data);
    console.log('Data type:', typeof data);
    console.log('Is array:', Array.isArray(data));
    
    // Parse webhook response - handle different response formats
    let output;
    
    // Check if data is an array with output in first element
    if (Array.isArray(data) && data.length > 0 && data[0].output) {
      output = data[0].output;
    }
    // Check if data directly contains output
    else if (data && data.output) {
      output = data.output;
    }
    // Check if data itself is the output
    else if (data && data.status) {
      output = data;
    }
    
    if (data && data.length > 0 && data[0].output && data[0].output.status === 'success') {
      const output = data[0].output;
      const foods = output.food || [];
      const total = output.total || {};
      
      // Create food name from detected items
      const foodNames = foods.slice(0, 3).map((food: any) => food.name).join(', ');
      const foodName = foodNames || 'Tespit Edilen Yemek';
      
      // Calculate health score based on nutritional balance
      const healthScore = calculateHealthScore(total.protein || 0, total.carbs || 0, total.fat || 0);
      
      // Generate benefits based on detected foods
      const benefits = generateBenefits(foods);
      
      return {
        foodName,
        description: `${foods.length} farklı besin tespit edildi. Toplam besin değerleri analiz edilmiştir.`,
        calories: total.calories || 0,
        protein: total.protein || 0,
        carbs: total.carbs || 0,
        fat: total.fat || 0,
        portion: calculateTotalPortion(foods),
        healthScore,
        benefits,
        imageUrl,
        detectedFoods: foods // Store detailed food breakdown
      };
    }
    // Try alternative parsing if output was found
    else if (output && output.status === 'success') {
      const foods = output.food || [];
      const total = output.total || {};
      
      // Create food name from detected items
      const foodNames = foods.slice(0, 3).map((food: any) => food.name).join(', ');
      const foodName = foodNames || 'Tespit Edilen Yemek';
      
      // Calculate health score based on nutritional balance
      const healthScore = calculateHealthScore(total.protein || 0, total.carbs || 0, total.fat || 0);
      
      // Generate benefits based on detected foods
      const benefits = generateBenefits(foods);
      
      return {
        foodName,
        description: `${foods.length} farklı besin tespit edildi. Toplam besin değerleri analiz edilmiştir.`,
        calories: total.calories || 0,
        protein: total.protein || 0,
        carbs: total.carbs || 0,
        fat: total.fat || 0,
        portion: calculateTotalPortion(foods),
        healthScore,
        benefits,
        imageUrl,
        detectedFoods: foods // Store detailed food breakdown
      };
    } else {
      throw new Error('Invalid webhook response format');
    }
    
  } catch (error) {
    console.error('Webhook analysis error:', error);
    
    // Re-throw the error to trigger the alert in PhotoUpload.tsx
    throw error;
  }
};

const calculateHealthScore = (protein: number, carbs: number, fat: number): number => {
  // Simple health score calculation based on macro balance
  const totalMacros = protein + carbs + fat;
  if (totalMacros === 0) return 5;
  
  const proteinRatio = protein / totalMacros;
  const carbsRatio = carbs / totalMacros;
  const fatRatio = fat / totalMacros;
  
  // Ideal ratios: protein 25-35%, carbs 45-65%, fat 20-35%
  let score = 5;
  
  if (proteinRatio >= 0.25 && proteinRatio <= 0.35) score += 2;
  else if (proteinRatio >= 0.20 && proteinRatio <= 0.40) score += 1;
  
  if (carbsRatio >= 0.45 && carbsRatio <= 0.65) score += 2;
  else if (carbsRatio >= 0.35 && carbsRatio <= 0.70) score += 1;
  
  if (fatRatio >= 0.20 && fatRatio <= 0.35) score += 1;
  
  return Math.min(score, 10);
};

const generateBenefits = (foods: any[]): string[] => {
  const benefits = [];
  
  // Check for protein sources
  const proteinFoods = foods.filter(food => food.protein > 10);
  if (proteinFoods.length > 0) {
    benefits.push('Yüksek protein içeriği kas gelişimini destekler');
  }
  
  // Check for vegetables/fruits
  const vegFruits = foods.filter(food => 
    food.name.toLowerCase().includes('tomato') ||
    food.name.toLowerCase().includes('carrot') ||
    food.name.toLowerCase().includes('bean') ||
    food.name.toLowerCase().includes('kiwi') ||
    food.name.toLowerCase().includes('apple') ||
    food.name.toLowerCase().includes('berry')
  );
  if (vegFruits.length > 0) {
    benefits.push('Vitamin ve mineral açısından zengin içerik');
    benefits.push('Antioksidan bileşikler bağışıklık sistemini güçlendirir');
  }
  
  // Check for low calorie
  const totalCalories = foods.reduce((sum, food) => sum + (food.calories || 0), 0);
  if (totalCalories < 300) {
    benefits.push('Düşük kalori kilo kontrolüne yardımcı');
  }
  
  // Check for fiber sources
  if (vegFruits.length > 1) {
    benefits.push('Yüksek lif içeriği sindirim sağlığını destekler');
  }
  
  // Default benefits if none detected
  if (benefits.length === 0) {
    benefits.push('Dengeli beslenme için uygun seçim');
    benefits.push('Çeşitli besin öğeleri içerir');
  }
  
  return benefits.slice(0, 4); // Max 4 benefits
};

const calculateTotalPortion = (foods: any[]): number => {
  return foods.reduce((total, food) => {
    const quantity = food.quantity || '0g';
    const amount = parseInt(quantity.replace(/[^\d]/g, '')) || 0;
    return total + amount;
  }, 0);
};

const getFallbackAnalysis = (imageUrl: string): AnalysisResult => {
  // Fallback demo data if webhook fails
  const fallbackData = [
    {
      foodName: 'Karışık Salata',
      description: 'Webhook bağlantısı başarısız oldu. Demo analiz gösteriliyor.',
      calories: 150,
      protein: 8,
      carbs: 20,
      fat: 5,
      portion: 200,
      healthScore: 8,
      benefits: [
        'Webhook analizi mevcut değil',
        'Demo verisi gösteriliyor',
        'Gerçek analiz için bağlantıyı kontrol edin',
        'Tekrar deneyebilirsiniz'
      ]
    },
    {
      foodName: 'Izgara Tavuk',
      description: 'Webhook bağlantısı başarısız oldu. Demo analiz gösteriliyor.',
      calories: 250,
      protein: 35,
      carbs: 2,
      fat: 8,
      portion: 150,
      healthScore: 9,
      benefits: [
        'Webhook analizi mevcut değil',
        'Demo verisi gösteriliyor',
        'Gerçek analiz için bağlantıyı kontrol edin',
        'Tekrar deneyebilirsiniz'
      ]
    }
  ];
  
  const randomIndex = Math.floor(Math.random() * fallbackData.length);
  return {
    ...fallbackData[randomIndex],
    imageUrl
  };
};