# CampusStore

CampusStore is a mobile browser for campus essentials at the fictional North Campus Student Centre.

## Run on Android

Open the project in VS Code. In Android Studio, start a virtual device from Device Manager. From the VS Code terminal, run:

```sh
npm ci
npm run android
```

Expo opens the project in Expo Go on the virtual device. Run `npm run typecheck` and `npm run lint` to check the source.

## Assignment 1

The static Home screen introduces CampusStore with a campus location, tagline, search field, and “Shop by Category” section. The screen uses a safe area, a scroll view, and native React Native components.

To verify this milestone, launch Home on a narrow phone viewport, check that the app name and search field fit, and type into the field with the keyboard open.

## Assignment 2

Home now has a controlled search field, a Clear button, and a live preview. Category cards come from the typed `Category` array. Each card opens a native alert with its category name.

Type a word, try a whitespace-only value, and tap Clear. The preview appears for nonblank text, and the four cards stay visible. Tap each card to check its alert.

## Assignment 3

Home and Explore are native tabs inside a root Stack. A category card now opens the shared `/category/[id]` screen. The screen reads the ID, looks up the category, and shows its name and a “Products coming next” message. An unknown ID shows “Category not found.”

Open each category and check its title, then go Back to Home and switch to Explore. Open `/category/999` to check the invalid route and its Back button.

## Assignment 4

Four categories now have two products each. Each detail screen filters the typed `Product` array by `categoryId` and renders reusable product cards in a scroll view. ADD shows the selected product’s name and “Cart coming soon.”

Check that every category shows its own two products. Tap ADD on different products and check the name in each alert. Try the unknown ID again.
