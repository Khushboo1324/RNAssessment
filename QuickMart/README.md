# Welcome to your Expo app 👋

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **src/app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **example** directory and create a blank **src/app** directory where you can start developing.

### Other setup steps

- To set up ESLint for linting, run `npx expo lint`, or follow our guide on ["Using ESLint and Prettier"](https://docs.expo.dev/guides/using-eslint/)
- If you'd like to set up unit testing, follow our guide on ["Unit Testing with Jest"](https://docs.expo.dev/develop/unit-testing/)
- Learn more about the TypeScript setup in this template in our guide on ["Using TypeScript"](https://docs.expo.dev/guides/typescript/)

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.

## Quick-Kart cart assessment

CartProvider at the root owns the session's cart. Products retain their packaging description, while each cart entry tracks its selected pack count. The provider derives the unit count and subtotal with reduce on each render. The category bar and cart screen both read that provider, so navigation between categories and the cart preserves the same quantities. The floating bar sits below the scroll viewport within the bottom safe area, so it remains visible without covering the last product.

To verify with a configured catalogue, add two units of one product and one of another. Open View Cart and check the unit count, line subtotals and total, then navigate back and check both quantities. Decrement until empty and confirm that the bar disappears. Open /cart directly with a fresh session to verify Start Shopping. Reloading resets the in-memory cart.

## Live cart screenshots

Captured in Expo Web after adding a ₹65 Grid Notebook and ₹45 Blue Gel Pens from the live Supabase catalogue. The floating bar and cart both show 2 items and ₹110.00.

- [Floating View Cart bar](screenshots/floating-cart.jpg)
- [Populated cart](screenshots/populated-cart.jpg)

## Cart demo video

[Watch the 33-second demo](demos/quickmart-cart.mp4) for browsing, adding two products, and verifying the floating cart and cart screen totals.
