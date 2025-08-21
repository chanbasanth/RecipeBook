import { storage } from "../storage";
import { type InsertRecipe } from "@shared/schema";

export class RecipeService {
  async parseAndImportRecipes(jsonData: any[]): Promise<{ imported: number; skipped: number }> {
    let imported = 0;
    let skipped = 0;

    const cleanedRecipes: InsertRecipe[] = [];

    for (const rawRecipe of jsonData) {
      try {
        const cleanedRecipe = this.cleanRecipeData(rawRecipe);
        cleanedRecipes.push(cleanedRecipe);
        imported++;
      } catch (error) {
        console.warn("Skipping invalid recipe:", error);
        skipped++;
      }
    }

    if (cleanedRecipes.length > 0) {
      await storage.bulkCreateRecipes(cleanedRecipes);
    }

    return { imported, skipped };
  }

  private cleanRecipeData(rawRecipe: any): InsertRecipe {
    // Helper function to convert NaN to null
    const cleanNumeric = (value: any): number | null => {
      if (value === null || value === undefined || isNaN(value)) {
        return null;
      }
      const num = Number(value);
      return isNaN(num) ? null : num;
    };

    // Clean nutrients object
    const cleanNutrients = (nutrients: any) => {
      if (!nutrients || typeof nutrients !== 'object') {
        return null;
      }

      const cleaned: any = {};
      const nutrientKeys = [
        'calories', 'carbohydrateContent', 'cholesterolContent',
        'fiberContent', 'proteinContent', 'saturatedFatContent',
        'sodiumContent', 'sugarContent', 'fatContent'
      ];

      for (const key of nutrientKeys) {
        if (nutrients[key] !== undefined) {
          const cleanedValue = cleanNumeric(nutrients[key]);
          if (cleanedValue !== null) {
            cleaned[key] = cleanedValue;
          }
        }
      }

      return Object.keys(cleaned).length > 0 ? cleaned : null;
    };

    const cleanedRecipe: InsertRecipe = {
      cuisine: rawRecipe.cuisine || null,
      title: rawRecipe.title || rawRecipe.name || "Untitled Recipe",
      rating: cleanNumeric(rawRecipe.rating),
      prep_time: cleanNumeric(rawRecipe.prep_time),
      cook_time: cleanNumeric(rawRecipe.cook_time),
      total_time: cleanNumeric(rawRecipe.total_time),
      description: rawRecipe.description || null,
      nutrients: cleanNutrients(rawRecipe.nutrients),
      serves: rawRecipe.serves || null,
    };

    // Validate required fields
    if (!cleanedRecipe.title) {
      throw new Error("Recipe must have a title");
    }

    return cleanedRecipe;
  }
}

export const recipeService = new RecipeService();
