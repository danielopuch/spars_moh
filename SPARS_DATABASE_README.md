# SPARS Database Documentation

## 📊 Database Overview

**Database:** `spars.db` (SQLite)
**Table:** `spars_facilities`
**Records:** 4,387 health facilities *(updated after PRIMARY KEY migration)*
**Last Updated:** August 29, 2025

## 🏗️ Table Structure

The `spars_facilities` table contains 29 columns with comprehensive facility information:

### Core Identification

- `SPARSFacilityCode` - Unique SPARS facility identifier
- **`DHIS2FacilityUID`** - **PRIMARY KEY** - DHIS2 system identifier (UNIQUE)
- `HealthFacilityName` - Official facility name
- `HealthFacilityActive` - Active status indicator

### Location Information

- `Region` - Administrative region (Central, Eastern, Northern, Western)
- `District` - District name
- `HealthSubDistrict` - Sub-district name
- `GISLatitudeDD` - GPS latitude (decimal degrees)
- `GISLongitudeDD` - GPS longitude (decimal degrees)
- `GISLatitudeDMS` - GPS latitude (degrees, minutes, seconds)
- `GISLongitudeDMS` - GPS longitude (degrees, minutes, seconds)

### Facility Details

- `LevelOfCare` - HC II, HC III, HC IV, Hospital, Regional Referral, National Referral
- `Ownership` - Govt, PNFP (Private Not For Profit), PFP (Private For Profit)

### Personnel & Contact

- `ResponsibleMMS` - MMS responsible person
- `ResponsibleIP` - Implementing Partner
- `SPARSImplementedBy` - SPARS implementation entity
- `InChargeName` - Facility in-charge name
- `InChargeContactNo` - In-charge contact number
- `Incharge email` - In-charge email address
- `Admin Name` - Administrator name
- `Admin email` - Administrator email
- `Admin Telehone` - Administrator telephone

### Accreditations

- `AccreditedForARV` - ARV accreditation status
- `AccreditedForTB` - TB accreditation status
- `AccreditedForPMTCTEMTCT` - PMTCT/EMTCT accreditation
- `AccreditedForLaboratory` - Laboratory accreditation
- `AccreditedForGPP` - Good Pharmacy Practice accreditation

### Implementation Status

- `PFMImplemented` - Public Financial Management implementation
- `ART_Spars_Implemeted` - ART SPARS implementation status

## 🔍 Common Query Examples

### 1. Get Facilities by District

```sql
SELECT HealthFacilityName, LevelOfCare, Ownership
FROM spars_facilities
WHERE District = 'Kampala'
ORDER BY HealthFacilityName;
```

### 2. Find Accredited Facilities

```sql
SELECT HealthFacilityName, District, AccreditedForARV, AccreditedForTB
FROM spars_facilities
WHERE AccreditedForARV = 'Yes' OR AccreditedForTB = 'Yes';
```

### 3. Facilities with GPS Coordinates

```sql
SELECT HealthFacilityName, District, GISLatitudeDD, GISLongitudeDD
FROM spars_facilities
WHERE GISLatitudeDD IS NOT NULL AND GISLongitudeDD IS NOT NULL;
```

### 4. Regional Distribution

```sql
SELECT Region, COUNT(*) as facility_count
FROM spars_facilities
GROUP BY Region
ORDER BY facility_count DESC;
```

### 5. Implementation Status Summary

```sql
SELECT
    COUNT(CASE WHEN SPARSImplementedBy IS NOT NULL THEN 1 END) as spars_implemented,
    COUNT(CASE WHEN PFMImplemented = 'Yes' THEN 1 END) as pfm_implemented,
    COUNT(CASE WHEN ART_Spars_Implemeted = 'Yes' THEN 1 END) as art_implemented
FROM spars_facilities;
```

## 📈 Database Statistics

- **Total Facilities:** 4,387 *(241 duplicates removed during PRIMARY KEY migration)*
- **Regions:** 4 (Central: 1,120, Eastern: 1,092, Northern: 922, Western: 1,253)
- **Ownership Distribution:**
  - Government: 3,328 (76%)
  - PNFP: 1,008 (23%)
  - PFP: 51 (1%)
- **SPARS Implemented:** 4,387 facilities (100% of remaining records)
- **Facilities with GPS:** All facilities have coordinate data

## 🔧 Node.js Integration

### Basic Connection

```javascript
const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./spars.db');

// Example: Get all facilities in a district
db.all(
    "SELECT * FROM spars_facilities WHERE District = ?",
    [districtName],
    (err, rows) => {
        if (err) {
            console.error(err.message);
        } else {
            console.log(rows);
        }
    }
);
```

### Search Facilities

```javascript
// Search by facility name
db.all(
    "SELECT * FROM spars_facilities WHERE HealthFacilityName LIKE ?",
    [`%${searchTerm}%`],
    (err, rows) => {
        // Handle results
    }
);
```

## 🚀 Usage in SPARS Application

### Facility Selection Dropdown

```javascript
// Get facilities for dropdown
db.all(
    "SELECT SPARSFacilityCode, HealthFacilityName, District FROM spars_facilities ORDER BY HealthFacilityName",
    (err, facilities) => {
        // Populate dropdown options
    }
);
```

### GIS Mapping Integration

```javascript
// Get facilities with coordinates for mapping
db.all(
    "SELECT HealthFacilityName, GISLatitudeDD, GISLongitudeDD, LevelOfCare FROM spars_facilities WHERE GISLatitudeDD IS NOT NULL",
    (err, facilities) => {
        // Create map markers
    }
);
```

### Accreditation Filtering

```javascript
// Filter facilities by accreditation
db.all(
    "SELECT * FROM spars_facilities WHERE AccreditedForARV = 'Yes' AND AccreditedForLaboratory = 'Yes'",
    (err, facilities) => {
        // Display accredited facilities
    }
);
```

## 📝 Notes

- All text fields use UTF-8 encoding
- GPS coordinates are in decimal degrees (DD) format
- Boolean fields use 'Yes'/'No' or NULL values
- The database is optimized for read operations
- **`DHIS2FacilityUID` is now the PRIMARY KEY with UNIQUE constraint**
- **241 duplicate records were removed during migration to ensure data integrity**

## 🔗 File Locations

- **Database:** `spars.db`
- **Verification Script:** `verify_db.js`
- **Query Examples:** `query_examples.js`
- **Migration Script:** `migrate_db.js`
- **Original CSV:** `spars_facility_list_cleaned.csv`

---

*This database is ready for integration with the SPARS application backend.*
