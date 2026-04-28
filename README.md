# 💰 ExpenseIQ — Expense Tracker Web App
### DBMS Mini Project | Node.js + Express + MySQL + Bootstrap

---

## 📁 Project Folder Structure

```
expense-tracker/
├── backend/
│   ├── config/
│   │   └── db.js                  # MySQL connection pool
│   ├── middleware/
│   │   └── auth.js                # JWT authentication middleware
│   ├── routes/
│   │   ├── auth.js                # Register / Login APIs
│   │   ├── transactions.js        # Full CRUD + Dashboard + Summary
│   │   └── categories.js          # Category APIs
│   ├── .env                       # Environment variables
│   ├── package.json
│   └── server.js                  # Main Express server
│
├── frontend/
│   └── index.html                 # Full SPA (Login + Dashboard + CRUD)
│
├── database/
│   └── schema.sql                 # All SQL: CREATE, INSERT, Queries
│
└── README.md                      # This file
```

---

## 🗄️ DATABASE DESIGN & NORMALIZATION

### Step 1 — UNF (Unnormalized Form)
Single flat table with all data mixed together — has repeating groups and redundancy:

```
ExpenseRecord(
  user_id, username, email, password,
  category_id, category_name, category_type,
  transaction_id, amount, description, date, type
)
```
**Problems:** Repeating groups, update anomalies, redundant data.

---

### Step 2 — 1NF (First Normal Form)
**Rule:** Each column holds atomic (single) values. No repeating groups.

```
AllData(
  transaction_id (PK), user_id, username, email, password,
  category_id, category_name, category_type,
  amount, description, date, type
)
```
**Achieved:** Atomic values, single primary key.
**Problem remaining:** Partial and transitive dependencies.

---

### Step 3 — 2NF (Second Normal Form)
**Rule:** Remove partial dependencies (every non-key attribute must depend on the FULL primary key).

Split into:
```
Users(user_id PK, username, email, password)
Categories(category_id PK, category_name, category_type)
Transactions(transaction_id PK, user_id FK, category_id FK, amount, description, date, type)
```
**Achieved:** No partial dependencies.
**Problem remaining:** Could have transitive dependencies.

---

### Step 4 — 3NF (Third Normal Form) ✅ FINAL
**Rule:** Remove transitive dependencies (no non-key attribute depends on another non-key attribute).

```
Users(user_id PK, username, email, password, created_at)
  └─ username determines nothing else; email determines nothing else → ✅ 3NF

Categories(category_id PK, category_name, category_type, user_id FK)
  └─ category_name does not determine category_type or vice versa → ✅ 3NF

Transactions(transaction_id PK, user_id FK, category_id FK,
             amount, description, type, transaction_date, created_at)
  └─ No non-key attribute determines another → ✅ 3NF
```

---

## 🔑 ER Relationships

```
Users ──────────< Transactions >──────────── Categories
(1)                   (many)                    (1)
user_id (PK)          user_id (FK)              category_id (PK)
username              category_id (FK)           category_name
email                 amount                     category_type
password              description                user_id (FK, optional)
                      type
                      transaction_date
```

- **Users to Transactions:** One-to-Many (1 user → many transactions)
- **Categories to Transactions:** One-to-Many (1 category → many transactions)
- **Users to Categories:** One-to-Many (1 user → custom categories)

---

## ⚙️ MySQL Setup

### Step 1: Login to MySQL
```bash
mysql -u root -p
```

### Step 2: Run the schema file
```bash
source /path/to/expense-tracker/database/schema.sql
```

OR manually paste the SQL from `database/schema.sql`.

### Step 3: Verify tables
```sql
USE expense_tracker;
SHOW TABLES;
DESCRIBE users;
DESCRIBE categories;
DESCRIBE transactions;
```

---

## 🚀 Steps to Run

### Prerequisites
- Node.js v16+ installed
- MySQL 8.0+ running
- npm installed

### Step 1: Setup Database
```bash
mysql -u root -p < database/schema.sql
```

### Step 2: Configure Environment
Edit `backend/.env`:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_actual_mysql_password
DB_NAME=expense_tracker
PORT=5000
JWT_SECRET=any_long_random_string_here
```

### Step 3: Install Dependencies
```bash
cd backend
npm install
```

### Step 4: Start the Server
```bash
# Development (auto-restart on changes)
npm run dev

# Production
npm start
```

### Step 5: Open in Browser
```
http://localhost:5000
```

### Sample Login Credentials
```
Email:    john@example.com
Password: password123

