# Crave & Co. — Full-Stack Restaurant Ordering & Support System

A responsive full-stack restaurant web application featuring interactive menu browsing, cart & checkout management, table reservations, and a customer return/refund support portal backed by a relational MySQL database.

## Tech Stack
- **Frontend:** HTML5, CSS3 (Responsive), Vanilla JavaScript (`fetch` API)
- **Backend:** Node.js, Express.js, `mysql2` (Connection Pooling), `cors`, `dotenv`
- **Database:** MySQL (`crave_and_co` — `orders`, `order_items`, `reservations`, `support_requests`)

## Setup Instructions
1. Clone the repository.
2. Create the `crave_and_co` database in MySQL and run the schema SQL.
3. Navigate to `backend/` and run `npm install`.
4. Create a `.env` file inside `backend/` with `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, and `PORT`.
5. Start the server using `node server.js` and open `index.html`.