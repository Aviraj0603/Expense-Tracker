## Expense Tracker - Setup & Connection Guide

This is a full-stack expense tracking application with:
- **Backend**: Express.js + MySQL REST API
- **Frontend**: HTML5 + Vanilla JavaScript + Bootstrap 5
- **Database**: MySQL 3NF normalized schema

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** (v14+) - [Download](https://nodejs.org/)
- **MySQL Server** (v5.7+) - [Download](https://dev.mysql.com/downloads/mysql/)
- **Git** (optional)

---

## 📋 Step 1: Install Dependencies

```bash
# From project root
npm run install-deps

# OR manually:
cd backend
npm install
cd ..
```

**Dependencies installed:**
- `express` - Web framework
- `mysql2` - Database driver
- `cors` - Cross-origin requests
- `bcryptjs` - Password hashing
- `jsonwebtoken` - Authentication
- `dotenv` - Environment variables
- `nodemon` - Auto-reload (dev)

---

## 🗄️ Step 2: Configure Database Connection

**File**: `backend/.env`

Update with your MySQL credentials:
```env
# Database Configuration
DB_HOST=localhost         # MySQL server address
DB_USER=root             # MySQL username
DB_PASSWORD=your_mysql_password  # MySQL password (leave empty if no password)
DB_NAME=expense_tracker  # Database name
DB_PORT=3306            # MySQL port

# Server
PORT=5000

# JWT
JWT_SECRET=expense_tracker_jwt_secret_key_2025_dbms_project
JWT_EXPIRES_IN=7d
```

---

## 🛠️ Step 3: Create Database & Import Schema

Ensure **MySQL Server is running**, then run:

```bash
npm run setup-db
```

**Expected output:**
```
✅ Connected to MySQL server
✅ Database schema imported successfully!
📊 Database: expense_tracker
✅ Tables created:
   - users
   - categories (with 13 default categories)
   - transactions
```

**What happens:**
- Creates `expense_tracker` database
- Creates 3 normalized tables (users, categories, transactions)
- Inserts 13 default expense/income categories
- Sets up foreign key relationships

---

## ✅ Step 4: Verify Database Connection

```bash
# From project root
npm start
```

**Expected output:**
```
✅ MySQL connected successfully!
🚀 Expense Tracker Server running on http://localhost:5000
📊 API Endpoints:
   POST   /api/auth/register
   POST   /api/auth/login
   GET    /api/transactions
   ...
```

If you see `✅ MySQL connected successfully!`, the database is properly connected!

---

## 🌐 Step 5: Access the Application

### Open Frontend:
```
http://localhost:5000
```

The frontend is served automatically by the backend.

### Test API Endpoints:
```bash
# Check health
curl http://localhost:5000/api/health

# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"john","email":"john@example.com","password":"password123"}'
```

---

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                         FRONTEND                            │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  index.html (HTML5 + CSS + Vanilla JS)             │   │
│  │  - Login/Register (JWT Auth)                        │   │
│  │  - Dashboard (Summary Stats)                        │   │
│  │  - Transactions (CRUD operations)                   │   │
│  │  - Categories (Income/Expense)                      │   │
│  │  - Reports (GROUP BY summaries)                     │   │
│  └─────────────────────────────────────────────────────┘   │
│              ↓ API Calls (fetch)                            │
└─────────────────────────────────────────────────────────────┘
                        ↓
┌─────────────────────────────────────────────────────────────┐
│                    BACKEND (Express.js)                     │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  Routes:                                            │   │
│  │  - /api/auth (register, login)                      │   │
│  │  - /api/transactions (CRUD + dashboard + summary)  │   │
│  │  - /api/categories (get + create)                   │   │
│  └─────────────────────────────────────────────────────┘   │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  Middleware:                                        │   │
│  │  - CORS (allow frontend requests)                  │   │
│  │  - JWT Auth (protect routes)                       │   │
│  │  - Body Parser (JSON payloads)                     │   │
│  └─────────────────────────────────────────────────────┘   │
│              ↓ Database Queries (mysql2)                    │
└─────────────────────────────────────────────────────────────┘
                        ↓
┌─────────────────────────────────────────────────────────────┐
│                  DATABASE (MySQL)                           │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │   users      │  │ categories   │  │transactions  │     │
│  ├──────────────┤  ├──────────────┤  ├──────────────┤     │
│  │ user_id (PK) │  │cat_id (PK)   │  │txn_id (PK)   │     │
│  │ username     │  │cat_name      │  │user_id (FK)  │     │
│  │ email        │  │cat_type      │  │cat_id (FK)   │     │
│  │ password     │  │user_id (FK)  │  │amount        │     │
│  │ created_at   │  │              │  │description   │     │
│  │              │  │              │  │type          │     │
│  │              │  │              │  │txn_date      │     │
│  │              │  │              │  │created_at    │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
│                                                             │
│  Key Relationships:                                        │
│  - Users 1 ↔ ∞ Transactions                               │
│  - Users 1 ↔ ∞ Categories (custom)                        │
│  - Categories 1 ↔ ∞ Transactions                          │
│  - 3NF Normalization: No transitive dependencies          │
└─────────────────────────────────────────────────────────────┘
```

---

## 📡 API Endpoints Reference

| Method | Endpoint | Auth | Purpose |
|--------|----------|------|---------|
| POST | `/api/auth/register` | ❌ | Register new user |
| POST | `/api/auth/login` | ❌ | Login & get JWT token |
| GET | `/api/categories` | ✅ | Get all categories |
| POST | `/api/categories` | ✅ | Create custom category |
| GET | `/api/transactions` | ✅ | List all transactions (filterable) |
| GET | `/api/transactions/:id` | ✅ | Get single transaction |
| POST | `/api/transactions` | ✅ | Create new transaction |
| PUT | `/api/transactions/:id` | ✅ | Update transaction |
| DELETE | `/api/transactions/:id` | ✅ | Delete transaction |
| GET | `/api/transactions/dashboard` | ✅ | Dashboard stats (income, expense, balance) |
| GET | `/api/transactions/summary` | ✅ | Category-wise summary (GROUP BY) |

---

## 🔐 Authentication Flow

```
1. User enters credentials in frontend
2. Frontend sends to POST /api/auth/login
3. Backend:
   - Finds user in database
   - Compares password with bcrypt
   - Generates JWT token
   - Returns token to frontend
4. Frontend stores token in localStorage
5. All subsequent requests include: Authorization: Bearer <token>
6. Backend middleware verifies token
7. If valid → proceed, if invalid → 401/403 error
```

---

## 🗂️ Project Structure

```
expense-tracker/
├── backend/
│   ├── config/
│   │   └── db.js                    # MySQL connection pool
│   ├── middleware/
│   │   └── auth.js                  # JWT authentication middleware
│   ├── routes/
│   │   ├── auth.js                  # Register/Login routes
│   │   ├── transactions.js          # CRUD + Dashboard + Summary
│   │   └── categories.js            # Category management
│   ├── .env                         # Environment variables
│   ├── package.json                 # Backend dependencies
│   └── server.js                    # Express app & server startup
├── database/
│   └── schema.sql                   # Database schema (3NF)
├── frontend/
│   └── index.html                   # Full frontend (HTML+CSS+JS)
├── package.json                     # Root package (npm scripts)
├── setup-db.js                      # Database initialization
└── README.md                        # This file
```

---

## 🔍 Key Database Queries (Demonstrated in App)

### 1. Three-Table JOIN
```sql
SELECT u.username, c.category_name, t.amount, t.type
FROM transactions t
JOIN users u ON t.user_id = u.user_id
JOIN categories c ON t.category_id = c.category_id
WHERE t.user_id = ?
```

### 2. GROUP BY with Aggregation
```sql
SELECT c.category_name, COUNT(*) AS count, SUM(t.amount) AS total
FROM transactions t
JOIN categories c ON t.category_id = c.category_id
WHERE t.user_id = ?
GROUP BY c.category_id
```

### 3. Conditional Aggregation
```sql
SELECT
  SUM(CASE WHEN type='income' THEN amount ELSE 0 END) AS total_income,
  SUM(CASE WHEN type='expense' THEN amount ELSE 0 END) AS total_expense
FROM transactions
WHERE user_id = ?
```

---

## 🐛 Troubleshooting

### ❌ "Connection refused" or "Cannot connect to MySQL"
```bash
# Check MySQL is running
# Windows: mysql -u root -p
# Mac: mysql -u root -p
# Ubuntu: sudo service mysql status

# If not running:
# Windows: search for "MySQL" in services
# Mac: brew services start mysql
# Ubuntu: sudo service mysql start
```

### ❌ "Access denied for user 'root'@'localhost'"
- Update `.env` with correct MySQL password
- Or create root user with no password:
  ```sql
  ALTER USER 'root'@'localhost' IDENTIFIED BY '';
  FLUSH PRIVILEGES;
  ```

### ❌ "Unknown database 'expense_tracker'"
- Run `npm run setup-db` to create database
- Or manually:
  ```sql
  CREATE DATABASE expense_tracker;
  ```

### ❌ Frontend shows "Cannot connect to server"
- Ensure backend is running: `npm start`
- Check backend is on `http://localhost:5000`
- Check firewall isn't blocking port 5000
- Check browser console for CORS errors

### ❌ "Cannot POST /api/auth/register"
- Backend server may not be running
- Run `npm start` from project root
- Wait for `🚀 Expense Tracker Server running on...` message

---

## 📝 Frontend Usage

### Registration
1. Click "Register" link
2. Enter username, email, password (min 6 chars)
3. Click "Create Account"
4. Login with credentials

### Add Transactions
1. Click "Add Transaction"
2. Choose type: Income or Expense
3. Select category
4. Enter amount and description
5. Click "Save Transaction"

### View & Filter
- **Dashboard**: See summary stats and recent transactions
- **Transactions**: View all, filter by type/category/date
- **Summary**: See category-wise breakdown (GROUP BY demo)

### Edit/Delete
- Click pencil icon to edit
- Click trash icon to delete
- Confirm deletion

---

## 🎓 DBMS Concepts Demonstrated

✅ **Normalization (3NF)**
- Separate users, categories, transactions tables
- No transitive dependencies
- Proper foreign key relationships

✅ **Joins**
- Three-table JOINs for transaction queries
- LEFT JOIN concepts used in summary

✅ **Aggregation**
- GROUP BY for category summaries
- SUM/COUNT for statistics
- CASE WHEN for conditional totals

✅ **Authentication**
- Password hashing with bcryptjs
- JWT token-based authentication
- Middleware for protected routes

✅ **Full CRUD**
- Create, Read, Update, Delete operations
- Proper error handling
- Data validation

---

## 🚀 Running in Development Mode

```bash
# Terminal 1: Start backend with auto-reload
npm run dev

# Terminal 2: (Optional) Monitor database
# mysql -u root -p expense_tracker
# SELECT COUNT(*) FROM users;
# SELECT COUNT(*) FROM transactions;
```

---

## 📖 Additional Resources

- [Express.js Docs](https://expressjs.com/)
- [MySQL Docs](https://dev.mysql.com/doc/)
- [JWT Auth](https://jwt.io/)
- [Bootstrap 5](https://getbootstrap.org/docs/5.0/)

---

**Happy tracking! 💰📊**
