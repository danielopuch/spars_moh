const UserAuth = require('./user_auth');

async function showAllUsersAndTestLogin() {
    const sqlite3 = require('sqlite3').verbose();
    const db = new sqlite3.Database('./spars.db');

    console.log('=== SPARS LOGIN CREDENTIALS ===\n');

    // Get all users
    db.all('SELECT username, email, health_facility_name FROM users ORDER BY username', (err, rows) => {
        if (err) {
            console.error('Error:', err.message);
            db.close();
            return;
        }

        console.log('📋 AVAILABLE USERS:');
        rows.forEach(row => {
            console.log(`  ${row.username} - ${row.email} - ${row.health_facility_name}`);
        });

        console.log('\n🔑 LOGIN CREDENTIALS:');
        console.log('\n1. ADMIN USER:');
        console.log('   Username: admin');
        console.log('   Password: Admin123!');
        console.log('   Access: All facilities and admin functions');

        console.log('\n2. FACILITY USERS:');
        console.log('   Username: facility_user1');
        console.log('   Password: Facility123!');
        console.log('   Facility: Nakatovu HC II (Kayunga)');

        console.log('\n   Username: facility_user2');
        console.log('   Password: Facility123!');
        console.log('   Facility: Nkokonjeru HC III (Kayunga)');

        console.log('\n   Username: facility_user3');
        console.log('   Password: Facility123!');
        console.log('   Facility: Bulawula HC II (Kayunga)');

        console.log('\n   Username: facility_user4');
        console.log('   Password: Facility123!');
        console.log('   Facility: Kayunga Hospital Regional Referral Hospital (Kayunga)');

        console.log('\n3. ANTHONY:');
        console.log('   Username: anthony');
        console.log('   Password: anthony');
        console.log('   Facility: Jinja Regional Referral Hospital (Jinja City)');

        console.log('\n=== TESTING LOGIN ===\n');

        db.close();

        // Test authentication for each user
        testAllUsers();
    });
}

async function testAllUsers() {
    const auth = new UserAuth();

    const testUsers = [
        { username: 'admin', password: 'Admin123!' },
        { username: 'facility_user1', password: 'Facility123!' },
        { username: 'anthony', password: 'anthony' },
        { username: 'invalid_user', password: 'wrong_password' }
    ];

    for (const testUser of testUsers) {
        console.log(`🔐 Testing login for: ${testUser.username}`);

        try {
            const result = await auth.authenticate(testUser.username, testUser.password);

            if (result.success) {
                console.log(`✅ Login successful!`);
                console.log(`   Facility: ${result.user.facility.HealthFacilityName}`);
                console.log(`   District: ${result.user.facility.District}`);
            } else {
                console.log(`❌ Login failed: ${result.message}`);
            }
        } catch (error) {
            console.error(`❌ Error: ${error.message}`);
        }

        console.log('');
    }

    auth.close();

    console.log('💡 TIP: Make sure to use the exact username and password as shown above.');
    console.log('   Usernames are case-sensitive!');
    console.log('   Passwords are also case-sensitive!');
}

// Run the function
showAllUsersAndTestLogin();
