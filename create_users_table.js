const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcrypt');
const path = require('path');
require('dotenv').config();

// Database path
const dbPath = path.join(__dirname, 'spars.db');

// Environment configuration
const ENABLE_BCRYPT = process.env.ENABLE_BCRYPT === 'true';
const BCRYPT_SALT_ROUNDS = parseInt(process.env.BCRYPT_SALT_ROUNDS) || 10;

// Connect to database
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Error opening database:', err.message);
        return;
    }
    console.log('Connected to SQLite database.');
});

// Enable foreign keys
db.run('PRAGMA foreign_keys = ON', (err) => {
    if (err) {
        console.error('Error enabling foreign keys:', err.message);
    } else {
        console.log('Foreign keys enabled.');
    }
});

// First, let's check if the users table already exists and drop it if needed
db.run('DROP TABLE IF EXISTS user_sessions', (err) => {
    if (err) {
        console.error('Error dropping sessions table:', err.message);
    }
});

db.run('DROP TABLE IF EXISTS users', (err) => {
    if (err) {
        console.error('Error dropping users table:', err.message);
    }

    // Create users table without foreign key first
    const createUsersTableSQL = `
    CREATE TABLE users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        email TEXT UNIQUE NOT NULL,
        phone_number TEXT,
        password_hash TEXT NOT NULL,
        health_facility_name TEXT NOT NULL,
        role TEXT DEFAULT 'facility_user',
        is_active INTEGER DEFAULT 1,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
    `;

    // Create user sessions table
    const createSessionsTableSQL = `
    CREATE TABLE user_sessions (
        session_id TEXT PRIMARY KEY,
        user_id INTEGER NOT NULL,
        login_time DATETIME DEFAULT CURRENT_TIMESTAMP,
        logout_time DATETIME,
        ip_address TEXT,
        user_agent TEXT,
        FOREIGN KEY (user_id) REFERENCES users(id)
            ON DELETE CASCADE
    );
    `;

    // Create users table
    db.run(createUsersTableSQL, (err) => {
        if (err) {
            console.error('Error creating users table:', err.message);
            db.close();
            return;
        }
        console.log('Users table created successfully.');

        // Create sessions table
        db.run(createSessionsTableSQL, (err) => {
            if (err) {
                console.error('Error creating sessions table:', err.message);
                db.close();
                return;
            }
            console.log('User sessions table created successfully.');

            // Get some sample facilities for testing
            db.all(
                "SELECT HealthFacilityName, District, LevelOfCare FROM spars_facilities LIMIT 10",
                (err, facilities) => {
                    if (err) {
                        console.error('Error getting facilities:', err.message);
                        db.close();
                        return;
                    }

                    console.log('\nSample facilities available for user creation:');
                    facilities.forEach((facility, index) => {
                        console.log(`${index + 1}. ${facility.HealthFacilityName} (${facility.District}, ${facility.LevelOfCare})`);
                    });

                    // Create sample users
                    createSampleUsers(facilities);
                }
            );
        });
    });
});

async function createSampleUsers(facilities) {
    const sampleUsers = [
        {
            username: 'admin',
            email: 'admin@spars.gov.ug',
            phone_number: '+256700000000',
            password: 'Admin123!',
            health_facility_name: facilities[0]?.HealthFacilityName || 'Mirambi HC III',
            role: 'admin'
        },
        {
            username: 'facility_user1',
            email: 'user1@spars.gov.ug',
            phone_number: '+256700000001',
            password: 'Facility123!',
            health_facility_name: facilities[1]?.HealthFacilityName || 'Nakatovu HC II',
            role: 'facility_user'
        },
        {
            username: 'facility_user2',
            email: 'user2@spars.gov.ug',
            phone_number: '+256700000002',
            password: 'Facility123!',
            health_facility_name: facilities[2]?.HealthFacilityName || 'Nkokonjeru HC III',
            role: 'facility_user'
        },
        {
            username: 'facility_user3',
            email: 'user3@spars.gov.ug',
            phone_number: '+256700000003',
            password: 'Facility123!',
            health_facility_name: facilities[3]?.HealthFacilityName || 'Bulawula HC II',
            role: 'facility_user'
        },
        {
            username: 'facility_user4',
            email: 'user4@spars.gov.ug',
            phone_number: '+256700000004',
            password: 'Facility123!',
            health_facility_name: facilities[4]?.HealthFacilityName || 'Kayunga Hospital Regional Referral Hospital',
            role: 'facility_user'
        }
    ];

    console.log('\nCreating sample users...');

    for (const user of sampleUsers) {
        try {
            let passwordHash;

            if (ENABLE_BCRYPT) {
                // Production: Hash password with bcrypt
                const saltRounds = BCRYPT_SALT_ROUNDS;
                passwordHash = await bcrypt.hash(user.password, saltRounds);
                console.log(`🔐 Password hashed with bcrypt for user: ${user.username}`);
            } else {
                // Development: Store password in plain text (WARNING: Not secure!)
                passwordHash = user.password;
                console.warn(`⚠️  WARNING: Storing plain text password for development user: ${user.username}`);
                console.warn(`⚠️  This should NEVER be used in production!`);
            }

            // Insert user
            db.run(
                `INSERT INTO users (username, email, phone_number, password_hash, health_facility_name, role)
                 VALUES (?, ?, ?, ?, ?, ?)`,
                [
                    user.username,
                    user.email,
                    user.phone_number,
                    passwordHash,
                    user.health_facility_name,
                    user.role
                ],
                function(err) {
                    if (err) {
                        console.error(`Error creating user ${user.username}:`, err.message);
                    } else {
                        console.log(`✅ Created user: ${user.username} (${user.role}) - ${user.health_facility_name}`);
                    }
                }
            );
        } catch (error) {
            console.error(`Error processing password for ${user.username}:`, error.message);
        }
    }

    // Wait a bit for all users to be created, then show summary
    setTimeout(() => {
        showUsersSummary();
    }, 1000);
}

function showUsersSummary() {
    // Get all users
    db.all(
        `SELECT u.username, u.email, u.role, u.health_facility_name, f.District, f.LevelOfCare
         FROM users u
         LEFT JOIN spars_facilities f ON u.health_facility_name = f.HealthFacilityName
         ORDER BY u.username`,
        (err, users) => {
            if (err) {
                console.error('Error getting users:', err.message);
            } else {
                console.log('\n=== USERS CREATED ===');
                console.log('Total users:', users.length);
                console.log('\nUser Details:');
                users.forEach(user => {
                    console.log(`  ${user.username} (${user.role})`);
                    console.log(`    Email: ${user.email}`);
                    console.log(`    Facility: ${user.health_facility_name}`);
                    console.log(`    Location: ${user.District}, ${user.LevelOfCare}`);
                    console.log('');
                });
            }

            // Show login instructions
            console.log('\n=== LOGIN INSTRUCTIONS ===');
            console.log('Sample login credentials:');
            console.log('  Admin: admin / Admin123!');
            console.log('  Facility Users: facility_user1 / Facility123!');
            console.log('  Facility Users: facility_user2 / Facility123!');
            console.log('  Facility Users: facility_user3 / Facility123!');
            console.log('  Facility Users: facility_user4 / Facility123!');

            db.close((err) => {
                if (err) {
                    console.error('Error closing database:', err.message);
                } else {
                    console.log('\n✅ User management system setup completed!');
                    console.log('📁 Files created: users table, sessions table, sample users');
                }
            });
        }
    );
}
