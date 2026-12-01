view my website- https://casilda-shopsphere-capstone.onrender.com/
# ShopSphere – Full-Stack E-Commerce Capstone

A responsive product-catalog web application demonstrating modular frontend architecture, client-side routing, REST API integration, product search/filter/sort, a browser-persisted shopping bag and deployment-ready Express architecture.

## Features
- Home, shop, product detail, about and shopping bag views.
- Client-side routing with the History API (`pushState` and `popstate`).
- Express REST API for product catalog data.
- Search, category filtering and sorting by price/rating.
- Add/remove products and adjust cart quantities.
- Cart persists with browser `localStorage`.
- Optional MongoDB/Mongoose integration; sample products work without a database.
- Responsive layout, lazy-loaded product images and static asset caching.
- Health endpoint at `/api/health`.

## Stack
HTML5, CSS3, Vanilla JavaScript, Node.js, Express.js, optional MongoDB/Mongoose.

## Structure
```text
shopsphere-capstone/
├── data/products.js
├── public/
│   ├── css/styles.css
│   ├── js/app.js
│   └── index.html
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── server.js
```

## Run locally
1. Install Node.js 20 or newer.
2. Open a terminal in this project folder.
3. Run `npm install`.
4. Optional: copy `.env.example` to `.env` and set `MONGODB_URI`.
5. Run `npm start`.
6. Visit `http://localhost:3000`.

The app uses its sample product catalog if MongoDB is not configured.

## Deploy to Render
1. Create a GitHub repository and upload the contents of this folder (not the ZIP file itself).
2. In Render choose **New → Web Service** and connect the repository.
3. Runtime: **Node**.
4. Build command: `npm install`.
5. Start command: `npm start`.
6. Deploy. Optional: add `MONGODB_URI` in Render's Environment settings if using MongoDB Atlas. Never commit `.env` or database credentials.
7. Test the public URL and its `/api/health` endpoint.

## API endpoints
- `GET /api/health` – service/database status
- `GET /api/products` – list products
- `GET /api/products?search=watch` – search
- `GET /api/products?category=Home` – category filter
- `GET /api/products?sort=price-low` – sort
- `GET /api/products/:id` – product detail

## Scope note
This is a demonstration product catalog. The shopping bag works, but checkout, authentication, order processing and payment integration are not implemented. Do not present it as accepting real orders or payments.

Product photos are loaded from Unsplash URLs. Replace them with your own optimized assets if your submission requires locally stored images.
