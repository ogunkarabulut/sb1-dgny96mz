export interface AnalysisResult {
  foodName: string;
  description: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  portion: number;
  healthScore: number;
  benefits: string[];
  imageUrl: string;
  detectedFoods?: Array<{
    name: string;
    quantity: string;
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
  }>;
}