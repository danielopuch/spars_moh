const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Database path
const dbPath = path.join(__dirname, 'spars.db');

console.log('Starting database migration to add PRIMARY KEY constraint...');

// Connect to database
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Error opening database:', err.message);
        return;
    }
    console.log('Connected to SQLite database.');
});

// Step 1: Check current table structure
db.all('PRAGMA table_info(spars_facilities)', (err, columns) => {
    if (err) {
        console.error('Error getting table info:', err.message);
        db.close();
        return;
    }

    console.log('\nCurrent table structure:');
    columns.forEach(col => {
        console.log(`${col.name}: ${col.type}${col.pk ? ' PRIMARY KEY' : ''}${col.notnull ? ' NOT NULL' : ''}`);
    });

    // Check if DHIS2FacilityUID is already primary key
    const dhis2Col = columns.find(col => col.name === 'DHIS2FacilityUID');
    if (dhis2Col && dhis2Col.pk) {
        console.log('\n✅ DHIS2FacilityUID is already a PRIMARY KEY. No migration needed.');
        db.close();
        return;
    }

    // Step 2: Get all existing data
    db.all('SELECT * FROM spars_facilities', (err, rows) => {
        if (err) {
            console.error('Error getting data:', err.message);
            db.close();
            return;
        }

        console.log(`\nFound ${rows.length} existing records.`);

        // Step 3: Drop existing table
        db.run('DROP TABLE IF EXISTS spars_facilities', (err) => {
            if (err) {
                console.error('Error dropping table:', err.message);
                db.close();
                return;
            }

            console.log('Dropped existing table.');

            // Step 4: Create new table with PRIMARY KEY constraint
            const createTableSQL = `
            CREATE TABLE spars_facilities (
                SPARSFacilityCode TEXT,
                DHIS2FacilityUID TEXT PRIMARY KEY UNIQUE,
                HealthFacilityActive TEXT,
                Region TEXT,
                District TEXT,
                HealthSubDistrict TEXT,
                HealthFacilityName TEXT,
                LevelOfCare TEXT,
                Ownership TEXT,
                ResponsibleMMS TEXT,
                ResponsibleIP TEXT,
                SPARSImplementedBy TEXT,
                InChargeName TEXT,
                InChargeContactNo TEXT,
                "Incharge email" TEXT,
                "Admin Name" TEXT,
                "Admin email" TEXT,
                "Admin Telehone" TEXT,
                AccreditedForARV TEXT,
                AccreditedForTB TEXT,
                AccreditedForPMTCTEMTCT TEXT,
                AccreditedForLaboratory TEXT,
                AccreditedForGPP TEXT,
                PFMImplemented TEXT,
                ART_Spars_Implemeted TEXT,
                GISLatitudeDD REAL,
                GISLongitudeDD REAL,
                GISLatitudeDMS TEXT,
                GISLongitudeDMS TEXT
            );
            `;

            db.run(createTableSQL, (err) => {
                if (err) {
                    console.error('Error creating new table:', err.message);
                    db.close();
                    return;
                }

                console.log('Created new table with PRIMARY KEY constraint.');

                // Step 5: Re-insert all data
                const insertSQL = `
                    INSERT INTO spars_facilities (
                        SPARSFacilityCode, DHIS2FacilityUID, HealthFacilityActive, Region, District,
                        HealthSubDistrict, HealthFacilityName, LevelOfCare, Ownership, ResponsibleMMS,
                        ResponsibleIP, SPARSImplementedBy, InChargeName, InChargeContactNo,
                        "Incharge email", "Admin Name", "Admin email", "Admin Telehone",
                        AccreditedForARV, AccreditedForTB, AccreditedForPMTCTEMTCT,
                        AccreditedForLaboratory, AccreditedForGPP, PFMImplemented,
                        ART_Spars_Implemeted, GISLatitudeDD, GISLongitudeDD, GISLatitudeDMS, GISLongitudeDMS
                    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                `;

                let insertedCount = 0;
                let errorCount = 0;

                rows.forEach((row, index) => {
                    db.run(insertSQL, [
                        row.SPARSFacilityCode,
                        row.DHIS2FacilityUID,
                        row.HealthFacilityActive,
                        row.Region,
                        row.District,
                        row.HealthSubDistrict,
                        row.HealthFacilityName,
                        row.LevelOfCare,
                        row.Ownership,
                        row.ResponsibleMMS,
                        row.ResponsibleIP,
                        row.SPARSImplementedBy,
                        row.InChargeName,
                        row.InChargeContactNo,
                        row['Incharge email'],
                        row['Admin Name'],
                        row['Admin email'],
                        row['Admin Telehone'],
                        row.AccreditedForARV,
                        row.AccreditedForTB,
                        row.AccreditedForPMTCTEMTCT,
                        row.AccreditedForLaboratory,
                        row.AccreditedForGPP,
                        row.PFMImplemented,
                        row.ART_Spars_Implemeted,
                        parseFloat(row.GISLatitudeDD) || null,
                        parseFloat(row.GISLongitudeDD) || null,
                        row.GISLatitudeDMS,
                        row.GISLongitudeDMS
                    ], function(err) {
                        if (err) {
                            console.error(`Error inserting row ${index + 1}:`, err.message);
                            errorCount++;
                        } else {
                            insertedCount++;
                        }

                        // Check if all rows have been processed
                        if (insertedCount + errorCount === rows.length) {
                            console.log(`\nMigration completed:`);
                            console.log(`✅ Successfully inserted: ${insertedCount} rows`);
                            if (errorCount > 0) {
                                console.log(`❌ Failed to insert: ${errorCount} rows`);
                            }

                            // Verify the new structure
                            db.all('PRAGMA table_info(spars_facilities)', (err, newColumns) => {
                                if (err) {
                                    console.error('Error verifying new structure:', err.message);
                                } else {
                                    console.log('\n✅ New table structure:');
                                    newColumns.forEach(col => {
                                        console.log(`${col.name}: ${col.type}${col.pk ? ' PRIMARY KEY' : ''}${col.notnull ? ' NOT NULL' : ''}`);
                                    });
                                }

                                // Final count
                                db.get("SELECT COUNT(*) as count FROM spars_facilities", (err, result) => {
                                    if (err) {
                                        console.error('Error counting rows:', err.message);
                                    } else {
                                        console.log(`\n📊 Final record count: ${result.count}`);
                                    }
                                    db.close((err) => {
                                        if (err) {
                                            console.error('Error closing database:', err.message);
                                        } else {
                                            console.log('\n🎉 Database migration completed successfully!');
                                        }
                                    });
                                });
                            });
                        }
                    });
                });
            });
        });
    });
});
