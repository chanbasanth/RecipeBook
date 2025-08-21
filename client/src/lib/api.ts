import { apiRequest } from "./queryClient";
import { type Recipe, type SearchFilters } from "@/types/recipe";

export interface PaginatedResponse<T> {
  data: T[];
  page: number;
  limit: number;
  total: number;
}

export const recipeApi = {
  async getRecipes(page: number = 1, limit: number = 25): Promise<PaginatedResponse<Recipe>> {
    const response = await apiRequest("GET", `/api/recipes?page=${page}&limit=${limit}`);
    return response.json();
  },

  async searchRecipes(
    filters: SearchFilters, 
    page: number = 1, 
    limit: number = 25
  ): Promise<PaginatedResponse<Recipe>> {
    const searchParams = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
    });

    if (filters.title) searchParams.append("title", filters.title);
    if (filters.cuisine) searchParams.append("cuisine", filters.cuisine);
    if (filters.maxCalories) searchParams.append("maxCalories", filters.maxCalories.toString());
    if (filters.minRating) searchParams.append("minRating", filters.minRating.toString());
    if (filters.maxTotalTime) searchParams.append("maxTotalTime", filters.maxTotalTime.toString());

    const response = await apiRequest("GET", `/api/recipes/search?${searchParams.toString()}`);
    return response.json();
  },

  async getRecipeById(id: number): Promise<Recipe> {
    const response = await apiRequest("GET", `/api/recipes/${id}`);
    return response.json();
  },

  async importRecipes(jsonData: any[]): Promise<{ imported: number; skipped: number }> {
    const response = await apiRequest("POST", "/api/recipes/import", { jsonData });
    return response.json();
  },
};
