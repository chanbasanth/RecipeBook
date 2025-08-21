export interface Recipe {
  id: number;
  cuisine: string | null;
  title: string;
  rating: number | null;
  prep_time: number | null;
  cook_time: number | null;
  total_time: number | null;
  description: string | null;
  nutrients: {
    calories?: number;
    carbohydrateContent?: number;
    cholesterolContent?: number;
    fiberContent?: number;
    proteinContent?: number;
    saturatedFatContent?: number;
    sodiumContent?: number;
    sugarContent?: number;
    fatContent?: number;
  } | null;
  serves: string | null;
}

export interface SearchFilters {
  title?: string;
  cuisine?: string;
  maxCalories?: number;
  minRating?: number;
  maxTotalTime?: number;
}
