const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcrypt');
const path = require('path');
require('dotenv').config();

// Database path
const dbPath = path.join(__dirname, 'spars.db');

// Environment configuration
const ENABLE_BCRYPT = process.env.ENABLE_BCRYPT === 'true';
const BCRYPT_SALT_ROUNDS = parseInt(process.env.BCRYPT_SALT_ROUNDS) || 10;

// User authentication and facility access demo
class UserAuth {
    constructor() {
        this.db = new sqlite3.Database(dbPath);
    }

    // Authenticate user
    async authenticate(username, password) {
        return new Promise((resolve, reject) => {
            this.db.get(
                'SELECT * FROM users WHERE username = ? AND is_active = 1',
                [username],
                async (err, user) => {
                    if (err) {
                        reject(err);
                        return;
                    }

                    if (!user) {
                        resolve({ success: false, message: 'User not found' });
                        return;
                    }

                    // Verify password
                    let isValidPassword;
                    if (ENABLE_BCRYPT) {
                        // Production: Use bcrypt for secure password verification
                        isValidPassword = await bcrypt.compare(password, user.password_hash);
                    } else {
                        // Development: Direct password comparison (WARNING: Not secure!)
                        console.warn('⚠️  WARNING: Using plain text password comparison for development!');
                        console.warn('⚠️  This should NEVER be used in production!');
                        isValidPassword = password === user.password_hash;
                    }

                    if (!isValidPassword) {
                        resolve({ success: false, message: 'Invalid password' });
                        return;
                    }

                    // Get facility information
                    this.db.get(
                        'SELECT * FROM spars_facilities WHERE HealthFacilityName = ?',
                        [user.health_facility_name],
                        (err, facility) => {
                            if (err) {
                                reject(err);
                                return;
                            }

                            resolve({
                                success: true,
                                user: {
                                    id: user.id,
                                    username: user.username,
                                    email: user.email,
                                    role: user.role,
                                    facility: facility
                                }
                            });
                        }
                    );
                }
            );
        });
    }

    // Get user's facility dashboard data
    getFacilityDashboard(userId) {
        return new Promise((resolve, reject) => {
            // First get the user's facility
            this.db.get(
                'SELECT health_facility_name FROM users WHERE id = ?',
                [userId],
                (err, user) => {
                    if (err) {
                        reject(err);
                        return;
                    }

                    if (!user) {
                        resolve({ success: false, message: 'User not found' });
                        return;
                    }

                    // Get facility data
                    this.db.get(
                        `SELECT * FROM spars_facilities WHERE HealthFacilityName = ?`,
                        [user.health_facility_name],
                        (err, facility) => {
                            if (err) {
                                reject(err);
                                return;
                            }

                            resolve({
                                success: true,
                                facility: facility,
                                dashboard: {
                                    facilityName: facility.HealthFacilityName,
                                    district: facility.District,
                                    region: facility.Region,
                                    levelOfCare: facility.LevelOfCare,
                                    ownership: facility.Ownership,
                                    accreditations: {
                                        arv: facility.AccreditedForARV,
                                        tb: facility.AccreditedForTB,
                                        pmtct: facility.AccreditedForPMTCTEMTCT,
                                        laboratory: facility.AccreditedForLaboratory,
                                        gpp: facility.AccreditedForGPP
                                    },
                                    implementation: {
                                        spars: facility.SPARSImplementedBy,
                                        pfm: facility.PFMImplemented,
                                        art: facility.ART_Spars_Implemeted
                                    },
                                    contact: {
                                        inCharge: facility.InChargeName,
                                        inChargePhone: facility.InChargeContactNo,
                                        admin: facility['Admin Name'],
                                        adminEmail: facility['Admin email']
                                    },
                                    location: {
                                        latitude: facility.GISLatitudeDD,
                                        longitude: facility.GISLongitudeDD
                                    }
                                }
                            });
                        }
                    );
                }
            );
        });
    }

    // Create user session
    createSession(userId, ipAddress = null, userAgent = null) {
        return new Promise((resolve, reject) => {
            const sessionId = this.generateSessionId();

            this.db.run(
                'INSERT INTO user_sessions (session_id, user_id, ip_address, user_agent) VALUES (?, ?, ?, ?)',
                [sessionId, userId, ipAddress, userAgent],
                function(err) {
                    if (err) {
                        reject(err);
                        return;
                    }
                    resolve(sessionId);
                }
            );
        });
    }

    // Validate session
    validateSession(sessionId) {
        return new Promise((resolve, reject) => {
            this.db.get(
                'SELECT u.*, us.login_time FROM user_sessions us JOIN users u ON us.user_id = u.id WHERE us.session_id = ? AND us.logout_time IS NULL',
                [sessionId],
                (err, result) => {
                    if (err) {
                        reject(err);
                        return;
                    }
                    resolve(result || null);
                }
            );
        });
    }

    // Logout user
    logout(sessionId) {
        return new Promise((resolve, reject) => {
            this.db.run(
                'UPDATE user_sessions SET logout_time = CURRENT_TIMESTAMP WHERE session_id = ?',
                [sessionId],
                function(err) {
                    if (err) {
                        reject(err);
                        return;
                    }
                    resolve({ success: true, message: 'Logged out successfully' });
                }
            );
        });
    }

    // Generate random session ID
    generateSessionId() {
        return 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }

    // Close database connection
    close() {
        this.db.close();
    }
}

// Demo function
async function demoUserAuthentication() {
    const auth = new UserAuth();

    console.log('=== SPARS USER AUTHENTICATION DEMO ===\n');

    // Test login scenarios
    const testUsers = [
        { username: 'admin', password: 'Admin123!' },
        { username: 'facility_user1', password: 'Facility123!' },
        { username: 'facility_user2', password: 'Facility123!' },
        { username: 'invalid_user', password: 'wrong_password' }
    ];

    for (const testUser of testUsers) {
        console.log(`🔐 Attempting login for: ${testUser.username}`);

        try {
            const result = await auth.authenticate(testUser.username, testUser.password);

            if (result.success) {
                console.log(`✅ Login successful!`);
                console.log(`   Role: ${result.user.role}`);
                console.log(`   Facility: ${result.user.facility.HealthFacilityName}`);
                console.log(`   District: ${result.user.facility.District}`);

                // Create session
                const sessionId = await auth.createSession(result.user.id);
                console.log(`   Session created: ${sessionId}`);

                // Get facility dashboard
                const dashboard = await auth.getFacilityDashboard(result.user.id);
                if (dashboard.success) {
                    console.log(`   📊 Facility Dashboard:`);
                    console.log(`      Level of Care: ${dashboard.dashboard.levelOfCare}`);
                    console.log(`      Ownership: ${dashboard.dashboard.ownership}`);
                    console.log(`      SPARS Implementation: ${dashboard.dashboard.implementation.spars || 'Not implemented'}`);
                    console.log(`      ARV Accredited: ${dashboard.dashboard.accreditations.arv}`);
                    console.log(`      Contact: ${dashboard.dashboard.contact.inCharge} (${dashboard.dashboard.contact.inChargePhone})`);
                }

                // Logout
                await auth.logout(sessionId);
                console.log(`   👋 Logged out successfully\n`);

            } else {
                console.log(`❌ Login failed: ${result.message}\n`);
            }

        } catch (error) {
            console.error(`❌ Error: ${error.message}\n`);
        }
    }

    auth.close();
}

// Run demo if this file is executed directly
if (require.main === module) {
    demoUserAuthentication();
}

module.exports = UserAuth;
