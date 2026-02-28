export interface Plant {
    id: string;
    name: string;
    scientificName: string;
    image: string;
    category: string;
    description: string;
    nutrients: Nutrient[];
    benefits: string[];
}

export interface Nutrient {
    name: string;
    value: string;
    unit: string;
    dailyValue: number;
}

export interface Recipe {
    id: string;
    plantId: string;
    title: string;
    thumbnail: string;
    videoUrl: string;
    duration: string;
    difficulty: string;
    servings: number;
    description: string;
    ingredients: string[];
}

export interface ScannedPlant {
    plant: Plant;
    scannedAt: string;
}
