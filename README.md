# GroCo - Fresh & Organic Grocery E-Commerce Website

## Project Structure

```
groco-react/          ← React + Vite project (RECOMMENDED)
groco/                ← Plain HTML/CSS/JS version
```

---

## 🚀 React Version (groco-react) - RECOMMENDED

### Prerequisites
- Node.js (v16+) — download from https://nodejs.org

### Setup & Run
```bash
# 1. Open terminal in VS Code (Ctrl + `)
# 2. Navigate to the React folder
cd groco-react

# 3. Install dependencies
npm install

# 4. Start development server
npm run dev

# 5. Open browser at: http://localhost:5173
```

### Pages & Routes
| Route              | Page              |
|--------------------|-------------------|
| /                  | Home              |
| /about             | About Us          |
| /categories        | Categories        |
| /product/:id       | Product Detail    |
| /cart              | Shopping Cart     |
| /checkout          | Checkout          |
| /payment           | Payment           |
| /order-confirmed   | Order Confirmed   |
| /order-tracking    | Order Tracking    |

### Features
- ✅ React 18 + React Router v6
- ✅ Global Cart state with Context API + localStorage
- ✅ Wishlist with localStorage persistence
- ✅ Toast notifications
- ✅ Category filtering (Vegetables, Fruits, Dairy, Meats)
- ✅ Product detail pages
- ✅ Full checkout flow (Shipping → Payment → Confirm)
- ✅ Order tracking with animated progress bar
- ✅ Responsive navbar with cart badge count

---

## 🌐 HTML/CSS/JS Version (groco)

### Setup & Run
1. Open VS Code
2. Install **Live Server** extension (by Ritwick Dey)
3. Open `groco/index.html`
4. Right-click → **Open with Live Server**
5. Browse to `http://127.0.0.1:5500`

### File Structure
```
groco/
├── index.html           ← Home page
├── css/
│   └── style.css        ← Shared styles
├── js/
│   ├── main.js          ← Cart, wishlist, toast logic
│   └── layout.js        ← Shared nav/footer templates
└── pages/
    ├── about.html
    ├── categories.html
    ├── product.html
    ├── cart.html
    ├── checkout.html
    ├── payment.html
    ├── order-confirmed.html
    └── order-tracking.html
```

> Requires internet connection for Tailwind CSS CDN, Font Awesome, and Google Fonts.
