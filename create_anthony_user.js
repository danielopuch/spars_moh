const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcrypt');
const path = require('path');
require('dotenv').config();

// Database path
const dbPath = path.join(__dirname, 'spars.db');

// Environment configuration
const ENABLE_BCRYPT = process.env.ENABLE_BCRYPT === 'true';
const BCRYPT_SALT_ROUNDS = parseInt(process.env.BCRYPT_SALT_ROUNDS) || 10;

// User details
const newUser = {
    username: 'anthony',
    password: 'anthony',
    email: 'anthony@spars.moh.ug',
    phone_number: '07835628393',
    health_facility_name: 'Jinja Regional Referral Hospital',
    role: 'facility_user'
};

// Connect to database
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Error opening database:', err.message);
        return;
    }
    console.log('Connected to SQLite database.');
});

// Enable foreign keys
db.run('PRAGMA foreign_keys = ON');

console.log('\n=== CREATING NEW USER ===');
console.log(`Username: ${newUser.username}`);
console.log(`Email: ${newUser.email}`);
console.log(`Phone: ${newUser.phone_number}`);
console.log(`Facility: ${newUser.health_facility_name}`);
console.log(`Role: ${newUser.role}`);

// First, verify the facility exists
db.get(
    'SELECT HealthFacilityName, District, Region FROM spars_facilities WHERE HealthFacilityName = ?',
    [newUser.health_facility_name],
    async (err, facility) => {
        if (err) {
            console.error('Error checking facility:', err.message);
            db.close();
            return;
        }

        if (!facility) {
            console.error(`❌ Facility "${newUser.health_facility_name}" not found in database.`);
            db.close();
            return;
        }

        console.log(`\n✅ Facility verified: ${facility.HealthFacilityName} (${facility.District}, ${facility.Region})`);

        try {
            let passwordHash;

            if (ENABLE_BCRYPT) {
                // Production: Hash password with bcrypt
                const saltRounds = BCRYPT_SALT_ROUNDS;
                console.log('\n🔐 Hashing password with bcrypt...');
                passwordHash = await bcrypt.hash(newUser.password, saltRounds);
            } else {
                // Development: Store password in plain text (WARNING: Not secure!)
                passwordHash = newUser.password;
                console.warn('\n⚠️  WARNING: Storing plain text password for development!');
                console.warn('⚠️  This should NEVER be used in production!');
            }

            // First check if user already exists
            db.get('SELECT id, username, email FROM users WHERE username = ? OR email = ?',
                [newUser.username, newUser.email], (err, existingUser) => {
                if (err) {
                    console.error('❌ Error checking existing user:', err.message);
                    db.close();
                    return;
                }

                if (existingUser) {
                    console.log(`\n⚠️  User already exists:`);
                    console.log(`   Username: ${existingUser.username}`);
                    console.log(`   Email: ${existingUser.email}`);
                    console.log(`   ID: ${existingUser.id}`);

                    // Update existing user
                    console.log('\n🔄 Updating existing user...');
                    db.run(
                        `UPDATE users SET
                            phone_number = ?,
                            password_hash = ?,
                            health_facility_name = ?,
                            role = ?,
                            updated_at = CURRENT_TIMESTAMP
                         WHERE id = ?`,
                        [
                            newUser.phone_number,
                            passwordHash,
                            newUser.health_facility_name,
                            newUser.role,
                            existingUser.id
                        ],
                        function(err) {
                            if (err) {
                                console.error('❌ Error updating user:', err.message);
                                db.close();
                                return;
                            }

                            console.log(`✅ User "${newUser.username}" updated successfully!`);
                            showUserDetails(newUser.username);
                        }
                    );
                } else {
                    // Create new user
                    console.log('\n💾 Creating new user...');
                    db.run(
                        `INSERT INTO users (username, email, phone_number, password_hash, health_facility_name, role)
                         VALUES (?, ?, ?, ?, ?, ?)`,
                        [
                            newUser.username,
                            newUser.email,
                            newUser.phone_number,
                            passwordHash,
                            newUser.health_facility_name,
                            newUser.role
                        ],
                        function(err) {
                            if (err) {
                                console.error('❌ Error creating user:', err.message);
                                db.close();
                                return;
                            }

                            console.log(`✅ User "${newUser.username}" created successfully with ID: ${this.lastID}`);
                            showUserDetails(newUser.username);
                        }
                    );
                }
            });
        } catch (error) {
            console.error('❌ Error hashing password:', error.message);
            db.close();
        }
    }
);

function showUserDetails(username) {
    // Verify user details
    db.get(
        `SELECT u.username, u.email, u.phone_number, u.role, u.health_facility_name,
                f.District, f.Region, f.LevelOfCare
         FROM users u
         LEFT JOIN spars_facilities f ON u.health_facility_name = f.HealthFacilityName
         WHERE u.username = ?`,
        [username],
        (err, user) => {
            if (err) {
                console.error('Error verifying user:', err.message);
            } else {
                console.log('\n=== USER DETAILS ===');
                console.log(`Username: ${user.username}`);
                console.log(`Email: ${user.email}`);
                console.log(`Phone: ${user.phone_number}`);
                console.log(`Role: ${user.role}`);
                console.log(`Facility: ${user.health_facility_name}`);
                console.log(`Location: ${user.District}, ${user.Region}`);
                console.log(`Level of Care: ${user.LevelOfCare}`);
                console.log('\n🔑 Login Credentials:');
                console.log(`   Username: ${newUser.username}`);
                console.log(`   Password: ${newUser.password}`);
            }

            db.close((err) => {
                if (err) {
                    console.error('Error closing database:', err.message);
                } else {
                    console.log('\n✅ Database connection closed.');
                }
            });
        }
    );
}
