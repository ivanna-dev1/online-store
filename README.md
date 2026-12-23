# 🍎 FreshStore — online grocery store

A learning frontend project: an online store for fresh food with a searchable and filterable catalog, a cart that calculates discounts, and a simple admin panel. The interface is in Ukrainian.

**Live demo:** https://freshstore-ten.vercel.app

## Features

- **Catalog** with groups and subcategories; filters are kept in the URL, so a filtered catalog can be shared as a link
- **Search** by name (search button, Enter, query reset)
- **Sidebar** and **breadcrumbs** for category navigation
- **Sliders** for hot deals and new products on the home page (Swiper)
- **Product page** with the full description
- **Cart**: quantity changes, discounted prices and a receipt (subtotal, discount, total); saved in `localStorage`
- **Checkout** form with delivery and payment options and Ukrainian phone number validation
- **Admin panel**: add, edit and delete products
- Placeholder image for products with a missing or broken photo
- Responsive layout: the number of cards per row follows the screen width, and the header shows only icons on narrow screens

## Tech stack

- [React 19](https://react.dev/) + [Vite](https://vite.dev/)
- [TypeScript](https://www.typescriptlang.org/) (data, utilities and contexts so far; components are next)
- [React Router](https://reactrouter.com/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Swiper](https://swiperjs.com/)
- ESLint
- [Vercel](https://vercel.com/) for hosting

## Getting started

Requires [Node.js](https://nodejs.org/) 20.19+ or 22.12+.

```bash
git clone https://github.com/ivanna-dev1/online-store.git
cd online-store/client
npm install
npm run dev
```

Then open the address Vite prints (usually `http://localhost:5173`).

Run all commands inside `client/`.

| Command             | What it does                              |
| ------------------- | ----------------------------------------- |
| `npm run dev`       | Starts the development server             |
| `npm run build`     | Builds the project into `dist`            |
| `npm start`         | Serves the built version (`vite preview`) |
| `npm run lint`      | Checks the code with ESLint               |
| `npm run typecheck` | Checks types with TypeScript              |

## Project structure

The site and the server live in one repository, each with its own dependencies.

```
client/           # site (React)
server/           # server (NestJS), not created yet
```

Inside `client/`:

```
src/
├── components/   # Header, Sidebar, Breadcrumbs, PromoSlider, Price, ProductImage
├── context/      # ProductsContext (products), CartContext (cart)
├── pages/        # Home, Catalog, ProductDetails, Cart, Admin, Login
├── ProductCard.jsx
├── products.ts   # initial product data
├── types.ts      # product, cart item and order types
└── utils.ts      # discounted price, catalog links, phone validation
public/img/       # placeholder for products without a photo
vercel.json       # serves index.html for all routes
```

## Deployment

The site is hosted on Vercel with `client` as the root directory. Every merge into `main` updates the live site, and every pull request gets its own preview.

## Notes

There is no backend yet: products, cart and orders are stored in the browser's `localStorage`, so every visitor sees only their own data. The sign-in page is a demo for now.
