import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { RecipeTable } from "@/components/RecipeTable";
import { SearchFilters } from "@/components/SearchFilters";
import { RecipeDrawer } from "@/components/RecipeDrawer";
import { type Recipe, type SearchFilters as SearchFiltersType } from "@/types/recipe";
import { recipeApi } from "@/lib/api";
import { UtensilsCrossed } from "lucide-react";

export default function RecipesPage() {
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(25);
  const [searchFilters, setSearchFilters] = useState<SearchFiltersType>({});
  const [isSearchMode, setIsSearchMode] = useState(false);

  // Get total count for header
  const { data: totalCountData } = useQuery({
    queryKey: ["/api/recipes", 1, 1],
    select: (data: any) => data.total,
  });

  // Main recipes query (either search or regular)
  const { data, isLoading, error } = useQuery({
    queryKey: isSearchMode 
      ? ["/api/recipes/search", searchFilters, page, limit]
      : ["/api/recipes", page, limit],
    queryFn: async () => {
      if (isSearchMode) {
        return recipeApi.searchRecipes(searchFilters, page, limit);
      }
      return recipeApi.getRecipes(page, limit);
    },
  });

  const handleSearch = (filters: SearchFiltersType) => {
    setSearchFilters(filters);
    setIsSearchMode(Object.keys(filters).length > 0);
    setPage(1); // Reset to first page when searching
  };

  const handleClearFilters = () => {
    setSearchFilters({});
    setIsSearchMode(false);
    setPage(1);
  };

  const handleRecipeClick = (recipe: Recipe) => {
    setSelectedRecipe(recipe);
  };

  const handleCloseDrawer = () => {
    setSelectedRecipe(null);
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  const handleLimitChange = (newLimit: number) => {
    setLimit(newLimit);
    setPage(1); // Reset to first page when changing limit
  };

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">Error Loading Recipes</h2>
          <p className="text-gray-600">Failed to load recipe data. Please try again later.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <UtensilsCrossed className="text-primary text-2xl mr-3 h-8 w-8" />
              <h1 className="text-xl font-semibold text-gray-900">Recipe Manager</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">
                Total Recipes: <span className="font-medium">{totalCountData || 0}</span>
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <SearchFilters 
          onSearch={handleSearch} 
          onClearFilters={handleClearFilters}
          activeFilters={searchFilters}
        />
        
        <RecipeTable
          recipes={data?.data || []}
          total={data?.total || 0}
          page={page}
          limit={limit}
          isLoading={isLoading}
          onRecipeClick={handleRecipeClick}
          onPageChange={handlePageChange}
          onLimitChange={handleLimitChange}
        />
      </main>

      {/* Recipe Detail Drawer */}
      {selectedRecipe && (
        <RecipeDrawer
          recipe={selectedRecipe}
          onClose={handleCloseDrawer}
        />
      )}
    </div>
  );
}
