const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database('./spars.db');

db.all('SELECT username, email, health_facility_name FROM users ORDER BY username', (err, rows) => {
    if (err) {
        console.error('Error:', err.message);
    } else {
        console.log('=== AVAILABLE USERS ===');
        rows.forEach(row => {
            console.log(`${row.username} - ${row.email} - ${row.health_facility_name}`);
        });
        console.log('\n=== LOGIN CREDENTIALS ===');
        console.log('Admin:');
        console.log('  Username: admin');
        console.log('  Password: Admin123!');
        console.log('\nFacility Users:');
        console.log('  Username: facility_user1, facility_user2, facility_user3, facility_user4');
        console.log('  Password: Facility123!');
        console.log('\nAnthony:');
        console.log('  Username: anthony');
        console.log('  Password: anthony');
    }
    db.close();
});
