## Quick Connection Troubleshooting

### Issue: "Access denied for user 'root'@'localhost'"

This usually means MySQL is either:
1. Not running
2. Not accessible from the current terminal
3. Requires a different configuration

---

### 🔧 Solution 1: Verify MySQL is Running

**Windows:**
1. Open **Task Manager** (Ctrl + Shift + Esc)
2. Go to **Services** tab
3. Look for "MySQL" or "MySQLxx" service
4. Status should show "Running"

**If not running:**
- Right-click service → "Start"
- Or open Services app → find MySQL → right-click → "Start"

---

### 🔧 Solution 2: Test MySQL Connection via Command Line

Find your MySQL installation directory (usually one of these):
- `C:\Program Files\MySQL\MySQL Server 8.0\bin`
- `C:\Program Files\MySQL\MySQL Server 5.7\bin`
- `C:\MySQLServer\bin`

Then run:
```bash
cd "C:\Program Files\MySQL\MySQL Server 8.0\bin"
mysql -u root
```

If this works, you're connected!

---

### 🔧 Solution 3: Manual Database Setup

If the Node.js script fails, set up manually:

**Step 1: Connect to MySQL**
```bash
mysql -u root
```

**Step 2: Paste the contents of `backend/schema.sql`** 

(Or use):
```bash
mysql -u root < database/schema.sql
```

**Step 3: Verify**
```sql
SHOW DATABASES;
USE expense_tracker;
SHOW TABLES;
SELECT COUNT(*) FROM categories;  -- Should show 13
```

---

### 🔧 Solution 4: Update .env Configuration

If you have a custom MySQL setup:

**backend/.env:**
```env
DB_HOST=localhost          # Change if MySQL on different host
DB_USER=root              # Change if different user
DB_PASSWORD=              # Add password if required
DB_NAME=expense_tracker   # Change if different DB name
DB_PORT=3306             # Change if MySQL on different port
```

Common alternatives:
```env
# With password:
DB_PASSWORD=my_password

# Remote server:
DB_HOST=192.168.1.100

# Custom port:
DB_PORT=3307

# Different user:
DB_USER=appuser
```

---

### ⚡ After Manual Setup: Start the Server

```bash
cd backend
npm start
```

Expected output:
```
✅ MySQL connected successfully!
🚀 Expense Tracker Server running on http://localhost:5000
```

---

### 🆘 Still Not Working?

1. **MySQL not found?**
   - Install from: https://dev.mysql.com/downloads/mysql/

2. **Port 3306 already in use?**
   - Find what's using it: `netstat -ano | findstr :3306`
   - Change DB_PORT in .env

3. **Permission denied errors?**
   - Run Command Prompt/PowerShell as Administrator
   - Or create a new MySQL user with proper permissions

4. **Need help with MySQL commands?**
   - Check: https://dev.mysql.com/doc/refman/8.0/en/command-line-client.html

---

### 📝 Common MySQL Commands

```sql
-- Login
mysql -u root

-- Show databases
SHOW DATABASES;

-- Create database
CREATE DATABASE expense_tracker;

-- Use database
USE expense_tracker;

-- Show tables
SHOW TABLES;

-- Import schema from file
SOURCE database/schema.sql;

-- Check user permissions
SELECT user, host FROM mysql.user;

-- Create new user with password
CREATE USER 'appuser'@'localhost' IDENTIFIED BY 'password123';
GRANT ALL PRIVILEGES ON expense_tracker.* TO 'appuser'@'localhost';
FLUSH PRIVILEGES;
```

---

### 🚀 Once Database is Ready:

1. Start backend:
   ```bash
   cd backend
   npm start
   ```

2. Open frontend:
   ```
   http://localhost:5000
   ```

3. Register and start tracking! 💰
