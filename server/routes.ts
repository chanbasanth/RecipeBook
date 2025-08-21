import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { recipeService } from "./services/recipeService";
import { z } from "zod";

const searchQuerySchema = z.object({
  title: z.string().optional(),
  cuisine: z.string().optional(),
  maxCalories: z.coerce.number().optional(),
  minRating: z.coerce.number().optional(),
  maxTotalTime: z.coerce.number().optional(),
  page: z.coerce.number().default(1),
  limit: z.coerce.number().min(15).max(50).default(25),
});

const paginationQuerySchema = z.object({
  page: z.coerce.number().default(1),
  limit: z.coerce.number().min(15).max(50).default(25),
});

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Get paginated recipes sorted by rating
  app.get("/api/recipes", async (req, res) => {
    try {
      const { page, limit } = paginationQuerySchema.parse(req.query);
      const result = await storage.getRecipes(page, limit);
      
      res.json({
        page,
        limit,
        total: result.total,
        data: result.recipes
      });
    } catch (error) {
      console.error("Error fetching recipes:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Search recipes with filters
  app.get("/api/recipes/search", async (req, res) => {
    try {
      const queryParams = searchQuerySchema.parse(req.query);
      const { page, limit, ...filters } = queryParams;
      
      const result = await storage.searchRecipes(filters, page, limit);
      
      res.json({
        page,
        limit,
        total: result.total,
        data: result.recipes
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid query parameters", errors: error.errors });
      }
      console.error("Error searching recipes:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Parse and import JSON data endpoint
  app.post("/api/recipes/import", async (req, res) => {
    try {
      const { jsonData } = req.body;
      
      if (!jsonData) {
        return res.status(400).json({ message: "JSON data is required" });
      }

      const result = await recipeService.parseAndImportRecipes(jsonData);
      
      res.json({
        message: "Recipes imported successfully",
        imported: result.imported,
        skipped: result.skipped
      });
    } catch (error) {
      console.error("Error importing recipes:", error);
      res.status(500).json({ message: "Failed to import recipes" });
    }
  });

  // Get recipe by ID
  app.get("/api/recipes/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid recipe ID" });
      }

      const recipe = await storage.getRecipeById(id);
      if (!recipe) {
        return res.status(404).json({ message: "Recipe not found" });
      }

      res.json(recipe);
    } catch (error) {
      console.error("Error fetching recipe:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
