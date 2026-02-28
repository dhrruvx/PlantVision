import plantsData from '../data/plants.json';
import recipesData from '../data/recipes.json';
import { Plant, Recipe } from '../types';

const plants: Plant[] = plantsData as Plant[];
const recipes: Recipe[] = recipesData as Recipe[];

// Simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const getRandomPlant = async (): Promise<Plant> => {
    await delay(1500); // Simulate API call
    const randomIndex = Math.floor(Math.random() * plants.length);
    return plants[randomIndex];
};

export const getPlantById = async (id: string): Promise<Plant | undefined> => {
    await delay(500);
    return plants.find(plant => plant.id === id);
};

export const getAllPlants = async (): Promise<Plant[]> => {
    await delay(500);
    return plants;
};

export const getRecipesByPlantId = async (plantId: string): Promise<Recipe[]> => {
    await delay(500);
    return recipes.filter(recipe => recipe.plantId === plantId);
};

export const getAllRecipes = async (): Promise<Recipe[]> => {
    await delay(500);
    return recipes;
};

export const getRecipeById = async (id: string): Promise<Recipe | undefined> => {
    await delay(500);
    return recipes.find(recipe => recipe.id === id);
};
