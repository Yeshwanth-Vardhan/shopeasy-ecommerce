# ShopEasy - Full Stack E-Commerce Web Application

A full stack e-commerce web application built with Node.js, Express, MySQL and vanilla JavaScript.

## Features
- User Registration and Login with JWT Authentication
- Browse Products
- Add to Cart / Remove from Cart
- Place Orders
- REST API Backend

## Tech Stack
- Frontend: HTML, CSS, JavaScript
- Backend: Node.js, Express.js
- Database: MySQL
- Authentication: JWT + Bcrypt

## Project Structure
ecom/
├── backend/
│   ├── config/        → Database connection
│   ├── controllers/   → Business logic
│   ├── middleware/    → JWT auth middleware
│   ├── routes/        → API routes
│   └── server.js      → Entry point
└── frontend/
    ├── index.html     → Product listing
    ├── login.html     → Login page
    ├── register.html  → Register page
    ├── cart.html      → Cart page
    ├── css/           → Stylesheets
    └── js/            → JavaScript files

## API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login user |
| GET | /api/products | Get all products |
| POST | /api/cart | Add to cart |
| GET | /api/cart | Get cart items |
| DELETE | /api/cart/:id | Remove from cart |
| POST | /api/orders | Place order |
| GET | /api/orders | Get my orders |

## Setup Instructions
1. Clone the repository
2. Go to backend folder and run `npm install`
3. Create `.env` file with your MySQL credentials
4. Create MySQL database called `ecommerce_db`
5. Run the SQL table creation scripts
6. Run `npm run dev` to start the server
7. Open `frontend/index.html` in browser