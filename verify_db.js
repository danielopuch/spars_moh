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

// Get table structure
console.log('\n=== TABLE STRUCTURE ===');
db.all("PRAGMA table_info(spars_facilities)", (err, columns) => {
    if (err) {
        console.error('Error getting table info:', err.message);
        return;
    }

    console.log('Columns:');
    columns.forEach((col, index) => {
        console.log(`${index + 1}. ${col.name} (${col.type})`);
    });

    // Get sample data
    console.log('\n=== SAMPLE DATA (First 5 rows) ===');
    db.all("SELECT SPARSFacilityCode, HealthFacilityName, District, Region, LevelOfCare, Ownership FROM spars_facilities LIMIT 5", (err, rows) => {
        if (err) {
            console.error('Error getting sample data:', err.message);
            return;
        }

        console.log('Sample Facilities:');
        rows.forEach((row, index) => {
            console.log(`${index + 1}. ${row.HealthFacilityName} (${row.SPARSFacilityCode})`);
            console.log(`   District: ${row.District}, Region: ${row.Region}`);
            console.log(`   Level: ${row.LevelOfCare}, Ownership: ${row.Ownership}`);
            console.log('');
        });

        // Get statistics
        console.log('=== DATABASE STATISTICS ===');
        db.get("SELECT COUNT(*) as total FROM spars_facilities", (err, row) => {
            if (err) {
                console.error('Error getting count:', err.message);
            } else {
                console.log(`Total Facilities: ${row.total}`);
            }

            // Get region breakdown
            db.all("SELECT Region, COUNT(*) as count FROM spars_facilities GROUP BY Region ORDER BY count DESC", (err, regions) => {
                if (err) {
                    console.error('Error getting region stats:', err.message);
                } else {
                    console.log('\nFacilities by Region:');
                    regions.forEach(region => {
                        console.log(`  ${region.Region}: ${region.count}`);
                    });
                }

                // Get ownership breakdown
                db.all("SELECT Ownership, COUNT(*) as count FROM spars_facilities GROUP BY Ownership ORDER BY count DESC", (err, ownership) => {
                    if (err) {
                        console.error('Error getting ownership stats:', err.message);
                    } else {
                        console.log('\nFacilities by Ownership:');
                        ownership.forEach(owner => {
                            console.log(`  ${owner.Ownership}: ${owner.count}`);
                        });
                    }

                    db.close((err) => {
                        if (err) {
                            console.error('Error closing database:', err.message);
                        } else {
                            console.log('\nDatabase verification completed successfully!');
                        }
                    });
                });
            });
        });
    });
});
