# 🛒 Shop.co - Premium E-Commerce Storefront

> 🚧 **Work in Progress (WIP):** This project is actively under development. Features and state management patterns are being built out incrementally.

A high-performance, pixel-perfect, responsive e-commerce storefront replica of the Shop.co Figma design. Built with **React 19**, **TypeScript**, and **Vite**, featuring advanced client-side state management, dynamic routing, and asynchronous query synchronization.

---

## 🚀 Key Features

* **Pixel-Perfect Responsive Layouts:** Optimized for Mobile, Tablet, and Desktop screens following strict design specs.
* **Interactive Dynamic Filtering:** Real-time product filters (categories, price range sliders, colors, sizes, and sort options) that synchronize with your application state.
* **Asynchronous Data Layer:** Mock product data loaded using **React Query (TanStack Query)** for robust loading states, caching, and clean error boundaries.
* **Declarative Routing:** Dynamic route configurations using **React Router v7** for product details (`/product/:id`) and category pages.
* **Strict Type Safety:** Entire codebase written in TypeScript with robust interfaces for products, filters, ratings, and common layout components.
* **Modern Design Elements:** Clean animations, styled with CSS and Tailwind CSS v4, leveraging the `rc-slider` library for price ranges.

---

## ⏳ Project Roadmap & Current Status

Here is the current development status of the storefront:

### ✅ Completed & Working
- [x] Initial boilerplate setup with **Vite** and **TypeScript**.
- [x] Clean, scalable folder structure design.
- [x] Shell layouts including responsive **Navbar** and **Footer**.
- [x] Async data layer integration using **TanStack React Query v5** to pull local mock data.
- [x] Fully responsive **Home** page and basic product listing grids.

### ⚙️ Active Development (WIP) / Next Steps
- [ ] Finalizing dynamic state synchronization for complex sidebar filters (size, color, price range).
- [ ] Setting up **React Router v7** lazy-loaded configurations for `/product/:id` detail view.
- [ ] Implementing global client-side state (Cart context/Redux Toolkit) for add-to-cart operations.
- [ ] Building the dedicated Cart drawer and Checkout review pages.

---

## 🛠️ Tech Stack & Architecture

* **Core Library:** [React 19](https://react.dev/)
* **Type System:** [TypeScript](https://www.typescriptlang.org/)
* **Build Tool:** [Vite](https://vitejs.dev/)
* **Data Fetching & Cache:** [TanStack React Query v5](https://tanstack.com/query/latest)
* **Routing:** [React Router DOM v7](https://reactrouter.com/)
* **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) & Vanilla CSS/Sass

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