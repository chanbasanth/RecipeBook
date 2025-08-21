import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Search, X } from "lucide-react";
import { type SearchFilters as SearchFiltersType } from "@/types/recipe";

interface SearchFiltersProps {
  onSearch: (filters: SearchFiltersType) => void;
  onClearFilters: () => void;
  activeFilters: SearchFiltersType;
}

export function SearchFilters({ onSearch, onClearFilters, activeFilters }: SearchFiltersProps) {
  const [title, setTitle] = useState("");
  const [cuisine, setCuisine] = useState("");
  const [maxCalories, setMaxCalories] = useState("");
  const [minRating, setMinRating] = useState("");
  const [maxTotalTime, setMaxTotalTime] = useState("");

  const handleSearch = () => {
    const filters: SearchFiltersType = {};
    
    if (title.trim()) filters.title = title.trim();
    if (cuisine && cuisine !== "all") filters.cuisine = cuisine;
    if (maxCalories && maxCalories !== "any") filters.maxCalories = parseInt(maxCalories);
    if (minRating && minRating !== "any") filters.minRating = parseFloat(minRating);
    if (maxTotalTime && maxTotalTime !== "any") filters.maxTotalTime = parseInt(maxTotalTime);
    
    onSearch(filters);
  };

  const handleClear = () => {
    setTitle("");
    setCuisine("all");
    setMaxCalories("any");
    setMinRating("any");
    setMaxTotalTime("any");
    onClearFilters();
  };

  const getActiveFilterLabels = () => {
    const labels = [];
    if (activeFilters.title) labels.push(`Title: ${activeFilters.title}`);
    if (activeFilters.cuisine) labels.push(`Cuisine: ${activeFilters.cuisine}`);
    if (activeFilters.maxCalories) labels.push(`Max Calories: ${activeFilters.maxCalories}`);
    if (activeFilters.minRating) labels.push(`Min Rating: ${activeFilters.minRating}+`);
    if (activeFilters.maxTotalTime) labels.push(`Max Time: ${activeFilters.maxTotalTime}min`);
    return labels;
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-6 p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-medium text-gray-900">Search & Filter Recipes</h2>
        <Button 
          variant="ghost" 
          onClick={handleClear}
          data-testid="button-clear-filters"
          className="text-sm text-primary hover:text-primary/80 font-medium"
        >
          Clear All Filters
        </Button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Title Search */}
        <div>
          <Label htmlFor="title-search" className="block text-sm font-medium text-gray-700 mb-2">
            Recipe Title
          </Label>
          <Input
            id="title-search"
            type="text"
            placeholder="Search by title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            data-testid="input-title-search"
          />
        </div>

        {/* Cuisine Filter */}
        <div>
          <Label className="block text-sm font-medium text-gray-700 mb-2">Cuisine</Label>
          <Select value={cuisine} onValueChange={setCuisine}>
            <SelectTrigger data-testid="select-cuisine">
              <SelectValue placeholder="All Cuisines" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Cuisines</SelectItem>
              <SelectItem value="American">American</SelectItem>
              <SelectItem value="Italian">Italian</SelectItem>
              <SelectItem value="Mexican">Mexican</SelectItem>
              <SelectItem value="Asian">Asian</SelectItem>
              <SelectItem value="Mediterranean">Mediterranean</SelectItem>
              <SelectItem value="French">French</SelectItem>
              <SelectItem value="Indian">Indian</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Calories Filter */}
        <div>
          <Label className="block text-sm font-medium text-gray-700 mb-2">Max Calories</Label>
          <Select value={maxCalories} onValueChange={setMaxCalories}>
            <SelectTrigger data-testid="select-calories">
              <SelectValue placeholder="Any" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="any">Any</SelectItem>
              <SelectItem value="200">≤ 200 cal</SelectItem>
              <SelectItem value="300">≤ 300 cal</SelectItem>
              <SelectItem value="400">≤ 400 cal</SelectItem>
              <SelectItem value="500">≤ 500 cal</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Rating Filter */}
        <div>
          <Label className="block text-sm font-medium text-gray-700 mb-2">Min Rating</Label>
          <Select value={minRating} onValueChange={setMinRating}>
            <SelectTrigger data-testid="select-rating">
              <SelectValue placeholder="Any Rating" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="any">Any Rating</SelectItem>
              <SelectItem value="4.5">4.5+ Stars</SelectItem>
              <SelectItem value="4.0">4.0+ Stars</SelectItem>
              <SelectItem value="3.5">3.5+ Stars</SelectItem>
              <SelectItem value="3.0">3.0+ Stars</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
        {/* Total Time Filter */}
        <div>
          <Label className="block text-sm font-medium text-gray-700 mb-2">Max Total Time</Label>
          <Select value={maxTotalTime} onValueChange={setMaxTotalTime}>
            <SelectTrigger data-testid="select-time">
              <SelectValue placeholder="Any Duration" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="any">Any Duration</SelectItem>
              <SelectItem value="30">≤ 30 minutes</SelectItem>
              <SelectItem value="60">≤ 1 hour</SelectItem>
              <SelectItem value="120">≤ 2 hours</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Search Button */}
        <div className="flex items-end">
          <Button 
            onClick={handleSearch}
            data-testid="button-search"
            className="w-full bg-primary text-white hover:bg-primary/90"
          >
            <Search className="mr-2 h-4 w-4" />
            Search Recipes
          </Button>
        </div>
      </div>

      {/* Active Filters */}
      {getActiveFilterLabels().length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {getActiveFilterLabels().map((label, index) => (
            <Badge key={index} variant="secondary" className="bg-primary/10 text-primary">
              {label}
              <X className="ml-2 h-3 w-3" />
            </Badge>
          ))}
        </div>
      )}
    </div>
  );
}
