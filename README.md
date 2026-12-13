# Laboratory 6: React Native (Expo) Layout and Display Components

**Name:** Maria Santos  
**Course:** BS Information Technology  
**Project:** profile-card

## Description

A profile screen built with Expo and React Native. It demonstrates:

- `View` and `Text` for layout and content (no HTML tags)
- `Image` with a local file (`require`) and an online image (`uri`)
- `StyleSheet.create()` for all styling
- Flexbox layout with header, body, and footer
- `ScrollView` for the scrollable body
- `SafeAreaView` (from `react-native-safe-area-context`) and `StatusBar`

## Project Structure

```
profile-card/
├── App.js
├── assets/
│   └── profile.png
└── README.md
```

## How to Run

```bash
npx create-expo-app@latest profile-card --template blank
cd profile-card
npx expo install react-native-safe-area-context
# replace App.js with the one in this repo and add assets/profile.png
npx expo start
```

Scan the QR code with Expo Go (Android) or the Camera app (iOS).

## Screenshots

Add your phone screenshots to a `screenshots/` folder and list them here:

- `screenshots/home.png` (top of the screen)
- `screenshots/scrolled.png` (scrolled content)

## Checklist

- [x] Header shows a circular picture, the name, and the course
- [x] Body scrolls when the content is longer than the screen
- [x] Both a local image and an online image are displayed
- [x] Footer stays at the bottom of the screen
- [x] Content does not overlap the notch or status bar

## Answers to Questions

**Q1. Why does React Native use View and Text instead of div and p?**

React Native does not render web pages. It renders real native UI elements on Android and iOS, so HTML tags such as `div` and `p`, which only exist in browsers, cannot be used. `View` maps to the platform's native container (`UIView` on iOS, `android.view.View` on Android), and `Text` maps to the native text component. All text must be wrapped in `Text` because native containers cannot display raw strings.

**Q2. Why do we use StyleSheet.create() instead of plain JavaScript objects?**

`StyleSheet.create()` validates style properties, so mistakes such as typos or invalid values are caught early. It keeps all styles organized in one place and makes the code easier to read and maintain. Styles are also registered once and reused by reference instead of being recreated as new objects on every render, which can help performance.

**Q3. What is the default flexDirection in React Native, and how is it different from the web?**

The default `flexDirection` in React Native is `"column"`, so children are stacked from top to bottom. On the web, a flex container defaults to `"row"`, so children are placed side by side. In React Native every `View` is already a flex container, so you only set `flexDirection: "row"` when you want a horizontal layout.
