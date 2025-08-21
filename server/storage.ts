import { recipes, users, type Recipe, type InsertRecipe, type User, type InsertUser } from "@shared/schema";
import { db } from "./db";
import { eq, ilike, and, lte, gte, desc, count, sql } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Recipe methods
  getRecipes(page: number, limit: number): Promise<{ recipes: Recipe[], total: number }>;
  searchRecipes(filters: SearchFilters, page: number, limit: number): Promise<{ recipes: Recipe[], total: number }>;
  createRecipe(recipe: InsertRecipe): Promise<Recipe>;
  getRecipeById(id: number): Promise<Recipe | undefined>;
  bulkCreateRecipes(recipes: InsertRecipe[]): Promise<void>;
}

export interface SearchFilters {
  title?: string;
  cuisine?: string;
  maxCalories?: number;
  minRating?: number;
  maxTotalTime?: number;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async getRecipes(page: number, limit: number): Promise<{ recipes: Recipe[], total: number }> {
    const offset = (page - 1) * limit;
    
    const [recipesResult, totalResult] = await Promise.all([
      db.select()
        .from(recipes)
        .orderBy(desc(recipes.rating))
        .limit(limit)
        .offset(offset),
      db.select({ count: count() }).from(recipes)
    ]);

    return {
      recipes: recipesResult,
      total: totalResult[0].count
    };
  }

  async searchRecipes(filters: SearchFilters, page: number, limit: number): Promise<{ recipes: Recipe[], total: number }> {
    const offset = (page - 1) * limit;
    const conditions = [];

    if (filters.title) {
      conditions.push(ilike(recipes.title, `%${filters.title}%`));
    }

    if (filters.cuisine) {
      conditions.push(eq(recipes.cuisine, filters.cuisine));
    }

    if (filters.maxCalories) {
      conditions.push(sql`CAST(${recipes.nutrients}->>'calories' AS NUMERIC) <= ${filters.maxCalories}`);
    }

    if (filters.minRating) {
      conditions.push(gte(recipes.rating, filters.minRating));
    }

    if (filters.maxTotalTime) {
      conditions.push(lte(recipes.total_time, filters.maxTotalTime));
    }

    const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

    const [recipesResult, totalResult] = await Promise.all([
      db.select()
        .from(recipes)
        .where(whereClause)
        .orderBy(desc(recipes.rating))
        .limit(limit)
        .offset(offset),
      db.select({ count: count() }).from(recipes).where(whereClause)
    ]);

    return {
      recipes: recipesResult,
      total: totalResult[0].count
    };
  }

  async createRecipe(recipe: InsertRecipe): Promise<Recipe> {
    const [newRecipe] = await db
      .insert(recipes)
      .values(recipe)
      .returning();
    return newRecipe;
  }

  async getRecipeById(id: number): Promise<Recipe | undefined> {
    const [recipe] = await db.select().from(recipes).where(eq(recipes.id, id));
    return recipe || undefined;
  }

  async bulkCreateRecipes(recipesToCreate: InsertRecipe[]): Promise<void> {
    if (recipesToCreate.length > 0) {
      await db.insert(recipes).values(recipesToCreate);
    }
  }
}

export const storage = new DatabaseStorage();
