const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./spars.db');

db.all('PRAGMA table_info(spars_facilities)', (err, columns) => {
    if (err) {
        console.error('Error:', err.message);
    } else {
        console.log('Current table structure:');
        columns.forEach(col => {
            console.log(`${col.name}: ${col.type}${col.pk ? ' PRIMARY KEY' : ''}${col.notnull ? ' NOT NULL' : ''}`);
        });
    }
    db.close();
});
