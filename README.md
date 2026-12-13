
**Q1. Why does React Native use View and Text instead of div and p?**

React Native does not render web pages. It renders real native UI elements on Android and iOS, so HTML tags such as `div` and `p`, which only exist in browsers, cannot be used. `View` maps to the platform's native container (`UIView` on iOS, `android.view.View` on Android), and `Text` maps to the native text component. All text must be wrapped in `Text` because native containers cannot display raw strings.

**Q2. Why do we use StyleSheet.create() instead of plain JavaScript objects?**

`StyleSheet.create()` validates style properties, so mistakes such as typos or invalid values are caught early. It keeps all styles organized in one place and makes the code easier to read and maintain. Styles are also registered once and reused by reference instead of being recreated as new objects on every render, which can help performance.

**Q3. What is the default flexDirection in React Native, and how is it different from the web?**

The default `flexDirection` in React Native is `"column"`, so children are stacked from top to bottom. On the web, a flex container defaults to `"row"`, so children are placed side by side. In React Native every `View` is already a flex container, so you only set `flexDirection: "row"` when you want a horizontal layout.
