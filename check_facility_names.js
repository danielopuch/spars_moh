const sqlite3 = require('sqlite3').verbose();

// Database path
const dbPath = './spars.db';

// Connect to database
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Error opening database:', err.message);
        return;
    }
    console.log('Connected to SQLite database.');
});

// Check exact facility names
db.all(
    "SELECT HealthFacilityName FROM spars_facilities LIMIT 10",
    (err, rows) => {
        if (err) {
            console.error('Error:', err.message);
        } else {
            console.log('Exact facility names in database:');
            rows.forEach((row, index) => {
                console.log(`${index + 1}. "${row.HealthFacilityName}"`);
            });
        }
        db.close();
    }
);
