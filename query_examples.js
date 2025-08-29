const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Database path
const dbPath = path.join(__dirname, 'spars.db');

// Connect to database
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Error opening database:', err.message);
        return;
    }
    console.log('Connected to SQLite database.');
});

// Example queries for common operations
console.log('\n=== COMMON DATABASE QUERIES ===');

// 1. Find facilities by district
console.log('\n1. Facilities in Kampala District:');
db.all("SELECT HealthFacilityName, LevelOfCare, Ownership FROM spars_facilities WHERE District = 'Kampala' LIMIT 10", (err, rows) => {
    if (err) {
        console.error('Error:', err.message);
    } else {
        rows.forEach(row => {
            console.log(`  - ${row.HealthFacilityName} (${row.LevelOfCare}, ${row.Ownership})`);
        });
    }
});

// 2. Find accredited facilities
console.log('\n2. Facilities accredited for ARV:');
db.all("SELECT HealthFacilityName, District, AccreditedForARV FROM spars_facilities WHERE AccreditedForARV = 'Yes' LIMIT 5", (err, rows) => {
    if (err) {
        console.error('Error:', err.message);
    } else {
        rows.forEach(row => {
            console.log(`  - ${row.HealthFacilityName} (${row.District})`);
        });
    }
});

// 3. Find facilities with GIS coordinates
console.log('\n3. Facilities with GPS coordinates:');
db.all("SELECT HealthFacilityName, District, GISLatitudeDD, GISLongitudeDD FROM spars_facilities WHERE GISLatitudeDD IS NOT NULL AND GISLongitudeDD IS NOT NULL LIMIT 5", (err, rows) => {
    if (err) {
        console.error('Error:', err.message);
    } else {
        rows.forEach(row => {
            console.log(`  - ${row.HealthFacilityName}: ${row.GISLatitudeDD}, ${row.GISLongitudeDD}`);
        });
    }
});

// 4. Find facilities by level of care
console.log('\n4. Hospitals (Referral level):');
db.all("SELECT HealthFacilityName, District, LevelOfCare FROM spars_facilities WHERE LevelOfCare LIKE '%Referral%' LIMIT 5", (err, rows) => {
    if (err) {
        console.error('Error:', err.message);
    } else {
        rows.forEach(row => {
            console.log(`  - ${row.HealthFacilityName} (${row.District}) - ${row.LevelOfCare}`);
        });
    }
});

// 5. SPARS implementation status
console.log('\n5. SPARS Implementation Status:');
db.get("SELECT COUNT(*) as implemented FROM spars_facilities WHERE SPARSImplementedBy IS NOT NULL AND SPARSImplementedBy != ''", (err, row) => {
    if (err) {
        console.error('Error:', err.message);
    } else {
        console.log(`  Facilities with SPARS implemented: ${row.implemented}`);
    }

    db.close((err) => {
        if (err) {
            console.error('Error closing database:', err.message);
        } else {
            console.log('\nQuery examples completed!');
        }
    });
});
