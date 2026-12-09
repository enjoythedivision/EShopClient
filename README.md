# EShopClient

A React frontend for a vinyl record shop, built as a full-stack portfolio project with [EShopAPI](https://github.com/enjoythedivision/EShopAPI), an ASP.NET Core and PostgreSQL backend.

[Hosted client](https://e-shop-client-six.vercel.app) · [Backend repository](https://github.com/enjoythedivision/EShopAPI)

## Features

- Browse records, view product details, filter by category and sort by price.
- Add records to a cart, change quantities and remove items. The cart survives refreshes in the same browser.
- Place an order as a guest or a signed-in customer and receive an order reference.
- Register, sign in and sign out with ASP.NET Core Identity bearer tokens.
- Restore the signed-in user and admin flag after a refresh through `/api/auth/me`.
- View personal orders, including the titles, artists, quantities and prices saved at purchase.
- As an admin, create, edit, delete and restock products, view all orders and delete orders.
- Display API validation errors and disable submission buttons while requests are running.

This version creates orders without taking payment. Stripe is not integrated.

## Run locally

Requirements: Node.js 22.12+ (or another version supported by Vite 8), npm and a running EShopAPI instance.

```sh
npm ci
```

Copy the environment example:

```sh
cp .env.example .env
```

The local setting is:

```env
VITE_API_BASE_URL=http://localhost:5052/api
```

Start the API with its `http` launch profile, then run:

```sh
npm run dev -- --port 5173 --strictPort
```

Open [http://localhost:5173](http://localhost:5173). The backend's local CORS policy allows this origin. Keep the `/api` suffix in `VITE_API_BASE_URL` and restart Vite after changing environment variables.

See the [API setup instructions](https://github.com/enjoythedivision/EShopAPI#run-locally) for database configuration and migrations. An empty database has no catalogue or admin account; the API README explains how to assign the Admin role to an account you own.

## Main routes

| Route | Purpose |
| --- | --- |
| `/` | Home and featured record |
| `/products` | Catalogue, filters and sorting |
| `/products/:id` | Product details |
| `/category/:category` | Records in one category |
| `/cart` | Cart and quantity controls |
| `/checkout` | Customer details and order submission |
| `/order-complete` | Confirmation for a submitted order |
| `/register`, `/login` | Account registration and login |
| `/orders` | Personal orders; admins see and manage all orders |
| `/admin/products` | Admin product management and restocking |
| `/info/:page` | Shipping, returns, privacy and terms |

## Structure

```text
src/
  api/          fetch calls, API URL and expired-session handling
  components/   shared UI, header, footer and product cards
  pages/        route components, forms and page-specific state
  App.jsx       routing, user state and cart state
  index.css     base styles and design variables
  App.css       application styles and responsive layouts
```

The client uses React state and props, React Router, native `fetch` and Lucide icons. There is no global state library or application-level API cache. The cart is read from and written to `localStorage` in `App.jsx`. The access token is kept in `sessionStorage` for the current browser tab. It is an Identity bearer token, not a JWT to decode in the client.

The UI uses `user.isAdmin` to show admin controls. Actual authorization, prices, order totals and stock availability are enforced by the API. Updating product details and adding stock are separate operations.

## Commands

```sh
npm run lint     # ESLint
npm run build    # Production build in dist/
npm run preview  # Preview the production build
```

There is currently no committed automated test suite in this client repository.

## Screenshots

![Home page](docs/screenshots/home.png)
![Product details](docs/screenshots/product.png)
![Checkout](docs/screenshots/checkout.png)

These screenshots illustrate the catalogue and checkout; they do not cover the account or admin pages.

## Limitations

- No payment processing, delivery tracking or cancellation/refund workflow.
- Deleting an order permanently removes it and does not restore stock.
- Guest orders have no account history and are not linked to an account later by matching email.
- Cart contents and displayed prices are browser snapshots. The API validates prices and stock at checkout; the cart is not synchronized between devices or tabs.
- An expired access token requires signing in again; automatic refresh is not implemented.
- Browser token storage and publicly accessible admin demo data are choices for this portfolio demo, not a production deployment model.

## Deployment

Set `VITE_API_BASE_URL` before building. It is included in the frontend bundle and must not contain secrets. Configure the host to serve `index.html` for client-side routes, and add the deployed frontend origin to the API's CORS policy. Both repositories must be deployed at compatible versions.
