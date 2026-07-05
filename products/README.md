# Field Supply Co. — Interactive Product Card Grid

A React + Vite app that renders a grid of product cards from a local JSON file, with filter-by-tag and sort-by-price functionality.

## Live Demo

- **Live URL:** [your-app.vercel.app](https://your-app.vercel.app) 
- **Repo:** [github.com/yourusername/your-repo](https://github.com/Nadaelhawary15/project1) 

## Features

- Displays 22 products loaded from `products.json`
- Each card shows image, name, price, SKU, and tags
- Filter products by category tag (All, Gear, Kitchen, Lighting, Outdoor, Stationery, Tools, Workshop)
- Sort products by price (ascending / descending)
- Built with only `useState` and props — no external state management library

## Tech Used

- React
- JSX
- Vite

## Project Structure

```
src/
  components/
    Grid.jsx      # Renders the list of Card components
    Card.jsx       # Renders a single product card
    Toolbar.jsx    # Filter buttons + sort toggle
  data/
    products.json  # Product data source
  App.jsx
```

## Setup Steps

1. Clone the repository:
   ```bash
   git clone https://github.com/Nadaelhawary15/project1
   cd your-repo
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open the app at `http://localhost:5173` (or the port shown in your terminal)

## Screenshots

![Product grid view](./public/screenshots/Screenshot%202026-07-05%20210507.png)
![Product grid view](./public/screenshots/Screenshot%202026-07-05%20210530.png)


## Reflection

The trickiest part of this project was splitting the logic cleanly between components — deciding which state (the active tag filter, the sort direction) should live in App versus what could stay local to Toolbar. Debugging the product images was also a good lesson: several of the original image URLs in products.json were broken (404s), which showed me how important it is to actually test data-driven UI with real values instead of assuming a JSON file is correct just because it parses. Getting the filter and sort to work together (filtering first, then sorting the filtered results) took a bit of trial and error, but it helped me understand how to keep derived state clean using plain useState and props without needing an external library.
