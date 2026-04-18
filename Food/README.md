# QuickBite — Zomato-Style Online Food Ordering System
### Full Stack Web Project | College Submission

---

## Project Overview
QuickBite is a production-quality Online Food Ordering System inspired by Zomato. Built with HTML, CSS, and JavaScript — no frameworks, no libraries needed.

---

## Technologies Used

| Layer      | Tech                        | Purpose                             |
|------------|-----------------------------|-------------------------------------|
| Frontend   | HTML5                       | Structure & semantic markup         |
| Styling    | CSS3 (Grid, Flexbox, Vars)  | Responsive UI, animations           |
| Backend    | Vanilla JavaScript          | Business logic, routing, CRUD       |
| Database   | localStorage (Browser API)  | Persistent data storage             |
| Images     | Unsplash CDN                | Real food & restaurant photography  |
| Fonts      | Google Fonts CDN            | Plus Jakarta Sans, Playfair Display |

---

## Features

### User Side
- Hero section with search
- Restaurant listing with ratings, delivery time, cuisine
- Category filter (Burgers, Pizza, Biryani, etc.)
- Sort by: Top Rated / Fastest / Low Min Order
- Restaurant detail page with full menu
- Veg / Non-veg indicators
- Add to cart with quantity control (sidebar)
- Full cart page with bill breakdown (GST, delivery)
- Checkout form with validation
- Order history page

### Admin Side
- Dashboard with stats (Total, Pending, Confirmed, Delivered, Revenue)
- View all order details
- Update order status (Confirm → Delivered → Cancel)

---

## File Structure
```
QuickBite/
├── index.html   ← All page layouts (SPA-style routing)
├── style.css    ← Complete UI styling
├── app.js       ← All logic, data, backend simulation
└── README.md    ← Documentation
```

---

## How to Run
1. Put all files in one folder
2. Open `index.html` in Chrome/Edge/Firefox
3. Done — no server needed!

---

## Key Concepts for Viva

- **Single Page Application (SPA):** `showPage()` function simulates multi-page routing without reloading
- **CRUD via localStorage:** Create (placeOrder), Read (loadOrders), Update (updateStatus)
- **Event-driven UI:** All interactions handled via JS event listeners
- **Responsive Design:** CSS Grid + Flexbox + media queries
- **Form Validation:** Regex for phone, empty checks before order placement

---

*Built for College Web Technology Project*
