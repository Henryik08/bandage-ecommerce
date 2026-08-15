# Bandage E-Commerce Landing Page

A responsive e-commerce landing page built as a frontend standardization test. Features a dynamic bestseller product grid backed by a live API, a fully functional shopping cart and wishlist with persistent state, and a design closely matching the provided Figma reference.

## Project Overview

Bandage is a single landing page composed of the following sections:

- **Header** — sticky navigation with logo, links, search, cart, and wishlist icons; collapses to a hamburger menu with a slide-out mobile nav below 900px; contact/social topbar hides on scroll
- **Hero** — asymmetric category tile grid
- **Bestseller Products** — dynamic product grid fetched from the DummyJSON API, with "Load More" pagination that appends results without a full page reload
- **Services** — static feature highlights
- **Featured Posts** — static blog-style cards
- **Testimonials** — customer quote with a photo gallery
- **CTA Banner** — call-to-action section
- **Footer** — site links and newsletter signup
- **Cart & Wishlist popups** — triggered from the header icons, with full add/remove/quantity controls and localStorage persistence
- **Snackbar** — bottom-right toast confirming add-to-cart/wishlist actions

## Tech Stack

- **React** (Vite) + **TypeScript**
- **Vanilla CSS** (no CSS frameworks) — global design tokens in `src/styles/variables.css`, per-component stylesheets under `src/styles/components/`
- **Redux Toolkit** — cart, wishlist, and snackbar state
- **RTK Query** — product data fetching and caching
- **React Router** — routing (single landing page + 404 fallback)

## Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/Henryik08/bandage-ecommerce.git
npm install
```

## Running Locally

Start the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173` (Vite's default port).


## Build & Deployment

### Build for production

```bash
npm run build
```

This runs a TypeScript check (`tsc -b`) followed by the Vite production build, outputting static files to the `dist/` folder.

### Preview the production build locally

```bash
npm run preview
```

### Deploying to Netlify

1. Push this repository to GitHub.
2. In Netlify, choose **"Add new site" → "Import an existing project"** and connect the repository.
3. Set the build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. Deploy.

Since this is a single-page app using React Router, add a `_redirects` file inside `public/` (create the folder if it doesn't exist) with the following content, so client-side routes (like the 404 fallback) don't 404 on a hard refresh:

/* /index.html 200

### Live Deployment

**Live deployment URL:** https://bandage-lst-test.netlify.app/

## Assumptions

- **Scope**: The brief was contradictory (it opens by describing a "shopping cart page" but later says "BUILD ONLY THE LANDING PAGE FOR THIS TEST"). I assumed the landing page is the actual deliverable, and that cart/wishlist functionality should be implemented as popups rather than dedicated pages/routes, this also aligns with the earlier design notes explicitly stating no UI was provided for cart/wishlist and inviting creative freedom.

- **Product data fields**:Since only the bestseller grid is dynamic and no product detail page exists, I assumed only a subset of the DummyJSON product fields (id, title, price, discountPercentage, brand, thumbnail) needed to be typed/used, rather than the full API response shape.

- **User Session**: No authentication system implemented; can be added via middleware
- **Browser Support**: Modern browsers with ES2020+ support (no IE11)
- **Storage**: LocalStorage availability for cart persistence

## Implementation Notes

### State Management with Redux Toolkit

- Each feature module (Cart, Wishlist, Snackbar) has its own slice in their respective components
- The `persistenceMiddleware` automatically syncs state to localStorage
- Custom hooks in `app/hooks.ts` provide typed access to Redux state and dispatch

### Styling Architecture

- **CSS Variables** defined in `styles/variables.css` for consistent theming
- **Component-scoped styles** keep CSS modular and maintainable
- **Global styles** in `styles/global.css` for typography and base elements

### API Integration

- `productsApi.ts` handles all product-related API calls
- Ready for RTK Query integration for advanced caching needs
- Implements pagination and filtering capabilities

### Local Storage Persistence

- Cart and Wishlist data persists across browser sessions
- Automatic sync via middleware on state changes
- Graceful fallback for browsers with localStorage disabled

### Type Safety

- Strict TypeScript configuration enforces full type coverage
- Shared types in `src/types/` directory
- Redux hooks provide fully-typed state access

### Error handling

- ErrorState handles failed API requests (with a retry button wired to RTK Query's refetch)
- while a top-level ErrorBoundary catches unexpected render-time crashes separately

### Responsive breakpoints
- 900px (tablet) and 480px (mobile), applied consistently across all components


## Project Structure

```
bandage-ecommerce/
├── public/                          # Static assets served as-is
├── src/
│   ├── app/                         # Redux store & middleware
│   │   ├── store.ts                # Redux store configuration
│   │   ├── hooks.ts                # Custom Redux hooks
│   │   ├── productsApi.ts          # Products API integration
│   │   └── persistenceMiddleware.ts # Persists state to localStorage
│   │
│   ├── assets/                      # Static assets (icons, images)
│   │   ├── icons/
│   │   └── images/
│   │
│   ├── components/                  # Reusable UI components
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── FeaturedPosts.tsx
│   │   ├── Testimonials.tsx
│   │   ├── HeroSection.tsx
│   │   ├── HomeCta.tsx
│   │   ├── HomeService.tsx
│   │   ├── Cart/
│   │   │   ├── CartPopup.tsx
│   │   │   └── cartSlice.ts
│   │   ├── ErrorHandler/
│   │   │   ├── ErrorState.tsx
│   │   │   └── ErrorBoundary.tsx
│   │   ├── Wishlist/
│   │   │   ├── WishlistPopup.tsx
│   │   │   └── wishlistSlice.ts
│   │   ├── Snackbar/
│   │   │   ├── Snackbar.tsx
│   │   │   └── snackbarSlice.ts
│   │   ├── Product/
│   │   │   ├── ProductCard.tsx
│   │   │   └── ProductList.tsx
│   │   └── Layout/
│   │       └── usePopups.ts
│   │
│   ├── pages/                       # Page components
│   │   ├── Home.tsx
│   │   └── NotFound.tsx
│   │
│   ├── routes/                      # Route configuration
│   │   └── AppRoutes.tsx
│   │
│   ├── styles/                      # Global & component styles
│   │   ├── variables.css            # CSS variables & theming
│   │   ├── global.css               # Global styles
│   │   ├── components/
│   │   │   ├── Header.css
│   │   │   ├── Footer.css
│   │   │   ├── Snackbar.css
│   │   │   ├── Popup.css
│   │   │   ├── CartPopup.css
│   │   │   ├── WishlistPopup.css
│   │   │   ├── Product/
│   │   │   │   ├── ProductCard.css
│   │   │   │   └── ProductList.css
│   │   │   ├── ErrorHandler/
│   │   │   │   ├── ErrorState.css
│   │   │   │   └── ErrorBoundary.css
│   │   │   ├── FeaturedPosts.css
│   │   │   ├── HomeService.css
│   │   │   ├── HomeCta.css
│   │   │   ├── HeroSection.css
│   │   │   └── Testimonials.css
│   │   └── pages/
│   │       └── NotFound.css
│   │
│   ├── types/                       # TypeScript type definitions
│   │   ├── product.ts
│   │   └── cart.ts
│   │
│   ├── utils/                       # Utility functions
│   │   ├── price.ts                # Price formatting & calculations
│   │   └── localStorage.ts         # LocalStorage helpers
│   │
│   ├── App.tsx                      # Root app component
│   ├── main.tsx                     # Application entry point
│
├── index.html                       # HTML entry point
├── package.json                     # Project dependencies & scripts
├── tsconfig.json                    # TypeScript base configuration
├── tsconfig.app.json                # TypeScript app-specific configuration
├── tsconfig.node.json               # TypeScript Node.js configuration
├── vite.config.ts                   # Vite build configuration
├── eslint.config.js                 # ESLint configuration
└── README.md                        # Project documentation
```