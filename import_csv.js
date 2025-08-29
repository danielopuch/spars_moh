const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');
const sqlite3 = require('sqlite3').verbose();

// CSV file path
const csvFilePath = path.join(__dirname, 'spars_facility_list_cleaned.csv');

// SQLite database path
const dbPath = path.join(__dirname, 'spars.db');

// Create SQLite database
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Error opening database:', err.message);
        return;
    }
    console.log('Connected to SQLite database.');
});

// Create table structure based on CSV headers
const createTableSQL = `
CREATE TABLE IF NOT EXISTS spars_facilities (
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

// Create table
db.run(createTableSQL, (err) => {
    if (err) {
        console.error('Error creating table:', err.message);
        return;
    }
    console.log('Table created successfully.');

    // Read and import CSV data
    const results = [];
    fs.createReadStream(csvFilePath)
        .pipe(csv())
        .on('data', (data) => results.push(data))
        .on('end', () => {
            console.log(`Read ${results.length} rows from CSV file.`);

            // Insert data into database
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
            results.forEach((row, index) => {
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
                    } else {
                        insertedCount++;
                        if (insertedCount === results.length) {
                            console.log(`Successfully inserted ${insertedCount} rows into spars_facilities table.`);

                            // Verify data
                            db.get("SELECT COUNT(*) as count FROM spars_facilities", (err, row) => {
                                if (err) {
                                    console.error('Error counting rows:', err.message);
                                } else {
                                    console.log(`Total rows in database: ${row.count}`);
                                }
                                db.close((err) => {
                                    if (err) {
                                        console.error('Error closing database:', err.message);
                                    } else {
                                        console.log('Database connection closed.');
                                    }
                                });
                            });
                        }
                    }
                });
            });
        })
        .on('error', (error) => {
            console.error('Error reading CSV file:', error.message);
            db.close();
        });
});
