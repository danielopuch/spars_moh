const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Database path
const dbPath = path.join(__dirname, 'spars.db');

// Create database connection
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Error opening database:', err.message);
        return;
    }
    console.log('✅ Connected to SQLite database.');
});

// Function to create users table if it doesn't exist
function createUsersTable() {
    return new Promise((resolve, reject) => {
        const createTableSQL = `
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT UNIQUE NOT NULL,
            password_hash TEXT NOT NULL,
            email TEXT,
            role TEXT DEFAULT 'facility_user',
            phone_number TEXT,
            health_facility_name TEXT,
            is_active INTEGER DEFAULT 1,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )`;

        db.run(createTableSQL, (err) => {
            if (err) {
                console.error('❌ Error creating users table:', err.message);
                reject(err);
            } else {
                console.log('✅ Users table created or already exists.');
                resolve();
            }
        });
    });
}

// Function to check existing users
function checkExistingUsers() {
    return new Promise((resolve, reject) => {
        db.all("SELECT * FROM users", (err, rows) => {
            if (err) {
                console.error('❌ Error querying users:', err.message);
                reject(err);
            } else {
                console.log(`\n📊 Found ${rows.length} users in database:`);
                if (rows.length > 0) {
                    console.table(rows.map(user => ({
                        id: user.id,
                        username: user.username,
                        email: user.email,
                        role: user.role,
                        is_active: user.is_active ? 'Yes' : 'No',
                        created_at: user.created_at
                    })));
                } else {
                    console.log('No users found in database.');
                }
                resolve(rows);
            }
        });
    });
}

// Function to create admin user
function createAdminUser() {
    return new Promise((resolve, reject) => {
        const insertAdminSQL = `
        INSERT OR REPLACE INTO users (
            username, password_hash, email, role, phone_number, 
            health_facility_name, is_active, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)`;

        const adminData = [
            'admin',           // username
            'Admin123!',       // password_hash (plain text for development)
            'admin@moh.go.ug', // email
            'admin',           // role
            '+256-700-000-000', // phone_number
            'Ministry of Health', // health_facility_name
            1,                 // is_active
        ];

        db.run(insertAdminSQL, adminData, function(err) {
            if (err) {
                console.error('❌ Error creating admin user:', err.message);
                reject(err);
            } else {
                console.log('✅ Admin user created/updated successfully!');
                console.log('   Username: admin');
                console.log('   Password: Admin123!');
                console.log('   Email: admin@moh.go.ug');
                console.log('   Role: admin');
                resolve();
            }
        });
    });
}

// Function to create additional test users
function createTestUsers() {
    return new Promise((resolve, reject) => {
        const testUsers = [
            {
                username: 'manager1',
                password: 'Manager123!',
                email: 'manager1@moh.go.ug',
                role: 'manager',
                phone: '+256-700-000-001',
                facility: 'Mulago National Referral Hospital'
            },
            {
                username: 'facility_user1',
                password: 'User123!',
                email: 'user1@moh.go.ug',
                role: 'facility_user',
                phone: '+256-700-000-002',
                facility: 'Kiruddu General Hospital'
            }
        ];

        let completed = 0;
        const total = testUsers.length;

        testUsers.forEach((user, index) => {
            const insertSQL = `
            INSERT OR REPLACE INTO users (
                username, password_hash, email, role, phone_number, 
                health_facility_name, is_active, created_at, updated_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)`;

            const userData = [
                user.username,
                user.password,
                user.email,
                user.role,
                user.phone,
                user.facility,
                1
            ];

            db.run(insertSQL, userData, function(err) {
                if (err) {
                    console.error(`❌ Error creating user ${user.username}:`, err.message);
                } else {
                    console.log(`✅ Test user ${user.username} created/updated successfully!`);
                }
                
                completed++;
                if (completed === total) {
                    resolve();
                }
            });
        });
    });
}

// Main execution
async function main() {
    try {
        console.log('🔍 Inspecting SPARS Database Users...\n');
        
        // Create users table if it doesn't exist
        await createUsersTable();
        
        // Check existing users
        const existingUsers = await checkExistingUsers();
        
        // Check if admin user exists
        const adminExists = existingUsers.find(user => user.username === 'admin');
        
        if (!adminExists) {
            console.log('\n🔧 Admin user not found. Creating admin user...');
            await createAdminUser();
        } else {
            console.log('\n✅ Admin user already exists:');
            console.log(`   Username: ${adminExists.username}`);
            console.log(`   Email: ${adminExists.email}`);
            console.log(`   Role: ${adminExists.role}`);
            console.log(`   Active: ${adminExists.is_active ? 'Yes' : 'No'}`);
            
            // Update admin password to ensure it's correct
            console.log('\n🔧 Updating admin password to ensure it\'s correct...');
            await createAdminUser();
        }
        
        // Create test users
        console.log('\n🔧 Creating/updating test users...');
        await createTestUsers();
        
        // Show final user list
        console.log('\n📊 Final user list:');
        await checkExistingUsers();
        
        console.log('\n🎉 Database inspection and seeding completed!');
        console.log('\n🔑 Admin Login Credentials:');
        console.log('   Username: admin');
        console.log('   Password: Admin123!');
        console.log('\n🌐 You can now test login at: http://localhost:5176/');
        
    } catch (error) {
        console.error('❌ Error during database operations:', error.message);
    } finally {
        db.close((err) => {
            if (err) {
                console.error('Error closing database:', err.message);
            } else {
                console.log('\n✅ Database connection closed.');
            }
        });
    }
}

// Run the script
main();