Email:    jane@example.com
Password: password123
```

---

## 📡 API Endpoints

| Method | Endpoint                         | Description                        | Auth |
|--------|----------------------------------|------------------------------------|------|
| POST   | `/api/auth/register`             | Register new user                  | ❌   |
| POST   | `/api/auth/login`                | Login, returns JWT token           | ❌   |
| GET    | `/api/transactions`              | Get all transactions (+ filters)   | ✅   |
| GET    | `/api/transactions/dashboard`    | Income, Expense, Balance totals    | ✅   |
| GET    | `/api/transactions/summary`      | Category-wise GROUP BY summary     | ✅   |
| GET    | `/api/transactions/:id`          | Get single transaction             | ✅   |
| POST   | `/api/transactions`              | Add new transaction                | ✅   |
| PUT    | `/api/transactions/:id`          | Update transaction                 | ✅   |
| DELETE | `/api/transactions/:id`          | Delete transaction                 | ✅   |
| GET    | `/api/categories`                | Get all categories                 | ✅   |
| POST   | `/api/categories`                | Add custom category                | ✅   |

---

## 🔍 Important SQL Queries

### 1. THREE-TABLE JOIN (Most Important for DBMS)
```sql
SELECT
    u.username,
    u.email,
    c.category_name,
    c.category_type,
    t.amount,
    t.description,
    t.type,
    t.transaction_date
FROM transactions t
JOIN users      u  ON t.user_id     = u.user_id
JOIN categories c  ON t.category_id = c.category_id
WHERE t.user_id = 1
ORDER BY t.transaction_date DESC;
```

### 2. GROUP BY — Category-wise total
```sql
SELECT
    c.category_name,
    c.category_type,
    COUNT(t.transaction_id) AS total_transactions,
    SUM(t.amount)           AS total_amount
FROM transactions t
JOIN categories c ON t.category_id = c.category_id
WHERE t.user_id = 1
GROUP BY c.category_id, c.category_name, c.category_type
ORDER BY total_amount DESC;
```

### 3. Dashboard Summary (Conditional Aggregation)
```sql
SELECT
    SUM(CASE WHEN type = 'income'  THEN amount ELSE 0 END) AS total_income,
    SUM(CASE WHEN type = 'expense' THEN amount ELSE 0 END) AS total_expense,
    SUM(CASE WHEN type = 'income'  THEN amount ELSE 0 END)
  - SUM(CASE WHEN type = 'expense' THEN amount ELSE 0 END) AS balance
FROM transactions
WHERE user_id = 1;
```

### 4. Filter by date range + type
```sql
SELECT t.*, c.category_name
FROM transactions t
JOIN categories c ON t.category_id = c.category_id
WHERE t.user_id = 1
  AND t.type = 'expense'
  AND t.transaction_date BETWEEN '2025-04-01' AND '2025-04-30'
ORDER BY t.transaction_date DESC;
```

---

## ✅ Test Cases

| # | Test | Expected Result |
|---|------|----------------|
| 1 | Register with new email/username | User created, 201 status |
| 2 | Register with existing email | 409 Conflict error |
| 3 | Login with correct credentials | JWT token returned |
| 4 | Login with wrong password | 401 Unauthorized |
| 5 | Add income transaction | Transaction saved, dashboard updates |
| 6 | Add expense transaction | Expense recorded, balance decreases |
| 7 | Edit a transaction | Updated in DB, reflects in UI |
| 8 | Delete a transaction | Removed from DB, table refreshes |
| 9 | Filter by type=expense | Only expense rows shown |
| 10 | View Category Summary | GROUP BY results show per-category totals |
| 11 | Access API without token | 401 Unauthorized |
| 12 | Add transaction with amount=0 | Validation error |

---

## 🎯 DBMS Concepts Demonstrated

| Concept | Where Used |
|---------|-----------|
| Normalization (UNF→3NF) | Database design documentation |
| Primary Keys | All 3 tables |
| Foreign Keys | transactions.user_id, transactions.category_id, categories.user_id |
| One-to-Many Relationships | Users→Transactions, Categories→Transactions |
| JOIN (3 tables) | GET /api/transactions |
| GROUP BY | GET /api/transactions/summary |
| Aggregate Functions | SUM(), COUNT() in dashboard & summary |
| HAVING / WHERE | Filter queries |
| DDL (CREATE TABLE) | schema.sql |
| DML (INSERT, SELECT, UPDATE, DELETE) | All CRUD operations |
| DCL via JWT | Authentication & authorization |

---

## 📦 Tech Stack Summary

| Layer | Technology |
|-------|-----------|
| Frontend | HTML5, CSS3, JavaScript (ES6+) |
| UI Framework | Bootstrap 5 |
| Backend | Node.js + Express.js |
| Database | MySQL 8.0 |
| Authentication | JWT (JSON Web Tokens) |
| Password Security | bcryptjs (hashing) |
| DB Driver | mysql2 (with Promise support) |
