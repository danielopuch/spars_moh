const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database('./spars.db');

db.all('SELECT username, email, health_facility_name FROM users ORDER BY username', (err, rows) => {
    if (err) {
        console.error('Error:', err.message);
    } else {
        console.log('Existing users:');
        rows.forEach(row => {
            console.log(`  ${row.username} - ${row.email} - ${row.health_facility_name}`);
        });
    }
    db.close();
});
