# PlantVision 🌱

A modern React Native mobile app for plant identification, nutritional information, and recipe discovery.

## Features

- 📸 **Plant Scanning**: Mock camera functionality to scan and identify plants
- 🥗 **Nutritional Info**: Detailed nutrient breakdown with daily value percentages
- 📚 **Recipe Discovery**: Browse recipes featuring scanned plants
- 📺 **Video Recipes**: Watch cooking tutorials with YouTube integration
- 📜 **Scan History**: Track all previously scanned plants
- 🌓 **Dark Mode**: Beautiful light and dark themes
- ✨ **Smooth Animations**: Polished UI with React Native Reanimated

## Tech Stack

- **React Native** with **Expo** (~52.0.0)
- **TypeScript** for type safety
- **React Navigation** v7 (Bottom Tabs + Stack)
- **NativeWind** v4 (Tailwind CSS for React Native)
- **React Native Paper** v5 (Material Design components)
- **React Native Reanimated** v3 (Smooth animations)
- **AsyncStorage** (Persistent scan history)
- **WebView** (YouTube video player)

## Project Structure

```
PlantVision/
├── src/
│   ├── components/      # Reusable UI components
│   │   ├── PlantCard.tsx
│   │   ├── RecipeCard.tsx
│   │   ├── NutrientTable.tsx
│   │   ├── LoadingSpinner.tsx
│   │   └── CameraButton.tsx
│   ├── screens/         # All app screens
│   │   ├── HomeScreen.tsx
│   │   ├── HistoryScreen.tsx
│   │   ├── RecipesScreen.tsx
│   │   ├── ProfileScreen.tsx
│   │   ├── PlantDetailsScreen.tsx
│   │   └── RecipeDetailScreen.tsx
│   ├── navigation/      # Navigation setup
│   │   └── AppNavigator.tsx
│   ├── context/         # React Context providers
│   │   ├── AppContext.tsx
│   │   └── ThemeContext.tsx
│   ├── utils/           # Utility functions
│   │   └── mockApi.ts
│   ├── data/            # Demo data
│   │   ├── plants.json
│   │   └── recipes.json
│   └── types.ts         # TypeScript interfaces
├── App.tsx
└── package.json
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- iOS Simulator (Mac only) or Android Emulator

### Installation

1. **Install dependencies:**
   ```bash
   cd PlantVision
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm start
   ```

3. **Run on iOS:**
   ```bash
   npm run ios
   ```

4. **Run on Android:**
   ```bash
   npm run android
   ```

## Demo Data

The app uses mock data stored in JSON files:

- **plants.json**: 10 diverse plants with nutritional information
- **recipes.json**: 21 recipes linked to plants

All plant images are sourced from Unsplash, and recipe videos use YouTube embeds.

## Key Features Explained

### Home Screen
- Floating camera button triggers plant scan
- Displays random plant from demo data
- Shows nutritional table with progress bars
- Lists health benefits
- Navigate to related recipes

### History Screen
- Lists all previously scanned plants
- Shows scan timestamps
- Pull-to-refresh functionality
- Clear all history option

### Recipes Screen
- Browse all recipes or filter by plant
- Search functionality
- Recipe cards with difficulty and duration
- Navigate to detailed recipe view

### Profile Screen
- Mock user profile
- Dark mode toggle
- Notifications toggle
- Clear history option
- App version info

### Plant Details Screen
- Large plant image
- Full description
- Complete nutrient breakdown
- Health benefits list
- Related recipes section

### Recipe Detail Screen
- YouTube video player
- Ingredients list
- Recipe metadata (duration, difficulty, servings)
- Related plant information

## Customization

### Colors
Edit `tailwind.config.js` to customize the color palette.

### Demo Data
Modify `src/data/plants.json` and `src/data/recipes.json` to add more plants and recipes.

### Theme
Update `src/context/ThemeContext.tsx` to customize light/dark themes.

## Notes

- This is a **frontend-only demo** with no real backend
- Camera functionality is **mocked** (no actual camera access)
- All data is stored locally using AsyncStorage
- Video playback requires internet connection

## License

MIT

## Author

Built with ❤️ using React Native and Expo
