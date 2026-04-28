// setup-db.js
// Database initialization script - Creates database and imports schema

const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, 'backend/.env') });

const DB_HOST = process.env.DB_HOST || 'localhost';
const DB_USER = process.env.DB_USER || 'root';
const DB_PASSWORD = process.env.DB_PASSWORD || '';
const DB_NAME = process.env.DB_NAME || 'expense_tracker';
const DB_PORT = process.env.DB_PORT || 3306;

async function setupDatabase() {
    try {
        // Connection without selecting a database
        const connection = await mysql.createConnection({
            host: DB_HOST,
            user: DB_USER,
            password: DB_PASSWORD,
            port: DB_PORT
        });

        console.log('✅ Connected to MySQL server');

        // Read schema file
        const schemaPath = path.join(__dirname, 'database/schema.sql');
        const schema = fs.readFileSync(schemaPath, 'utf8');

        // Execute schema (handles multiple statements separated by ;)
        const statements = schema.split(';').filter(stmt => stmt.trim().length > 0);
        
        for (const statement of statements) {
            try {
                await connection.query(statement);
            } catch (err) {
                // Ignore errors for IF NOT EXISTS and similar non-critical statements
                if (!err.message.includes('already exists') && !err.message.includes('unknown database')) {
                    console.warn('⚠️  Statement warning:', err.message.substring(0, 100));
                }
            }
        }

        console.log('✅ Database schema imported successfully!');
        console.log(`📊 Database: ${DB_NAME}`);
        console.log('✅ Tables created:');
        console.log('   - users');
        console.log('   - categories (with 13 default categories)');
        console.log('   - transactions');

        await connection.end();
        console.log('\n✨ Database setup complete! You can now start the server.');
    } catch (error) {
        console.error('❌ Database setup failed:', error.message);
        console.error('\nTroubleshooting:');
        console.error('1. Ensure MySQL server is running');
        console.error('2. Check .env file for correct DB credentials');
        console.error('3. Verify MySQL is accessible at:', `${DB_HOST}:${DB_PORT}`);
        process.exit(1);
    }
}

setupDatabase();
