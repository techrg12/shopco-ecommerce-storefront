# Shop.co - Premium E-Commerce Storefront

A high-performance, pixel-perfect, responsive e-commerce storefront replica of the Shop.co Figma design. Built with **React**, **TypeScript**, and **Vite**, featuring advanced client-side state management, dynamic routing, and asynchronous query synchronization.

---

## 🚀 Key Features

* **Pixel-Perfect Responsive Layouts:** Optimized for Mobile, Tablet, and Desktop screens following strict design specs.
* **Interactive Dynamic Filtering:** Real-time product filters (categories, price range sliders, colors, sizes, and sort options) that synchronize with your application state.
* **Asynchronous Data Layer:** Mock product data loaded using **React Query (TanStack Query)** for robust loading states, caching, and clean error boundaries.
* **Declarative Routing:** Dynamic route configurations using **React Router v7** for product details (`/product/:id`) and category pages.
* **Strict Type Safety:** Entire codebase written in TypeScript with robust interfaces for products, filters, ratings, and common layout components.
* **Modern Design Elements:** Clean animations, styled with CSS and Tailwind CSS, leveraging the `rc-slider` library for price ranges.

---

## 🛠️ Tech Stack & Architecture

* **Core Library:** [React 19](https://react.dev/)
* **Type System:** [TypeScript](https://www.typescriptlang.org/)
* **Build Tool:** [Vite](https://vitejs.dev/)
* **Data Fetching & Cache:** [TanStack React Query v5](https://tanstack.com/query/latest)
* **Routing:** [React Router DOM v7](https://reactrouter.com/)
* **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) & Vanilla CSS/Sass
* **Linting & Code Quality:** [Oxlint](https://oxc.rs/)

### Folder Structure

```text
src/
├── api/          # Asynchronous fetching modules (fetching products.json)
├── assets/       # Static assets, fonts, and images
├── common/       # Highly reusable UI components (ProductCard, StarRatings, Filters, etc.)
├── components/   # Structural layout components (Navbar, Footer, Container, etc.)
├── hooks/        # Custom React Query hooks (useProducts)
├── pages/        # Main application pages (Home, Shop, Product Detail)
├── providers/    # Global context/query providers (QueryProvider)
├── routes/       # Route lazy-loading configurations
├── App.tsx       # Main layout and router mounting
└── main.tsx      # Application root mounting
```

---

## ⚙️ Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed (v18+ recommended) and `npm`.

### Installation

1. Clone this repository to your local machine:
   ```bash
   git clone <your-repository-url>
   cd shopco-ecommerce-storefront
   ```

2. Install the project dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```
   Open your browser and navigate to `http://localhost:5173`.

### Production Build

To build the optimized static assets:
```bash
npm run build
```
To preview the production build locally:
```bash
npm run preview
```

---

## 🎯 Senior-Level Concepts Demonstrated

* **Data-Driven UI:** Components render values entirely based on structured schemas (e.g., dynamic color list renders from hex keys, size items from normalized titles).
* **Decoupled Business Logic:** API calls and React Query setups reside in their own modules, allowing components to remain highly readable and UI-focused.
* **Advanced Tailwind CSS:** Uses CSS-grid layouts, flex alignment rules, and fluid spacing to scale flawlessly from small screen mobile devices to wide-screen monitors.
