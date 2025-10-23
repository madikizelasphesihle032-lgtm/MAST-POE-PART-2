# Conversion Plan for ZAI Food App to React Native

## Information Gathered
- The current code is web-style React using HTML elements, Tailwind CSS classes, and lucide-react icons.
- It's an Expo React Native project based on package.json.
- Screens: Welcome, Login, Menu, Prices.
- Functionality: User name input, menu display, cart addition, price list view.
- Dependencies installed: @expo/vector-icons, expo-linear-gradient.

## Plan
- Update imports: Replace lucide-react with @expo/vector-icons, add react-native components, expo-linear-gradient.
- Convert HTML elements to React Native equivalents:
  - div -> View
  - h1/h2/p -> Text
  - input -> TextInput
  - button -> TouchableOpacity
  - img -> Image
  - section -> View
- Replace Tailwind classes with StyleSheet styles.
- Use ImageBackground and LinearGradient for backgrounds.
- Replace lucide icons with @expo/vector-icons equivalents (e.g., ShoppingCart -> cart, ChevronLeft -> chevron-back).
- Remove web-specific styling like max-w-md, bg-cover, etc.
- Ensure cart state and functions remain compatible.
- Wrap app in SafeAreaView for proper display.

## Dependent Files to be Edited
- ZAI/App.tsx: Main file to convert.

## Followup Steps
- Run `expo start --web` to test the converted app.
- Check for any runtime errors and fix if needed.
- Ensure all screens render correctly on web/mobile.
