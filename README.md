# EShopClient

A small online vinyl record shop built with React. This is the frontend for EShopApi, an ASP.NET Core backend that provides the products and saves orders.

You can browse records, filter them by music category, sort by price, and open a record to see its description and stock. From there, you can add it to your cart, change the quantity, and place an order through checkout.

The app shows a confirmation page after a successful order and displays API error messages when something goes wrong. Records without a cover show “No artwork available”.

## Screenshots

The home page, with products from the API:

![Home page showing records and the missing-artwork text](docs/screenshots/home.png)

A record's details and availability:

![Product page showing the record artwork, price and stock](docs/screenshots/product.png)

Checkout, with the order summary and customer details form:

![Checkout page with an order summary and an empty customer form](docs/screenshots/checkout.png)

## Run locally

You'll need Node.js 22.12 or newer, npm, and a running EShopApi backend.

Install the dependencies:

```sh
npm install
```

Create a `.env` file in the project root:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Replace the example address with your backend's URL, keeping the `/api` part.

Start the app:

```sh
npm run dev
```

Open the local URL printed in the terminal.

## Built with

React, React Router, and Vite. API requests use the browser's `fetch` function.

The page components are in `src/pages`, shared components are in `src/components`, and API calls are in `src/api`.

## Architecture

- `App.jsx` defines the shared layout and routes and keeps the cart in `useState`. Each catalogue page loads its own data, so cart, checkout and information pages do not wait for the catalogue API.
- Cart data and functions are passed directly through props: `Header` reads `cartItems`, `Product` calls `addToCart`, and `Cart` and `Checkout` use `setCartItems` to update quantities or clear a completed order. The saved cart is read and checked directly in `App.jsx`.
- The cart is saved to `localStorage` under `eshop.cart.v1`. An invalid saved cart is replaced with an empty cart. If browser storage is unavailable, the cart still works in memory.
- Each catalogue page uses its own `useState` and `useEffect` to call the API and track data, loading and errors. A cleanup flag ignores late responses when leaving a page. Requests are not cancelled.
- `api/client.js` exports the backend URL from `VITE_API_BASE_URL`. Each function in `api/products.js` and `api/orders.js` makes its own `fetch` request, checks for HTTP errors and reads the response. There is no application-level cache; each call requests data from the backend.
- `api/products.js` and `api/orders.js` expose endpoint-specific functions. Product filtering and sorting in the catalogue remain local to the page.

Prices and stock displayed by the client are snapshots. The backend must validate the current price and available stock when creating an order.

## Current limits

The cart is saved in this browser; it is not synchronized across devices or already-open tabs. Checkout creates an order, but there is no online payment or user login yet.

## Other commands

```sh
npm run lint     # Check the code
npm run build    # Create the production build
npm run preview  # Preview the production build locally
```
