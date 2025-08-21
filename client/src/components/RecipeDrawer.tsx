import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { StarRating } from "@/components/StarRating";
import { X, ChevronDown, ChevronUp } from "lucide-react";
import { type Recipe } from "@/types/recipe";

interface RecipeDrawerProps {
  recipe: Recipe;
  onClose: () => void;
}

export function RecipeDrawer({ recipe, onClose }: RecipeDrawerProps) {
  const [timeDetailsExpanded, setTimeDetailsExpanded] = useState(false);

  const formatTime = (minutes: number | null) => {
    if (!minutes) return "N/A";
    if (minutes < 60) return `${minutes} minutes`;
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return remainingMinutes > 0 ? `${hours}h ${remainingMinutes}m` : `${hours}h`;
  };

  const getCuisineBadgeColor = (cuisine: string | null) => {
    if (!cuisine) return "bg-gray-100 text-gray-800";
    
    const colors: Record<string, string> = {
      American: "bg-blue-100 text-blue-800",
      Italian: "bg-yellow-100 text-yellow-800", 
      Mexican: "bg-red-100 text-red-800",
      Asian: "bg-red-100 text-red-800",
      Mediterranean: "bg-green-100 text-green-800",
      French: "bg-purple-100 text-purple-800",
      Indian: "bg-orange-100 text-orange-800",
    };
    
    return colors[cuisine] || "bg-gray-100 text-gray-800";
  };

  const renderNutrientValue = (value: any, unit: string) => {
    if (value === null || value === undefined) return "N/A";
    return `${value}${unit}`;
  };

  const nutrientRows = [
    { label: "Calories", key: "calories", unit: " kcal" },
    { label: "Carbohydrates", key: "carbohydrateContent", unit: "g" },
    { label: "Protein", key: "proteinContent", unit: "g" },
    { label: "Fat", key: "fatContent", unit: "g" },
    { label: "Saturated Fat", key: "saturatedFatContent", unit: "g" },
    { label: "Cholesterol", key: "cholesterolContent", unit: "mg" },
    { label: "Sodium", key: "sodiumContent", unit: "mg" },
    { label: "Fiber", key: "fiberContent", unit: "g" },
    { label: "Sugar", key: "sugarContent", unit: "g" },
  ];

  return (
    <div className="fixed inset-0 z-50 flex">
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50" 
        onClick={onClose}
        data-testid="drawer-overlay"
      />
      
      {/* Drawer Panel */}
      <div className="fixed right-0 top-0 h-full w-full max-w-2xl bg-white shadow-xl overflow-y-auto animate-in slide-in-from-right duration-300">
        {/* Drawer Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 z-10">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h2 className="text-xl font-semibold text-gray-900 pr-8" data-testid="text-recipe-title">
                {recipe.title}
              </h2>
              <div className="flex items-center mt-2 space-x-4">
                <Badge className={`${getCuisineBadgeColor(recipe.cuisine)} text-xs font-medium`}>
                  {recipe.cuisine || "Unknown"}
                </Badge>
                <div className="flex items-center">
                  <StarRating rating={recipe.rating || 0} />
                  <span className="ml-1 text-sm text-gray-600">
                    {recipe.rating ? recipe.rating.toFixed(1) : "N/A"}
                  </span>
                </div>
              </div>
            </div>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={onClose}
              data-testid="button-close-drawer"
              className="text-gray-400 hover:text-gray-600 p-1"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Drawer Content */}
        <div className="px-6 py-6">
          {/* Quick Info */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="text-sm text-gray-600 font-medium">Total Time</div>
              <div className="text-lg font-semibold text-gray-900" data-testid="text-total-time">
                {formatTime(recipe.total_time)}
              </div>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="text-sm text-gray-600 font-medium">Serves</div>
              <div className="text-lg font-semibold text-gray-900" data-testid="text-serves">
                {recipe.serves || "N/A"}
              </div>
            </div>
          </div>

          {/* Description */}
          {recipe.description && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Description</h3>
              <p className="text-gray-700 leading-relaxed" data-testid="text-description">
                {recipe.description}
              </p>
            </div>
          )}

          {/* Expandable Time Details */}
          <div className="mb-6">
            <Button
              variant="ghost"
              onClick={() => setTimeDetailsExpanded(!timeDetailsExpanded)}
              className="flex items-center justify-between w-full text-left p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              data-testid="button-toggle-time-details"
            >
              <span className="text-lg font-semibold text-gray-900">Cooking Time Details</span>
              {timeDetailsExpanded ? (
                <ChevronUp className="h-5 w-5 text-gray-500" />
              ) : (
                <ChevronDown className="h-5 w-5 text-gray-500" />
              )}
            </Button>
            
            {timeDetailsExpanded && (
              <div className="mt-2 bg-white border border-gray-200 rounded-lg p-4" data-testid="time-details-content">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm text-gray-600 font-medium">Prep Time</div>
                    <div className="text-base font-semibold text-gray-900" data-testid="text-prep-time">
                      {formatTime(recipe.prep_time)}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 font-medium">Cook Time</div>
                    <div className="text-base font-semibold text-gray-900" data-testid="text-cook-time">
                      {formatTime(recipe.cook_time)}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Nutrients Table */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Nutritional Information</h3>
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
              <table className="min-w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Nutrient
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Amount
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {nutrientRows.map((nutrient, index) => (
                    <tr 
                      key={nutrient.key} 
                      className={index % 2 === 1 ? "bg-gray-50" : "bg-white"}
                      data-testid={`row-nutrient-${nutrient.key}`}
                    >
                      <td className="px-4 py-3 text-sm font-medium text-gray-900">
                        {nutrient.label}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-700">
                        {renderNutrientValue(
                          recipe.nutrients?.[nutrient.key as keyof typeof recipe.nutrients],
                          nutrient.unit
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
