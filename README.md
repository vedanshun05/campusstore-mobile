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
