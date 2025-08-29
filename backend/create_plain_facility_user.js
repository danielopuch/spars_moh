import database from './src/models/database.js';

async function createPlainTextFacilityUser() {
    try {
        console.log('🔄 Creating facility user with plain text password...');
        
        // Get a sample facility
        const facility = await database.get(`
            SELECT DHIS2FacilityUID, HealthFacilityName, District, Region, Ownership, LevelOfCare, InChargeName, InChargeContactNo
            FROM spars_facilities 
            WHERE HealthFacilityName LIKE '%HC III%' 
            LIMIT 1
        `);
        
        if (!facility) {
            console.error('❌ No facility found');
            return;
        }
        
        console.log('🏥 Selected facility:', facility.HealthFacilityName);
        
        // Delete existing user if exists
        await database.run(`DELETE FROM users WHERE username = ?`, ['facility_user_plain']);
        
        // Create user with plain text password (since ENABLE_BCRYPT=false)
        const result = await database.run(`
            INSERT INTO users (username, email, password_hash, role, facility_uid, health_facility_name, created_at, updated_at)
            VALUES (?, ?, ?, ?, ?, ?, datetime('now'), datetime('now'))
        `, [
            'facility_user_plain',
            'facility.plain@test.com',
            'facility123', // Plain text password since ENABLE_BCRYPT=false
            'Facility User',
            facility.DHIS2FacilityUID,
            facility.HealthFacilityName
        ]);
        
        console.log('✅ Created facility user:', {
            id: result.lastID,
            username: 'facility_user_plain',
            email: 'facility.plain@test.com',
            password: 'facility123',
            role: 'Facility User',
            facility_uid: facility.DHIS2FacilityUID,
            facility_name: facility.HealthFacilityName
        });
        
    } catch (error) {
        console.error('❌ Error creating facility user:', error);
    }
}

createPlainTextFacilityUser();
