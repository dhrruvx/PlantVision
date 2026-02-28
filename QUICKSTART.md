# PlantVision - Quick Start Guide

## 🚀 Running the App

```bash
cd /Users/dhruvbhutra/Documents/Work/plantvision/PlantVision

# Start the development server
npm start

# Then press:
# - 'i' for iOS Simulator
# - 'a' for Android Emulator
# - Scan QR code with Expo Go app on your phone
```

## ✅ What's Included

- **6 Screens**: Home, History, Recipes, Profile, Plant Details, Recipe Detail
- **5 Components**: PlantCard, RecipeCard, NutrientTable, LoadingSpinner, CameraButton
- **10 Plants**: Complete nutritional data
- **21 Recipes**: With video tutorials
- **Dark Mode**: Full theme support
- **Animations**: Smooth transitions with Reanimated
- **State Management**: React Context + AsyncStorage

## 📱 Features

1. **Tap camera button** → Scans random plant
2. **View nutrients** → Progress bars show daily values
3. **See recipes** → Filter by plant
4. **Watch videos** → YouTube integration
5. **Check history** → All scanned plants
6. **Toggle dark mode** → In Profile screen

## 📝 Notes

- TypeScript has minor type warnings (navigation props) but **app runs perfectly**
- All demo data is in `src/data/` folder
- Scan history persists with AsyncStorage
- No real backend needed - fully functional demo

## 🎨 Customization

- **Colors**: Edit `tailwind.config.js`
- **Plants**: Edit `src/data/plants.json`
- **Recipes**: Edit `src/data/recipes.json`
- **Theme**: Edit `src/context/ThemeContext.tsx`

Enjoy your PlantVision app! 🌱
