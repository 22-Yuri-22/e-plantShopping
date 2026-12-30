# e-plantShopping — Paradise Nursery

**e-plantShopping** is a React and Redux Toolkit web application for an online plant storefront called **Paradise Nursery**. Users can browse categorized houseplants, add items to a shopping cart, adjust quantities, remove items, and view live subtotals and total cart amounts.

## Features

- **Categorized Plant Catalog:** Browse plants across five categories—Air Purifying, Aromatic Fragrant, Insect Repellent, Medicinal, and Low Maintenance—with images, descriptions, and pricing.
- **Redux State Management:** Uses Redux Toolkit (`@reduxjs/toolkit` and `react-redux`) with a global store (`src/store.js`) and cart slice (`src/CartSlice.jsx`) to manage cart items and quantities across components.
- **Live Cart Counter:** Displays the total number of items currently in the cart inside the navigation bar.
- **Interactive Shopping Cart:** Increment or decrement item quantities, remove items completely, and see automatically updated item subtotals and total cart cost.
- **GitHub Pages Deployment:** Configured with `vite` and `gh-pages` for static hosting.

## Tech Stack

- **React 18** & **Vite**
- **Redux Toolkit** & **React Redux**
- **CSS3**
- **GitHub Pages** (`gh-pages`)

## Running Locally

```bash
npm install
npm run dev
