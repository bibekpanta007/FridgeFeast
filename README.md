# FridgeFeast

Turn what's in your fridge into a feast.

FridgeFeast is a React Native app we built for Mobile Application Development with React Native I (SODV2205-02). You type in an ingredient you already have at home, like chicken or eggs, and the app shows recipes you can make with it. You can also search by meal name, browse categories, open a recipe to see the ingredients, steps and a video, and save meals you like to your favorites.

The app doesn't use a database or store anything locally. All recipe data comes live from TheMealDB API.

Team: Byte Kitchen (Bibek Panta and Nyein Chan Tun)

## Screenshots

<p>
  <img src="screenshots/home.png" width="200" />
  <img src="screenshots/meal-list.png" width="200" />
  <img src="screenshots/meal-detail.png" width="200" />
  <img src="screenshots/favorites.png" width="200" />
  <img src="screenshots/about.png" width="200" />
</p>

## Features

- Search recipes by ingredient or by meal name, with a toggle to switch between them
- Random pick of the day on the Home screen, with a shuffle button for a new one
- Browse meals by category (Beef, Chicken, Dessert, Pasta and more)
- Recipe details with photo, tags, ingredient list with amounts, step-by-step instructions and a YouTube video link
- Save meals to Favorites with the heart button (kept in memory for the session)
- Loading spinners, a "No meals found" message, and error messages with a Try again button
- Pull down on the results list to refresh

## How to run it

1. Install Node.js and the Expo Go app on your phone
2. Clone the repo and go into the app folder
   ```
   git clone https://github.com/bibekpanta007/FridgeFeast.git
   cd FridgeFeast/FridgeFeast
   ```
3. Install packages
   ```
   npm install
   ```
4. Start the app and scan the QR code with Expo Go
   ```
   npx expo start --tunnel
   ```

## API

We used [TheMealDB](https://www.themealdb.com/api.php). It's free and doesn't need a sign-up.

Base URL: `https://www.themealdb.com/api/json/v1/1/`

- `filter.php?i=` - meals by ingredient
- `search.php?s=` - meals by name
- `categories.php` - all categories
- `filter.php?c=` - meals in a category
- `lookup.php?i=` - full details of one meal
- `random.php` - a random meal

## Built with

- React Native with Expo
- Axios with async/await for all API calls
- React Navigation (bottom tabs, plus a stack inside the Home and Favorites tabs)
- useState, useEffect, useReducer with Context, and a custom useApiData hook
- FlatList for the category grid, meal results and favorites
- Flexbox and StyleSheet for layout
- Expo Vector Icons (Ionicons)

## Project structure

```
FridgeFeast/
  App.js                 app entry, wraps everything in the favorites provider
  src/
    api/mealApi.js       all TheMealDB calls with Axios
    hooks/useApiData.js  custom hook for data, loading and error state
    context/             favorites with useReducer and Context
    navigation/          tab and stack navigators
    screens/             Home, MealList, MealDetail, Favorites, About
    components/          Header, SearchBar, MealCard, CategoryCard, LoadingSpinner, ErrorMessage
    utils/               helpers for ingredients and steps
    constants/theme.js   colors and spacing
```

## Challenges

- **Name search only matched meal titles.** Searching "pasta" by name gave just one result, because most pasta dishes don't have "pasta" in their name. We added ingredient search and categories so there are more ways to find food.
- **Ingredients came as 20 separate fields.** TheMealDB stores them as strIngredient1 to strIngredient20, so we wrote a helper that loops through them and builds one clean list.
- **Missing icons package.** The newer Expo version didn't include @expo/vector-icons by default, so we had to install it ourselves.
- **Keyboard closing while typing.** Putting the search bar inside the FlatList header made it re-render on every key press. We fixed it by passing the header as an element instead of a function.

## Team contributions

**Bibek Panta (70%)** - API service with Axios, useApiData hook, navigation, Home, Meal List, Meal Detail and Favorites screens, favorites with useReducer and Context, SearchBar, MealCard, CategoryCard and ErrorMessage components, styling, GitHub and README.

**Nyein Chan Tun (30%)** - Hand-drawn wireframes, About screen, Header and LoadingSpinner components, testing on different screen sizes, and screenshots.

We wrote the proposal and made the final video together.

## Proposal and wireframes

The Phase 1 proposal is in the `docs` folder and our hand-drawn wireframes are in the `wireframes` folder.
