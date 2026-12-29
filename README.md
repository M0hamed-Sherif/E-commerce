# MEDO — Modern E-Commerce Store

A responsive, minimalist front-end e-commerce storefront built with vanilla **HTML**, **CSS**, and **JavaScript**. It fetches product data from the [DummyJSON Products API](https://dummyjson.com/products?limit=24) and includes dynamic filtering, sorting, pagination, a product detail modal, and a live shopping cart drawer.

## Features

- **Product Catalog & Pagination**: Displays 24 products from the DummyJSON API across pages of 6 items each with Previous/Next controls.
- **Dynamic Filtering & Sorting**:
  - **Category filter** populated dynamically from the loaded product data.
  - **Price range filter** with min/max inputs.
  - **Sorting** by featured (API order), price (low–high / high–low), rating (high–low / low–high), and name (A–Z / Z–A).
  - **Reset** button to restore default filters and sorting.
- **UI States**: Handles `loading` (spinner + 6 skeleton cards), `empty` (with clear filters button), `error` (with retry button), and `ready` states cleanly.
- **Product Details Modal**: Clicking **View More** opens a modal with the product image, category, brand, title, price, rating, description, and an **Add to Cart** button.
- **Shopping Cart Drawer**: Slide-over cart with live item count badge, add/remove items, quantity (`+` / `-`) controls, total price calculation, clear cart, and simulated checkout with toast notifications.
- **Responsive Layout**: 2-column desktop layout (sticky filter sidebar + 3-column product grid) that adapts cleanly for tablet and mobile viewports.

## Project Structure

```text
E-Commerce/
├── main/
│   ├── index.html   # Semantic HTML structure, SVG logo, modal & cart drawer
│   ├── style.css    # Responsive layout, design tokens, animations & UI states
│   └── main.js      # API fetching, filtering, sorting, pagination & cart logic
├── .gitignore       # Ignored local files
└── README.md        # Project documentation
```

## Getting Started

No build step or package installation is required.

1. Open [main/index.html](main/index.html) directly in your browser, **or**
2. Serve the `main/` folder with a local server (for example, the VS Code **Live Server** extension or Python):
   ```bash
   python -m http.server 8000 --directory main
   ```
   Then visit `http://localhost:8000`.

## API Endpoint

The product endpoint is configured at the top of [main/main.js](main/main.js):

```js
const API_URL = "https://dummyjson.com/products?limit=24";
const PER_PAGE = 6;
```

You can adjust `limit` in `API_URL` or `PER_PAGE` to change how many products are loaded and shown per page.

## Tech Stack

- **HTML5** (semantic markup, inline SVG logo, ARIA attributes)
- **CSS3** (custom properties, CSS Grid, Flexbox, keyframe animations)
- **JavaScript (ES6+)** (Fetch API, DOM manipulation, client-side state)
- **Google Fonts** (`Inter`)

## License

© 2026 MEDO Store. All rights reserved.
